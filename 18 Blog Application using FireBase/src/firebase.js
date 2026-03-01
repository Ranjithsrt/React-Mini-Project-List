// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDK_ClWPfbsux4jS6u1QMaq1ZXad-1DdKE",
  authDomain: "blog-app-bcfc1.firebaseapp.com",
  projectId: "blog-app-bcfc1",
  storageBucket: "blog-app-bcfc1.firebasestorage.app",
  messagingSenderId: "726974458048",
  appId: "1:726974458048:web:0eef9b0500aa8128f02525",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);
