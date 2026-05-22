import os
import sys
import time
import json
import smtplib
import schedule
from email.mime.text import MIMEText
from dotenv import load_dotenv

try:
    from google import genai
except ImportError:
    sys.exit("❌ Error: The 'google-genai' library is missing. Run: pip install google-genai")

try:
    from serpapi import GoogleSearch
except ImportError:
    sys.exit("❌ Error: The 'google-search-results' library is missing. Run: pip install google-search-results")

# 1. Load the keys from your .env file
load_dotenv()
# Try loading .env, if that fails, try .env.txt (common on Windows)
if not load_dotenv():
    load_dotenv(".env.txt")

GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
SERPAPI_KEY = os.getenv("SERPAPI_KEY")
EMAIL_SENDER = os.getenv("EMAIL_SENDER")
EMAIL_PASSWORD = os.getenv("EMAIL_PASSWORD")
EMAIL_RECEIVER = os.getenv("EMAIL_RECEIVER")

def get_flight_preferences(user_prompt):
    """Asks the AI to understand what you want."""
    print("🤖 AI is reading your request...")
    client = genai.Client(api_key=GOOGLE_API_KEY)
    
    instruction = """
    Extract these details from the user's prompt into JSON format:
    - departure_id (Airport code like JFK)
    - arrival_id (Airport code like LHR)
    - outbound_date (YYYY-MM-DD)
    - return_date (YYYY-MM-DD or null)
    - max_price (number or null)
    """
    
    # Try multiple models in case of version/quota issues
    models = ['gemini-1.5-flash', 'gemini-1.5-flash-001', 'gemini-2.0-flash']
    last_error = None

    for model_name in models:
        try:
            response = client.models.generate_content(
                model=model_name,
                contents=f"{instruction}\nUser said: {user_prompt}"
            )
            clean_json = response.text.replace('```json', '').replace('```', '').strip()
            return json.loads(clean_json), None
        except Exception as e:
            print(f"⚠️ Model {model_name} failed: {e}")
            last_error = e

    print(f"❌ All AI models failed. Last error: {last_error}")
    return None, str(last_error)

def check_flights(preferences, send_alert=True):
    """Checks Google Flights via SerpApi."""
    print(f"🔎 Checking flights: {preferences['departure_id']} -> {preferences['arrival_id']}")
    
    params = {
        "engine": "google_flights",
        "departure_id": preferences['departure_id'],
        "arrival_id": preferences['arrival_id'],
        "outbound_date": preferences['outbound_date'],
        "currency": "USD",
        "api_key": SERPAPI_KEY
    }
    
    if preferences.get('return_date'):
        params["return_date"] = preferences['return_date']

    try:
        search = GoogleSearch(params)
        results = search.get_dict()
        
        # Grab the best flight option
        best_flights = results.get('best_flights', [])
        if best_flights:
            flight = best_flights[0]
            price = flight.get('price', 0)
            print(f"💰 Found a flight for ${price}")
            
            # If price is lower than your max budget, send email
            if send_alert and preferences['max_price'] and price <= preferences['max_price']:
                send_email(flight, price)
            else:
                print(f"   (Too expensive. You wanted under ${preferences['max_price']})")
        else:
            print("   No flights found right now.")
        
        return best_flights
            
    except Exception as e:
        print(f"❌ Search Error: {e}")
        return []

def send_email(flight, price):
    """Sends the alert."""
    subject = f"✈️ DEAL ALERT: Flight for ${price}!"
    body = f"Found a flight on {flight['flights'][0]['airline']} for ${price}."
    
    msg = MIMEText(body)
    msg['Subject'] = subject
    msg['From'] = EMAIL_SENDER
    msg['To'] = EMAIL_RECEIVER

    try:
        with smtplib.SMTP_SSL('smtp.gmail.com', 465) as server:
            server.login(EMAIL_SENDER, EMAIL_PASSWORD)
            server.send_message(msg)
        print("📧 Email sent successfully!")
    except Exception as e:
        print(f"❌ Email Error: {e}")

# --- SET YOUR REQUEST HERE ---
MY_REQUEST = "I want a flight from New York to London on 2025-05-10. My budget is $600."

if __name__ == "__main__":
    # 1. Understand the request
    prefs, err = get_flight_preferences(MY_REQUEST)
    
    if prefs:
        # 2. Check immediately
        check_flights(prefs)
        
        # 3. Keep checking every 6 hours
        print("🕒 Agent is running. Checking every 6 hours...")
        schedule.every(6).hours.do(check_flights, preferences=prefs)
        
        while True:
            schedule.run_pending()
            time.sleep(1)
