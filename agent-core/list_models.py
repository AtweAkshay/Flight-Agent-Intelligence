import os
from dotenv import load_dotenv
from google import genai

# Load environment variables
if not load_dotenv():
    load_dotenv(".env.txt")

api_key = os.getenv("GOOGLE_API_KEY")

if not api_key:
    print("❌ Error: GOOGLE_API_KEY not found. Check your .env file.")
else:
    print(f"🔑 Using API Key: {api_key[:5]}...{api_key[-5:]}")
    print("📋 Listing available models...\n")
    
    client = genai.Client(api_key=api_key)
    
    # List and print all models
    for model in client.models.list():
        print(f"- {model.name}")
