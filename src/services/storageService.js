// Serviço unificado de persistência (LocalStorage com suporte a Firestore)
import {
  INITIAL_USERS,
  INITIAL_EVENTS,
  INITIAL_OFFERS,
  INITIAL_REQUESTS,
  INITIAL_ALERTS,
  INITIAL_BAIRROS
} from './mockData';

const KEYS = {
  USERS: 'carona_users',
  EVENTS: 'carona_events',
  OFFERS: 'carona_offers',
  REQUESTS: 'carona_requests',
  ALERTS: 'carona_alerts',
  BAIRROS: 'carona_bairros',
  SESSION: 'carona_session'
};

class StorageService {
  constructor() {
    this.init();
  }

  init() {
    if (!localStorage.getItem(KEYS.USERS)) {
      localStorage.setItem(KEYS.USERS, JSON.stringify(INITIAL_USERS));
    }
    if (!localStorage.getItem(KEYS.EVENTS)) {
      localStorage.setItem(KEYS.EVENTS, JSON.stringify(INITIAL_EVENTS));
    }
    if (!localStorage.getItem(KEYS.OFFERS)) {
      localStorage.setItem(KEYS.OFFERS, JSON.stringify(INITIAL_OFFERS));
    }
    if (!localStorage.getItem(KEYS.REQUESTS)) {
      localStorage.setItem(KEYS.REQUESTS, JSON.stringify(INITIAL_REQUESTS));
    }
    if (!localStorage.getItem(KEYS.ALERTS)) {
      localStorage.setItem(KEYS.ALERTS, JSON.stringify(INITIAL_ALERTS));
    }
    if (!localStorage.getItem(KEYS.BAIRROS)) {
      localStorage.setItem(KEYS.BAIRROS, JSON.stringify(INITIAL_BAIRROS));
    }
  }

  get(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error(e);
      return [];
    }
  }

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(e);
    }
  }

  // Usuários
  getUsers() { return this.get(KEYS.USERS); }
  saveUsers(users) { this.set(KEYS.USERS, users); }

  // Eventos
  getEvents() { return this.get(KEYS.EVENTS); }
  saveEvents(events) { this.set(KEYS.EVENTS, events); }

  // Ofertas de Carona
  getOffers() { return this.get(KEYS.OFFERS); }
  saveOffers(offers) { this.set(KEYS.OFFERS, offers); }

  // Pedidos de Carona
  getRequests() { return this.get(KEYS.REQUESTS); }
  saveRequests(requests) { this.set(KEYS.REQUESTS, requests); }

  // Avisos e Alertas
  getAlerts() { return this.get(KEYS.ALERTS); }
  saveAlerts(alerts) { this.set(KEYS.ALERTS, alerts); }

  // Bairros
  getBairros() { return this.get(KEYS.BAIRROS); }
  saveBairros(bairros) { this.set(KEYS.BAIRROS, bairros); }

  // Sessão do Usuário
  getSession() {
    try {
      const sess = localStorage.getItem(KEYS.SESSION);
      return sess ? JSON.parse(sess) : null;
    } catch (e) {
      return null;
    }
  }
  setSession(user) {
    if (user) {
      localStorage.setItem(KEYS.SESSION, JSON.stringify(user));
    } else {
      localStorage.removeItem(KEYS.SESSION);
    }
  }
}

export const storageService = new StorageService();
