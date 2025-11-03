# 📱 Twilio WhatsApp Setup for TaxSmart

## ✅ What You Already Have

From your Twilio Console screenshot, I can see:

- **Account SID**:  ✅
- **Twilio WhatsApp Number*: ✅
- **Content Template**: Appointment Reminders template available ✅

---

## 🔑 Step 1: Get Your Auth Token

1. In your Twilio Console (console.twilio.com)
2. Look for the **Auth Token** field (currently shows `[AuthToken]`)
3. Click the **"Show"** button or eye icon
4. Copy the full token (should be ~32 characters)
5. Update your `.env` file:

```bash
TWILIO_AUTH_TOKEN=paste_your_auth_token_here
```

---

## 📞 Step 2: Join the WhatsApp Sandbox (For Testing)

**On Your Phone:**

1. Open WhatsApp on your phone
2. Add contact: **+1 (415) 523-8886**
3. Send this message: **`join <your-code>`**
   - Your join code is shown in the Twilio Console under "Sandbox Settings"
   - Example: `join happy-window` or `join blue-cat`

You should get a confirmation message like:
```
✅ Joined TaxSmart sandbox!
Reply "start" to begin chatting.
```

---

## 🌐 Step 3: Configure Webhook URL

Once you deploy TaxSmart to production (Render/Railway), configure the webhook:

### In Twilio Console:

1. Go to **Messaging** → **Settings** → **WhatsApp Sandbox Settings**
2. Under **"When a message comes in"**:
   - **URL**: `https://your-app.onrender.com/api/v1/webhook/whatsapp`
   - **HTTP Method**: `POST`
3. Click **Save**

### For Local Testing (Using ngrok):

```bash
# Install ngrok
curl -s https://ngrok-agent.s3.amazonaws.com/ngrok.asc | \
  sudo tee /etc/apt/trusted.gpg.d/ngrok.asc >/dev/null && \
  echo "deb https://ngrok-agent.s3.amazonaws.com buster main" | \
  sudo tee /etc/apt/sources.list.d/ngrok.list && \
  sudo apt update && sudo apt install ngrok

# Expose local server
ngrok http 8000

# Copy the HTTPS URL (e.g., https://abc123.ngrok.io)
# Then set webhook in Twilio to: https://abc123.ngrok.io/api/v1/webhook/whatsapp
```

---

## 🧪 Step 4: Test the Integration

### Send a Test Message from WhatsApp:

1. Open WhatsApp on your phone
2. Send message to **+1 (415) 523-8886**:
   ```
   Calculate my PAYE tax for ₦250,000 monthly salary
   ```

3. TaxSmart should respond with:
   ```
   📊 PAYE Tax Calculation
   
   Income: ₦250,000.00
   Total Tax: ₦39,500.00
   
   💡 Breakdown:
   • First ₦30,000 @ 7%: ₦2,100
   • Next ₦30,000 @ 11%: ₦3,300
   • Next ₦50,000 @ 15%: ₦7,500
   • Remaining ₦140,000 @ 19%: ₦26,600
   
   [VERIFY SOURCE: FIRS Tax Tables 2024]
   ```

---

## 🔧 Current Configuration in .env

Your `.env` file now has:

```bash
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=YOUR_AUTH_TOKEN_HERE_REVEAL_IN_TWILIO_CONSOLE
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
```

**Action Required:**
- [ ] Get Auth Token from Twilio Console
- [ ] Update `TWILIO_AUTH_TOKEN` in `.env`
- [ ] Get Gemini API key for AI responses
- [ ] Join WhatsApp Sandbox from your phone

---

## 📋 Using Content Templates (Optional)

I see you have the **"Appointment Reminders"** template in your screenshot. TaxSmart can use this for scheduled tax deadline reminders:

```python
# Example: Send tax deadline reminder
message = client.messages.create(
    from_='whatsapp:+14155238886',
    content_sid='HXb5bp2575e6e4ff6129ad7C8fe1f983e',
    content_variables='{"1":"12/1","2":"3pm"}',  # Date and time
    to='whatsapp:+2347061280095'
)
```

This sends: *"Your appointment is coming up on 12/1 at 3pm. If you need to change it, please reply back and let us know."*

---

## 🚀 Going to Production

### Twilio WhatsApp Sandbox Limitations:

- ⏰ 24-hour session window (user must message first)
- 👥 Limited to ~5 test phone numbers
- 📝 Pre-approved templates only for business-initiated messages
- 🚫 Cannot use custom "From" number

### To Use WhatsApp in Production:

1. **Apply for WhatsApp Business Account**:
   - Go to Twilio Console → Messaging → WhatsApp Senders
   - Click "Request Access"
   - Submit business verification docs

2. **Get Approved (1-2 weeks)**:
   - Business name verification
   - Facebook Business Manager setup
   - WhatsApp Business Profile

3. **Create Message Templates**:
   - Submit templates for approval (tax reminders, calculations, etc.)
   - Wait for Meta approval (~24-48 hours)

4. **Go Live**:
   - Use approved templates
   - No sandbox restrictions
   - Unlimited users

---

## 🧪 Quick Test Command

Once you have your Auth Token, test the Twilio integration:

```bash
cd /home/hassanyoung1/TaxSmart/backend
python3 << 'EOF'
import os
from dotenv import load_dotenv

load_dotenv()

# Test credentials
print(f"✅ Account SID: {os.getenv('TWILIO_ACCOUNT_SID')}")
print(f"✅ Auth Token: {'*' * 20}{os.getenv('TWILIO_AUTH_TOKEN', '')[-4:]}")
print(f"✅ WhatsApp From: {os.getenv('TWILIO_WHATSAPP_FROM')}")

# If you want to send a test message:
# from twilio.rest import Client
# client = Client(os.getenv('TWILIO_ACCOUNT_SID'), os.getenv('TWILIO_AUTH_TOKEN'))
# message = client.messages.create(
#     from_='whatsapp:+14155238886',
#     body='🎉 TaxSmart is now connected!',
#     to='whatsapp:+YOUR_PHONE_NUMBER'
# )
# print(f"✅ Message sent: {message.sid}")
EOF
```

---

## 💰 Costs & Free Tier

### Twilio Pricing:

- **Free Trial**: $15 credit (good for ~500 WhatsApp messages)
- **WhatsApp Sandbox**: Free for development
- **Production WhatsApp**:
  - Business-initiated: ~$0.005/message (₦4)
  - User-initiated: ~$0.01/message (₦8)
  - Rates vary by country

### Optimization Tips:

- Respond within 24 hours to avoid template costs
- Use session context to avoid re-authentication
- Cache AI responses for common questions
- Batch notifications using templates

---

## 🆘 Troubleshooting

### "Authentication Error"
- Double-check Account SID and Auth Token (no extra spaces)
- Ensure Auth Token is revealed and copied fully

### "Message not received"
- Verify you joined the sandbox with the correct code
- Check Twilio logs in Console → Monitor → Logs → Messages
- Ensure phone number format: `whatsapp:+234...` (country code)

### "Webhook not working"
- Verify webhook URL is HTTPS (HTTP won't work)
- Check server is publicly accessible
- Review TaxSmart logs: `tail -f nohup.out`
- Test webhook manually with curl (see QUICK_TEST_COMMANDS.sh)

### "Content Template errors"
- Sandbox only allows pre-approved templates
- For custom messages, wait for user to message first
- In production, submit custom templates for approval

---

## 📚 Additional Resources

- **Twilio WhatsApp Quickstart**: https://www.twilio.com/docs/whatsapp/quickstart/python
- **WhatsApp Sandbox**: https://www.twilio.com/docs/whatsapp/sandbox
- **Message Templates**: https://www.twilio.com/docs/whatsapp/tutorial/send-whatsapp-notification-messages-templates
- **Pricing**: https://www.twilio.com/en-us/messaging/pricing/whatsapp

---

**Next Steps:**
1. ✅ Get Auth Token from Twilio Console
2. ✅ Update `.env` file
3. ✅ Get Gemini API key (see ENV_SETUP_GUIDE.md)
4. ✅ Join sandbox on your phone
5. ✅ Send test message to TaxSmart
6. ✅ Deploy to Render/Railway (see DEPLOYMENT.md)

**Status**: Ready for testing once Auth Token and AI API key are configured! 🚀
