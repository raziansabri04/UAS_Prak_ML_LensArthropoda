import google.generativeai as genai
import os
import time
from dotenv import load_dotenv

load_dotenv()

# Urutan model yang akan dicoba, dari yang paling ringan
MODELS_TO_TRY = [
    'gemini-2.0-flash-lite',
    'gemini-2.5-flash-lite',
    'gemini-flash-lite-latest',
    'gemini-flash-latest',
]

class GeminiService:
    def __init__(self):
        genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

    def get_insect_info(self, insect_name):
        prompt = f"""
Berikan informasi mendalam tentang serangga '{insect_name}' dalam format Markdown yang rapi:
1. **Taksonomi**: (Sebutkan kerajaan sampai spesies)
2. **Habitat**: (Di mana mereka tinggal)
3. **Fun Facts**: (Berikan 3 fakta unik)
Gunakan Bahasa Indonesia yang santai tapi edukatif.
"""
        for model_name in MODELS_TO_TRY:
            try:
                print(f"Mencoba model: {model_name}")
                model = genai.GenerativeModel(model_name)
                response = model.generate_content(prompt)
                print(f"Berhasil dengan model: {model_name}")
                return response.text
            except Exception as e:
                print(f"Gagal {model_name}: {e}")
                time.sleep(1)
                continue

        return "Maaf, semua model AI sedang mencapai batas quota Free Tier. Coba lagi beberapa saat."