# 🔗 Current WhatsApp Webhook URL

**Last Updated:** November 2, 2025 - 8:55 PM

## Your Active Webhook URL:
```
https://7001583b35c0.ngrok-free.app/api/v1/whatsapp/webhook
```

## Quick Setup:

1. **Go to Twilio Console:**
   https://console.twilio.com/us1/develop/sms/try-it-out/whatsapp-learn

2. **Update Webhook:**
   - Find "Sandbox Configuration"
   - Set "When a message comes in" to:
     ```
     https://7001583b35c0.ngrok-free.app/api/v1/whatsapp/webhook
     ```
   - Method: **POST**
   - Click **Save**

3. **Test on WhatsApp:**
   - Send message to: **+1 (415) 523-8886**
   - First message: `join <your-sandbox-keyword>`
   - Then try: `Calculate PAYE for ₦100000`

## Status Check:
- ✅ Backend running on port 8001
- ✅ ngrok tunnel active
- ✅ Webhook URL ready

## Important Notes:

⚠️ **This URL changes when ngrok restarts!**

After restarting ngrok, run:
```bash
./scripts/fix-whatsapp.sh
```

Or manually get new URL:
```bash
curl -s http://localhost:4040/api/tunnels | python3 -c "import sys, json; data=json.load(sys.stdin); print(data['tunnels'][0]['public_url'])"
```

## If WhatsApp Stops Working:

1. Check if ngrok is running: `pgrep ngrok`
2. Check if backend is running: `pgrep -f "runserver 8001"`
3. Run fix script: `./scripts/fix-whatsapp.sh`
4. Update Twilio with new webhook URL

## Test Messages:

Try these on WhatsApp (+1 415-523-8886):

```
Calculate PAYE for ₦100000
Calculate VAT for ₦50000
What is PAYE tax?
How do I calculate tax?
```

---

**Keep this file updated whenever ngrok restarts!**
