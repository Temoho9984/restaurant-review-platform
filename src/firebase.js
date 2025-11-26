// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyA2cwO5Imhmo9SywkAPUZubRH834_naaSQ",
  authDomain: "restaurant-2112f.firebaseapp.com",
  projectId: "restaurant-2112f",
  storageBucket: "restaurant-2112f.firebasestorage.app",
  messagingSenderId: "151412411628",
  appId: "1:151412411628:web:9a103a92bedbb56638a9c9",
  measurementId: "G-TNTMR2F6BK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;