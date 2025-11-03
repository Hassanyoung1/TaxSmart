"""OpenAI agent adapter with GPT integration.

This module provides a wrapper for OpenAI GPT API to process
tax-related queries.
"""
import os
import requests


class OpenAIAgent:
    """Adapter for OpenAI GPT API."""
    
    def __init__(self, api_key: str | None = None):
        self.api_key = api_key or os.getenv('AI_API_KEY')
        self.endpoint = 'https://api.openai.com/v1/chat/completions'
    
    def respond(self, prompt: str, context: dict | None = None) -> dict:
        """Generate AI response using OpenAI GPT.
        
        Args:
            prompt: User query
            context: Optional context dict
        
        Returns:
            dict with 'reply' and 'sources' keys
        """
        if not self.api_key or self.api_key == 'test_ai_key':
            return {
                'reply': f'Demo response for: {prompt[:50]}... [OpenAI not configured]',
                'sources': []
            }
        
        system_msg = (
            "You are TaxSmart, a Nigerian tax assistant. "
            "Provide short answers (≤4 sentences) for WhatsApp. "
            "Use ₦ for Naira. Add [VERIFY SOURCE] if uncertain. "
            "No personal legal advice—only general guidance."
        )
        
        try:
            response = requests.post(
                self.endpoint,
                headers={'Authorization': f'Bearer {self.api_key}'},
                json={
                    'model': 'gpt-3.5-turbo',
                    'messages': [
                        {'role': 'system', 'content': system_msg},
                        {'role': 'user', 'content': prompt}
                    ],
                    'max_tokens': 200
                },
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                reply = data['choices'][0]['message']['content']
                reply += "\n\nThis is general guidance and not legal tax advice."
                return {'reply': reply, 'sources': []}
            else:
                return {'reply': 'Sorry, I encountered an issue. Please try again.', 'sources': []}
        
        except Exception:
            return {'reply': 'Sorry, I am temporarily unavailable.', 'sources': []}

