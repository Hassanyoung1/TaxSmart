"""Django settings for TaxSmart minimal scaffold.

This file loads configuration from environment variables and provides
minimal settings to run the API during development and tests.
"""
import os
from pathlib import Path
from urllib.parse import urlparse

from dotenv import load_dotenv

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent.parent

# SECURITY WARNING: Keep the secret key used in production secret!
SECRET_KEY = os.getenv('DJANGO_SECRET_KEY')
if not SECRET_KEY:
    if os.getenv('DEBUG', 'False').lower() in ('1', 'true', 'yes'):
        # Allow default key in development only
        SECRET_KEY = 'dev-unsafe-secret-key-change-in-production'
    else:
        raise ValueError('DJANGO_SECRET_KEY must be set in production!')

# SECURITY WARNING: Don't run with debug turned on in production!
DEBUG = os.getenv('DEBUG', 'False').lower() in ('1', 'true', 'yes')

# Parse ALLOWED_HOSTS from comma-separated string
allowed_hosts_str = os.getenv('ALLOWED_HOSTS', '')
if allowed_hosts_str:
    ALLOWED_HOSTS = [host.strip() for host in allowed_hosts_str.split(',') if host.strip()]
elif DEBUG:
    # Allow localhost and ngrok domains in development
    ALLOWED_HOSTS = ['localhost', '127.0.0.1', '::1', '.ngrok-free.app', '.ngrok.io', '.ngrok.app']
else:
    # Production must explicitly set ALLOWED_HOSTS
    raise ValueError('ALLOWED_HOSTS must be set in production!')

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'rest_framework',
    'corsheaders',
    'taxbot',
    'users',
    'ai_engine',
    'tax_calculator',
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'taxbot.middleware.RateLimitMiddleware',
]

ROOT_URLCONF = 'taxsmart.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'taxsmart.wsgi.application'

# Database configuration (expect DATABASE_URL)
DATABASE_URL = os.getenv('DATABASE_URL')
if DATABASE_URL:
    # Simple parsing for postgres URL
    url = urlparse(DATABASE_URL)
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.postgresql',
            'NAME': url.path[1:],
            'USER': url.username,
            'PASSWORD': url.password,
            'HOST': url.hostname,
            'PORT': url.port or '',
        }
    }
else:
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.sqlite3',
            'NAME': BASE_DIR / 'db.sqlite3',
        }
    }

REST_FRAMEWORK = {
    'DEFAULT_RENDERER_CLASSES': (
        'rest_framework.renderers.JSONRenderer',
    ),
}

STATIC_URL = '/static/'

# CORS Configuration
# Parse allowed origins from environment variable
cors_origins_str = os.getenv('CORS_ALLOWED_ORIGINS', '')
if cors_origins_str:
    CORS_ALLOWED_ORIGINS = [origin.strip() for origin in cors_origins_str.split(',') if origin.strip()]
    CORS_ALLOW_ALL_ORIGINS = False
else:
    # Fallback for development only
    if DEBUG:
        CORS_ALLOW_ALL_ORIGINS = True
    else:
        # Production must explicitly set CORS_ALLOWED_ORIGINS
        raise ValueError('CORS_ALLOWED_ORIGINS must be set in production!')

# Security Settings (Production)
if not DEBUG:
    SECURE_SSL_REDIRECT = os.getenv('SECURE_SSL_REDIRECT', 'True').lower() in ('1', 'true', 'yes')
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True
    SECURE_HSTS_SECONDS = int(os.getenv('SECURE_HSTS_SECONDS', '31536000'))
    SECURE_HSTS_INCLUDE_SUBDOMAINS = True
    SECURE_HSTS_PRELOAD = True
    SECURE_CONTENT_TYPE_NOSNIFF = True
    SECURE_BROWSER_XSS_FILTER = True
    X_FRAME_OPTIONS = 'DENY'

# Rate Limiting Configuration
RATE_LIMIT_PER_HOUR = int(os.getenv('RATE_LIMIT_PER_HOUR', '1000'))
RATE_LIMIT_PER_DAY = int(os.getenv('RATE_LIMIT_PER_DAY', '10000'))

# AI Configuration
AI_PROVIDER = os.getenv('AI_PROVIDER', 'gemini')  # 'gemini' or 'openai'
AI_API_KEY = os.getenv('AI_API_KEY') or os.getenv('GEMINI_API_KEY') or os.getenv('OPENAI_API_KEY')

# Twilio Configuration
TWILIO_ACCOUNT_SID = os.getenv('TWILIO_ACCOUNT_SID')
TWILIO_AUTH_TOKEN = os.getenv('TWILIO_AUTH_TOKEN')
TWILIO_WHATSAPP_FROM = os.getenv('TWILIO_WHATSAPP_FROM', 'whatsapp:+14155238886')
TWILIO_WEBHOOK_TOKEN = os.getenv('TWILIO_WEBHOOK_TOKEN') or TWILIO_AUTH_TOKEN

# Application Settings
FRONTEND_URL = os.getenv('FRONTEND_URL', 'http://localhost:3000')
ENABLE_SMS_OTP = os.getenv('ENABLE_SMS_OTP', 'False').lower() in ('1', 'true', 'yes')