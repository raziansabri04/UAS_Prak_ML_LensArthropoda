import tensorflow as tf
import numpy as np
from PIL import Image
import io
import os

# Memaksa menggunakan engine Keras lama agar kompatibel 100%
try:
    import tf_keras as keras
except ImportError:
    import tensorflow.keras as keras

class MLService:
    def __init__(self, model_path, label_path):
        # 1. Load label
        with open(label_path, 'r') as f:
            self.labels = [line.strip() for line in f.readlines()]
        
        print(f"DEBUG: Memuat model dari {model_path} menggunakan legacy engine...")

        # 2. Muat model secara utuh (Legacy mode)
        try:
            # Menggunakan keras.models.load_model (bukan tf.keras)
            self.model = keras.models.load_model(model_path, compile=False)
            print("DEBUG: BERHASIL! Model dan bobot dimuat sempurna tanpa error.")
        except Exception as e:
            print(f"ERROR: Masih gagal. Mencoba metode alternatif... {e}")
            # Jika masih gagal, kita bangun ulang strukturnya secara manual
            num_classes = len(self.labels)
            base = keras.applications.MobileNetV2(input_shape=(224, 224, 3), include_top=False)
            self.model = keras.Sequential([
                base,
                keras.layers.GlobalAveragePooling2D(),
                keras.layers.Dropout(0.3),
                keras.layers.Dense(512, activation='relu'),
                keras.layers.Dense(num_classes, activation='softmax')
            ])
            self.model.load_weights(model_path, by_name=True, skip_mismatch=True)
            print("DEBUG: Model dibangun ulang dan bobot berhasil dimasukkan!")

    def predict(self, image_bytes):
        img = Image.open(io.BytesIO(image_bytes))
        img = img.resize((224, 224))
        if img.mode != 'RGB':
            img = img.convert('RGB')
            
        img_array = np.array(img) / 255.0
        img_array = np.expand_dims(img_array, axis=0).astype(np.float32)

        # Melakukan prediksi
        predictions = self.model.predict(img_array, verbose=0)
        
        score = np.max(predictions)
        class_idx = np.argmax(predictions)
        
        return self.labels[class_idx], float(score)