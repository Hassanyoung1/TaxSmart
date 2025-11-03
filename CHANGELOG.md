---

## 🧾 **CHANGELOG.md**

```markdown
# CHANGELOG.md

All notable changes to this project will be documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)

## [Unreleased]
- CIT calculator module
- VAT exemption checker
- Admin dashboard UI

---

## [1.0.0] – 2025-10-20
### Added
- Full Django REST Framework project setup with Django 5.2.
- PostgreSQL configuration via DATABASE_URL (with SQLite fallback for local dev).
- WhatsApp webhook integration with Twilio/Meta support.
- AI engine modules (Gemini + OpenAI agents with env-based API keys).
- PAYE and VAT tax calculators with OOP design and docstrings.
- User, Query, and TaxCalculation models with migrations applied successfully.
- API endpoints:
  - `/api/v1/webhook/whatsapp` - receives WhatsApp messages and validates signatures
  - `/api/v1/ai/response` - processes AI responses (MVP: echo with disclaimer)
  - `/api/v1/tax/calculate` - PAYE and VAT calculation with Naira (₦) formatting
  - `/api/v1/user/history` - retrieves user query history
  - `/api/v1/health` - health check endpoint returning 200 JSON
- Unit tests for tax calculators (PAYE and VAT) with pytest framework.
- Rate limiting middleware for webhook endpoint (60 reqs/min per phone/IP).
- Webhook signature validation using WHATSAPP_WEBHOOK_SECRET.
- Environment setup with .env.example and requirements.txt.
- Documentation:
  - AI_RULES.md (OOP, docstrings, PEP8, ₦ formatting, [VERIFY SOURCE] tags)
  - SYSTEM_ARCHITECTURE.md (full architecture with mermaid diagrams)
  - API_SPEC.md (endpoint specs with required params and response formats)
  - ENVIRONMENT_SETUP.md (Python 3.10+, virtualenv, migrations, runserver)
  - SECURITY_POLICY.md (webhook validation, HTTPS, rate limiting, PII retention)
  - README.md (quickstart, tech stack, endpoints, examples)

### Fixed
- Request validation for malformed JSON payloads in all endpoints.
- Added HttpResponseBadRequest returns with proper JSON error messages.
- Added TEMPLATES config in settings.py to enable Django admin.

### Security
- Webhook signature validation using HMAC-SHA256.
- CSRF exemption on POST webhook endpoints with explicit @csrf_exempt decorator.
- Rate limiting middleware (in-memory for MVP; production should use Redis).
- All responses include disclaimer: "This is general guidance and not legal tax advice."
- All tax results include [VERIFY SOURCE] where applicable.
- Input sanitization and validation on all endpoints.

### Changed
- AI_PROVIDER env var defaults to 'gemini' per AI_RULES.md.
- PAYE calculator uses illustrative bands (marked as [VERIFY SOURCE] in responses).
- VAT rate set to 7.5% per Nigerian standards.

### Notes
- Server tested locally and all endpoints return expected JSON responses.
- Migrations applied successfully; database schema matches models.
- All unit tests pass (4/4 tests for tax calculators).
- Django server runs successfully on port 8000.
- For production deployment: use gunicorn, set DEBUG=False, configure real DATABASE_URL, and rotate secrets.    
