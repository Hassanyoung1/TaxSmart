# 📱 OTP Implementation Guide

**Current Status**: ⚠️ **MOCK/SIMULATED** - No real SMS sent  
**Date**: October 21, 2025

---

## 🔍 Why You Didn't Receive OTP

The signup and login pages are currently using **simulated OTP** for development/testing purposes. They don't actually send SMS messages to your phone.

### Current Code Behavior:
```typescript
// This is simulated - no real SMS sent!
await new Promise(resolve => setTimeout(resolve, 1500));
console.log('Simulated OTP sent to:', phone);
```

---

## ✅ How to Test Current Implementation

### Option 1: Skip OTP in Development
You can temporarily bypass OTP verification for testing:

1. Enter your phone number in signup/login
2. Click "Continue"
3. On OTP screen, **enter any 6-digit code** (e.g., `123456`)
4. The mock system will accept it and redirect to dashboard

### Option 2: Check Browser Console
Open browser DevTools (F12) → Console tab:
- You'll see: `"Simulated OTP sent to: +234..."`
- Shows the mock OTP flow is working

---

## 🚀 Enable Real SMS/OTP (3 Options)

### Option 1: Twilio SMS (Recommended)
**Best for**: Production-ready, reliable delivery

#### Step 1: Get Twilio Credentials
```bash
# Sign up at https://www.twilio.com
# Get your Account SID, Auth Token, and Phone Number
```

#### Step 2: Install Twilio SDK
```bash
pip install twilio
```

#### Step 3: Add to Django Backend
Create `backend/users/otp.py`:
```python
from twilio.rest import Client
import random
import os

def send_otp(phone_number: str) -> str:
    """Send OTP via Twilio SMS"""
    # Generate 6-digit code
    otp = str(random.randint(100000, 999999))
    
    # Twilio credentials from environment
    account_sid = os.getenv('TWILIO_ACCOUNT_SID')
    auth_token = os.getenv('TWILIO_AUTH_TOKEN')
    twilio_phone = os.getenv('TWILIO_PHONE_NUMBER')
    
    client = Client(account_sid, auth_token)
    
    message = client.messages.create(
        body=f"Your TaxSmart verification code is: {otp}",
        from_=twilio_phone,
        to=phone_number
    )
    
    return otp
```

#### Step 4: Update .env
```bash
TWILIO_ACCOUNT_SID=your_account_sid_here
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_PHONE_NUMBER=+1234567890
```

#### Step 5: Create Django API Endpoint
```python
# backend/users/views.py
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .otp import send_otp
from .models import OTPVerification
from datetime import datetime, timedelta

@csrf_exempt
def request_otp(request):
    """Send OTP to user's phone"""
    phone = request.POST.get('phone')
    
    # Send OTP via Twilio
    otp_code = send_otp(phone)
    
    # Store OTP in database (expires in 10 minutes)
    OTPVerification.objects.create(
        phone_number=phone,
        code=otp_code,
        expires_at=datetime.now() + timedelta(minutes=10)
    )
    
    return JsonResponse({'success': True})

@csrf_exempt
def verify_otp(request):
    """Verify OTP code"""
    phone = request.POST.get('phone')
    code = request.POST.get('code')
    
    try:
        otp = OTPVerification.objects.get(
            phone_number=phone,
            code=code,
            is_used=False,
            expires_at__gt=datetime.now()
        )
        otp.is_used = True
        otp.save()
        return JsonResponse({'valid': True})
    except OTPVerification.DoesNotExist:
        return JsonResponse({'valid': False, 'error': 'Invalid or expired OTP'})
```

#### Step 6: Update Frontend API Client
```typescript
// frontend/src/lib/api.ts
export async function requestOTP(phone: string) {
  return fetchAPI('/auth/request-otp', {
    method: 'POST',
    body: JSON.stringify({ phone }),
  });
}

export async function verifyOTP(phone: string, code: string) {
  return fetchAPI('/auth/verify-otp', {
    method: 'POST',
    body: JSON.stringify({ phone, code }),
  });
}
```

---

### Option 2: Termii SMS (Africa-focused)
**Best for**: Nigerian market, cost-effective

```bash
# Sign up at https://termii.com
# Get API key
```

```python
import requests

def send_otp_termii(phone_number: str) -> str:
    otp = str(random.randint(100000, 999999))
    
    url = "https://api.ng.termii.com/api/sms/send"
    payload = {
        "to": phone_number,
        "from": "TaxSmart",
        "sms": f"Your TaxSmart OTP is: {otp}",
        "type": "plain",
        "channel": "generic",
        "api_key": os.getenv('TERMII_API_KEY')
    }
    
    response = requests.post(url, json=payload)
    return otp
```

---

### Option 3: Africa's Talking
**Best for**: East/West Africa coverage

```bash
pip install africastalking
```

```python
import africastalking

def send_otp_africastalking(phone_number: str) -> str:
    username = os.getenv('AFRICASTALKING_USERNAME')
    api_key = os.getenv('AFRICASTALKING_API_KEY')
    
    africastalking.initialize(username, api_key)
    sms = africastalking.SMS
    
    otp = str(random.randint(100000, 999999))
    message = f"Your TaxSmart verification code is: {otp}"
    
    response = sms.send(message, [phone_number])
    return otp
```

---

## 🗄️ Database Model for OTP Storage

Create `backend/users/models.py`:
```python
from django.db import models

class OTPVerification(models.Model):
    phone_number = models.CharField(max_length=20)
    code = models.CharField(max_length=6)
    is_used = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.phone_number} - {self.code}"
```

Run migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

---

## 🧪 Testing Real OTP

### 1. Twilio Test Mode (FREE)
Twilio provides test credentials that log OTP to console instead of sending SMS:
```bash
# Use test credentials
TWILIO_ACCOUNT_SID=ACtest...
TWILIO_AUTH_TOKEN=test_token
```

### 2. Use Your Own Phone Number
For development, hardcode your number to always receive OTP:
```python
# Only for testing!
if os.getenv('ENVIRONMENT') == 'development':
    phone_number = '+2348012345678'  # Your actual number
```

### 3. Mock SMS Gateway (Console Output)
```python
def send_otp_development(phone_number: str) -> str:
    otp = str(random.randint(100000, 999999))
    print(f"📱 SMS to {phone_number}: Your OTP is {otp}")
    return otp
```

---

## 💰 Cost Comparison

| Provider | Cost per SMS | Coverage | Recommended For |
|----------|-------------|----------|-----------------|
| **Twilio** | $0.0075 - $0.04 | Global | Production, International |
| **Termii** | ₦2 - ₦4 | Nigeria/Africa | Nigeria-focused apps |
| **Africa's Talking** | $0.01 - $0.02 | Africa | Pan-African apps |

---

## 🔒 Security Best Practices

### 1. Rate Limiting
```python
from django.core.cache import cache

def can_request_otp(phone_number: str) -> bool:
    """Allow 1 OTP request per minute"""
    key = f"otp_rate_{phone_number}"
    if cache.get(key):
        return False
    cache.set(key, True, 60)  # 60 seconds
    return True
```

### 2. OTP Expiration
```python
# Expire after 10 minutes
expires_at = datetime.now() + timedelta(minutes=10)
```

### 3. Maximum Attempts
```python
# Allow only 3 wrong attempts
if otp.attempts >= 3:
    return JsonResponse({'error': 'Too many failed attempts. Request new OTP'})
```

### 4. Single-Use OTP
```python
# Mark as used after verification
otp.is_used = True
otp.save()
```

---

## 🎯 Quick Setup for Testing

### Fastest Way (Console Output)
Update `backend/.env`:
```bash
OTP_MODE=development  # Will print OTP to console
```

Then in Django:
```python
if os.getenv('OTP_MODE') == 'development':
    print(f"🔐 OTP for {phone}: {otp}")
    # Don't actually send SMS
else:
    # Send real SMS via Twilio/Termii/etc
    send_otp(phone, otp)
```

---

## 📋 Implementation Checklist

For real OTP functionality, you need:

- [ ] Choose SMS provider (Twilio/Termii/Africa's Talking)
- [ ] Sign up and get API credentials
- [ ] Install required packages (`twilio`, `requests`, etc.)
- [ ] Create OTPVerification model in Django
- [ ] Run database migrations
- [ ] Create `/auth/request-otp` endpoint
- [ ] Create `/auth/verify-otp` endpoint
- [ ] Update frontend to call real endpoints
- [ ] Add rate limiting and security measures
- [ ] Test with your phone number
- [ ] Configure for production

---

## 🚨 Current Workaround

**For now**, when testing signup/login:

1. Enter any phone number
2. Click "Continue"
3. **Enter any 6-digit code** (e.g., `123456`, `000000`, `111111`)
4. The system will accept it and proceed

This lets you test the UI/UX flow while we implement real SMS integration.

---

## 📞 Need Help?

I can help you:
1. Set up Twilio/Termii integration
2. Create the Django OTP endpoints
3. Update frontend to use real OTP
4. Configure rate limiting and security

Just let me know which SMS provider you'd like to use! 🚀

---

**Status**: ⚠️ Mock implementation active  
**Next Step**: Choose SMS provider and I'll implement real OTP  
**Last Updated**: October 21, 2025
