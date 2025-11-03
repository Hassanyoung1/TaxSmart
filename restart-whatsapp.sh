#!/bin/bash

# WhatsApp Bot - Complete Restart Script
# Run this whenever services go down

echo "🔄 Restarting WhatsApp Bot Services..."
echo ""

# Stop all services
echo "🛑 Stopping existing services..."
sudo pkill -9 python3 2>/dev/null
pkill ngrok 2>/dev/null
sleep 2

# Start Django
echo "🚀 Starting Django backend on port 8001..."
cd ~/TaxSmart/backend
nohup python3 manage.py runserver 0.0.0.0:8001 > django.log 2>&1 &
DJANGO_PID=$!
sleep 3

# Check Django
if curl -s http://localhost:8001/api/v1/health > /dev/null 2>&1; then
    echo "✅ Django is running (PID: $DJANGO_PID)"
else
    echo "❌ Django failed to start"
    exit 1
fi

# Start ngrok
echo "🚀 Starting ngrok tunnel..."
nohup /usr/local/bin/ngrok http 8001 > ~/TaxSmart/ngrok.log 2>&1 &
NGROK_PID=$!
echo "   ngrok starting (PID: $NGROK_PID)..."
sleep 5

# Get ngrok URL
NGROK_URL=$(curl -s http://localhost:4040/api/tunnels | python3 -c "import sys, json; data=json.load(sys.stdin); tunnels = data.get('tunnels', []); print(tunnels[0]['public_url'] if tunnels and len(tunnels) > 0 else '')" 2>/dev/null)

if [ -z "$NGROK_URL" ]; then
    echo "❌ Failed to get ngrok URL. Retrying..."
    sleep 3
    NGROK_URL=$(curl -s http://localhost:4040/api/tunnels | python3 -c "import sys, json; data=json.load(sys.stdin); tunnels = data.get('tunnels', []); print(tunnels[0]['public_url'] if tunnels and len(tunnels) > 0 else '')" 2>/dev/null)
fi

if [ -z "$NGROK_URL" ]; then
    echo "❌ Could not get ngrok URL"
    exit 1
fi

echo "✅ ngrok is running"
echo ""

# Test webhook
WEBHOOK_URL="${NGROK_URL}/api/v1/whatsapp/webhook"
echo "🧪 Testing webhook..."
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$WEBHOOK_URL" -d "From=whatsapp:+1234567890&Body=test" 2>/dev/null)

if [ "$HTTP_CODE" = "200" ]; then
    echo "✅ Webhook is responding"
else
    echo "⚠️  Webhook returned HTTP $HTTP_CODE"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ ALL SERVICES RUNNING!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📊 Status:"
echo "   Django:  Running on port 8001 (PID: $DJANGO_PID)"
echo "   ngrok:   Running (PID: $NGROK_PID)"
echo "   Webhook: $WEBHOOK_URL"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🔗 YOUR NEW WEBHOOK URL:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "   $WEBHOOK_URL"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📋 UPDATE TWILIO NOW:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "1. Go to:"
echo "   https://console.twilio.com/us1/develop/sms/try-it-out/whatsapp-learn"
echo ""
echo "2. Under 'Sandbox Configuration', set 'When a message comes in':"
echo "   $WEBHOOK_URL"
echo ""
echo "3. Method: POST"
echo ""
echo "4. Click 'Save'"
echo ""
echo "5. Test on WhatsApp: +1 (415) 523-8886"
echo "   Send: Calculate PAYE for ₦100000"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "💾 Saved webhook URL to: ~/TaxSmart/CURRENT_WEBHOOK_URL.txt"
echo ""

# Save webhook URL to file
cat > ~/TaxSmart/CURRENT_WEBHOOK_URL.txt << URLEOF
========================================
WHATSAPP WEBHOOK URL - UPDATED
========================================
Date: $(date)
Status: ✅ SERVICES RUNNING

YOUR WEBHOOK URL:
$WEBHOOK_URL

Update this URL in Twilio console:
https://console.twilio.com/us1/develop/sms/try-it-out/whatsapp-learn

WhatsApp Number: +1 (415) 523-8886
Test: Calculate PAYE for ₦100000
========================================
URLEOF

echo "✅ All done! Update Twilio and test!"
echo ""
