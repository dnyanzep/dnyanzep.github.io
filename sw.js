const CACHE = 'dnyanzep-shell-20261211-2';
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith('dnyanzep-') && key !== CACHE) await caches.delete(key);
  }
  await self.clients.claim();
})()));
// Only public static files; never cache authentication or student API data.
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request, {cache: 'no-store'}).catch(() => new Response('<!doctype html><html lang="mr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>ज्ञानझेप</title><h2>इंटरनेट जोडणी उपलब्ध नाही.</h2><p>इंटरनेट सुरू करून पुन्हा प्रयत्न करा.</p><button onclick="location.reload()">पुन्हा प्रयत्न करा</button></html>', {headers: {'Content-Type':'text/html; charset=utf-8'}, status: 503})));
  } else if (['/manifest.webmanifest','/icon-192.png','/icon-512.png'].includes(url.pathname)) {
    event.respondWith(fetch(request, {cache:'no-cache'}));
  }
});
