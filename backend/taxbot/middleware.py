"""Middleware for rate limiting webhook requests."""
import time
from collections import defaultdict
from django.http import JsonResponse


class RateLimitMiddleware:
    """Simple in-memory rate limiter for webhook endpoint.

    Limits requests per phone or IP. For production, use Redis or similar.
    """

    def __init__(self, get_response):
        self.get_response = get_response
        self.requests = defaultdict(list)
        self.limit = 60  # 60 requests per minute per key
        self.window = 60  # 60 seconds

    def __call__(self, request):
        if request.path.startswith('/api/v1/webhook/whatsapp'):
            # Extract phone or IP as key
            try:
                import json
                body = json.loads(request.body.decode('utf-8'))
                key = body.get('From') or body.get('from') or request.META.get('REMOTE_ADDR')
            except Exception:
                key = request.META.get('REMOTE_ADDR', 'unknown')

            now = time.time()
            # Clean old entries
            self.requests[key] = [t for t in self.requests[key] if now - t < self.window]

            if len(self.requests[key]) >= self.limit:
                return JsonResponse({'error': 'rate limit exceeded'}, status=429)

            self.requests[key].append(now)

        response = self.get_response(request)
        return response
