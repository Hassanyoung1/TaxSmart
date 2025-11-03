from django.urls import path

from . import views
from . import auth_views
from . import password_auth

urlpatterns = [
    path('whatsapp/webhook', views.whatsapp_webhook, name='whatsapp_webhook'),
    path('ai/response', views.ai_response, name='ai_response'),
    path('tax/calculate', views.tax_calculate, name='tax_calculate'),
    path('user/history', views.user_history, name='user_history'),
    path('health', views.health, name='health'),
    
    # Password-based authentication endpoints (NEW)
    path('auth/signup', password_auth.signup, name='auth_signup'),
    path('auth/login', password_auth.login, name='auth_login'),
    path('auth/forgot-password', password_auth.forgot_password, name='forgot_password'),
    path('auth/reset-password', password_auth.reset_password, name='reset_password'),
    path('auth/change-password', password_auth.change_password, name='change_password'),
    
    # Legacy OTP authentication (keep for backward compatibility if needed)
    path('auth/otp/signup', auth_views.signup, name='auth_otp_signup'),
    path('auth/otp/login', auth_views.login, name='auth_otp_login'),
    path('auth/otp/verify', auth_views.verify_otp, name='verify_otp'),
]
