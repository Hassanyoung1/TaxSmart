"""
Authentication views for TaxSmart
Handles user signup, login, and OTP verification
"""
import json
import random
import os
from django.http import JsonResponse, HttpResponseBadRequest
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.core.cache import cache
from users.models import User
from django.db.models import Q
from users.models import User
from django.db.models import Q


def generate_otp():
    """Generate a 6-digit OTP"""
    return str(random.randint(100000, 999999))


@csrf_exempt
@require_http_methods(['POST'])
def signup(request):
    """
    Register a new user
    
    Expected JSON body:
    {
        "name": "John Doe",
        "username": "johndoe",
        "email": "john@example.com",
        "phone": "+2348012345678"
    }
    
    Returns:
    - 200: OTP sent successfully
    - 400: Validation error or duplicate user
    """
    try:
        data = json.loads(request.body)
        name = data.get('name', '').strip()
        username = data.get('username', '').strip()
        email = data.get('email', '').strip()
        phone = data.get('phone', '').strip()
        
        # Validation
        if not phone:
            return JsonResponse({'error': 'Phone number is required'}, status=400)
        
        if not name:
            return JsonResponse({'error': 'Name is required'}, status=400)
        
        # Check for duplicates
        if User.objects.filter(phone_number=phone).exists():
            return JsonResponse({'error': 'Phone number already registered'}, status=400)
        
        if email and User.objects.filter(email=email).exists():
            return JsonResponse({'error': 'Email already registered'}, status=400)
        
        if username and User.objects.filter(username=username).exists():
            return JsonResponse({'error': 'Username already taken'}, status=400)
        
        # Generate OTP
        otp = generate_otp()
        
        # Store OTP in cache for 5 minutes with user data
        cache_key = f'otp_signup_{phone}'
        cache.set(cache_key, {
            'otp': otp,
            'name': name,
            'username': username,
            'email': email,
            'phone': phone
        }, 300)  # 5 minutes
        
        # TODO: Send OTP via SMS using Twilio in production
        # For development, OTP is printed to console only
        # SECURITY: Never expose OTP in API response in production!
        if os.getenv('DEBUG', 'False').lower() in ('1', 'true', 'yes'):
            # Development mode only - print to console
            print(f"📱 OTP for {phone}: {otp}")
            # In dev, include OTP in response for testing
            return JsonResponse({
                'success': True,
                'message': 'OTP generated (check console)',
                'otp': otp,  # REMOVE THIS IN PRODUCTION!
                'phone': phone
            })
        else:
            # Production mode - send via SMS and don't expose OTP
            # send_sms_otp(phone, otp)  # Implement this function
            return JsonResponse({
                'success': True,
                'message': 'OTP sent to your phone',
                'phone': phone
            })
        
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON'}, status=400)
    except Exception as e:
        print(f"Signup error: {str(e)}")
        return JsonResponse({'error': 'Internal server error'}, status=500)


@csrf_exempt
@require_http_methods(['POST'])
def login(request):
    """
    Login existing user - send OTP
    
    Expected JSON body:
    {
        "identifier": "username or email or phone"
    }
    
    Returns:
    - 200: OTP sent successfully
    - 404: User not found
    - 400: Validation error
    """
    try:
        data = json.loads(request.body)
        identifier = data.get('identifier', '').strip()
        
        if not identifier:
            return JsonResponse({'error': 'Username, email, or phone is required'}, status=400)
        
        # Find user by username, email, or phone
        user = None
        try:
            user = User.objects.get(
                Q(phone_number=identifier) |
                Q(email=identifier) |
                Q(username=identifier)
            )
        except User.DoesNotExist:
            return JsonResponse({'error': 'User not found. Please sign up first.'}, status=404)
        except User.MultipleObjectsReturned:
            # This shouldn't happen due to unique constraints, but handle it
            return JsonResponse({'error': 'Multiple accounts found. Please contact support.'}, status=400)
        
        # Generate OTP
        otp = generate_otp()
        
        # Store OTP in cache for 5 minutes
        cache_key = f'otp_login_{user.phone_number}'
        cache.set(cache_key, {
            'otp': otp,
            'user_id': user.id,
            'phone': user.phone_number
        }, 300)  # 5 minutes
        
        # In production, send OTP via SMS
        print(f"📱 OTP for {user.phone_number}: {otp}")
        
        return JsonResponse({
            'success': True,
            'message': 'OTP sent successfully',
            'otp': otp,  # Remove this in production!
            'phone': user.phone_number,
            'identifier_type': 'phone' if identifier == user.phone_number else 'email' if identifier == user.email else 'username'
        })
        
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON'}, status=400)
    except Exception as e:
        print(f"Login error: {str(e)}")
        return JsonResponse({'error': 'Internal server error'}, status=500)


@csrf_exempt
@require_http_methods(['POST'])
def verify_otp(request):
    """
    Verify OTP for signup or login
    
    Expected JSON body:
    {
        "phone": "+2348012345678",
        "otp": "123456",
        "type": "signup" or "login"
    }
    
    Returns:
    - 200: OTP verified, user authenticated
    - 400: Invalid OTP or expired
    """
    try:
        data = json.loads(request.body)
        phone = data.get('phone', '').strip()
        otp = data.get('otp', '').strip()
        auth_type = data.get('type', 'login').strip()
        
        if not phone or not otp:
            return JsonResponse({'error': 'Phone and OTP are required'}, status=400)
        
        # Get OTP from cache
        cache_key = f'otp_{auth_type}_{phone}'
        cached_data = cache.get(cache_key)
        
        if not cached_data:
            return JsonResponse({'error': 'OTP expired or invalid. Please request a new one.'}, status=400)
        
        # Verify OTP
        if cached_data['otp'] != otp:
            return JsonResponse({'error': 'Invalid OTP. Please try again.'}, status=400)
        
        # OTP is valid
        user = None
        
        if auth_type == 'signup':
            # Create new user
            user = User.objects.create(
                phone_number=cached_data['phone'],
                name=cached_data['name'],
                username=cached_data.get('username') or None,
                email=cached_data.get('email') or None
            )
        else:
            # Get existing user
            user = User.objects.get(id=cached_data['user_id'])
        
        # Clear OTP from cache
        cache.delete(cache_key)
        
        # Return user data
        return JsonResponse({
            'success': True,
            'message': 'Authentication successful',
            'user': {
                'id': user.id,
                'name': user.name,
                'username': user.username,
                'email': user.email,
                'phone': user.phone_number
            }
        })
        
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON'}, status=400)
    except User.DoesNotExist:
        return JsonResponse({'error': 'User not found'}, status=404)
    except Exception as e:
        print(f"OTP verification error: {str(e)}")
        return JsonResponse({'error': 'Internal server error'}, status=500)
