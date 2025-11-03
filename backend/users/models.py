from django.db import models
from django.contrib.auth.hashers import make_password, check_password
import secrets


class User(models.Model):
    """User model with password authentication support.

    Fields:
        phone_number: E.164 formatted phone number (unique)
        email: Optional email address (unique)
        username: Username for login (unique, required)
        password: Hashed password
        name: Optional display name
        location: Optional location string
        business_type: Optional business type
        is_active: Whether the user account is active
        password_reset_token: Token for password reset
        password_reset_expires: Expiry time for reset token
        created_at: Timestamp when the user was created
        updated_at: Timestamp when the user was last updated
    """

    phone_number = models.CharField(max_length=32, unique=True)
    email = models.EmailField(max_length=254, unique=True, blank=True, null=True)
    username = models.CharField(max_length=150, unique=True)
    password = models.CharField(max_length=128, default='temp_password')  # Hashed password
    name = models.CharField(max_length=128, blank=True, null=True)
    location = models.CharField(max_length=128, blank=True, null=True)
    business_type = models.CharField(max_length=64, blank=True, null=True)
    is_active = models.BooleanField(default=True)
    
    # Password reset fields
    password_reset_token = models.CharField(max_length=100, blank=True, null=True)
    password_reset_expires = models.DateTimeField(blank=True, null=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def set_password(self, raw_password: str) -> None:
        """Hash and set the user's password."""
        self.password = make_password(raw_password)

    def check_password(self, raw_password: str) -> bool:
        """Check if the provided password matches the stored hash."""
        return check_password(raw_password, self.password)
    
    def generate_reset_token(self) -> str:
        """Generate a secure password reset token."""
        self.password_reset_token = secrets.token_urlsafe(32)
        return self.password_reset_token

    def __str__(self) -> str:
        return f"User({self.username or self.email or self.phone_number})"


class Query(models.Model):
    """Stores user queries and AI responses."""

    user = models.ForeignKey('users.User', on_delete=models.CASCADE)
    question = models.TextField()
    ai_response = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)


class TaxCalculation(models.Model):
    """Stores tax calculation requests and results."""

    TAX_CHOICES = (("PAYE", "PAYE"), ("VAT", "VAT"), ("CIT", "CIT"))

    user = models.ForeignKey('users.User', on_delete=models.CASCADE, null=True)
    calculation_type = models.CharField(max_length=8, choices=TAX_CHOICES)
    input_data = models.JSONField()
    result = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)
