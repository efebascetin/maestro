/* Maestro service worker: uygulamanın yüklenebilmesi için gerekli.
   Önbellek kullanmaz; her istek doğrudan ağa gider, böylece güncellemeler hemen görünür. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request));
});
