import React from "react";

export default function VideoUploader({ file, setFile, youtubeUrl, setYoutubeUrl }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1rem" }}>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        style={{
          padding: "0.5rem",
          borderRadius: "8px",
          backgroundColor: "#2d2d44",
          color: "white",
          cursor: "pointer"
        }}
      />
      <input
        type="text"
        placeholder="Paste YouTube URL"
        value={youtubeUrl}
        onChange={(e) => setYoutubeUrl(e.target.value)}
        style={{
          padding: "0.5rem",
          borderRadius: "8px",
          backgroundColor: "#2d2d44",
          color: "white"
        }}
      />
    </div>
  );
}
