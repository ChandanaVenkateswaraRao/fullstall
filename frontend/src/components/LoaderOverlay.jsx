import React from "react";

export default function LoaderOverlay({ visible }) {
  if (!visible) return null;
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.7)",
        backdropFilter: "blur(5px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div style={{
        padding: "1rem 2rem",
        background: "rgba(50,50,70,0.85)",
        borderRadius: "15px",
        maxWidth: "90%",
        textAlign: "center",
        color: "white",
        fontSize: "1.5rem",
      }}>
        ⏳ Processing... Please wait
      </div>
    </div>
  );
}
