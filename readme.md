# 🐞 LensArthropoda: Smart Insect Identifier & AI Insights

LensArthropoda adalah sistem identifikasi serangga otomatis berbasis Web yang menggabungkan kekuatan **Deep Learning** untuk visi komputer dan **Large Language Model (LLM)** untuk wawasan edukatif.

## 🚀 Fitur Utama
- **Klasifikasi 118 Spesies:** Menggunakan arsitektur MobileNetV2 yang dioptimasi untuk akurasi tinggi.
- **AI Insights:** Integrasi Google Gemini 1.5 Flash untuk memberikan info Taksonomi, Habitat, dan Fakta Unik.
- **Retry Logic:** Sistem cerdas yang mencoba berbagai model Gemini jika terjadi limitasi kuota (Free Tier).
- **Modern UI:** Antarmuka responsif menggunakan Next.js dan Tailwind CSS dengan tema Dark Mode.

## 🛠️ Tech Stack
- **Frontend:** Next.js, Tailwind CSS, Lucide Icons.
- **Backend:** FastAPI (Python), Uvicorn.
- **Machine Learning:** TensorFlow/Keras, MobileNetV2 (Transfer Learning).
- **AI Integration:** Google Generative AI (Gemini API).

## 📂 Struktur Folder
```text
TugasUasMl/
├── backend/            # FastAPI Server & ML Logic
│   ├── artifacts/      # Model (.h5/.keras) & Labels
│   ├── main.py
│   ├── ml_service.py
│   └── gemini_service.py
├── frontend/           # Next.js Application
│   ├── app/
│   └── tailwind.config.ts
└── files/              # Dokumentasi & Notebook
    ├── notebook.ipynb
    └── laporan.pdf

## ⚙️ Cara Menjalankan
1. Backend

    Masuk ke folder backend: cd backend

    Pasang library: pip install -r requirements.txt

    Buat file .env dan isi: GEMINI_API_KEY=KODE_ANDA

    Jalankan server: python main.py

2. Frontend

    Masuk ke folder frontend: cd frontend

    Pasang library: npm install

    Jalankan: npm run dev

    Buka http://localhost:3000
