// Configuração oficial do Firebase para o projeto striking-port-328516
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getMessaging, isSupported } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBUFRA4i8ElrQrjzBQaoMRwjXf_uw-2FWg",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "striking-port-328516.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "striking-port-328516",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "striking-port-328516.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "568199189900",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:568199189900:android:1b46f643f5352c18e672a9"
};

// Chave Pública VAPID para Web Push Notifications do Firebase
export const VAPID_KEY = import.meta.env.VITE_FIREBASE_VAPID_KEY || "BOA5XYy3HBObuYIVw1Nl4yVZXm8epxMC2FZnWSFZSOB4ERQiAxFPvfl3-ueW94ygyP5-TQ52Ot5JUkJK6I0hXAY";

// Inicializa o Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const db = getFirestore(app);

// Inicializa Firebase Cloud Messaging se suportado no navegador/dispositivo
let messagingInstance = null;
if (typeof window !== 'undefined') {
  isSupported().then(supported => {
    if (supported) {
      messagingInstance = getMessaging(app);
    }
  });
}

export const getFirebaseMessaging = () => messagingInstance;
export default app;
