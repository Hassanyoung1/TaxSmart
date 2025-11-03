# 🚀 How to Start ngrok and Django Server

## Quick Start (Copy & Paste)

### Start Both Servers:
```bash
cd /home/hassanyoung1/TaxSmart/backend
python3 manage.py runserver 8000 > /dev/null 2>&1 &
sleep 2
ngrok http 8000
```

**Note**: ngrok will run in foreground and show you the URL. Keep this terminal open!

---

## Alternative: Background Mode

### Start Django in Background:
```bash
cd /home/hassanyoung1/TaxSmart/backend
python3 manage.py runserver 8000 > /dev/null 2>&1 &
```

### Start ngrok in Background:
```bash
nohup ngrok http 8000 > /dev/null 2>&1 &
sleep 3
```

### Get ngrok Public URL:
```bash
curl -s http://localhost:4040/api/tunnels | python3 -c "import sys, json; data = json.load(sys.stdin); print('🌐 ngrok URL:', data['tunnels'][0]['public_url'])"
```

---

## ✅ Current Status (As of Now)

### Django Server: ✅ RUNNING
- **Port**: 8000
- **Status**: Healthy
- **Test**: `curl http://localhost:8000/api/v1/health`

### ngrok Tunnel: ✅ RUNNING  
- **Public URL**: https://22cc2c2e95e8.ngrok-free.app
- **Status**: Active
- **Test**: `curl -H "ngrok-skip-browser-warning: true" https://22cc2c2e95e8.ngrok-free.app/api/v1/health`

### Twilio Webhook URL:
```
https://22cc2c2e95e8.ngrok-free.app/api/v1/webhook/whatsapp
```

---

## 🛑 How to Stop Servers

### Stop Django:
```bash
pkill -9 -f "python3.*runserver"
```

### Stop ngrok:
```bash
pkill -9 ngrok
```

### Stop Both:
```bash
pkill -9 -f "python3.*runserver"
pkill -9 ngrok
```

---

## 🔍 Check if Servers are Running

```bash
ps aux | grep -E "(runserver|ngrok)" | grep -v grep
```

---

## 📊 Monitor Activity

### Watch Django Logs:
```bash
tail -f /home/hassanyoung1/TaxSmart/backend/nohup.out
```

### View ngrok Dashboard:
Open in browser: http://localhost:4040

---

## 🔄 Restart Everything (If Something Goes Wrong)

```bash
# Kill everything
pkill -9 -f "python3.*runserver"
pkill -9 ngrok

# Wait a moment
sleep 2

# Start Django
cd /home/hassanyoung1/TaxSmart/backend
python3 manage.py runserver 8000 > /dev/null 2>&1 &

# Wait for Django to start
sleep 3

# Start ngrok (foreground - will show URL)
ngrok http 8000
```

---

## 💡 Pro Tips

1. **ngrok URL changes** if you restart ngrok - You'll need to update Twilio webhook
2. **Keep terminal open** when running ngrok in foreground
3. **Use Ctrl+C to stop** foreground ngrok (it will show you stats before exiting)
4. **Monitor at localhost:4040** to see all incoming webhook requests in real-time

---

## 🎯 Ready to Test!

Both servers are currently running. You can now:
1. Send WhatsApp messages to **+1 (415) 523-8886**
2. Watch responses come back instantly
3. Monitor at http://localhost:4040

**Test Messages:**
- `Calculate PAYE for ₦100,000`
- `VAT on ₦50,000`
- `What is VAT in Nigeria?`

🎉 **Everything is ready!**
