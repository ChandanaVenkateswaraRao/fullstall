import React, { useEffect, useState } from "react";
import { auth } from "./firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";
import { FaFileVideo, FaBook, FaClock, FaListAlt } from "react-icons/fa";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [videoURL, setVideoURL] = useState("");
  const [file, setFile] = useState(null);
  const [processedVideos, setProcessedVideos] = useState([]);
  const [language, setLanguage] = useState("English");
  const [activeTab, setActiveTab] = useState("summary");
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (currentUser) setUser(currentUser);
      else navigate("/");
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  const handleProcess = async () => {
    alert("Connect your backend to process videos."); // placeholder
  };

  if (!user) return <p>Loading...</p>;

  const taskIcons = {
    summary: <FaFileVideo />,
    transcript: <FaBook />,
    key_moments: <FaClock />,
    notes: <FaListAlt />,
  };

  return (
    <div className="dashboard-vertical">
      {/* Top bar */}
      <header className="top-bar">
        <div className="title">🎬 AI Video Processor</div>
        <div className="user-info">
          <img src={user.photoURL} alt="User" className="user-avatar" />
          <span>{user.displayName}</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </header>

      {/* Centered main container */}
      <div className="center-container">
        {/* Tabs */}
        <div className="tabs">
          {["summary", "transcript", "key_moments", "notes"].map((tab) => (
            <div
              key={tab}
              className={`tab-item ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {taskIcons[tab]} {tab.replace("_", " ").toUpperCase()}
            </div>
          ))}
        </div>

        {/* Video input */}
        <div className="video-input-card">
          <input
            type="text"
            placeholder="YouTube URL..."
            value={videoURL}
            onChange={(e) => setVideoURL(e.target.value)}
            className="input-box"
          />
          <div className="or-divider">OR</div>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setFile(e.target.files[0])}
            className="input-box"
          />
          <div className="select-group">
            <label>Language:</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="English">English</option>
              <option value="Spanish">Spanish</option>
              <option value="French">French</option>
            </select>
          </div>
          <button className="process-btn" onClick={handleProcess}>
            Process Video
          </button>
        </div>

        {/* Processed videos */}
        <div className="processed-videos">
          {processedVideos
            .filter((v) => v.task === activeTab)
            .map((video, i) => (
              <div key={i} className="video-card">
                <div className="card-header">
                  <h3>{video.name}</h3>
                  <span className="task-badge">{video.task.toUpperCase()}</span>
                </div>
                <p className="language-label">{video.language}</p>
                <p className="summary-text">{video.summary}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
