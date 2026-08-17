import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAJJCWvS6LLppKuJtmjYWE3H3ZEEjC9E6A",
  authDomain: "finance-247827.firebaseapp.com",
  projectId: "finance-247827",
  storageBucket: "finance-247827.firebasestorage.app",
  messagingSenderId: "893618807047",
  appId: "1:893618807047:web:dbc3497dc2199f8ae6a5a2",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);