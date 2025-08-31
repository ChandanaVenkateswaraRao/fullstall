import React from "react";

export default function VideoPlayer({ src }) {
  if (!src) return null;
  return (
    <div style={{ margin: "1rem 0" }}>
      <video src={src} controls width="100%" style={{ borderRadius: "12px", boxShadow: "0 8px 20px rgba(0,0,0,0.5)" }} />
    </div>
  );
}
