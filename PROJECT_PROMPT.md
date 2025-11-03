# PROJECT_PROMPT.md

TaxSmart: WhatsApp chatbot for Nigerian tax guidance.

MVP goals:
- Chat on WhatsApp (Twilio or Meta Cloud).
- Answer Nigerian tax Qs (PAYE, VAT, CIT basics).
- Simple PAYE & VAT calculators via /tax/calculate.
- Persist users, queries, and calculations in PostgreSQL.
- Short, well-formatted WhatsApp responses.

Stack: Django REST Framework, PostgreSQL, Python 3.10+, Celery (optional), Redis (optional).

Deliverables:
- Working Django backend with REST endpoints listed in API_SPEC.md.
- .md docs, README, deployment scripts.
- Tests and CI config.

Agent constraints:
- Follow AI_RULES.md strictly.
- Flag uncertain tax rates with [VERIFY SOURCE].
