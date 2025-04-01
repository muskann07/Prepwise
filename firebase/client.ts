import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDkg-ACiHSzsYaqir8S4S6Elo4GEWVqhXs",
  authDomain: "nexprep-aea53.firebaseapp.com",
  projectId: "nexprep-aea53",
  storageBucket: "nexprep-aea53.firebasestorage.app",
  messagingSenderId: "370463997086",
  appId: "1:370463997086:web:39f0a89d5ea4552e560f8f",
  measurementId: "G-XKG1HZTL4L",
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);

export const db = getFirestore(app);
