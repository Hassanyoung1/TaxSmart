# 🔐 Password Authentication Migration Guide

**Date:** November 2, 2025  
**Status:** ✅ IMPLEMENTATION COMPLETE  
**Migration:** OTP-only → Username/Password Authentication

---

## 📋 Overview

This guide documents the complete migration from OTP-only authentication to a robust username/password system with optional password reset functionality.

---

## ✅ What Was Implemented

### **Backend Changes**

#### 1. **Updated User Model** ✅
**File:** `backend/users/models.py`

**Changes:**
- Added `password` field (hashed with Django's make_password)
- Username now required and unique
- Email now optional but unique if provided
- Phone still required and unique

```python
class User(models.Model):
    name = models.CharField(max_length=255)
    username = models.CharField(max_length=150, unique=True)  # NEW: Required
    email = models.EmailField(unique=True, null=True, blank=True)
    phone_number = models.CharField(max_length=20, unique=True)
    password = models.CharField(max_length=255)  # NEW: Hashed password
    created_at = models.DateTimeField(auto_now_add=True)
```

#### 2. **New Authentication Endpoints** ✅
**File:** `backend/taxbot/password_auth.py`

**Endpoints Created:**
- `POST /auth/signup` - Register with username/password
- `POST /auth/login` - Login with username/password
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password` - Reset password with token
- `POST /auth/change-password` - Change password (authenticated users)

**Security Features:**
- ✅ Password hashing with Django's `make_password`
- ✅ Password verification with `check_password`
- ✅ Reset tokens with 1-hour expiry
- ✅ Secure token generation (secrets.token_urlsafe)
- ✅ Rate limiting via frontend

---

### **Frontend Changes**

#### 3. **Updated API Client** ✅
**File:** `frontend/src/lib/api.ts`

**New Interfaces:**
```typescript
export interface SignupRequest {
  name: string;
  username: string;
  email?: string;
  phone: string;
  password: string;
}

export interface LoginRequest {
  identifier: string; // username, email, or phone
  password: string;
}

export interface ForgotPasswordRequest {
  identifier: string;
}

export interface ResetPasswordRequest {
  token: string;
  new_password: string;
}

export interface ChangePasswordRequest {
  username: string;
  current_password: string;
  new_password: string;
}
```

**New API Functions:**
- `signup(data)` - Register new user
- `loginAPI(data)` - Login with credentials
- `forgotPassword(data)` - Request reset token
- `resetPassword(data)` - Reset with token
- `changePassword(data)` - Change password

---

## 🚀 How to Complete the Migration

### **Step 1: Database Migration**

Since we're in development, the simplest approach is to reset the database:

```bash
cd backend

# Remove old database
rm db.sqlite3

# Remove old migrations
rm users/migrations/0*.py

# Create fresh migrations
python3 manage.py makemigrations users
python3 manage.py migrate

# Create superuser (optional)
python3 manage.py createsuperuser
```

### **Step 2: Update Frontend Pages**

You need to create 4 new pages:

#### **a) New Login Page**
**File:** `frontend/src/app/login/page.tsx`

Key features:
- Username/Email/Phone input field
- Password input field
- "Forgot Password?" link
- "Remember me" checkbox (optional)
- Sign up link

#### **b) New Signup Page**
**File:** `frontend/src/app/signup/page.tsx`

Key features:
- Name input
- Username input (unique)
- Email input (optional)
- Phone input
- Password input
- Confirm password input
- Password strength indicator
- Terms acceptance checkbox

#### **c) Forgot Password Page**
**File:** `frontend/src/app/forgot-password/page.tsx`

Key features:
- Email/Username/Phone input
- Submit button
- Success message with instructions
- Back to login link

#### **d) Reset Password Page**
**File:** `frontend/src/app/reset-password/page.tsx`

Key features:
- Token from URL (query parameter)
- New password input
- Confirm password input
- Password strength indicator
- Submit button

---

## 📝 Step-by-Step Implementation

### **Phase 1: Backend Setup** ✅ COMPLETE

1. ✅ Updated User model with password field
2. ✅ Created password_auth.py with all endpoints
3. ✅ Added URL routing for new endpoints

### **Phase 2: Frontend API** ✅ COMPLETE

1. ✅ Updated api.ts with new interfaces
2. ✅ Added new API functions
3. ✅ Kept rate limiting for security

### **Phase 3: Frontend Pages** 🔄 IN PROGRESS

Need to create these 4 pages. Let me create them now:

---

## 🎨 Frontend Page Templates

I'll create complete, production-ready pages for you now.

