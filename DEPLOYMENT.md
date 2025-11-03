# 🚀 Deployment Guide

## Overview
This guide walks you through deploying TaxSmart to production on Render or Railway.

---

## Prerequisites

- GitHub account with TaxSmart repository
- Twilio or Meta WhatsApp Business account
- Google Gemini API key (or OpenAI API key)
- PostgreSQL database (provided by hosting platform)

---

## Option 1: Deploy to Render

### Step 1: Create New Web Service
1. Go to [render.com](https://render.com) and sign in
2. Click **New** → **Web Service**
3. Connect your GitHub repository
4. Select the `TaxSmart` repository

### Step 2: Configure Build Settings
- **Name**: `taxsmart-api`
- **Region**: Choose closest to your users
- **Branch**: `main` or `monty`
- **Root Directory**: Leave empty
- **Runtime**: Python 3
- **Build Command**: `pip install -r backend/requirements.txt`
- **Start Command**: `cd backend && gunicorn taxsmart.wsgi:application --bind 0.0.0.0:$PORT`

### Step 3: Add Environment Variables
Click **Environment** and add:

```
DJANGO_SECRET_KEY=<generate-with-python-secrets>
DEBUG=False
DATABASE_URL=<auto-populated-by-render>
ALLOW_HOSTS=taxsmart-api.onrender.com

# Twilio/WhatsApp
TWILIO_ACCOUNT_SID=<your-twilio-sid>
TWILIO_AUTH_TOKEN=<your-auth-token>
WHATSAPP_WEBHOOK_SECRET=<generate-random-string>

# AI Provider
AI_PROVIDER=gemini
AI_API_KEY=<your-gemini-api-key>
```

### Step 4: Create PostgreSQL Database
1. Click **New** → **PostgreSQL**
2. Name it `taxsmart-db`
3. Copy the **Internal Database URL**
4. Add it to your web service as `DATABASE_URL`

### Step 5: Deploy
1. Click **Create Web Service**
2. Wait for build to complete (~5 minutes)
3. Once deployed, run migrations manually:
   - Go to **Shell** tab
   - Run: `cd backend && python manage.py migrate`

### Step 6: Configure Webhook
1. Copy your Render URL: `https://taxsmart-api.onrender.com`
2. Go to Twilio Console → WhatsApp → Sandbox Settings
3. Set webhook URL: `https://taxsmart-api.onrender.com/api/v1/webhook/whatsapp`
4. Set HTTP Method: `POST`

---

## Option 2: Deploy to Railway

### Step 1: Create New Project
1. Go to [railway.app](https://railway.app) and sign in
2. Click **New Project**
3. Select **Deploy from GitHub repo**
4. Choose `TaxSmart` repository

### Step 2: Add PostgreSQL
1. Click **New** → **Database** → **PostgreSQL**
2. Railway auto-populates `DATABASE_URL`

### Step 3: Configure Service
1. Click on your service
2. Go to **Settings**
3. Set **Start Command**: `cd backend && gunicorn taxsmart.wsgi:application --bind 0.0.0.0:$PORT`
4. Set **Root Directory**: Leave empty

### Step 4: Add Environment Variables
Go to **Variables** tab and add:

```
DJANGO_SECRET_KEY=<generate-secure-key>
DEBUG=False
ALLOW_HOSTS=taxsmart-production.up.railway.app
TWILIO_ACCOUNT_SID=<your-sid>
TWILIO_AUTH_TOKEN=<your-token>
WHATSAPP_WEBHOOK_SECRET=<random-string>
AI_PROVIDER=gemini
AI_API_KEY=<your-gemini-key>
```

### Step 5: Deploy and Migrate
1. Railway auto-deploys on push
2. Once deployed, go to **Deployments** → **View Logs**
3. Run migrations via Railway CLI:
   ```bash
   railway run python backend/manage.py migrate
   ```

---

## Generate Django Secret Key

Run this locally:
```bash
python3 -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

---

## Get Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click **Get API Key**
3. Create new API key
4. Copy and add to `AI_API_KEY` environment variable

---

## Configure WhatsApp Webhook

### For Twilio:
1. Go to Twilio Console
2. Navigate to **Messaging** → **Try it out** → **Send a WhatsApp message**
3. Under **Sandbox settings**, set:
   - **When a message comes in**: `https://yourdomain.com/api/v1/webhook/whatsapp`
   - **HTTP Method**: POST

### For Meta (Production):
1. Go to Meta Developer Console
2. Navigate to WhatsApp → Configuration
3. Set webhook URL: `https://yourdomain.com/api/v1/webhook/whatsapp`
4. Set verify token to match `WHATSAPP_WEBHOOK_SECRET`
5. Subscribe to `messages` events

---

## Post-Deployment Checklist

- [ ] Health check passes: `curl https://yourdomain.com/api/v1/health`
- [ ] Database migrations applied
- [ ] Environment variables set correctly
- [ ] WhatsApp webhook configured
- [ ] Test PAYE calculation via API
- [ ] Test VAT calculation via API
- [ ] Send test WhatsApp message
- [ ] Monitor logs for errors
- [ ] Set up monitoring/alerts (optional: Sentry, Datadog)

---

## Production Best Practices

1. **Security**
   - Rotate `DJANGO_SECRET_KEY` regularly
   - Use separate API keys for prod/staging
   - Enable HTTPS only (enforced by default on Render/Railway)
   - Set up rate limiting via Cloudflare or similar

2. **Monitoring**
   - Enable error tracking (Sentry)
   - Set up uptime monitoring (UptimeRobot)
   - Monitor database performance
   - Track API response times

3. **Backups**
   - Enable automated database backups
   - Export environment variables to secure location
   - Document deployment process

4. **Scaling**
   - For high traffic, upgrade to paid Render/Railway tier
   - Consider Redis for rate limiting (replace in-memory)
   - Use CDN for static assets if needed

---

## Troubleshooting

### Server won't start
- Check logs: `gunicorn` errors usually indicate missing dependencies
- Verify `DJANGO_SECRET_KEY` is set
- Ensure `DATABASE_URL` is correctly formatted

### Webhook not receiving messages
- Verify webhook URL in Twilio/Meta console
- Check `WHATSAPP_WEBHOOK_SECRET` matches
- Review server logs for 403 errors (signature validation)

### Database connection errors
- Ensure `DATABASE_URL` is set correctly
- Check PostgreSQL database is running
- Verify migrations have been applied

### AI responses not working
- Check `AI_API_KEY` is valid
- Ensure `AI_PROVIDER` is set to `gemini` or `openai`
- Review rate limits on your AI provider account

---

## Support

For issues, check:
- Server logs in Render/Railway dashboard
- GitHub Issues: https://github.com/Hassanyoung1/TaxSmart/issues
- Email: hhassanhakeem@gmail.com
