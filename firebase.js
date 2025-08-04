
// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCXJYx0iBEk5HQKE3SK_zfQYYBEGNt4bDE",
  authDomain: "sinuquinha-c0062.firebaseapp.com",
  projectId: "sinuquinha-c0062",
  storageBucket: "sinuquinha-c0062.appspot.com",
  messagingSenderId: "977388530359",
  appId: "1:977388530359:web:ed64667c6a434d0bb6fb32"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
