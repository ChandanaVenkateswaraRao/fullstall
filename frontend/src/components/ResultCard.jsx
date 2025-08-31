import React from "react";

export default function ResultCard({ title, result, onTranslate, lang, onDownload }) {
  if (!result) return null;

  return (
    <div style={{
      backgroundColor: "#2d2d44",
      borderRadius: "12px",
      padding: "1rem",
      marginBottom: "1rem",
      boxShadow: "0 4px 20px rgba(0,0,0,0.5)"
    }}>
      <h2 style={{ color: "#a29bfe", marginBottom: "0.5rem" }}>{title}</h2>

      <textarea
        value={result}
        readOnly
        style={{
          width: "100%",
          height: "200px",
          padding: "0.8rem",
          borderRadius: "8px",
          backgroundColor: "#1e1e2f",
          color: "white",
          resize: "none",
          marginBottom: "0.5rem"
        }}
      ></textarea>

      <div style={{ display: "flex", gap: "0.5rem" }}>
        <button onClick={onTranslate} style={buttonStyleTranslate}>
          🌐 Translate ({lang})
        </button>
        <button onClick={onDownload} style={buttonStyleDownload}>
          ⬇ Download
        </button>
      </div>
    </div>
  );
}

const buttonStyleTranslate = {
  backgroundColor: "#00b894",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "0.5rem 1rem",
  cursor: "pointer",
};

const buttonStyleDownload = {
  backgroundColor: "#6c5ce7",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "0.5rem 1rem",
  cursor: "pointer",
};
