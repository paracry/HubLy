const PREFIX = 'hubly-shell:' + self.registration.scope + ':';
const CACHE = PREFIX + 'espresso-motion-v3';
const HOME = new URL('./index.html', self.registration.scope).href;
const FILES = ['./index.html','./manifest.webmanifest','./icon.svg','./icons/favicon-32.png','./icons/apple-touch-icon.png','./icons/hubly-192.png','./icons/hubly-512.png','./icons/hubly-maskable-512.png'].map(path => new URL(path, self.registration.scope).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(url => new Request(url, {cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if(request.method !== 'GET') return;
  const url = new URL(request.url);
  if(url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  const clean = url.origin + url.pathname;
  if(request.mode === 'navigate' && (clean === HOME || clean === self.registration.scope)){
    event.respondWith(fetch(request).catch(async () => (await (await caches.open(CACHE)).match(HOME)) || Response.error()));
  } else if(FILES.includes(clean) && clean !== HOME){
    event.respondWith((async () => (await (await caches.open(CACHE)).match(clean)) || fetch(request))());
  }
});
