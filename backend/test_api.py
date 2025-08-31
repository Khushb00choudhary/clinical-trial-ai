#!/usr/bin/env python3
"""
Simple test script for the Clinical Trial AI Generator API
"""

import requests
import json
import time

BASE_URL = "http://localhost:8000"

def test_health():
    """Test the health endpoint"""
    try:
        response = requests.get(f"{BASE_URL}/health")
        print(f"Health Check: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"Status: {data.get('status')}")
            print(f"Model Loaded: {data.get('model_loaded')}")
        return response.status_code == 200
    except Exception as e:
        print(f"Health check failed: {e}")
        return False

def test_generate_simple():
    """Test the simple generation endpoint"""
    test_data = {
        "title": "Test Clinical Trial for Diabetes Treatment",
        "objectives": "To evaluate the efficacy and safety of a new diabetes medication in adult patients",
        "methodology": "Randomized, double-blind, placebo-controlled study with 200 participants",
        "results": "Preliminary results show 15% improvement in blood glucose control",
        "conclusion": "The medication demonstrates promising results for diabetes management"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/generate-simple", json=test_data)
        print(f"Simple Generation: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"Generated text length: {len(data.get('generated_text', ''))}")
            print(f"Context used: {data.get('context_used', '')[:100]}...")
        return response.status_code == 200
    except Exception as e:
        print(f"Simple generation test failed: {e}")
        return False

def test_generate_ai():
    """Test the AI generation endpoint"""
    test_data = {
        "title": "AI Test Clinical Trial for Cancer Treatment",
        "objectives": "To assess the effectiveness of immunotherapy in advanced cancer patients",
        "methodology": "Phase II clinical trial with 150 participants",
        "results": "Overall response rate of 25% observed",
        "conclusion": "Immunotherapy shows potential for cancer treatment"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/generate", json=test_data)
        print(f"AI Generation: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"Generated text length: {len(data.get('generated_text', ''))}")
            print(f"Context used: {data.get('context_used', '')[:100]}...")
        return response.status_code == 200
    except Exception as e:
        print(f"AI generation test failed: {e}")
        return False

def main():
    """Run all tests"""
    print("🧪 Testing Clinical Trial AI Generator API")
    print("=" * 50)
    
    # Wait a moment for the server to be ready
    print("Waiting for server to be ready...")
    time.sleep(2)
    
    tests = [
        ("Health Check", test_health),
        ("Simple Generation", test_generate_simple),
        ("AI Generation", test_generate_ai),
    ]
    
    results = []
    for test_name, test_func in tests:
        print(f"\n🔍 Running {test_name}...")
        result = test_func()
        results.append((test_name, result))
        time.sleep(1)  # Small delay between tests
    
    print("\n" + "=" * 50)
    print("📊 Test Results:")
    print("=" * 50)
    
    all_passed = True
    for test_name, result in results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{test_name}: {status}")
        if not result:
            all_passed = False
    
    print("\n" + "=" * 50)
    if all_passed:
        print("🎉 All tests passed! The API is working correctly.")
    else:
        print("⚠️  Some tests failed. Check the server logs for more details.")
    
    return all_passed

if __name__ == "__main__":
    main()
