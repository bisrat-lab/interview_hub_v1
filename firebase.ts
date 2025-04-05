// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "devvlt-blog.firebaseapp.com",
  projectId: "devvlt-blog",
  storageBucket: "devvlt-blog.firebasestorage.app",
  messagingSenderId: "568918571454",
  appId: "1:568918571454:web:9ee94651c96428647321ef"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);