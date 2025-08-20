// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD6k63b3PevUwbgQ8oPESZA0tZJSpomMB8",
  authDomain: "week8-91a64.firebaseapp.com",
  projectId: "week8-91a64",
  storageBucket: "week8-91a64.firebasestorage.app",
  messagingSenderId: "13882744723",
  appId: "1:13882744723:web:87f7dcd6cef6765e2ad266",
  measurementId: "G-ZNPCPV18LH"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);