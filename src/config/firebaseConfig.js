// Configuração oficial do Firebase para o projeto striking-port-328516
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBUFRA4i8ElrQrjzBQaoMRwjXf_uw-2FWg",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "striking-port-328516.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "striking-port-328516",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "striking-port-328516.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "568199189900",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:568199189900:android:1b46f643f5352c18e672a9"
};

// Inicializa o Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
