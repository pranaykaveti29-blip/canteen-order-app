self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Handles real FCM Web Push messages even when Chrome is completely swiped away
self.addEventListener("push", (event) => {
  let title = "Campus Cafeteria";
  let body = "Your order is ready for pickup!";

  if (event.data) {
    try {
      const payload = event.data.json();
      // Support both FCM notification payloads and raw data payloads
      if (payload.notification) {
        title = payload.notification.title || title;
        body = payload.notification.body || body;
      } else {
        title = payload.title || title;
        body = payload.body || body;
      }
    } catch (e) {
      body = event.data.text() || body;
    }
  }

  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      vibrate: [200, 100, 200],
      tag: "canteen-order-status",
      renotify: true,
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow("./"));
});