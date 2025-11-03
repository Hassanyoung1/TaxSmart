# 🚀 Quick Start Guide - Production Setup

## ⚡ 5-Minute Production Deployment

### Step 1: Clone & Setup (2 minutes)

```bash
# Clone repository
git clone https://github.com/Hassanyoung1/TaxSmart.git
cd TaxSmart

# Backend setup
cd backend
cp .env.example .env
nano .env  # Edit with your production values

# Frontend setup
cd ../frontend
cp .env.example .env.local
nano .env.local  # Edit with your production API URL
```

### Step 2: Generate Secret Key (30 seconds)

```bash
# Generate Django SECRET_KEY
python -c 'from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())'

# Copy the output and paste into backend/.env as DJANGO_SECRET_KEY
```

### Step 3: Configure Environment Variables (2 minutes)

#### Backend `.env` (Minimum Required)
```bash
DJANGO_SECRET_KEY=<paste-generated-key-here>
DEBUG=False
ALLOWED_HOSTS=yourdomain.com,api.yourdomain.com
CORS_ALLOWED_ORIGINS=https://yourdomain.com
DATABASE_URL=postgresql://user:pass@host:5432/database
AI_API_KEY=<your-gemini-or-openai-key>
TWILIO_ACCOUNT_SID=<your-twilio-sid>
TWILIO_AUTH_TOKEN=<your-twilio-token>
```

#### Frontend `.env.local` (Minimum Required)
```bash
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api/v1
```

### Step 4: Deploy (30 seconds per service)

#### Option A: Render.com (Recommended - Easiest)

**Backend:**
1. Go to https://render.com
2. New → Web Service
3. Connect GitHub repo
4. Root directory: `backend`
5. Build command: `pip install -r requirements.txt`
6. Start command: `gunicorn taxsmart.wsgi:application`
7. Add environment variables from your `.env`
8. Click "Create Web Service"

**Frontend:**
1. Go to https://vercel.com
2. Import project from GitHub
3. Root directory: `frontend`
4. Framework: Next.js (auto-detected)
5. Add environment variables from your `.env.local`
6. Click "Deploy"

**Database:**
1. In Render dashboard
2. New → PostgreSQL
3. Copy DATABASE_URL
4. Add to backend environment variables
5. Run migrations (see below)

---

## 🛠️ Initial Setup Commands

### Backend Migration
```bash
# SSH into your backend server or use Render shell
cd backend
python manage.py migrate
python manage.py createsuperuser  # Create admin account
```

### Test Deployment
```bash
# Backend health check
curl https://your-backend-url.onrender.com/api/v1/health

# Frontend
open https://your-app.vercel.app
```

---

## 📋 Environment Variables Checklist

### Critical (Required)
- [ ] `DJANGO_SECRET_KEY` - Generated random key
- [ ] `DEBUG=False` - Must be False in production
- [ ] `ALLOWED_HOSTS` - Your domain(s)
- [ ] `CORS_ALLOWED_ORIGINS` - Frontend URL
- [ ] `DATABASE_URL` - PostgreSQL connection string
- [ ] `NEXT_PUBLIC_API_URL` - Backend API URL

### Important (Highly Recommended)
- [ ] `AI_API_KEY` - Gemini or OpenAI key for AI assistant
- [ ] `TWILIO_ACCOUNT_SID` - For WhatsApp integration
- [ ] `TWILIO_AUTH_TOKEN` - For WhatsApp integration
- [ ] `TWILIO_WHATSAPP_FROM` - Your WhatsApp number

### Optional (Nice to Have)
- [ ] `RATE_LIMIT_PER_HOUR` - Default: 1000
- [ ] `RATE_LIMIT_PER_DAY` - Default: 10000
- [ ] `ENABLE_SMS_OTP` - For SMS OTP sending
- [ ] `NEXT_PUBLIC_GA_ID` - Google Analytics

---

## 🧪 Testing Checklist

After deployment:
- [ ] Visit homepage - should load without errors
- [ ] Test signup flow
- [ ] Test login flow
- [ ] Test calculator (PAYE and VAT)
- [ ] Test AI assistant (if API key configured)
- [ ] Check history page
- [ ] Test profile page
- [ ] Verify WhatsApp bot (if Twilio configured)

---

## 🔒 Security Checklist

- [ ] `DEBUG=False` in production
- [ ] HTTPS enabled (SSL certificate)
- [ ] Strong `SECRET_KEY` generated
- [ ] `ALLOWED_HOSTS` properly configured
- [ ] `CORS_ALLOWED_ORIGINS` not using wildcard
- [ ] Database using PostgreSQL (not SQLite)
- [ ] All API keys in environment variables
- [ ] `.env` files not committed to git

---

## 📊 Cost Estimate (Starting)

| Service | Provider | Cost |
|---------|----------|------|
| Backend | Render.com | Free tier or $7/month |
| Frontend | Vercel | Free tier (generous limits) |
| Database | Render PostgreSQL | Free tier or $7/month |
| Domain | Namecheap | ~$10/year |
| SSL | Let's Encrypt | Free |
| Twilio WhatsApp | Twilio | Pay-as-you-go |
| AI API | Google Gemini | Free tier available |
| **Total** | | **$0-14/month + usage** |

---

## 🆘 Common Issues & Solutions

### Issue: `SECRET_KEY` error
```bash
# Solution: Generate and set SECRET_KEY
python -c 'from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())'
# Add output to DJANGO_SECRET_KEY in environment variables
```

### Issue: `ALLOWED_HOSTS` error
```bash
# Solution: Add your domain to ALLOWED_HOSTS
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com,api.yourdomain.com
```

### Issue: CORS error in frontend
```bash
# Solution: Add frontend URL to CORS_ALLOWED_ORIGINS
CORS_ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

### Issue: Database connection error
```bash
# Solution: Check DATABASE_URL format
# Correct format:
DATABASE_URL=postgresql://username:password@hostname:5432/database_name
```

### Issue: 502 Bad Gateway
```bash
# Solution: Check if backend is running and gunicorn is installed
pip install gunicorn
gunicorn taxsmart.wsgi:application --bind 0.0.0.0:8001
```

---

## 📚 Additional Resources

- **Full Security Guide**: `PRODUCTION_SECURITY_GUIDE.md`
- **Security Audit**: `SECURITY_AUDIT_REPORT.md`
- **Backend Environment Template**: `backend/.env.example`
- **Frontend Environment Template**: `frontend/.env.example`

---

## 🎉 Success!

Your TaxSmart application should now be live and secure! 🚀

**Next Steps:**
1. Share the URL with users
2. Monitor logs for errors
3. Set up automated backups
4. Plan for scaling as user base grows

**Support**: Check documentation files for detailed troubleshooting

---

**Last Updated**: November 2, 2025  
**Deployment Time**: ~5-10 minutes  
**Difficulty**: ⭐⭐☆☆☆ (Beginner Friendly)

