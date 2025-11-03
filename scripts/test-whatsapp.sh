#!/bin/bash

# TaxSmart WhatsApp Bot - Test Script
# Simulates WhatsApp messages to test your bot locally

echo "🧪 Testing TaxSmart WhatsApp Bot"
echo "================================"
echo ""

# Test 1: Health Check
echo "Test 1: Health Check"
echo "--------------------"
HEALTH=$(curl -s http://localhost:8001/api/v1/health)
echo "Response: $HEALTH"

if echo "$HEALTH" | grep -q "healthy"; then
    echo "✅ Backend is healthy"
else
    echo "❌ Backend health check failed"
    exit 1
fi

echo ""

# Test 2: PAYE Calculation
echo "Test 2: PAYE Calculation"
echo "------------------------"
echo "Sending: 'Calculate PAYE for ₦100000'"
RESPONSE=$(curl -s -X POST http://localhost:8001/api/v1/whatsapp/webhook \
  -d "From=whatsapp:+2348012345678" \
  -d "Body=Calculate PAYE for ₦100000")

echo "Response: $RESPONSE"

if echo "$RESPONSE" | grep -q "₦"; then
    echo "✅ PAYE calculation works"
else
    echo "⚠️  Check response format"
fi

echo ""

# Test 3: VAT Calculation
echo "Test 3: VAT Calculation"
echo "-----------------------"
echo "Sending: 'Calculate VAT for ₦50000'"
RESPONSE=$(curl -s -X POST http://localhost:8001/api/v1/whatsapp/webhook \
  -d "From=whatsapp:+2348012345678" \
  -d "Body=Calculate VAT for ₦50000")

echo "Response: $RESPONSE"

if echo "$RESPONSE" | grep -q "₦"; then
    echo "✅ VAT calculation works"
else
    echo "⚠️  Check response format"
fi

echo ""

# Test 4: AI Query
echo "Test 4: AI Query"
echo "----------------"
echo "Sending: 'What is PAYE tax?'"
RESPONSE=$(curl -s -X POST http://localhost:8001/api/v1/whatsapp/webhook \
  -d "From=whatsapp:+2348012345678" \
  -d "Body=What is PAYE tax?")

echo "Response: $RESPONSE"

if echo "$RESPONSE" | grep -q "PAYE"; then
    echo "✅ AI query works"
else
    echo "⚠️  Check AI response"
fi

echo ""
echo "================================"
echo "🎉 Testing complete!"
echo ""
echo "If all tests passed, your bot is ready!"
echo "Now test via real WhatsApp:"
echo "  Send to: +1 (415) 523-8886"
echo "  Message: Calculate PAYE for ₦100000"
echo ""
