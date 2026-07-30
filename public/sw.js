self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (e) => e.waitUntil(clients.claim()));


self.addEventListener("push", (e) => {
  let data;
  try {
    data = e.data?.json() || {};
  } catch {
    data = {};
  }

  const title = data.title || "FuteMAX Clean";
  const options = {
    body: data.body || "Novidades disponíveis!",
    icon: data.icon || "/android-chrome-192x192.png",
    badge: data.badge || "/android-chrome-192x192.png",
    data: { url: data.url || "/" },
    vibrate: [200, 100, 200],
  };

  e.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();

  const url = e.notification.data?.url || "/";

  e.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((windowClients) => {
      const existing = windowClients.find((c) => {
        try {
          return c.url.includes(url.split("?")[0]);
        } catch {
          return false;
        }
      });
      if (existing) {
        return existing.focus();
      }
      return clients.openWindow(url);
    })
  );
});
