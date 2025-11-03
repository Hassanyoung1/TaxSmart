# AI_RULES.md

1. Purpose
   - Guide autonomous agents to develop TaxSmart MVP.

2. Coding & Architecture
   - Use OOP design across backend.
   - Django REST Framework for API.
   - PostgreSQL via DATABASE_URL env var.
   - Code must be PEP8 compliant.
   - All functions and public classes require docstrings.

3. Secrets & Config
   - No secrets in repo. Use .env only.
   - Use env var names in .env.example.
   - Do not log raw API keys.

4. AI behavior
   - AI_PROVIDERS: gemini. Use AI_PROVIDER env var.
   - Responses must be short (≤ 4 sentences) for WhatsApp.
   - Always prefix computed currency with ₦.
   - If tax rate or rule is uncertain include: [VERIFY SOURCE] + source URL(s).

5. Data handling & privacy
   - Store only minimal user data: phone, name, location, business_type.
   - Retain query logs for 90 days by default.
   - Do not store PII beyond stated fields.

6. Testing
   - Unit tests for tax logic and webhook handler.
   - CI should run lint, tests, and security scan.

7. Deployment
   - Use DATABASE_URL and DJANGO_SECRET_KEY from env.
   - Health endpoint /health returns 200 json.

8. Security
   - Validate incoming webhook signatures.
   - Rate limit /webhook/whatsapp.
   - Sanitize user input before sending to AI.

9. Legal
   - Provide guidance, not legal tax advice. Include disclaimer in responses.

10. Change Control
   - Any change to AI prompt or tax logic must be recorded in CHANGELOG.md.
11. Documentation
   - Maintain up-to-date README.md, API_SPEC.md, ENVIRONMENT_SETUP.md, SECURITY_POLICY.md.  
    - Document any deviations from these rules.
12. Compliance
    - Strictly adhere to these rules. Non-compliance must be reported and corrected immediately.
13. Versioning
    - Use semantic versioning for project releases.
14. Communication
    - All team members must be informed of updates to AI_RULES.md.  
15. Review
    - Review AI_RULES.md quarterly for relevance and accuracy.
16. Enforcement
    - Non-compliance with these rules may result in project delays or rework.
17. Feedback
    - Encourage team feedback on AI_RULES.md for continuous improvement.
18. Training
    - Provide training sessions on AI_RULES.md for new team members.        
19. Auditing
    - Conduct periodic audits to ensure adherence to AI_RULES.md.
20. Updates
    - Document and communicate any updates to AI_RULES.md promptly.
21. Accountability
    - Assign responsibility for monitoring compliance with AI_RULES.md.
22. Transparency
    - Maintain transparency in decision-making related to AI_RULES.md adherence.
23. Ethics
    - Ensure ethical considerations are integrated into all aspects of the project as per AI_RULES.md
24. Quality Assurance
    - Implement QA processes to verify compliance with AI_RULES.md before releases.
25. Continuous Improvement
    - Regularly seek ways to enhance adherence to AI_RULES.md and overall project quality.
26. Documentation Updates
    - Ensure all documentation reflects the latest AI_RULES.md guidelines.
27. Collaboration
    - Foster a collaborative environment to support adherence to AI_RULES.md.           
28. Risk Management
    - Identify and mitigate risks associated with non-compliance to AI_RULES.md.
29. Stakeholder Engagement
    - Engage stakeholders in discussions about AI_RULES.md and its implications for the project.
30. Resource Allocation
    - Allocate resources effectively to support compliance with AI_RULES.md.
31. Monitoring
    - Continuously monitor project activities for alignment with AI_RULES.md.
32. Reporting
    - Establish reporting mechanisms for issues related to AI_RULES.md compliance.
33. Leadership Support
    - Ensure leadership endorses and supports adherence to AI_RULES.md.
34. Cultural Integration
    - Integrate AI_RULES.md principles into the project culture and values.
35. Success Metrics
    - Define and track metrics to measure success in adhering to AI_RULES.md.
36. Celebrating Compliance
    - Recognize and celebrate team efforts in maintaining compliance with AI_RULES.md.
37. Lessons Learned
    - Document lessons learned regarding AI_RULES.md adherence for future reference.
# End of AI_RULES.md    
