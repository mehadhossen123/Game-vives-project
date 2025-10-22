// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBdIyhuQW9pmqnpleNQQSp4mJcC6Y14Y5c",
  authDomain: "game-hub-61252.firebaseapp.com",
  projectId: "game-hub-61252",
  storageBucket: "game-hub-61252.firebasestorage.app",
  messagingSenderId: "1040386127189",
  appId: "1:1040386127189:web:1cbdb9ea474f96b90e2bdc",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
