#!/usr/bin/env python3
"""
Test Twilio WhatsApp Integration for TaxSmart
Sends a test message to verify WhatsApp connectivity
"""

from twilio.rest import Client
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def send_test_message():
    """Send a test WhatsApp message using Twilio"""
    
    # Get credentials from .env
    account_sid = os.getenv('TWILIO_ACCOUNT_SID')
    auth_token = os.getenv('TWILIO_AUTH_TOKEN')
    from_number = os.getenv('TWILIO_WHATSAPP_FROM', 'whatsapp:+14155238886')
    
    # Test phone number (replace with your WhatsApp number)
    to_number = 'whatsapp:+2347061280095'
    
    print('📱 TaxSmart WhatsApp Test')
    print('=' * 50)
    print(f'From: {from_number}')
    print(f'To: {to_number}')
    print()
    
    try:
        # Create Twilio client
        client = Client(account_sid, auth_token)
        
        # Send test message
        message = client.messages.create(
            from_=from_number,
            body='🎉 Hello from TaxSmart!\n\nYour AI-powered Nigerian tax assistant is now connected via WhatsApp.\n\nTry asking:\n• "Calculate my PAYE tax for ₦250,000"\n• "What is VAT on ₦1,000,000?"\n• "How much tax for ₦500k salary?"',
            to=to_number
        )
        
        print(f'✅ Message sent successfully!')
        print(f'📧 Message SID: {message.sid}')
        print(f'📊 Status: {message.status}')
        print()
        print('Check your WhatsApp now! 📱')
        
    except Exception as e:
        print(f'❌ Error sending message: {e}')
        print()
        print('Troubleshooting tips:')
        print('1. Make sure you joined the Twilio sandbox')
        print('2. Send "join <your-code>" to +1 (415) 523-8886')
        print('3. Verify credentials in .env file')

def send_template_message():
    """Send a message using Twilio content template"""
    
    account_sid = os.getenv('TWILIO_ACCOUNT_SID')
    auth_token = os.getenv('TWILIO_AUTH_TOKEN')
    
    client = Client(account_sid, auth_token)
    
    try:
        message = client.messages.create(
            from_='whatsapp:+14155238886',
            content_sid='HXb5b62575e6e4ff6129ad7c8efe1f983e',
            content_variables='{"1":"12/31","2":"11:59pm"}',
            to='whatsapp:+2347061280095'
        )
        
        print(f'✅ Template message sent!')
        print(f'📧 Message SID: {message.sid}')
        
    except Exception as e:
        print(f'❌ Error: {e}')

if __name__ == '__main__':
    import sys
    
    print()
    print('╔══════════════════════════════════════════════════╗')
    print('║     TaxSmart WhatsApp Integration Test          ║')
    print('╚══════════════════════════════════════════════════╝')
    print()
    
    if len(sys.argv) > 1 and sys.argv[1] == '--template':
        send_template_message()
    else:
        send_test_message()
    
    print()
    print('📚 Next steps:')
    print('1. Reply to the message on WhatsApp')
    print('2. Start the Django server: python3 manage.py runserver')
    print('3. Configure webhook URL in Twilio Console')
    print('4. Test tax calculations via WhatsApp!')
    print()
