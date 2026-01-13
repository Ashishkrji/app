#!/usr/bin/env python3
"""
Backend API Testing Script
Tests the contact and admissions API endpoints
"""

import requests
import json
import sys
from datetime import datetime

# Get backend URL from frontend .env
BACKEND_URL = "https://premier-school-1.preview.emergentagent.com/api"

def test_contact_api():
    """Test POST /api/contact endpoint"""
    print("Testing POST /api/contact...")
    
    # Sample contact data
    contact_data = {
        "name": "Sarah Johnson",
        "email": "sarah.johnson@email.com",
        "phone": "+1-555-0123",
        "subject": "Inquiry about enrollment process",
        "message": "Hello, I would like to learn more about your school's enrollment process for my 8-year-old daughter. Could you please provide information about admission requirements and available programs?"
    }
    
    try:
        response = requests.post(
            f"{BACKEND_URL}/contact",
            json=contact_data,
            headers={"Content-Type": "application/json"},
            timeout=30
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response Headers: {dict(response.headers)}")
        
        if response.status_code == 200:
            response_json = response.json()
            print(f"Response JSON: {json.dumps(response_json, indent=2)}")
            
            # Validate response structure
            required_fields = ["id", "name", "email", "phone", "message", "created_at"]
            missing_fields = [field for field in required_fields if field not in response_json]
            
            if missing_fields:
                print(f"❌ Missing required fields in response: {missing_fields}")
                return False
            
            # Validate data matches input
            if (response_json["name"] == contact_data["name"] and 
                response_json["email"] == contact_data["email"] and
                response_json["phone"] == contact_data["phone"] and
                response_json["message"] == contact_data["message"]):
                print("✅ Contact API test passed - data matches input")
                return True
            else:
                print("❌ Response data doesn't match input data")
                return False
        else:
            print(f"❌ Contact API failed with status {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Request failed: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"❌ Invalid JSON response: {e}")
        return False

def test_admissions_api():
    """Test POST /api/admissions endpoint"""
    print("\nTesting POST /api/admissions...")
    
    # Sample admissions data
    admissions_data = {
        "parentName": "Michael Chen",
        "studentName": "Emma Chen",
        "email": "michael.chen@email.com",
        "phone": "+1-555-0456",
        "grade": "Grade 3",
        "message": "We are interested in enrolling Emma for the upcoming academic year. She has been homeschooled and is excited to join a traditional classroom environment."
    }
    
    try:
        response = requests.post(
            f"{BACKEND_URL}/admissions",
            json=admissions_data,
            headers={"Content-Type": "application/json"},
            timeout=30
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response Headers: {dict(response.headers)}")
        
        if response.status_code == 200:
            response_json = response.json()
            print(f"Response JSON: {json.dumps(response_json, indent=2)}")
            
            # Validate response structure
            required_fields = ["id", "parentName", "studentName", "email", "phone", "grade", "created_at"]
            missing_fields = [field for field in required_fields if field not in response_json]
            
            if missing_fields:
                print(f"❌ Missing required fields in response: {missing_fields}")
                return False
            
            # Validate data matches input
            if (response_json["parentName"] == admissions_data["parentName"] and 
                response_json["studentName"] == admissions_data["studentName"] and
                response_json["email"] == admissions_data["email"] and
                response_json["phone"] == admissions_data["phone"] and
                response_json["grade"] == admissions_data["grade"]):
                print("✅ Admissions API test passed - data matches input")
                return True
            else:
                print("❌ Response data doesn't match input data")
                return False
        else:
            print(f"❌ Admissions API failed with status {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Request failed: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"❌ Invalid JSON response: {e}")
        return False

def main():
    """Run all API tests"""
    print(f"Starting API tests against: {BACKEND_URL}")
    print(f"Test started at: {datetime.now()}")
    print("=" * 60)
    
    # Test results
    contact_result = test_contact_api()
    admissions_result = test_admissions_api()
    
    print("\n" + "=" * 60)
    print("TEST SUMMARY:")
    print(f"Contact API: {'✅ PASSED' if contact_result else '❌ FAILED'}")
    print(f"Admissions API: {'✅ PASSED' if admissions_result else '❌ FAILED'}")
    
    if contact_result and admissions_result:
        print("\n🎉 All tests passed!")
        return 0
    else:
        print("\n⚠️  Some tests failed!")
        return 1

if __name__ == "__main__":
    sys.exit(main())