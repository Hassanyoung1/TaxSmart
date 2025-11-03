# 🛠️ TaxSmart Developer Quick Reference

## Quick Start (3 Commands)

```bash
git clone https://github.com/Hassanyoung1/TaxSmart.git
cd TaxSmart
./setup.sh
```

---

## Common Commands

### Development Server
```bash
cd backend
python3 manage.py runserver 0.0.0.0:8000
```

### Database
```bash
# Create migrations
python3 manage.py makemigrations

# Apply migrations
python3 manage.py migrate

# Reset database (WARNING: Deletes all data)
rm db.sqlite3
python3 manage.py migrate
```

### Testing
```bash
# Run unit tests
pytest tests/ -v

# Run integration tests
python3 ../test_api.py

# Run specific test
pytest tests/test_tax_calculator.py::test_paye_basic -v
```

### Code Quality
```bash
# Format code
black .

# Lint code
flake8 .

# Check for security issues
pip install safety
safety check
```

---

## API Quick Reference

### Base URL
```
Local: http://localhost:8000/api/v1
Production: https://yourdomain.com/api/v1
```

### Endpoints

#### Health Check
```bash
curl http://localhost:8000/api/v1/health
```

#### PAYE Calculation
```bash
curl -X POST http://localhost:8000/api/v1/tax/calculate \
  -H "Content-Type: application/json" \
  -d '{
    "user_phone": "+2341234567890",
    "tax_type": "PAYE",
    "income": 250000,
    "period": "monthly"
  }'
```

#### VAT Calculation
```bash
curl -X POST http://localhost:8000/api/v1/tax/calculate \
  -H "Content-Type: application/json" \
  -d '{
    "user_phone": "+2341234567890",
    "tax_type": "VAT",
    "income": 1000000
  }'
```

#### AI Query
```bash
curl -X POST http://localhost:8000/api/v1/ai/response \
  -H "Content-Type: application/json" \
  -d '{
    "user_phone": "+2341234567890",
    "message": "What is PAYE?"
  }'
```

#### User History
```bash
curl "http://localhost:8000/api/v1/user/history?phone=%2B2341234567890"
```

---

## Environment Variables

### Required for Local Development
```bash
# Minimum .env file
DJANGO_SECRET_KEY=test-key-change-in-production
DEBUG=True
AI_PROVIDER=gemini
AI_API_KEY=test_key  # Or real Gemini key
```

### Generate Secret Key
```bash
python3 -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

---

## Project Structure Cheat Sheet

```
backend/
├── taxsmart/          → Django settings & config
├── users/             → User, Query, TaxCalculation models
├── taxbot/            → API endpoints (views.py)
├── tax_calculator/    → PAYE & VAT logic
├── ai_engine/         → Gemini & OpenAI agents
└── tests/             → Unit tests
```

---

## Adding a New Tax Calculator

1. **Create calculator module**
```python
# backend/tax_calculator/cit.py
from dataclasses import dataclass

@dataclass
class CITResult:
    tax: float
    rate: float

class CITCalculator:
    def calculate(self, profit: float) -> CITResult:
        rate = 0.30  # 30% for large companies
        tax = profit * rate
        return CITResult(tax=round(tax, 2), rate=rate)
```

2. **Add test**
```python
# backend/tests/test_tax_calculator.py
def test_cit_basic():
    from tax_calculator.cit import CITCalculator
    calc = CITCalculator()
    result = calc.calculate(1000000)
    assert result.tax == 300000
```

3. **Update views.py**
```python
# backend/taxbot/views.py
from tax_calculator.cit import CITCalculator

# In tax_calculate view:
elif tax_type.upper() == 'CIT':
    calc = CITCalculator()
    r = calc.calculate(income_val)
    result = {'tax': _format_naira(r.tax), 'rate': r.rate}
```

---

## Debugging Tips

### Check Logs
```bash
# View recent logs
tail -f /tmp/django.log

# Check error details
python3 manage.py check
```

### Common Issues

**Port 8000 already in use**
```bash
lsof -ti:8000 | xargs kill -9
```

**Import errors**
```bash
# Ensure you're in backend/ directory
cd backend
python3 manage.py shell
>>> from users.models import User
>>> User.objects.count()
```

**Database locked**
```bash
# Close all connections or restart server
```

---

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/add-cit-calculator

# Commit changes
git add .
git commit -m "feat: add CIT calculator with tests"

# Push to remote
git push origin feature/add-cit-calculator

# Create pull request on GitHub
```

---

## Deployment Quick Commands

### Render
```bash
# After connecting repo:
# 1. Set environment variables in dashboard
# 2. Deploy happens automatically
# 3. Run migrations via Shell tab:
cd backend && python manage.py migrate
```

### Railway
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and link project
railway login
railway link

# Deploy
railway up

# Run migrations
railway run python backend/manage.py migrate
```

---

## Performance Tips

1. **Use Redis for rate limiting** (production)
2. **Enable query caching** for repeated calculations
3. **Add database indexes** on phone_number field
4. **Use Celery** for async AI processing
5. **Enable GZIP compression** in middleware

---

## Security Checklist

- [ ] `DEBUG=False` in production
- [ ] Unique `DJANGO_SECRET_KEY`
- [ ] Real `WHATSAPP_WEBHOOK_SECRET`
- [ ] HTTPS enforced
- [ ] Rate limiting active
- [ ] Database backups configured
- [ ] Error monitoring (Sentry) set up

---

## Useful Django Commands

```bash
# Create superuser (for admin)
python3 manage.py createsuperuser

# Open Django shell
python3 manage.py shell

# Show all URLs
python3 manage.py show_urls  # if installed

# Collect static files (if needed)
python3 manage.py collectstatic
```

---

## Resources

- **Django Docs**: https://docs.djangoproject.com
- **DRF Docs**: https://www.django-rest-framework.org
- **Gemini API**: https://ai.google.dev
- **Twilio Docs**: https://www.twilio.com/docs/whatsapp

---

**Last Updated**: October 20, 2025  
**Maintainer**: Hassan Olaoluwa (hhassanhakeem@gmail.com)
