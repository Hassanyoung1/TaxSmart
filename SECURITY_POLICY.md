# SECURITY_POLICY.md

- Validate webhook signatures from Twilio/Meta.
- Enforce HTTPS.
- Rate limit /api/v1/webhook/whatsapp to 5 reqs/sec per IP or phone.
- Escape outputs sent to WhatsApp.
- Rotate AI_API_KEY periodically.
- PII retention 90 days. Provide data deletion endpoint.
- Use environment variables for secrets: DJANGO_SECRET_KEY, DATABASE_URL, AI_API_KEY.
- Regularly update dependencies to patch vulnerabilities.
- Conduct security audits quarterly.
- Log security incidents and notify stakeholders.
- Train team on security best practices.        
- Monitor for suspicious activity and implement alerts.
- Use secure coding practices to prevent common vulnerabilities (e.g., SQL injection, XSS).
- Document and review security policies annually.
# End of SECURITY_POLICY.md