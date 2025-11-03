#!/bin/bash

# TaxSmart WhatsApp Bot - Seamless Setup Script
# This script helps you get your WhatsApp bot running quickly

set -e

echo "🚀 TaxSmart WhatsApp Bot Setup"
echo "================================"
echo ""

# Check if backend is running
echo "📋 Checking backend status..."
if curl -s http://localhost:8001/api/v1/health > /dev/null 2>&1; then
    echo "✅ Django backend is running on port 8001"
else
    echo "❌ Django backend is NOT running"
    echo ""
    echo "Please start the backend first:"
    echo "  cd backend"
    echo "  python3 manage.py runserver 8001"
    echo ""
    exit 1
fi

# Check if ngrok is installed
echo ""
echo "📋 Checking ngrok installation..."
if command -v ngrok &> /dev/null; then
    echo "✅ ngrok is installed at: $(which ngrok)"
else
    echo "❌ ngrok is NOT installed"
    echo ""
    echo "Install ngrok:"
    echo "  https://ngrok.com/download"
    echo ""
    exit 1
fi

# Check if ngrok is already running
echo ""
echo "📋 Checking if ngrok is running..."
if pgrep -x "ngrok" > /dev/null; then
    echo "⚠️  ngrok is already running"
    echo ""
    echo "Getting current ngrok URL..."
    
    # Try to get ngrok URL from API
    NGROK_URL=$(curl -s http://localhost:4040/api/tunnels | grep -o '"public_url":"https://[^"]*' | head -1 | cut -d'"' -f4)
    
    if [ -n "$NGROK_URL" ]; then
        echo ""
        echo "✅ Found ngrok tunnel:"
        echo "   $NGROK_URL"
    else
        echo "❌ Could not retrieve ngrok URL"
        echo "   Please check ngrok manually at: http://localhost:4040"
    fi
else
    echo "⚠️  ngrok is NOT running"
    echo ""
    echo "Starting ngrok..."
    echo "  ngrok http 8001"
    echo ""
    echo "You need to start ngrok manually in a new terminal:"
    echo "  ngrok http 8001"
    echo ""
    echo "Then run this script again."
    exit 1
fi

echo ""
echo "================================"
echo "📝 NEXT STEPS:"
echo "================================"
echo ""
echo "1. Copy your ngrok URL:"
echo "   $NGROK_URL"
echo ""
echo "2. Go to Twilio Console:"
echo "   https://console.twilio.com/us1/develop/sms/try-it-out/whatsapp-learn"
echo ""
echo "3. Set 'When a message comes in' to:"
echo "   ${NGROK_URL}/api/v1/whatsapp/webhook"
echo ""
echo "4. Method: POST"
echo ""
echo "5. Click SAVE"
echo ""
echo "6. Join WhatsApp Sandbox:"
echo "   - Open WhatsApp"
echo "   - Send to: +1 (415) 523-8886"
echo "   - Message: join <your-code>"
echo ""
echo "7. Test the bot:"
echo "   Send: 'Calculate PAYE for ₦100000'"
echo ""
echo "================================"
echo "🔗 Useful Links:"
echo "================================"
echo "Twilio Console: https://console.twilio.com"
echo "ngrok Dashboard: http://localhost:4040"
echo "Backend Health: http://localhost:8001/api/v1/health"
echo "ngrok Web UI: http://localhost:4040/inspect/http"
echo ""
echo "✅ Setup check complete!"
