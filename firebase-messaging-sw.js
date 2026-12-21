self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Change this to "./logo.png" once you put your own logo.png file in the main folder!
const NOTIFICATION_ICON = "https://pranaykaveti29-blip.github.io/canteen-order-app/logo.png";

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
      icon: NOTIFICATION_ICON,
      badge: NOTIFICATION_ICON,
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