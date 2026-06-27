import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import { 
  getAuth, 
  signOut, 
  GoogleAuthProvider, 
  signInWithPopup, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  onAuthStateChanged, 
  sendEmailVerification 
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  addDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc 
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js"; 

// Firebase Configuration (Aapki original settings)
const firebaseConfig = {
    apiKey: "AIzaSyAShEyFGQLpdB7bgtQ2MvXP5izE_HOn_SA",
    authDomain: "first-project-f9684.firebaseapp.com",
    projectId: "first-project-f9684",
    storageBucket: "first-project-f9684.firebasestorage.app",
    messagingSenderId: "658044746307",
    appId: "1:658044746307:web:a2da6961e90079d69a72f6",
    measurementId: "G-5BYBTCMYE4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();
auth.languageCode = 'it';

// Saare functions ko module export diya taake login, signup, aur dashboard files inhe use kar sakein
export { 
  auth, 
  db, 
  signOut, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  onAuthStateChanged, 
  sendEmailVerification, 
  signInWithPopup, 
  provider, 
  GoogleAuthProvider,
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  addDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc
};