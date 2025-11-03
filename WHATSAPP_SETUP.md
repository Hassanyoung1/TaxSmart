# WhatsApp Bot Setup Guide - Make It Work Seamlessly

This guide will help you set up and test your WhatsApp bot so users can interact with TaxSmart via WhatsApp at **+1 (415) 523-8886**.

## Prerequisites ✅

- [x] Django backend running (port 8001)
- [x] Twilio account with WhatsApp sandbox
- [x] ngrok installed (`/usr/local/bin/ngrok`)
- [x] Gemini AI API key configured

## Quick Start (5 Minutes)

### Step 1: Start Django Backend

```bash
cd backend
python3 manage.py runserver 8001
```

Keep this terminal open.

### Step 2: Start ngrok Tunnel

Open a NEW terminal:

```bash
cd ~/TaxSmart
ngrok http 8001
```

You'll see output like:
```
Forwarding  https://abc123.ngrok-free.app -> http://localhost:8001
```

**Copy the https URL** (e.g., `https://abc123.ngrok-free.app`)

### Step 3: Update Twilio Webhook

1. Go to: https://console.twilio.com/us1/develop/sms/try-it-out/whatsapp-learn
2. Under "Sandbox Configuration"
3. Set **"When a message comes in"** to:
   ```
   https://YOUR-NGROK-URL.ngrok-free.app/api/v1/whatsapp/webhook
   ```
   Example: `https://abc123.ngrok-free.app/api/v1/whatsapp/webhook`
4. Method: **POST**
5. Click **Save**

### Step 4: Join WhatsApp Sandbox

1. Open WhatsApp on your phone
2. Send a message to: **+1 (415) 523-8886**
3. Message: `join <your-sandbox-code>`
   - Find your code at: https://console.twilio.com/us1/develop/sms/try-it-out/whatsapp-learn
   - Example: `join yellow-mountain-3456`
4. You'll receive a confirmation message

### Step 5: Test the Bot! 🎉

Send any of these messages to **+1 (415) 523-8886**:

```
Calculate PAYE for ₦100000
What is VAT in Nigeria?
Calculate VAT for ₦50000
How much tax on ₦250000?
What are tax reliefs?
```

## Troubleshooting

### Bot Not Responding?

**Check 1: Backend Running**
```bash
curl http://localhost:8001/api/v1/health
# Should return: {"status":"healthy"}
```

**Check 2: ngrok Working**
```bash
curl https://YOUR-NGROK-URL.ngrok-free.app/api/v1/health
# Should return: {"status":"healthy"}
```

**Check 3: Django Logs**
Look at your Django terminal - you should see:
```
POST /api/v1/whatsapp/webhook HTTP/1.1" 200
```

**Check 4: Twilio Webhook Logs**
1. Go to: https://console.twilio.com/us1/monitor/logs/debugger
2. Look for recent webhook calls
3. Check for errors (400, 500, etc.)

### Common Issues

#### Issue: "This site can't be reached"
**Solution**: ngrok tunnel expired or stopped
- Restart ngrok: `ngrok http 8001`
- Update Twilio webhook with new URL

#### Issue: Bot responds with "Sorry, I encountered an issue"
**Solution**: Check Django logs for errors
- Look for Python tracebacks
- Verify Gemini API key is valid
- Check internet connection

#### Issue: Bot doesn't respond at all
**Solution**: 
1. Verify you joined the sandbox (`join <code>`)
2. Check Twilio webhook URL is correct
3. Ensure Django is running on port 8001
4. Check ngrok is forwarding to 8001

## Production Deployment

For production (not using ngrok):

### Option 1: Railway.app (Recommended)

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

Your webhook URL will be: `https://your-app.railway.app/api/v1/whatsapp/webhook`

### Option 2: Heroku

```bash
# Install Heroku CLI
curl https://cli-assets.heroku.com/install.sh | sh

# Create app and deploy
heroku create taxsmart-bot
git push heroku main
```

Your webhook URL will be: `https://taxsmart-bot.herokuapp.com/api/v1/whatsapp/webhook`

### Option 3: Your Own Server

Deploy Django to your server (VPS, AWS EC2, etc.):
```bash
# Example with gunicorn
gunicorn taxsmart.wsgi:application --bind 0.0.0.0:8000
```

Use your domain: `https://yourdomain.com/api/v1/whatsapp/webhook`

## Testing Commands

### PAYE Calculations:
```
Calculate PAYE for ₦100000
Calculate PAYE for 100000
PAYE 250000
Tax on ₦500000
```

### VAT Calculations:
```
Calculate VAT for ₦50000
VAT 50000
VAT on 100000
```

### AI Questions:
```
What is PAYE tax?
Explain VAT in Nigeria
How do tax bands work?
What are tax reliefs?
Tell me about CIT
```

## Monitoring

### View All Incoming Messages
Check Django logs:
```bash
tail -f backend/logs/django.log  # if you have logging configured
# OR watch the terminal where Django is running
```

### Test Webhook Manually
```bash
curl -X POST http://localhost:8001/api/v1/whatsapp/webhook \
  -d "From=whatsapp:+2348012345678" \
  -d "Body=Calculate PAYE for 100000"
```

## Security (Production)

1. **Enable Webhook Signature Validation**
   - Uncomment signature validation in `views.py`
   - Set `WHATSAPP_WEBHOOK_SECRET` in `.env`

2. **Use HTTPS**
   - Always use https URLs (ngrok provides this)
   - Never use http in production

3. **Rate Limiting**
   - Add rate limiting to prevent abuse
   - Use Django Ratelimit or similar

4. **Environment Variables**
   - Never commit `.env` to git
   - Use secure secret management in production

## Support

- Twilio Console: https://console.twilio.com
- Twilio WhatsApp Docs: https://www.twilio.com/docs/whatsapp
- ngrok Dashboard: https://dashboard.ngrok.com

## Current Configuration

Your bot is configured with:
- **Phone**: +1 (415) 523-8886
- **Twilio SID**: ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
- **AI Provider**: Gemini (gemini-2.5-flash)
- **Backend Port**: 8001
- **Webhook**: `/api/v1/whatsapp/webhook`

## Next Steps

1. ✅ Start Django backend
2. ✅ Start ngrok tunnel  
3. ✅ Update Twilio webhook
4. ✅ Join sandbox
5. ✅ Test with "Calculate PAYE for ₦100000"
6. 🚀 Share with users!

---

**Made with ❤️ by TaxSmart**
