// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-database.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCrH8gn6FBcxvlcS_IY0UBh30t5QYflgi8",
  authDomain: "streamingkuy-35633.firebaseapp.com",
  projectId: "streamingkuy-35633",
  storageBucket: "streamingkuy-35633.firebasestorage.app",
  messagingSenderId: "619233863090",
  appId: "1:619233863090:web:6a449cef03d581d53cb0ab",
  measurementId: "G-E57G5D2GKF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };