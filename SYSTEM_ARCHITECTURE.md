🏗 SYSTEM_ARCHITECTURE.md
# SYSTEM_ARCHITECTURE.md

## Overview
TaxSmart is an AI-powered WhatsApp chatbot that helps Nigerian freelancers, employees, and business owners understand and manage their taxes (PAYE, VAT, CIT).

The platform combines:
- WhatsApp → conversational interface (Twilio or Meta Cloud API)
- Django REST Framework → backend API and business logic
- PostgreSQL → persistent data storage
- Gemini or OpenAI GPT → AI reasoning and tax assistance

---

## High-Level Architecture

```mermaid
flowchart TD
    A[User on WhatsApp] -->|Message| B[Twilio/Meta Webhook]
    B -->|POST /webhook/whatsapp| C[Django REST API]
    C -->|Forward message| D[AI Engine (Gemini/GPT)]
    D -->|Response| C
    C -->|Save logs| E[(PostgreSQL Database)]
    C -->|Formatted reply| B
    B -->|Send to User| A

Core Components
1. WhatsApp Integration Layer

Purpose: Handle user messages, webhook events, and message dispatch.

Location: backend/taxbot/

Key Files:

views.py → webhook receiver

serializers.py → message validation

services/twilio_service.py → Twilio send/receive abstraction

Endpoints:

POST /api/v1/webhook/whatsapp

Signature validation using WHATSAPP_WEBHOOK_SECRET.

2. AI Engine

Purpose: Process queries, perform reasoning, and format short WhatsApp replies.

Location: backend/ai_engine/

Files:

gemini_agent.py – Gemini API client


router.py – switches between models using AI_PROVIDER

Response Pattern:

Concise 3–4 sentence summary.

Include currency as ₦ and flag uncertainties: [VERIFY SOURCE].

3. Tax Calculator

Purpose: Provide PAYE and VAT calculations based on Nigerian FIRS/JTB rates.

Location: backend/tax_calculator/

Files:

paye.py, vat.py

tests/test_tax_calculator.py

Design:

class TaxCalculator:
    def calculate_paye(self, income: float) -> dict: ...
    def calculate_vat(self, amount: float) -> dict: ...

4. Core API Layer

Framework: Django REST Framework

Endpoints:

/webhook/whatsapp → receives and routes messages

/ai/response → AI reasoning and response generation

/tax/calculate → tax logic API

/user/history → retrieves chat/tax history

5. Database Schema
Table	Fields	Description
User	phone_number, name, location, business_type	Registered user
Query	user_id, question, ai_response, timestamp	AI conversations
TaxCalculation	user_id, tax_type, input_amount, result	Stored tax computations

All models include created_at timestamps.

6. Security & Compliance

Webhook signature validation.

HTTPS enforced.

Input sanitation and rate limiting.

No PII beyond stated fields.

Compliance with Nigerian data laws.

7. Deployment

Platform: Render / Railway

CI/CD: GitHub Actions or AutoDev Agent

Process:

Lint + Test + Security scan

Build & deploy Docker image

Run migrations and seed data

8. Future Extensions

CIT (Company Income Tax) calculator.

File storage for receipts.

Dashboard for transaction insights.

Multi-language support (English, Pidgin).

## Summary
TaxSmart's architecture leverages Django REST Framework, PostgreSQL, and AI models to deliver tax assistance via WhatsApp. The modular design allows for easy maintenance and future feature expansion while adhering to security and compliance standards. 
## Diagram
```mermaid
flowchart TD
    A[User on WhatsApp] -->|Message| B[Twilio/Meta Webhook]
    B -->|POST /webhook/whatsapp| C[Django REST API]
    C -->|Forward message| D[AI Engine (Gemini/GPT)]
    D -->|Response| C
    C -->|Save logs| E[(PostgreSQL Database)]
    C -->|Formatted reply| B    
    B -->|Send to User| A   
``` 


