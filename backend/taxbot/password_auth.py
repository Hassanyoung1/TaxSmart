import json
import os
from datetime import datetime, timedelta
from django.http import JsonResponse, HttpResponseBadRequest
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.core.cache import cache
from django.db.models import Q
from django.utils import timezone
from users.models import User


@csrf_exempt
@require_http_methods(['POST'])
def signup(request):
    """Register a new user with username and password."""
    try:
        data = json.loads(request.body)
        name = data.get('name', '').strip()
        username = data.get('username', '').strip()
        email = data.get('email', '').strip()
        phone = data.get('phone', '').strip()
        password = data.get('password', '').strip()
        
        # Validation
        if not username or len(username) < 3:
            return JsonResponse({'error': 'Username must be at least 3 characters'}, status=400)
        
        if not password or len(password) < 6:
            return JsonResponse({'error': 'Password must be at least 6 characters'}, status=400)
        
        if not phone or len(phone) < 10:
            return JsonResponse({'error': 'Valid phone number required'}, status=400)
        
        # Check for existing user
        if User.objects.filter(username=username).exists():
            return JsonResponse({'error': 'Username already exists'}, status=400)
        
        if email and User.objects.filter(email=email).exists():
            return JsonResponse({'error': 'Email already registered'}, status=400)
        
        if User.objects.filter(phone_number=phone).exists():
            return JsonResponse({'error': 'Phone number already registered'}, status=400)
        
        # Create user
        user = User(
            username=username,
            name=name or username,
            email=email if email else None,
            phone_number=phone
        )
        user.set_password(password)  # Hash password
        user.save()
        
        return JsonResponse({
            'success': True,
            'message': 'Account created successfully',
            'user': {
                'id': user.id,
                'username': user.username,
                'name': user.name,
                'email': user.email,
                'phone': user.phone_number
            }
        })
        
    except json.JSONDecodeError:
        return HttpResponseBadRequest(json.dumps({'error': 'Invalid JSON'}), content_type='application/json')
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)


@csrf_exempt
@require_http_methods(['POST'])
def login(request):
    """Login user with username/email/phone and password."""
    try:
        data = json.loads(request.body)
        identifier = data.get('identifier', '').strip()  # username, email, or phone
        password = data.get('password', '').strip()
        
        if not identifier or not password:
            return JsonResponse({'error': 'Username and password required'}, status=400)
        
        # Find user by username, email, or phone
        try:
            user = User.objects.get(
                Q(username=identifier) | Q(email=identifier) | Q(phone_number=identifier)
            )
        except User.DoesNotExist:
            return JsonResponse({'error': 'Invalid username or password'}, status=401)
        
        # Check if account is active
        if not user.is_active:
            return JsonResponse({'error': 'Account is disabled'}, status=403)
        
        # Verify password
        if not user.check_password(password):
            return JsonResponse({'error': 'Invalid username or password'}, status=401)
        
        return JsonResponse({
            'success': True,
            'message': 'Login successful',
            'user': {
                'id': user.id,
                'username': user.username,
                'name': user.name,
                'email': user.email,
                'phone': user.phone_number
            }
        })
        
    except json.JSONDecodeError:
        return HttpResponseBadRequest(json.dumps({'error': 'Invalid JSON'}), content_type='application/json')
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)


@csrf_exempt
@require_http_methods(['POST'])
def forgot_password(request):
    """Request password reset - generates reset token."""
    try:
        data = json.loads(request.body)
        identifier = data.get('identifier', '').strip()  # email, username, or phone
        
        if not identifier:
            return JsonResponse({'error': 'Email, username, or phone required'}, status=400)
        
        # Find user
        try:
            user = User.objects.get(
                Q(username=identifier) | Q(email=identifier) | Q(phone_number=identifier)
            )
        except User.DoesNotExist:
            # Don't reveal if user exists
            return JsonResponse({
                'success': True,
                'message': 'If your account exists, you will receive password reset instructions'
            })
        
        # Generate reset token
        token = user.generate_reset_token()
        user.password_reset_expires = timezone.now() + timedelta(hours=1)  # 1 hour validity
        user.save()
        
        # In production, send email/SMS with reset link
        # For now, return token in response (development only)
        if os.getenv('DEBUG', 'False').lower() in ('1', 'true'):
            return JsonResponse({
                'success': True,
                'message': 'Password reset token generated',
                'token': token,  # Only in development
                'reset_url': f'/reset-password?token={token}'
            })
        else:
            # Production: Send email/SMS (implement later)
            return JsonResponse({
                'success': True,
                'message': 'Password reset instructions have been sent'
            })
        
    except json.JSONDecodeError:
        return HttpResponseBadRequest(json.dumps({'error': 'Invalid JSON'}), content_type='application/json')
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)


@csrf_exempt
@require_http_methods(['POST'])
def reset_password(request):
    """Reset password using reset token."""
    try:
        data = json.loads(request.body)
        token = data.get('token', '').strip()
        new_password = data.get('new_password', '').strip()
        
        if not token or not new_password:
            return JsonResponse({'error': 'Token and new password required'}, status=400)
        
        if len(new_password) < 6:
            return JsonResponse({'error': 'Password must be at least 6 characters'}, status=400)
        
        # Find user with valid token
        try:
            user = User.objects.get(
                password_reset_token=token,
                password_reset_expires__gt=timezone.now()
            )
        except User.DoesNotExist:
            return JsonResponse({'error': 'Invalid or expired reset token'}, status=400)
        
        # Reset password
        user.set_password(new_password)
        user.password_reset_token = None
        user.password_reset_expires = None
        user.save()
        
        return JsonResponse({
            'success': True,
            'message': 'Password reset successfully'
        })
        
    except json.JSONDecodeError:
        return HttpResponseBadRequest(json.dumps({'error': 'Invalid JSON'}), content_type='application/json')
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)


@csrf_exempt
@require_http_methods(['POST'])
def change_password(request):
    """Change password for logged-in user."""
    try:
        data = json.loads(request.body)
        username = data.get('username', '').strip()
        current_password = data.get('current_password', '').strip()
        new_password = data.get('new_password', '').strip()
        
        if not username or not current_password or not new_password:
            return JsonResponse({'error': 'All fields required'}, status=400)
        
        if len(new_password) < 6:
            return JsonResponse({'error': 'New password must be at least 6 characters'}, status=400)
        
        # Find user
        try:
            user = User.objects.get(username=username)
        except User.DoesNotExist:
            return JsonResponse({'error': 'User not found'}, status=404)
        
        # Verify current password
        if not user.check_password(current_password):
            return JsonResponse({'error': 'Current password is incorrect'}, status=401)
        
        # Change password
        user.set_password(new_password)
        user.save()
        
        return JsonResponse({
            'success': True,
            'message': 'Password changed successfully'
        })
        
    except json.JSONDecodeError:
        return HttpResponseBadRequest(json.dumps({'error': 'Invalid JSON'}), content_type='application/json')
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)
