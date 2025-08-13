// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";  // <-- add this

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAI1ak9gfl6ywb49J0WNxCfJVpEX-PVEgQ",
  authDomain: "krishiudyog-b3470.firebaseapp.com",
  projectId: "krishiudyog-b3470",
  storageBucket: "krishiudyog-b3470.appspot.com",   // <-- fix this to ".appspot.com"
  messagingSenderId: "593196495163",
  appId: "1:593196495163:web:601e209c2769d22426071e",
  measurementId: "G-PQBH9HZX7N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);   // <-- add this
