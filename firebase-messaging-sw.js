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
  const notificationTitle = payload.notification ? payload.notification.title : 'Alerta de Carona';
  const notificationOptions = {
    body: payload.notification ? payload.notification.body : 'Novo comunicado do grupo da comunidade.',
    icon: '/manifest.json',
    vibrate: [300, 100, 300, 100, 600],
    tag: 'comunidade-alerta-fcm',
    renotify: true,
    data: payload.data
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
