# API_SPEC.md

Base: /api/v1

POST /api/v1/webhook/whatsapp
- Desc: receive Twilio/Meta webhook payload.
- Body: provider-specific payload.
- Response: 200 {"status":"ok"}
- Action: store raw message -> create/lookup User -> forward to /ai/response

POST /api/v1/ai/response
- Body: { "user_phone": "+234...", "message": "text", "context": {...} }
- Response: { "reply": "short whatsapp-friendly text", "meta": { "sources": [] } }

POST /api/v1/tax/calculate
- Body: { "user_phone": "+234...", "tax_type": "PAYE"|"VAT", "income": number, "period": "monthly"|"yearly" }
- Response: { "tax_type":"PAYE", "input": {..}, "result": { "tax": "₦...", "breakdown": [...] } }

GET /api/v1/user/history?phone=...
- Response: { "queries": [ {question, ai_response, timestamp} ] }
- Action: return past queries and calculations for user.
- Params: phone (string, required) - user's phone number
Health Check
GET /api/v1/health
- Response: 200 {"status":"healthy"}    
- Action: verify service is running.
- No authentication required.

Authentication
- Use API keys via Authorization header for internal endpoints.
- /webhook/whatsapp does not require auth but must validate webhook signatures.
Rate Limiting
- /webhook/whatsapp: max 60 requests/min per phone number.
- Other endpoints: max 120 requests/min per API key.
Error Responses
- 400 Bad Request: invalid input.
- 401 Unauthorized: missing/invalid API key.
- 429 Too Many Requests: rate limit exceeded.
- 500 Internal Server Error: unexpected errors. 
Response Format
- All responses in JSON format.
- Use consistent field naming (snake_case).
Data Persistence
- Store users, queries, and calculations in PostgreSQL.
- Retain query logs for 90 days by default.
- Do not store PII beyond phone, name, location, business_type.
Disclaimer
- All responses must include a disclaimer: "This is general guidance and not legal tax advice."
- Ensure compliance with AI_RULES.md regarding disclaimers.
Versioning
- API versioning via URL path (/api/v1/).   
- Follow semantic versioning for future releases.
Change Log
- Document any changes to API_SPEC.md in CHANGELOG.md with version and date.            

