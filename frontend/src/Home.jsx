import React from "react";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "./firebase";
import { useNavigate } from "react-router-dom";
import "./home.css";

export default function Home() {
  const navigate = useNavigate();
  const provider = new GoogleAuthProvider();

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
      navigate("/dashboard");
    } catch (error) {
      console.error("Login Error:", error);
      alert("Login failed! Please try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Welcome to AI Video Processor</h1>
        <p>Login with your Google account to continue</p>
        <button className="google-btn" onClick={handleLogin}>
          Login with Google
        </button>
      </div>
    </div>
  );
}
