import json
import os
import re
from decimal import Decimal
from django.http import JsonResponse, HttpResponseBadRequest, HttpResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from users.models import User, Query, TaxCalculation
from tax_calculator.paye import PAYECalculator
from tax_calculator.vat import VATCalculator
from ai_engine.gemini_agent import GeminiAgent
from ai_engine.openai_agent import OpenAIAgent
from .utils import validate_webhook_signature


def health(request):
    return JsonResponse({'status': 'healthy'})


def _format_naira(amount: float) -> str:
    # Format with Naira symbol and two decimals
    return f"₦{amount:,.2f}"


@csrf_exempt
@require_http_methods(['POST'])
def whatsapp_webhook(request):
    """Receive webhook from Twilio and process WhatsApp messages.

    Twilio sends form-encoded data with fields: From, Body, etc.
    Validates Twilio signature for security.
    """
    # Validate Twilio signature in production
    if not os.getenv('DEBUG', 'False').lower() in ('1', 'true', 'yes'):
        # Production: Validate webhook signature
        is_valid = validate_webhook_signature(
            request,
            os.getenv('TWILIO_WEBHOOK_TOKEN') or os.getenv('TWILIO_AUTH_TOKEN')
        )
        if not is_valid:
            return HttpResponse('Invalid signature', status=403)
    
    # Twilio sends form-encoded data, not JSON
    phone = request.POST.get('From', '')
    body = request.POST.get('Body', '')

    if not phone:
        return HttpResponseBadRequest(json.dumps({'error': 'missing From field'}), content_type='application/json')

    # Create/get user
    # Generate username from phone number for WhatsApp users
    try:
        user = User.objects.get(phone_number=phone)
    except User.DoesNotExist:
        # Create new user with generated username from phone
        # Remove 'whatsapp:' prefix and special characters
        clean_phone = phone.replace('whatsapp:', '').replace('+', '').replace('-', '').replace(' ', '')
        username = f"wa_{clean_phone}"  # e.g., wa_1234567890
        
        user = User.objects.create(
            phone_number=phone,
            username=username,
            name=f"WhatsApp User {clean_phone[-4:]}"  # Name with last 4 digits
        )
    
    # Process the message and send response
    try:
        # Determine if this is a tax calculation or AI query
        body_lower = body.lower()
        
        # Check if message contains numbers (indicates calculation request)
        has_numbers = bool(re.search(r'\d', body))
        
        if has_numbers and ('paye' in body_lower or 'salary' in body_lower):
            # Extract amount from message
            amounts = re.findall(r'[₦N]?\s*(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)', body)
            if amounts:
                amount = float(amounts[0].replace(',', ''))
                calc = PAYECalculator()
                result = calc.calculate(amount)
                
                # Format response for WhatsApp
                response = f"📊 PAYE Tax Calculation\n\n"
                response += f"Income: {_format_naira(amount)}\n"
                response += f"Total Tax: {_format_naira(result.tax)}\n\n"
                response += f"💡 Breakdown:\n"
                for band_name, band_tax in result.breakdown.items():
                    response += f"• {band_name}: {_format_naira(band_tax)}\n"
                response += f"\n[VERIFY SOURCE: FIRS Tax Tables 2024]"
                
                # Save calculation
                TaxCalculation.objects.create(
                    user=user,
                    calculation_type='PAYE',
                    input_data={'income': amount},
                    result={'tax': result.tax, 'breakdown': result.breakdown}
                )
            else:
                response = "Please include the income amount. Example: 'Calculate PAYE for ₦100,000'"
                
        elif has_numbers and 'vat' in body_lower:
            # Extract amount from message
            amounts = re.findall(r'[₦N]?\s*(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)', body)
            if amounts:
                amount = float(amounts[0].replace(',', ''))
                calc = VATCalculator()
                result = calc.calculate(amount)
                total = amount + result.vat
                
                # Format response for WhatsApp
                response = f"📊 VAT Calculation\n\n"
                response += f"Amount: {_format_naira(amount)}\n"
                response += f"VAT ({result.rate*100}%): {_format_naira(result.vat)}\n"
                response += f"Total: {_format_naira(total)}\n\n"
                response += f"[VERIFY SOURCE: FIRS VAT Act]"
                
                # Save calculation
                TaxCalculation.objects.create(
                    user=user,
                    calculation_type='VAT',
                    input_data={'amount': amount},
                    result={'vat': result.vat, 'rate': result.rate, 'total': total}
                )
            else:
                response = "Please include the amount. Example: 'VAT on ₦50,000'"
                
        else:
            # AI query
            provider = os.getenv('AI_PROVIDER', 'gemini').lower()
            if provider == 'openai':
                agent = OpenAIAgent()
            else:
                agent = GeminiAgent()
            
            ai_result = agent.respond(body, context={'user_phone': phone})
            response = ai_result.get('reply', 'Sorry, I could not process your request.')
        
        # Save query
        Query.objects.create(user=user, question=body, ai_response=response)
        
        # Return TwiML response
        twiml = f'<?xml version="1.0" encoding="UTF-8"?><Response><Message>{response}</Message></Response>'
        return HttpResponse(twiml, content_type='text/xml')
        
    except Exception as e:
        # Log error and return friendly message
        print(f"Error processing webhook: {e}")
        import traceback
        traceback.print_exc()
        error_msg = "Sorry, I encountered an error. Please try again."
        twiml = f'<?xml version="1.0" encoding="UTF-8"?><Response><Message>{error_msg}</Message></Response>'
        return HttpResponse(twiml, content_type='text/xml')


@csrf_exempt
@require_http_methods(['POST'])
def ai_response(request):
    """Process user query through AI engine and return response.
    
    Selects AI provider based on AI_PROVIDER env var (gemini or openai).
    Returns short, WhatsApp-friendly response with disclaimer.
    """
    try:
        data = json.loads(request.body.decode('utf-8'))
    except Exception:
        return HttpResponseBadRequest(json.dumps({'error': 'invalid json'}), content_type='application/json')

    phone = data.get('user_phone')
    message = data.get('message')
    context = data.get('context', {})
    
    if not phone or not message:
        return HttpResponseBadRequest(json.dumps({'error': 'user_phone and message required'}), content_type='application/json')

    user, _ = User.objects.get_or_create(phone_number=phone)
    
    # Select AI provider from env
    provider = os.getenv('AI_PROVIDER', 'gemini').lower()
    
    if provider == 'openai':
        agent = OpenAIAgent()
    else:
        agent = GeminiAgent()
    
    # Get AI response
    ai_result = agent.respond(message, context=context)
    reply = ai_result.get('reply', 'Sorry, I could not process your request.')
    
    # Persist query and response
    Query.objects.create(user=user, question=message, ai_response=reply)
    
    return JsonResponse({
        'reply': reply,
        'meta': {'sources': ai_result.get('sources', [])}
    })


@csrf_exempt
@require_http_methods(['POST'])
def tax_calculate(request):
    try:
        data = json.loads(request.body.decode('utf-8'))
    except Exception:
        return HttpResponseBadRequest(json.dumps({'error': 'invalid json'}), content_type='application/json')

    phone = data.get('user_phone')
    tax_type = data.get('tax_type')
    income = data.get('income')
    period = data.get('period', 'monthly')

    if not phone or not tax_type or income is None:
        return HttpResponseBadRequest(json.dumps({'error': 'user_phone, tax_type and income required'}), content_type='application/json')

    user, _ = User.objects.get_or_create(phone_number=phone)

    try:
        income_val = float(Decimal(str(income)))
    except Exception:
        return HttpResponseBadRequest(json.dumps({'error': 'invalid income'}), content_type='application/json')

    result = {}
    if tax_type.upper() == 'PAYE':
        calc = PAYECalculator()
        r = calc.calculate(income_val)
        result = {'tax': _format_naira(r.tax), 'breakdown': r.breakdown, 'note': '[VERIFY SOURCE]'}
    elif tax_type.upper() == 'VAT':
        calc = VATCalculator()
        r = calc.calculate(income_val)
        result = {'tax': _format_naira(r.vat), 'rate': r.rate}
    else:
        return HttpResponseBadRequest(json.dumps({'error': 'unsupported tax_type'}), content_type='application/json')

    TaxCalculation.objects.create(user=user, calculation_type=tax_type.upper(), input_data={'income': income_val, 'period': period}, result=result)

    # Response must be JSON and include disclaimer
    result['disclaimer'] = 'This is general guidance and not legal tax advice.'
    return JsonResponse({'tax_type': tax_type.upper(), 'input': {'income': income_val, 'period': period}, 'result': result})


def user_history(request):
    phone = request.GET.get('phone')
    if not phone:
        return HttpResponseBadRequest(json.dumps({'error': 'phone param required'}), content_type='application/json')

    try:
        user = User.objects.get(phone_number=phone)
    except User.DoesNotExist:
        return JsonResponse({'queries': [], 'calculations': []})

    # Get AI queries
    queries = Query.objects.filter(user=user).order_by('-created_at')[:100]
    queries_data = [{'question': q.question, 'ai_response': q.ai_response, 'timestamp': q.created_at.isoformat()} for q in queries]
    
    # Get tax calculations
    calculations = TaxCalculation.objects.filter(user=user).order_by('-created_at')[:100]
    calculations_data = []
    for calc in calculations:
        calculations_data.append({
            'id': calc.id,
            'type': calc.calculation_type,
            'input': calc.input_data,
            'result': calc.result,
            'timestamp': calc.created_at.isoformat()
        })
    
    return JsonResponse({
        'queries': queries_data,
        'calculations': calculations_data
    })

