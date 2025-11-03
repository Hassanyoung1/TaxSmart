# 🚀 WhatsApp Testing - Live Setup Guide

**Generated**: October 20, 2025  
**Status**: ✅ Ready to Configure Webhook

---

## ✅ Current Status

### Server Setup
- ✅ Django server: Running on port 8000
- ✅ ngrok tunnel: **ACTIVE**
- ✅ Public URL: `https://22cc2c2e95e8.ngrok-free.app`
- ✅ Webhook endpoint: `https://22cc2c2e95e8.ngrok-free.app/api/v1/webhook/whatsapp`

---

## 📱 Step-by-Step: Configure Twilio Webhook

### Step 1: Go to Twilio Console

Open this URL in your browser:
```
https://console.twilio.com/us1/develop/sms/try-it-out/whatsapp-learn
```

Or navigate manually:
1. Go to https://console.twilio.com/
2. Click **Messaging** in left sidebar
3. Click **Try it out** → **Send a WhatsApp message**

---

### Step 2: Configure the Webhook

Scroll down to **"Sandbox Configuration"** section:

1. Find **"When a message comes in"** field
2. **URL**: Paste this EXACT URL:
   ```
   https://22cc2c2e95e8.ngrok-free.app/api/v1/webhook/whatsapp
   ```

3. **HTTP Method**: Select **POST** (not GET!)

4. Click **Save** button at the bottom

---

### Step 3: Test the Integration!

#### From Your Phone:

1. Open WhatsApp
2. Send message to: **+1 (415) 523-8886**
3. Type one of these test messages:

**Test 1: Tax Calculation**
```
Calculate my PAYE tax for ₦100,000
```

**Test 2: AI Question**
```
What is VAT in Nigeria?
```

**Test 3: Business Query**
```
How do I register for VAT?
```

**Test 4: Simple Calculation**
```
VAT on ₦50,000
```

#### Expected Response Time:
- Tax calculations: < 1 second
- AI queries: 2-5 seconds

---

## 🔍 Monitor Incoming Requests

### Terminal Commands to Watch Activity:

**Watch Django logs:**
```bash
tail -f /home/hassanyoung1/TaxSmart/backend/nohup.out
```

**Watch ngrok traffic:**
```bash
# Open in browser: http://localhost:4040
# Shows all incoming webhook requests in real-time
```

**Test webhook manually:**
```bash
curl -X POST https://22cc2c2e95e8.ngrok-free.app/api/v1/webhook/whatsapp \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "From=whatsapp:+2347061280095" \
  -d "Body=Test message"
```

---

## 🎯 Example Conversations

### Conversation 1: PAYE Calculation
```
You: Calculate PAYE for ₦250,000 monthly

TaxSmart: 📊 PAYE Tax Calculation

Income: ₦250,000.00
Total Tax: ₦39,500.00

💡 Breakdown:
• First ₦30,000 @ 7%: ₦2,100
• Next ₦30,000 @ 11%: ₦3,300
• Next ₦50,000 @ 15%: ₦7,500
• Remaining ₦140,000 @ 19%: ₦26,600

[VERIFY SOURCE: FIRS Tax Tables 2024]
```

### Conversation 2: VAT Query
```
You: What is VAT in Nigeria?

TaxSmart: VAT (Value Added Tax) is a consumption tax 
levied on most goods and services supplied in Nigeria. 
Businesses registered for VAT collect it from consumers 
and remit it to the Federal Inland Revenue Service (FIRS). 
The current standard VAT rate in Nigeria is 7.5%.

This is general guidance and not legal tax advice.
```

### Conversation 3: Quick Calculation
```
You: VAT on ₦1,000,000

TaxSmart: 📊 VAT Calculation

Amount: ₦1,000,000.00
VAT (7.5%): ₦75,000.00
Total: ₦1,075,000.00

[VERIFY SOURCE: FIRS VAT Guidelines]
```

---

## 🆘 Troubleshooting

### "No response from bot"

**Check 1: Is ngrok running?**
```bash
curl -s http://localhost:4040/api/tunnels | grep public_url
```
Should show: `https://22cc2c2e95e8.ngrok-free.app`

**Check 2: Is Django server running?**
```bash
curl -s http://localhost:8000/api/v1/health
```
Should return: `{"status": "healthy"}`

**Check 3: Is webhook configured?**
- Go to Twilio Console
- Verify webhook URL matches exactly
- Method must be POST, not GET

**Check 4: View logs**
```bash
# Django logs
tail -20 /home/hassanyoung1/TaxSmart/backend/nohup.out

# ngrok web interface
# Open: http://localhost:4040
```

---

### "Invalid signature" error

This means webhook signature validation is failing. For testing, you can temporarily disable it:

**Option 1: Use valid signature (recommended)**
- Twilio automatically signs requests
- Should work if webhook URL is correct

**Option 2: Debug mode (not recommended)**
- Check the signature validation in `backend/taxbot/utils.py`

---

### ngrok session expired

If you get "Session Expired" message:

1. **Restart ngrok:**
   ```bash
   pkill ngrok
   ngrok http 8000
   ```

2. **Get new URL:**
   ```bash
   curl -s http://localhost:4040/api/tunnels | python3 -c "import sys, json; data = json.load(sys.stdin); print(data['tunnels'][0]['public_url'])"
   ```

3. **Update Twilio webhook** with new URL

---

### "Rate limit exceeded"

If you see this, wait 1 minute. Rate limit is 60 requests per minute.

---

## 📊 Monitoring Dashboard

### ngrok Web Interface

Open in browser: **http://localhost:4040**

Features:
- ✅ See all incoming requests
- ✅ Request/response bodies
- ✅ Response times
- ✅ Status codes
- ✅ Replay requests

### Django Admin (Optional)

```bash
# Create superuser
cd /home/hassanyoung1/TaxSmart/backend
python3 manage.py createsuperuser

# Access at: http://localhost:8000/admin
# View users, queries, calculations
```

---

## 🎉 Success Indicators

You'll know it's working when:

1. ✅ You send a WhatsApp message
2. ✅ ngrok dashboard shows POST request to `/api/v1/webhook/whatsapp`
3. ✅ Django logs show "Processing webhook from +234..."
4. ✅ TaxSmart replies within 5 seconds
5. ✅ Response includes tax calculation or AI answer

---

## 🔄 Restart Commands

If something goes wrong:

```bash
# Stop everything
pkill -f "python3.*runserver"
pkill ngrok

# Restart Django
cd /home/hassanyoung1/TaxSmart/backend
nohup python3 manage.py runserver 8000 > nohup.out 2>&1 &

# Restart ngrok
nohup ngrok http 8000 > ngrok.log 2>&1 &

# Get new ngrok URL
sleep 3
curl -s http://localhost:4040/api/tunnels | python3 -c "import sys, json; data = json.load(sys.stdin); print('New URL:', data['tunnels'][0]['public_url'])"

# Update Twilio webhook with new URL!
```

---

## 📝 Quick Reference

| What | Where | Value |
|------|-------|-------|
| ngrok URL | Browser | https://22cc2c2e95e8.ngrok-free.app |
| Webhook URL | Twilio | https://22cc2c2e95e8.ngrok-free.app/api/v1/webhook/whatsapp |
| WhatsApp Number | Phone | +1 (415) 523-8886 |
| ngrok Dashboard | Browser | http://localhost:4040 |
| Django Health | Browser | http://localhost:8000/api/v1/health |
| Django Admin | Browser | http://localhost:8000/admin |

---

## 🚀 Ready to Test!

**Your webhook URL is:**
```
https://22cc2c2e95e8.ngrok-free.app/api/v1/webhook/whatsapp
```

**Next steps:**
1. ✅ Copy webhook URL above
2. ✅ Go to Twilio Console: https://console.twilio.com/us1/develop/sms/try-it-out/whatsapp-learn
3. ✅ Paste URL in "When a message comes in"
4. ✅ Click Save
5. ✅ Send WhatsApp message to +1 (415) 523-8886
6. ✅ Enjoy your AI-powered tax assistant! 🎉

---

**Status**: ⏳ Waiting for Twilio webhook configuration  
**Once configured**: 🚀 FULLY OPERATIONAL!
