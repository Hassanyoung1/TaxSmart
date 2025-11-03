# AGENT_TASKS.md

Top-level agent tasks (ordered):
1. Create Django project skeleton and apps: core, taxbot, ai_engine, tax_calculator, users.
2. Implement models: User, Query, TaxCalculation.
3. Implement API endpoints:
   - POST /webhook/whatsapp
   - POST /ai/response
   - POST /tax/calculate
   - GET  /user/history
4. Add AI adapter layer: ai_engine/openai_agent.py and ai_engine/gemini_agent.py
5. Implement tax formulas with unit tests.
6. Add webhook signature validation and rate limiter.
7. Generate README.md, API_SPEC.md, ENVIRONMENT_SETUP.md, SECURITY_POLICY.md.
8. Add CI: lint, tests, safety scan.
9. Deploy to Render / Railway and verify webhook flow.
10. Document changes in CHANGELOG.md.
Detailed subtasks per top-level task:
1. Create Django project skeleton and apps:
   - Initialize Django project named TaxSmart.
   - Create apps: core, taxbot, ai_engine, tax_calculator, users.
   - Set up PostgreSQL connection using DATABASE_URL env var.
2. Implement models:
   - User model: phone, name, location, business_type.
   - Query model: user (FK), question, response, timestamp.
   - TaxCalculation model: user (FK), calculation_type, input_data, result, timestamp.
3. Implement API endpoints:
   - /webhook/whatsapp: Handle incoming WhatsApp messages, validate signature, sanitize input, forward to AI.
   - /ai/response: Process AI responses, format for WhatsApp.
   - /tax/calculate: Accept tax calculation requests, compute results, return formatted response.
   - /user/history: Return user's past queries and calculations.
4. Add AI adapter layer:
   - 
   - ai_engine/gemini_agent.py: Interface with Gemini API.
   - Use AI_PROVIDER env var to select provider.
    - Ensure responses comply with AI_RULES.md.
5. Implement tax formulas with unit tests:
   - PAYE calculation logic.
   - VAT calculation logic.
   - CIT calculation logic.
   - Write unit tests covering all tax logic.
6. Add webhook signature validation and rate limiter:
   - Validate incoming webhook signatures for /webhook/whatsapp.
   - Implement rate limiting to prevent abuse.
7. Generate documentation:
   - README.md: Project overview, setup, usage.
   - API_SPEC.md: Detailed API endpoint specifications.
   - ENVIRONMENT_SETUP.md: Instructions for setting up local and production environments.
   - SECURITY_POLICY.md: Security practices and policies.
8. Add CI:
   - Configure CI to run linting (PEP8 compliance), unit tests, and safety scans on each commit.
9. Deploy to Render / Railway:
   - Set up deployment pipeline.
   - Verify end-to-end webhook flow from WhatsApp to AI response.
10. Document changes in CHANGELOG.md:
   - Record any changes to AI prompts or tax logic as per AI_RULES.md.  
    - Include versioning and dates for each change.
