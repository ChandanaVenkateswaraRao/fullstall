import React from "react";

export default function ResultPanel({ result, onTranslate, lang }) {
  if (!result) return null;
  return (
    <div style={{ marginTop: "1rem" }}>
      <textarea
        value={result}
        readOnly
        style={{
          width: "100%",
          height: "300px",
          padding: "1rem",
          borderRadius: "10px",
          backgroundColor: "#2d2d44",
          color: "white",
        }}
      ></textarea>
      <button
        onClick={onTranslate}
        style={{
          marginTop: "0.5rem",
          backgroundColor: "#00b894",
          color: "white",
          border: "none",
          padding: "0.5rem 1rem",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        🌐 Translate ({lang})
      </button>
    </div>
  );
}
