// Service Worker para Carona da Comunidade
const CACHE_NAME = 'carona-comunidade-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

// Listener para Push Notifications do Firebase Cloud Messaging (FCM)
self.addEventListener('push', (event) => {
  let data = { title: 'Aviso da Comunidade', body: 'Novo comunicado sobre caronas e eventos!' };
  try {
    if (event.data) {
      data = event.data.json();
    }
  } catch (e) {
    data = { title: 'Aviso da Comunidade', body: event.data ? event.data.text() : 'Atenção!' };
  }

  const options = {
    body: data.body,
    icon: '/manifest.json',
    vibrate: [200, 100, 200, 100, 400],
    tag: 'comunidade-alerta',
    renotify: true,
    data: data
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then((clientList) => {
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
