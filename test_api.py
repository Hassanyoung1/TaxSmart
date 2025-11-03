#!/usr/bin/env python3
"""
TaxSmart API Test Script
Tests all endpoints to verify functionality
"""
import requests
import json

BASE_URL = "http://localhost:8000/api/v1"

def test_health():
    """Test health endpoint."""
    print("\n🏥 Testing health endpoint...")
    response = requests.get(f"{BASE_URL}/health")
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
    assert response.status_code == 200
    assert response.json()['status'] == 'healthy'
    print("✅ Health check passed")

def test_paye_calculation():
    """Test PAYE calculation."""
    print("\n💰 Testing PAYE calculation...")
    payload = {
        "user_phone": "+2341234567890",
        "tax_type": "PAYE",
        "income": 250000,
        "period": "monthly"
    }
    response = requests.post(f"{BASE_URL}/tax/calculate", json=payload)
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Response: {json.dumps(data, indent=2)}")
    assert response.status_code == 200
    assert '₦' in data['result']['tax']
    assert '[VERIFY SOURCE]' in data['result']['note']
    print("✅ PAYE calculation passed")

def test_vat_calculation():
    """Test VAT calculation."""
    print("\n🧾 Testing VAT calculation...")
    payload = {
        "user_phone": "+2341234567890",
        "tax_type": "VAT",
        "income": 1000000
    }
    response = requests.post(f"{BASE_URL}/tax/calculate", json=payload)
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Response: {json.dumps(data, indent=2)}")
    assert response.status_code == 200
    assert data['result']['rate'] == 0.075
    print("✅ VAT calculation passed")

def test_ai_response():
    """Test AI response endpoint."""
    print("\n🤖 Testing AI response...")
    payload = {
        "user_phone": "+2341234567890",
        "message": "What is PAYE tax in Nigeria?"
    }
    response = requests.post(f"{BASE_URL}/ai/response", json=payload)
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Response: {json.dumps(data, indent=2)}")
    assert response.status_code == 200
    assert 'reply' in data
    print("✅ AI response passed")

def test_user_history():
    """Test user history endpoint."""
    print("\n📜 Testing user history...")
    response = requests.get(f"{BASE_URL}/user/history", params={"phone": "+2341234567890"})
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Response: Found {len(data['queries'])} queries")
    assert response.status_code == 200
    assert 'queries' in data
    print("✅ User history passed")

def main():
    """Run all tests."""
    print("=" * 60)
    print("🚀 TaxSmart API Test Suite")
    print("=" * 60)
    
    try:
        test_health()
        test_paye_calculation()
        test_vat_calculation()
        test_ai_response()
        test_user_history()
        
        print("\n" + "=" * 60)
        print("✅ All tests passed successfully!")
        print("=" * 60)
    except Exception as e:
        print(f"\n❌ Test failed: {e}")
        return 1
    
    return 0

if __name__ == "__main__":
    exit(main())
