#!/bin/bash

# Quick command to get your current ngrok webhook URL

echo ""
echo "🔍 Finding your ngrok webhook URL..."
echo ""

# Check if ngrok is running
if ! pgrep -x "ngrok" > /dev/null; then
    echo "❌ ngrok is NOT running"
    echo ""
    echo "Start ngrok first:"
    echo "  ngrok http 8001"
    echo ""
    exit 1
fi

# Get the URL from ngrok API
NGROK_URL=$(curl -s http://localhost:4040/api/tunnels | grep -o '"public_url":"https://[^"]*' | head -1 | cut -d'"' -f4)

if [ -z "$NGROK_URL" ]; then
    echo "❌ Could not get ngrok URL"
    echo ""
    echo "Check ngrok dashboard: http://localhost:4040"
    echo ""
    exit 1
fi

# Build webhook URL
WEBHOOK_URL="${NGROK_URL}/api/v1/whatsapp/webhook"

echo "✅ Your ngrok webhook URL:"
echo ""
echo "┌─────────────────────────────────────────────────────────┐"
echo "│ $WEBHOOK_URL"
echo "└─────────────────────────────────────────────────────────┘"
echo ""
echo "📋 Copy this URL and paste it in Twilio:"
echo "   https://console.twilio.com/us1/develop/sms/try-it-out/whatsapp-learn"
echo ""
echo "🔗 More info: See YOUR_NGROK_URL.md"
echo ""

# Test the URL
echo "🧪 Testing webhook..."
HEALTH=$(curl -s ${NGROK_URL}/api/v1/health 2>/dev/null)

if echo "$HEALTH" | grep -q "healthy"; then
    echo "✅ Webhook is responding correctly"
else
    echo "⚠️  Warning: Webhook test failed"
    echo "   Make sure Django is running on port 8001"
fi

echo ""
