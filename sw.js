const CACHE_NAME="my-planner-di-v10-shared-password";
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("my-planner-di-")).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
// No authenticated content is cached by the service worker.
