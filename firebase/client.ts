import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCBwoj5yyrbWc51mkhjNnVtEI2KIjGPF9k",
  authDomain: "prepwise-48a33.firebaseapp.com",
  projectId: "prepwise-48a33",
  storageBucket: "prepwise-48a33.firebasestorage.app",
  messagingSenderId: "907513045535",
  appId: "1:907513045535:web:c0649f1d7918515b572b2a",
  measurementId: "G-WFDCH3SGZE"
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);

export const db = getFirestore(app);