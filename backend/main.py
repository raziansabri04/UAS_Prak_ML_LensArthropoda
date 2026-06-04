from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from ml_service import MLService
from gemini_service import GeminiService

app = FastAPI()

# Izinkan Frontend mengakses Backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

import os

# Mencari lokasi folder 'backend' secara otomatis
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Menggabungkan path ke file model dan label
MODEL_PATH = os.path.join(BASE_DIR, "artifacts", "insect_model.h5")
LABEL_PATH = os.path.join(BASE_DIR, "artifacts", "labels.txt")

print(f"DEBUG: Mencari file di -> {MODEL_PATH}")
print(f"DEBUG: Apakah file benar-benar ada? -> {os.path.exists(MODEL_PATH)}")
if os.path.exists(os.path.join(BASE_DIR, "artifacts")):
    print(f"DEBUG: Isi folder artifacts: {os.listdir(os.path.join(BASE_DIR, 'artifacts'))}")

# Inisialisasi Service
ml_service = MLService(MODEL_PATH, LABEL_PATH)
gemini_service = GeminiService()

@app.post("/predict")
async def predict_insect(file: UploadFile = File(...)):
    # 1. Baca file yang diupload
    image_bytes = await file.read()
    
    # 2. Prediksi Nama Serangga menggunakan Model ML
    insect_name, confidence = ml_service.predict(image_bytes)
    
    # 3. Ambil wawasan dari Gemini AI
    ai_insights = gemini_service.get_insect_info(insect_name)
    
    return {
        "insect_name": insect_name,
        "confidence": f"{confidence:.2%}",
        "insights": ai_insights
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)