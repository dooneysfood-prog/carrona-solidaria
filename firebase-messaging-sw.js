// Firebase Cloud Messaging Service Worker Oficial para Carona Comunidade
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBUFRA4i8ElrQrjzBQaoMRwjXf_uw-2FWg",
  authDomain: "striking-port-328516.firebaseapp.com",
  projectId: "striking-port-328516",
  storageBucket: "striking-port-328516.firebasestorage.app",
  messagingSenderId: "568199189900",
  appId: "1:568199189900:android:1b46f643f5352c18e672a9"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Mensagem recebida em segundo plano: ', payload);
  const notificationTitle = (payload.notification && payload.notification.title) || (payload.data && payload.data.title) || '🚨 Alerta de Carona!';
  const notificationOptions = {
    body: (payload.notification && payload.notification.body) || (payload.data && payload.data.body) || 'Novo comunicado importante da comunidade.',
    icon: '/logo.png',
    badge: '/logo.png',
    vibrate: [500, 200, 500, 200, 500],
    tag: 'comunidade-alerta-fcm',
    renotify: true,
    requireInteraction: true,
    silent: false,
    data: payload.data || {}
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow('/');
      }
    })
  );
});
