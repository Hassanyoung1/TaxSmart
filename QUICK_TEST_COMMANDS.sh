#!/bin/bash
# Quick Test Commands for TaxSmart API
# Run these to manually test endpoints

BASE_URL="http://localhost:8000/api/v1"

echo "🧪 TaxSmart Quick Test Commands"
echo "================================"
echo ""

echo "1️⃣  Health Check:"
echo "curl $BASE_URL/health"
echo ""

echo "2️⃣  PAYE Calculation (₦250k monthly):"
echo "curl -X POST $BASE_URL/tax/calculate \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"user_phone\": \"+2348012345678\", \"tax_type\": \"PAYE\", \"income\": 250000, \"period\": \"monthly\"}'"
echo ""

echo "3️⃣  VAT Calculation (₦1M):"
echo "curl -X POST $BASE_URL/tax/calculate \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"user_phone\": \"+2348012345678\", \"tax_type\": \"VAT\", \"income\": 1000000}'"
echo ""

echo "4️⃣  AI Query:"
echo "curl -X POST $BASE_URL/ai/response \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"user_phone\": \"+2348012345678\", \"message\": \"What is PAYE?\"}'"
echo ""

echo "5️⃣  User History:"
echo "curl '$BASE_URL/user/history?phone=%2B2348012345678'"
echo ""

echo "6️⃣  Run Full Test Suite:"
echo "python3 test_api.py"
echo ""

echo "================================"
echo "📝 Copy and paste these commands to test!"
