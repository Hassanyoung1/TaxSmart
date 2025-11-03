# 🔗 Frontend-Backend Integration Guide

**Date**: October 21, 2025  
**Status**: ✅ FULLY CONNECTED

---

## ✅ What Was Done

### 1. **Created API Client** (`frontend/src/lib/api.ts`)
- ✅ Connects to Django REST API at `http://localhost:8000/api/v1`
- ✅ Type-safe TypeScript interfaces
- ✅ Functions: `calculatePAYE()`, `calculateVAT()`, `askAI()`, `getUserHistory()`
- ✅ Error handling and response parsing
- ✅ Default `user_phone` parameter for web users

### 2. **Updated Calculator Page** (`frontend/src/app/calculator/page.tsx`)
- ✅ Replaced client-side calculations with API calls
- ✅ Parses backend formatted responses (₦11,400.00 → 11400)
- ✅ Loading states during API calls
- ✅ Error display with helpful messages
- ✅ Maintains same UI/UX with real backend data

### 3. **Enabled CORS** (Django Backend)
- ✅ Already configured: `CORS_ALLOW_ALL_ORIGINS = True`
- ✅ Allows requests from http://localhost:3000

### 4. **Added Connection Status** (`frontend/src/components/ConnectionStatus.tsx`)
- ✅ Live indicator in bottom-right corner
- ✅ Green = Backend connected
- ✅ Red = Backend offline
- ✅ Auto-checks every 30 seconds

---

## 🧪 Testing the Integration

### Test 1: Health Check
```bash
# Terminal
curl http://localhost:8000/api/v1/health

# Expected Response:
{"status": "healthy"}
```

### Test 2: PAYE Calculation
```bash
# Via API
curl -X POST http://localhost:8000/api/v1/tax/calculate \
  -H "Content-Type: application/json" \
  -d '{"user_phone": "web_user", "tax_type": "PAYE", "income": 100000}'

# Expected Response:
{
  "tax_type": "PAYE",
  "input": {"income": 100000.0, "period": "monthly"},
  "result": {
    "tax": "₦11,400.00",
    "breakdown": {"band_1": 2100.0, "band_2": 3300.0, "band_3": 6000.0}
  }
}
```

### Test 3: Web Calculator
1. **Open**: http://localhost:3000/calculator
2. **Enter**: ₦100,000 in PAYE Calculator
3. **Click**: "Calculate PAYE"
4. **Expected Result**:
   - Loading spinner appears
   - Result shows: Tax = ₦11,400.00
   - Net Income = ₦88,600.00
   - Breakdown by tax bands

### Test 4: VAT Calculation
1. **Switch Tab**: Click "VAT Calculator"
2. **Enter**: ₦50,000
3. **Click**: "Calculate VAT"
4. **Expected Result**:
   - VAT = ₦3,750 (7.5%)
   - Total = ₦53,750

---

## 📊 Data Flow

```
Frontend (Next.js)                  Backend (Django)
http://localhost:3000              http://localhost:8000
     │                                    │
     │  1. User enters ₦100,000          │
     │     and clicks Calculate           │
     │                                    │
     │  2. POST /api/v1/tax/calculate    │
     │     {                              │
     │       "user_phone": "web_user",   │
     │       "tax_type": "PAYE",         │
     │       "income": 100000            │
     │     }                         ──► │
     │                                    │
     │                         3. Django processes
     │                            - PAYECalculator()
     │                            - Applies tax bands
     │                            - Formats response
     │                                    │
     │  4. Receives JSON response    ◄── │
     │     {                              │
     │       "result": {                  │
     │         "tax": "₦11,400.00",      │
     │         "breakdown": {...}        │
     │       }                            │
     │     }                              │
     │                                    │
     │  5. Parses response                │
     │     - Strips ₦ and commas          │
     │     - Calculates net income        │
     │     - Displays to user             │
     │                                    │
     ▼                                    ▼
```

---

## 🔧 Configuration

### Frontend Environment (`.env.local`)
```bash
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1

# For production, change to:
# NEXT_PUBLIC_API_URL=https://taxsmart.onrender.com/api/v1
```

### Backend Environment (`.env`)
```bash
# CORS (already enabled)
CORS_ALLOW_ALL_ORIGINS=True

# For production, use specific origins:
# CORS_ALLOWED_ORIGINS=https://taxsmart.vercel.app,https://www.taxsmart.ng
```

---

## 🚨 Troubleshooting

### Issue 1: "Network error" in Calculator
**Cause**: Django backend not running  
**Fix**:
```bash
cd /home/hassanyoung1/TaxSmart/backend
source ../.venv/bin/activate
python3 manage.py runserver
```

### Issue 2: CORS Error in Browser Console
**Cause**: CORS not enabled  
**Fix**: Check `backend/taxsmart/settings.py`:
```python
CORS_ALLOW_ALL_ORIGINS = True  # Should be True
```

### Issue 3: Red "Backend offline" indicator
**Cause**: Health check endpoint failing  
**Test**:
```bash
curl http://localhost:8000/api/v1/health
```
**Fix**: Restart Django backend

### Issue 4: "Invalid JSON" error
**Cause**: Incorrect request format  
**Check**: API client sends proper Content-Type
```typescript
headers: {
  'Content-Type': 'application/json',
}
```

---

## 📱 API Endpoints Used

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| `/api/v1/health` | GET | Check backend status | ✅ |
| `/api/v1/tax/calculate` | POST | Calculate PAYE/VAT | ✅ |
| `/api/v1/ai/response` | POST | AI tax queries | ⏳ |
| `/api/v1/user/history` | GET | User calculation history | ⏳ |

---

## 🎯 Next Steps

1. ✅ **DONE**: Frontend connects to backend
2. ✅ **DONE**: PAYE & VAT calculators work
3. ⏳ **TODO**: Add AI chat interface
4. ⏳ **TODO**: User authentication
5. ⏳ **TODO**: History page
6. ⏳ **TODO**: Deploy both to production

---

## 🧪 Quick Test Checklist

Run these tests to verify everything works:

- [ ] Both servers running (Django port 8000, Next.js port 3000)
- [ ] Green "Backend connected" indicator visible
- [ ] PAYE calculator: ₦100,000 → ₦11,400 tax
- [ ] VAT calculator: ₦50,000 → ₦3,750 VAT
- [ ] Loading spinner shows during calculation
- [ ] Error messages display if backend is down
- [ ] Results persist when switching between tabs

---

## 📚 Related Documentation

- **API Client**: `frontend/src/lib/api.ts`
- **Calculator**: `frontend/src/app/calculator/page.tsx`
- **Backend API**: `backend/taxbot/views.py`
- **Django Settings**: `backend/taxsmart/settings.py`

---

## 💡 Tips

### For Development
```bash
# Terminal 1: Backend
cd backend && source ../.venv/bin/activate && python3 manage.py runserver

# Terminal 2: Frontend
cd frontend && npm run dev

# Terminal 3: ngrok (for WhatsApp)
ngrok http 8000
```

### For Production
1. Deploy Django to Render/Railway
2. Deploy Next.js to Vercel
3. Update `NEXT_PUBLIC_API_URL` to production backend
4. Update `CORS_ALLOWED_ORIGINS` to production frontend

---

**Status**: ✅ Frontend and backend are now fully connected!  
**Last Updated**: October 21, 2025

🎉 **The integration is complete! Test it now at http://localhost:3000/calculator**
