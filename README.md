
# 💼 TaxSmart

**AI-powered WhatsApp chatbot** that helps Nigerian freelancers, employees, and business owners understand and manage their taxes.

Built with:
- **Python (Django REST Framework)**
- **PostgreSQL**
- **Twilio or Meta Cloud API**
- **Gemini / GPT-4 for AI reasoning**

---

## 🧠 Overview

TaxSmart simplifies Nigerian taxation through WhatsApp conversations.
Users can:
- Ask tax-related questions (PAYE, VAT, CIT basics)
- Calculate taxes directly in chat
- View past questions and computations

---

## ⚙️ Tech Stack

| Component | Technology |
|------------|-------------|
| Backend | Django REST Framework |
| Database | PostgreSQL |
| AI Engine | Gemini / OpenAI GPT |
| Messaging | Twilio / Meta WhatsApp Cloud API |
| Deployment | Render / Railway |

---

## 🏗️ Architecture

Refer to [SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md) for full flow.

High-level:


WhatsApp → Twilio Webhook → Django API → AI Engine → PostgreSQL → WhatsApp


---

## 🚀 Quickstart

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/TaxSmart.git
cd TaxSmart/backend
```

### 2. Create Environment File
```bash
cp ../.env.example .env
```
Fill in credentials (DJANGO_SECRET_KEY, DATABASE_URL, AI_API_KEY, etc.).

### 3. Install Dependencies
```bash
pip3 install -r requirements.txt
```

### 4. Apply Migrations
```bash
python3 manage.py makemigrations
python3 manage.py migrate
```

### 5. Run Server
```bash
python3 manage.py runserver 0.0.0.0:8000
```

### 6. Test Endpoints
```bash
# Health check
curl http://localhost:8000/api/v1/health

# PAYE calculation
curl -X POST http://localhost:8000/api/v1/tax/calculate \
  -H "Content-Type: application/json" \
  -d '{"user_phone": "+2341234567890", "tax_type": "PAYE", "income": 250000, "period": "monthly"}'
```

🧩 API Endpoints
Endpoint	Method	Description
/webhook/whatsapp	POST	Receive WhatsApp messages
/ai/response	POST	Process and return AI response
/tax/calculate	POST	Compute PAYE or VAT
/user/history	GET	Retrieve previous queries

Detailed in API_SPEC.md
.

💰 Example Tax Calculations

PAYE Example:

Input: ₦250,000 monthly income
Output: ₦27,200 estimated PAYE [VERIFY SOURCE: FIRS]


VAT Example:

Input: ₦1,000,000
Output: ₦75,000 VAT at 7.5%

🔒 Security

Webhook validation using signature.

HTTPS only.

Rate-limited endpoints.

Logs anonymized.

See SECURITY_POLICY.md
 for full detail.

🧩 Directory Structure
TaxSmart/
├── backend/
│   ├── taxbot/
│   ├── ai_engine/
│   ├── tax_calculator/
│   ├── core/
│   ├── manage.py
│   └── requirements.txt
├── .env.example
├── README.md
├── AI_RULES.md
├── API_SPEC.md
├── SYSTEM_ARCHITECTURE.md
├── ENVIRONMENT_SETUP.md
├── SECURITY_POLICY.md
├── CONTRIBUTING.md
└── CHANGELOG.md

🧠 AI Behavior Rules

Provide guidance, not legal advice.

Flag uncertain info: [VERIFY SOURCE].

Format currency as ₦.

Keep messages concise and friendly.

Defined in AI_RULES.md
.

🤝 Contributing

See CONTRIBUTING.md
 for contribution flow, commit conventions, and review process.

🪪 License

This project is licensed under the MIT License. See LICENSE for details.

🧭 Roadmap

 Company Income Tax (CIT) module

 AI-powered compliance checker

 Web dashboard for SMEs

 Multi-language support

---

## 🚢 Deployment

### Render / Railway Deployment

1. **Create a new Web Service** on [Render](https://render.com) or [Railway](https://railway.app)
2. **Connect your GitHub repository**
3. **Set environment variables**:
   ```
   DJANGO_SECRET_KEY=<generate-secure-key>
   DATABASE_URL=<postgres-connection-string>
   AI_PROVIDER=gemini
   AI_API_KEY=<your-gemini-api-key>
   TWILIO_ACCOUNT_SID=<your-twilio-sid>
   TWILIO_AUTH_TOKEN=<your-twilio-token>
   WHATSAPP_WEBHOOK_SECRET=<your-webhook-secret>
   DEBUG=False
   ALLOW_HOSTS=yourdomain.com
   ```
4. **Set build command**: `pip install -r backend/requirements.txt`
5. **Set start command**: `cd backend && gunicorn taxsmart.wsgi:application --bind 0.0.0.0:$PORT`
6. **Configure webhook URL** in Twilio/Meta dashboard: `https://yourdomain.com/api/v1/webhook/whatsapp`

### Notes
- Ensure PostgreSQL database is provisioned (Render/Railway provide free tiers)
- Run migrations manually first time: `python3 manage.py migrate`
- Monitor logs for errors and adjust ALLOWED_HOSTS
- For production, use a proper secret manager for API keys

---

## 📅 Maintainer

Hassan Olaoluwa
Email: hhassanhakeem@gmail.com


---

Would you like me to generate the **`CONTRIBUTING.md`** and **`LICENSE`** next to complete the repo set?

