import React from "react";

export default function TaskTabs({ activeTask, setActiveTask }) {
  const tasks = ["summary", "transcript", "notes", "key_moments"];
  const labels = {
    summary: "📝 Summary",
    transcript: "🎤 Transcript",
    notes: "📚 Notes",
    key_moments: "⏱ Key Moments"
  };

  return (
    <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
      {tasks.map(task => (
        <button
          key={task}
          onClick={() => setActiveTask(task)}
          style={{
            padding: "0.5rem 1rem",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            backgroundColor: activeTask === task ? "#6c5ce7" : "#2d2d44",
            fontWeight: activeTask === task ? "bold" : "normal",
            color: "white"
          }}
        >
          {labels[task]}
        </button>
      ))}
    </div>
  );
}
