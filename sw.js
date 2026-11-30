const CACHE_NAME="my-planner-di-v9-teacher-network";
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("my-planner-di-")).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
// Authentication and portal navigation require network. Do not cache authenticated pages.
