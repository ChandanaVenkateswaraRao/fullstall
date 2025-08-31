import os
from dotenv import load_dotenv

# Load .env file if exists
load_dotenv()

# Gemini API Key
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "AIzaSyBUIwhREno1Zp-NCDPuth9-ZoaGDtZVYRI")  # Replace with your key or keep empty
