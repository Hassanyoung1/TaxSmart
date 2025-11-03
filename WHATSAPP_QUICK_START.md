# 🚀 WhatsApp Bot - Quick Reference Card

## Start Everything (2 Commands)

### Terminal 1: Django
```bash
cd ~/TaxSmart/backend
python3 manage.py runserver 8001
```

### Terminal 2: ngrok
```bash
cd ~/TaxSmart
ngrok http 8001
```

## Copy ngrok URL
Look for line in ngrok terminal:
```
Forwarding  https://abc123.ngrok-free.app -> http://localhost:8001
```
**Copy the https URL ⬆️**

## Update Twilio (One Time)
1. Go to: https://console.twilio.com/us1/develop/sms/try-it-out/whatsapp-learn
2. Paste: `https://YOUR-URL.ngrok-free.app/api/v1/whatsapp/webhook`
3. Save

## Join Sandbox (One Time Per Phone)
WhatsApp to: **+1 (415) 523-8886**
```
join <your-code>
```

## Test Messages
```
Calculate PAYE for ₦100000
Calculate VAT for ₦50000
What is PAYE tax?
How much tax on ₦250000?
```

## Quick Scripts

### Setup Check
```bash
./scripts/setup-whatsapp.sh
```

### Test Locally
```bash
./scripts/test-whatsapp.sh
```

## Troubleshooting

### Bot not responding?
```bash
# Check backend
curl http://localhost:8001/api/v1/health

# Check ngrok
curl https://YOUR-URL.ngrok-free.app/api/v1/health
```

### ngrok URL changed?
- **ALWAYS** update Twilio webhook when ngrok restarts
- ngrok free tier gives new URL each restart

### Still stuck?
1. Check Django terminal for errors
2. Check ngrok web UI: http://localhost:4040
3. Check Twilio logs: https://console.twilio.com/us1/monitor/logs/debugger

## Important URLs

- **Twilio Console**: https://console.twilio.com
- **ngrok Dashboard**: http://localhost:4040
- **Backend Health**: http://localhost:8001/api/v1/health
- **WhatsApp Number**: +1 (415) 523-8886

## Production Deployment

### Railway (Easiest)
```bash
npm install -g @railway/cli
railway login
railway init
railway up
```
URL: `https://your-app.railway.app/api/v1/whatsapp/webhook`

### Heroku
```bash
heroku create taxsmart-bot
git push heroku main
```
URL: `https://taxsmart-bot.herokuapp.com/api/v1/whatsapp/webhook`

---
**Remember**: Update Twilio webhook URL whenever you:
- Restart ngrok (free tier)
- Deploy to production
- Change ports
