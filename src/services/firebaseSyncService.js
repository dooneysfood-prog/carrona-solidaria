// Serviço de Sincronização em Tempo Real com o Firestore do Firebase
import { db } from '../config/firebaseConfig';
import {
  collection,
  doc,
  setDoc,
  getDocs,
  onSnapshot,
  query,
  where,
  orderBy
} from 'firebase/firestore';

export const firebaseSyncService = {
  // Sincroniza usuário com Firestore
  async syncUser(user) {
    try {
      if (!user || !user.id) return;
      const userRef = doc(db, 'usuarios', user.id);
      await setDoc(userRef, user, { merge: true });
    } catch (e) {
      console.warn('Nota: sincronização Firestore em modo offline/local:', e.message);
    }
  },

  // Sincroniza evento com Firestore
  async syncEvent(event) {
    try {
      if (!event || !event.id) return;
      const eventRef = doc(db, 'eventos', event.id);
      await setDoc(eventRef, event, { merge: true });
    } catch (e) {
      console.warn('Nota: sincronização Firestore em modo offline/local:', e.message);
    }
  },

  // Sincroniza oferta de carona com Firestore
  async syncOffer(offer) {
    try {
      if (!offer || !offer.id) return;
      const offerRef = doc(db, 'caronas_ofertas', offer.id);
      await setDoc(offerRef, offer, { merge: true });
    } catch (e) {
      console.warn('Nota: sincronização Firestore em modo offline/local:', e.message);
    }
  },

  // Sincroniza pedido de carona com Firestore
  async syncRequest(request) {
    try {
      if (!request || !request.id) return;
      const reqRef = doc(db, 'caronas_pedidos', request.id);
      await setDoc(reqRef, request, { merge: true });
    } catch (e) {
      console.warn('Nota: sincronização Firestore em modo offline/local:', e.message);
    }
  },

  // Sincroniza aviso comunicado com Firestore
  async syncAlert(alert) {
    try {
      if (!alert || !alert.id) return;
      const alertRef = doc(db, 'avisos_comunicados', alert.id);
      await setDoc(alertRef, alert, { merge: true });
    } catch (e) {
      console.warn('Nota: sincronização Firestore em modo offline/local:', e.message);
    }
  }
};
