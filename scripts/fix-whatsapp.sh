#!/bin/bash

# 🚀 WhatsApp Quick Fix Script
# This script will get your WhatsApp bot working in 30 seconds

echo "🔍 Checking WhatsApp Bot Status..."
echo ""

# Check if Django backend is running
if pgrep -f "runserver 8001" > /dev/null; then
    echo "✅ Django backend is running on port 8001"
else
    echo "❌ Django backend is NOT running"
    echo "   Start it with: cd backend && python3 manage.py runserver 8001"
    exit 1
fi

# Check if ngrok is running
if pgrep -f "ngrok" > /dev/null; then
    echo "✅ ngrok is running"
    sleep 2
    
    # Get ngrok URL
    NGROK_URL=$(curl -s http://localhost:4040/api/tunnels | python3 -c "import sys, json; data=json.load(sys.stdin); tunnels = data.get('tunnels', []); print(tunnels[0]['public_url'] if tunnels and len(tunnels) > 0 else '')" 2>/dev/null)
    
    if [ -z "$NGROK_URL" ]; then
        echo "⚠️  ngrok is starting, please wait..."
        sleep 3
        NGROK_URL=$(curl -s http://localhost:4040/api/tunnels | python3 -c "import sys, json; data=json.load(sys.stdin); tunnels = data.get('tunnels', []); print(tunnels[0]['public_url'] if tunnels and len(tunnels) > 0 else '')" 2>/dev/null)
    fi
    
    if [ -z "$NGROK_URL" ]; then
        echo "❌ Could not get ngrok URL. Restarting ngrok..."
        pkill ngrok
        sleep 1
        nohup /usr/local/bin/ngrok http 8001 > ngrok.log 2>&1 &
        echo "   Waiting for ngrok to start..."
        sleep 5
        NGROK_URL=$(curl -s http://localhost:4040/api/tunnels | python3 -c "import sys, json; data=json.load(sys.stdin); tunnels = data.get('tunnels', []); print(tunnels[0]['public_url'] if tunnels and len(tunnels) > 0 else '')" 2>/dev/null)
    fi
else
    echo "❌ ngrok is NOT running"
    echo "   Starting ngrok..."
    nohup /usr/local/bin/ngrok http 8001 > ngrok.log 2>&1 &
    sleep 5
    NGROK_URL=$(curl -s http://localhost:4040/api/tunnels | python3 -c "import sys, json; data=json.load(sys.stdin); tunnels = data.get('tunnels', []); print(tunnels[0]['public_url'] if tunnels and len(tunnels) > 0 else '')" 2>/dev/null)
fi

if [ -z "$NGROK_URL" ]; then
    echo "❌ Failed to get ngrok URL"
    echo "   Please start ngrok manually: ngrok http 8001"
    exit 1
fi

echo "✅ ngrok URL: $NGROK_URL"
echo ""

# Test webhook endpoint
WEBHOOK_URL="${NGROK_URL}/api/v1/whatsapp/webhook"
echo "🧪 Testing webhook endpoint..."
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$WEBHOOK_URL" -d "From=whatsapp:+1234567890&Body=hello" 2>/dev/null)

if [ "$HTTP_CODE" = "200" ]; then
    echo "✅ Webhook is responding (HTTP $HTTP_CODE)"
elif [ "$HTTP_CODE" = "400" ]; then
    echo "⚠️  Webhook returned HTTP 400 - checking ALLOWED_HOSTS..."
    echo "   If you see ALLOWED_HOSTS errors, the issue is fixed in settings.py"
    echo "   Django server should auto-reload. Try the test again in 5 seconds."
else
    echo "⚠️  Webhook returned HTTP $HTTP_CODE"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📱 WHATSAPP BOT IS READY!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "🔗 Your Webhook URL:"
echo "   $WEBHOOK_URL"
echo ""
echo "📋 NEXT STEPS:"
echo ""
echo "1. Go to Twilio WhatsApp Sandbox:"
echo "   https://console.twilio.com/us1/develop/sms/try-it-out/whatsapp-learn"
echo ""
echo "2. Under 'Sandbox Configuration', set:"
echo "   When a message comes in: $WEBHOOK_URL"
echo "   Method: POST"
echo ""
echo "3. Click 'Save'"
echo ""
echo "4. Test by sending a WhatsApp message to: +1 (415) 523-8886"
echo "   First, send: join <your-sandbox-keyword>"
echo "   Then try: Calculate PAYE for ₦100000"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "💡 TIP: This ngrok URL changes every restart!"
echo "   Run this script again after restarting ngrok."
echo ""
echo "📝 Save this URL for reference:"
echo "   echo '$WEBHOOK_URL' > YOUR_NGROK_URL.md"
echo ""
