"""Utilities for webhook validation."""
import os
import hmac
import hashlib


def validate_webhook_signature(request_body: bytes, signature: str) -> bool:
    """Validate incoming webhook signature from Twilio/Meta.

    Args:
        request_body: Raw request body bytes.
        signature: Signature header value.

    Returns:
        True if signature matches, False otherwise.
    """
    secret = os.getenv('WHATSAPP_WEBHOOK_SECRET', '').encode('utf-8')
    if not secret:
        # If no secret configured, allow for dev/testing
        return True

    computed = hmac.new(secret, request_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(computed, signature)
