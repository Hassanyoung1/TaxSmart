# 🔐 How to Get Environment Variables for TaxSmart

This guide shows you exactly how to obtain each value needed for your `.env` file.

---

## 📋 Quick Reference

Your `.env` file needs these values:

```bash
DJANGO_SECRET_KEY=<generate-this>
DEBUG=True                              # False for production
DATABASE_URL=<postgres-url>             # Optional for local dev
TWILIO_ACCOUNT_SID=<from-twilio>
TWILIO_AUTH_TOKEN=<from-twilio>
WHATSAPP_WEBHOOK_SECRET=<generate-this>
AI_PROVIDER=gemini                      # or 'openai'
AI_API_KEY=<from-google-or-openai>
REDIS_URL=redis://localhost:6379/0     # Optional
ALLOW_HOSTS=localhost,127.0.0.1
```

---

## 1️⃣ DJANGO_SECRET_KEY

### What it is:
A secret key used by Django for cryptographic signing (sessions, cookies, CSRF protection).

### How to get it:

**Option A: Generate with Django (Recommended)**
```bash
cd /home/hassanyoung1/TaxSmart/backend
python3 -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

**Option B: Generate with Python secrets**
```bash
python3 -c "import secrets; print(secrets.token_urlsafe(50))"
```

**Option C: Use online generator**
- Visit: https://djecrety.ir/
- Click "Generate" button
- Copy the generated key

**Example output:**
```
django-insecure-y8k#m=3p_t9$v!h@5n&w2z^6e4x+q7r*j1s0u-c%a^d&f!g
```

⚠️ **Important**: 
- Never share this key
- Use different keys for dev/staging/production
- Keep it in `.env` (never commit to git)

---

## 2️⃣ DATABASE_URL (Optional for Local Dev)

### What it is:
PostgreSQL connection string. **Not required for local development** (uses SQLite by default).

### How to get it:

**For Local Development:**
```bash
# Leave empty or don't set it - SQLite will be used automatically
DATABASE_URL=
```

**For Production (Render):**
1. Go to https://render.com
2. Create a new PostgreSQL database
3. Copy the "Internal Database URL"
4. Format: `postgres://username:password@hostname:port/dbname`

**For Production (Railway):**
1. Go to https://railway.app
2. Add PostgreSQL service to your project
3. Railway auto-generates `DATABASE_URL` variable
4. Copy from Variables tab

**For Production (Heroku):**
1. Go to your Heroku app dashboard
2. Resources tab → Add Heroku Postgres
3. Settings tab → Config Vars → Copy `DATABASE_URL`

**Example:**
```
postgresql://taxsmart_user:password123@dpg-abc123.oregon-postgres.render.com/taxsmart_db
```

---

## 3️⃣ TWILIO_ACCOUNT_SID & TWILIO_AUTH_TOKEN

### What they are:
Credentials to send/receive WhatsApp messages via Twilio.

### How to get them:

**Step 1: Create Twilio Account**
1. Go to https://www.twilio.com/try-twilio
2. Sign up for free account
3. Verify your email and phone number

**Step 2: Get Credentials**
1. Log in to Twilio Console: https://console.twilio.com/
2. You'll see your dashboard with:
   - **Account SID**: Starts with `AC...`
   - **Auth Token**: Click "show" to reveal

**Step 3: Set Up WhatsApp (Sandbox for Testing)**
1. In Twilio Console, go to **Messaging** → **Try it out** → **Send a WhatsApp message**
2. Follow instructions to join sandbox:
   - Send WhatsApp message to Twilio number
   - Send the code shown (e.g., "join <your-code>")
3. Configure webhook URL (after deployment):
   - Webhook URL: `https://yourdomain.com/api/v1/webhook/whatsapp`
   - HTTP Method: POST

**Example values:**
```bash
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here_32_chars
```

**Free Tier Limitations:**
- Twilio gives $15 credit for testing
- WhatsApp sandbox for development
- For production, need approved WhatsApp Business Account

**Alternative: Meta WhatsApp Business API**
- More complex setup
- Free but requires business verification
- Guide: https://developers.facebook.com/docs/whatsapp/cloud-api/get-started

---

## 4️⃣ WHATSAPP_WEBHOOK_SECRET

### What it is:
A secret string used to validate incoming webhook requests (security).

### How to get it:

**Generate a random secret:**
```bash
python3 -c "import secrets; print(secrets.token_urlsafe(32))"
```

**Or use this command:**
```bash
openssl rand -hex 32
```

**Example:**
```
WHATSAPP_WEBHOOK_SECRET=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
```

⚠️ **Important**: 
- Use a strong random string
- Keep it secret
- Use same value when configuring webhook in Twilio/Meta

---

## 5️⃣ AI_API_KEY (Google Gemini)

### What it is:
API key to access Google's Gemini AI for generating responses.

### How to get it:

**Step 1: Go to Google AI Studio**
- Visit: https://makersuite.google.com/app/apikey
- Or: https://aistudio.google.com/app/apikey

**Step 2: Sign in with Google Account**
- Use your personal or work Google account

**Step 3: Create API Key**
1. Click **"Get API Key"** or **"Create API Key"**
2. Select project or create new one
3. Click **"Create API key in new project"**
4. Copy the generated key (starts with `AIza...`)

**Example:**
```bash
AI_API_KEY=AIzaSyD1234567890abcdefghijklmnopqrstuv
```

**Free Tier:**
- 60 requests per minute
- Free up to certain usage
- Good for testing and moderate use

**Pricing Info:**
- https://ai.google.dev/pricing

---

## 6️⃣ AI_API_KEY (OpenAI - Alternative)

### What it is:
OpenAI API key if you prefer ChatGPT instead of Gemini.

### How to get it:

**Step 1: Create OpenAI Account**
- Visit: https://platform.openai.com/signup
- Sign up with email or Google

**Step 2: Add Payment Method**
- Go to: https://platform.openai.com/account/billing
- Add credit card (required even for small usage)
- Start with $5-10 credit

**Step 3: Create API Key**
1. Go to: https://platform.openai.com/api-keys
2. Click **"Create new secret key"**
3. Name it (e.g., "TaxSmart")
4. Copy the key (starts with `sk-...`)
5. ⚠️ Save it immediately - shown only once!

**Example:**
```bash
AI_PROVIDER=openai
AI_API_KEY=sk-1234567890abcdefghijklmnopqrstuvwxyz123456
```

**Pricing:**
- GPT-3.5-turbo: ~$0.002 per 1K tokens
- More info: https://openai.com/pricing

---

## 7️⃣ DEBUG

### What it is:
Controls whether Django runs in debug mode (shows detailed errors).

### Values:
```bash
DEBUG=True   # For local development
DEBUG=False  # For production (REQUIRED)
```

⚠️ **Critical**: Always set `DEBUG=False` in production for security!

---

## 8️⃣ ALLOW_HOSTS

### What it is:
Comma-separated list of domains allowed to access your app.

### Values:

**Local Development:**
```bash
ALLOW_HOSTS=localhost,127.0.0.1
```

**Production (add your domain):**
```bash
ALLOW_HOSTS=localhost,127.0.0.1,taxsmart.onrender.com,yourdomain.com
```

---

## 9️⃣ REDIS_URL (Optional)

### What it is:
Redis connection for better rate-limiting in production. **Optional for MVP**.

### How to get it:

**For Local Development:**
```bash
# Install Redis locally (Ubuntu/Debian)
sudo apt install redis-server

# Then use:
REDIS_URL=redis://localhost:6379/0
```

**For Production (Render):**
1. Add Redis service in Render
2. Copy the connection URL

**For Production (Railway):**
1. Add Redis to your project
2. Copy `REDIS_URL` from variables

---

## 📝 Complete Example .env File

```bash
# Django Settings
DJANGO_SECRET_KEY=django-insecure-x9k$m#3p_t8v!h@4n&w1z^5e3x+q6r*j0s9u-c%a^d&f!g
DEBUG=True

# Database (leave empty for local SQLite)
DATABASE_URL=

# Twilio/WhatsApp
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_32_character_auth_token_here
WHATSAPP_WEBHOOK_SECRET=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0

# AI Provider
AI_PROVIDER=gemini
AI_API_KEY=AIzaSyD1234567890abcdefghijklmnopqrstuv

# Optional
REDIS_URL=redis://localhost:6379/0

# Server
ALLOW_HOSTS=localhost,127.0.0.1
```

---

## 🚀 Quick Setup Script

Run this to generate all secrets automatically:

```bash
cd /home/hassanyoung1/TaxSmart/backend

# Create .env file
cat > .env << EOF
# Django Settings
DJANGO_SECRET_KEY=$(python3 -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())")
DEBUG=True

# Database (empty = SQLite)
DATABASE_URL=

# Twilio/WhatsApp (FILL THESE IN MANUALLY)
TWILIO_ACCOUNT_SID=YOUR_TWILIO_SID_HERE
TWILIO_AUTH_TOKEN=YOUR_TWILIO_TOKEN_HERE
WHATSAPP_WEBHOOK_SECRET=$(python3 -c "import secrets; print(secrets.token_urlsafe(32))")

# AI Provider (FILL IN API KEY)
AI_PROVIDER=gemini
AI_API_KEY=YOUR_GEMINI_API_KEY_HERE

# Optional
REDIS_URL=redis://localhost:6379/0

# Server
ALLOW_HOSTS=localhost,127.0.0.1
EOF

echo "✅ .env file created! Edit it and add your Twilio and AI keys."
```

---

## ⚠️ Security Checklist

Before going to production:

- [ ] Generated strong `DJANGO_SECRET_KEY` (50+ chars)
- [ ] Set `DEBUG=False`
- [ ] Added production domain to `ALLOW_HOSTS`
- [ ] Using PostgreSQL `DATABASE_URL` (not SQLite)
- [ ] Real Twilio credentials (not test values)
- [ ] Real AI API key with billing enabled
- [ ] Strong `WHATSAPP_WEBHOOK_SECRET` (32+ chars)
- [ ] Never committed `.env` to git (check `.gitignore`)

---

## 🆘 Troubleshooting

### "No module named 'dotenv'"
```bash
pip install python-dotenv
```

### "Invalid API key" errors
- Double-check you copied the full key
- Make sure no extra spaces
- Check if API key is active in provider dashboard

### WhatsApp messages not received
1. Check Twilio console logs
2. Verify webhook URL is correct
3. Check `WHATSAPP_WEBHOOK_SECRET` matches
4. Ensure server is publicly accessible

---

## 📚 Additional Resources

- **Django Settings**: https://docs.djangoproject.com/en/5.0/ref/settings/
- **Twilio WhatsApp**: https://www.twilio.com/docs/whatsapp/quickstart
- **Google Gemini API**: https://ai.google.dev/tutorials/python_quickstart
- **OpenAI API**: https://platform.openai.com/docs/quickstart
- **Environment Variables Best Practices**: https://12factor.net/config

---

**Last Updated**: October 20, 2025  
**Need Help?** Check DEPLOYMENT.md or open an issue on GitHub
