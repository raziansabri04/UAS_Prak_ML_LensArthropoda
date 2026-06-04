"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Upload, Bug, Info, Loader2, RefreshCw, CheckCircle2 } from "lucide-react";

export default function InsectIdentifier() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const response = await fetch("http://localhost:8000/predict", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert("Gagal terhubung ke server backend!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{
      minHeight: "100vh",
      backgroundColor: "#020617",
      color: "#f1f5f9",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 24px",
    }}>

      {/* HEADER */}
      <div style={{ textAlign: "center", marginBottom: "36px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", marginBottom: "12px" }}>
          <Bug color="#34d399" size={52} />
          <h1 style={{ fontSize: "4.5rem", fontWeight: 900, letterSpacing: "-0.04em", fontStyle: "italic", textTransform: "uppercase", margin: 0 }}>
            LensArthropoda
          </h1>
        </div>
        <p style={{ color: "#94a3b8", fontWeight: 500, letterSpacing: "0.3em", fontSize: "0.75rem", textTransform: "uppercase", margin: 0 }}>
          Smart Insect Classifier & AI Insights
        </p>
      </div>

      {/* KOTAK UTAMA — max 760px agar tidak terlalu lebar tapi juga tidak kecil */}
      <div style={{ width: "100%", maxWidth: "760px" }}>

        {/* CARD */}
        <div style={{
          backgroundColor: "rgba(15,23,42,0.7)",
          border: "1px solid #1e293b",
          borderRadius: "28px",
          padding: "40px",
          boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
        }}>
          {!preview ? (
            /* DROPZONE */
            <label
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                height: "340px",
                border: "2px dashed #334155",
                borderRadius: "18px",
                cursor: "pointer",
                transition: "all 0.3s",
              }}
              onMouseOver={e => (e.currentTarget.style.borderColor = "#10b981")}
              onMouseOut={e => (e.currentTarget.style.borderColor = "#334155")}
            >
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", textAlign: "center" }}>
                <div style={{ padding: "22px", backgroundColor: "#1e293b", borderRadius: "18px" }}>
                  <Upload size={40} color="white" />
                </div>
                <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#e2e8f0", margin: 0 }}>Choose File</h2>
                <p style={{ color: "#64748b", fontSize: "0.9rem", margin: 0 }}>or Drop Image Here</p>
                <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
                  {["PNG", "JPG", "JPEG"].map(ext => (
                    <span key={ext} style={{ padding: "5px 14px", backgroundColor: "#1e293b", borderRadius: "999px", fontSize: "11px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.1em" }}>
                      {ext}
                    </span>
                  ))}
                </div>
              </div>
              <input type="file" style={{ display: "none" }} onChange={handleFileChange} accept="image/*" />
            </label>
          ) : (
            /* PREVIEW */
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ position: "relative", width: "100%", height: "380px", backgroundColor: "#000", borderRadius: "18px", overflow: "hidden", border: "1px solid #1e293b", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={preview} alt="Preview" style={{ height: "100%", width: "100%", objectFit: "contain", padding: "12px" }} />
                <button
                  onClick={() => { setFile(null); setPreview(null); setResult(null); }}
                  style={{ position: "absolute", top: "14px", right: "14px", padding: "8px", backgroundColor: "rgba(0,0,0,0.7)", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.1)", cursor: "pointer" }}
                >
                  <RefreshCw size={18} color="white" />
                </button>
              </div>

              {!result && (
                <button
                  onClick={handleUpload}
                  disabled={loading}
                  style={{ width: "100%", padding: "18px", backgroundColor: "#059669", color: "white", borderRadius: "14px", fontWeight: 900, fontSize: "1.1rem", letterSpacing: "0.15em", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", opacity: loading ? 0.6 : 1 }}
                >
                  {loading ? <><Loader2 size={22} className="animate-spin" /> ANALYZING...</> : "START IDENTIFICATION"}
                </button>
              )}
            </div>
          )}

          {/* HASIL PREDIKSI */}
          {result && (
            <div style={{ marginTop: "32px", paddingTop: "32px", borderTop: "1px solid #1e293b", display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#34d399", justifyContent: "center" }}>
                <CheckCircle2 size={18} />
                <span style={{ fontSize: "11px", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.3em" }}>Identification Complete</span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "16px" }}>
                <div style={{ backgroundColor: "#0f172a", border: "1px solid #1e293b", padding: "28px", borderRadius: "18px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "10px" }}>
                  <p style={{ fontSize: "10px", fontWeight: 900, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.15em", margin: 0 }}>Detected Species</p>
                  <h2 style={{ fontSize: "1.6rem", fontWeight: 900, fontStyle: "italic", color: "#34d399", lineHeight: 1.2, margin: 0, textTransform: "capitalize" }}>{result.insect_name}</h2>
                  <div style={{ padding: "4px 14px", backgroundColor: "rgba(16,185,129,0.1)", borderRadius: "999px" }}>
                    <p style={{ fontSize: "12px", fontWeight: 700, color: "#10b981", margin: 0 }}>{result.confidence} Match</p>
                  </div>
                </div>

                <div style={{ backgroundColor: "#0f172a", border: "1px solid #1e293b", padding: "28px", borderRadius: "18px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#94a3b8", borderBottom: "1px solid #1e293b", paddingBottom: "12px" }}>
                    <Info size={16} />
                    <span style={{ fontSize: "10px", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em" }}>AI Insights Gemini</span>
                  </div>
                  <div className="prose prose-invert prose-emerald" style={{ fontSize: "13px", lineHeight: 1.7, color: "#cbd5e1", overflowY: "auto", maxHeight: "260px" }}>
                    <ReactMarkdown>{result.insights}</ReactMarkdown>
                  </div>
                </div>
              </div>

              <button
                onClick={() => { setFile(null); setPreview(null); setResult(null); }}
                style={{ width: "100%", padding: "14px", border: "1px solid #1e293b", backgroundColor: "transparent", borderRadius: "14px", fontSize: "11px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.4em", cursor: "pointer" }}
              >
                Identify Another Image
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer style={{ textAlign: "center", fontSize: "10px", color: "#475569", textTransform: "uppercase", letterSpacing: "0.4em", marginTop: "24px" }}>
          Praktikum Machine Learning  • 2026
        </footer>
      </div>
    </main>
  );
}
