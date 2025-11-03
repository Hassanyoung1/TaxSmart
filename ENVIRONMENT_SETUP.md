# ENVIRONMENT_SETUP.md

1. Python 3.10+ recommended.
2. Create virtualenv.
3. Install: pip install -r backend/requirements.txt
4. Required env vars (.env):
   - DJANGO_SECRET_KEY
   - DATABASE_URL (postgres://user:pass@host:port/dbname)
   - TWILIO_ACCOUNT_SID
   - TWILIO_AUTH_TOKEN
   - AI_PROVIDER (gemini|openai)
   - AI_API_KEY
   - WHATSAPP_WEBHOOK_SECRET (for signature validation)
5. Database migration:
   - python manage.py migrate
6. Run server:
   - python manage.py runserver 0.0.0.0:8000
7. Optional: Install Redis and Celery for async tasks.
8. Testing:
   - python manage.py test
9. Deployment:
   - Use Render or Railway.
10. Health check:
    - GET /api/v1/health should return 200 {"status":"healthy"}
11. Refer to README.md for detailed instructions.
# End of ENVIRONMENT_SETUP.md
