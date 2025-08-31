// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAsCnS19hqikIVSM-MU_WswmuPegp_iqqA",
  authDomain: "auth-b18e1.firebaseapp.com",
  projectId: "auth-b18e1",
  storageBucket: "auth-b18e1.appspot.com", // ✅ fixed
  messagingSenderId: "958281157173",
  appId: "1:958281157173:web:56103f5b99a9561c8eff7c"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
