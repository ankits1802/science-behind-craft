self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(caches.delete("kv-exhibit").then(() => self.registration.unregister())));
