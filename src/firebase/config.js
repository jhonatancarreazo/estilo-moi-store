// src/firebase/config.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDT8NGpO8u0WoI8YuYFKEId6DB0MVrcwAI",
  authDomain: "estilo-moi-store.firebaseapp.com",
  projectId: "estilo-moi-store",
  storageBucket: "estilo-moi-store.appspot.com", // <-- CORREGIDO
  messagingSenderId: "701211839411",
  appId: "1:701211839411:web:bd675b669f989d1620d9c6"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app); // ✅ aquí va la app, no el config

export { db };
