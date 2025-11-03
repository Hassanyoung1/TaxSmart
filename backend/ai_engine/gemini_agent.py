"""Gemini AI agent adapter with real API integration.

This module provides a wrapper for Google Gemini API to process
tax-related queries and return concise, WhatsApp-friendly responses.
"""
import os
import requests


class GeminiAgent:
    """Adapter for Google Gemini API.
    
    Handles API authentication, prompt formatting, and response parsing
    according to AI_RULES.md guidelines.
    """
    
    def __init__(self, api_key: str | None = None):
        self.api_key = api_key or os.getenv('AI_API_KEY')
        # Updated to use gemini-2.5-flash (latest stable model as of 2025)
        self.endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent'
    
    def respond(self, prompt: str, context: dict | None = None) -> dict:
        """Generate AI response for user query.
        
        Args:
            prompt: User's tax-related question (sanitized)
            context: Optional dict with user info (location, business_type)
        
        Returns:
            dict with 'reply' (str) and 'sources' (list) keys
        """
        if not self.api_key or self.api_key == 'test_ai_key':
            # Fallback for testing/demo mode
            return {
                'reply': f'Demo response for: {prompt[:50]}... [AI_PROVIDER not configured]',
                'sources': []
            }
        
        # Build system prompt per AI_RULES.md
        system_instruction = (
            "You are TaxSmart, a Nigerian tax assistant. "
            "Provide short answers (≤4 sentences) suitable for WhatsApp. "
            "Use ₦ for Naira amounts. "
            "If uncertain, include [VERIFY SOURCE] with source links. "
            "Never give personal legal advice—only general guidance."
        )
        
        full_prompt = f"{system_instruction}\n\nUser query: {prompt}"
        
        try:
            response = requests.post(
                f"{self.endpoint}?key={self.api_key}",
                json={
                    "contents": [{
                        "parts": [{"text": full_prompt}]
                    }]
                },
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                reply_text = data.get('candidates', [{}])[0].get('content', {}).get('parts', [{}])[0].get('text', '')
                
                # Add disclaimer per AI_RULES.md
                reply_text += "\n\nThis is general guidance and not legal tax advice."
                
                return {
                    'reply': reply_text,
                    'sources': []  # Could extract URLs from reply if needed
                }
            else:
                # Fallback on API error
                return {
                    'reply': 'Sorry, I encountered an issue. Please try again or contact support.',
                    'sources': []
                }
        
        except Exception as e:
            # Log error in production
            return {
                'reply': 'Sorry, I am temporarily unavailable. Please try again shortly.',
                'sources': []
            }

