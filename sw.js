/* HubLy service worker: keeps the app shell available offline. */
var VERSION = 'hubly-v7';
var SHELL = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png'];

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){ return c.addAll(SHELL); }).then(function(){ return self.skipWaiting(); }));
});

self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k.indexOf('hubly-') === 0 && k !== VERSION; })
      .map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET') return;
  // Only handle HubLy's own files. GitHub API and other tools always go to the network.
  if(req.url.indexOf(self.registration.scope) !== 0) return;

  if(req.mode === 'navigate'){
    // Network first so updates show up right away; cached copy when offline.
    e.respondWith(fetch(req).then(function(res){
      var copy = res.clone();
      caches.open(VERSION).then(function(c){ c.put('./index.html', copy); });
      return res;
    }).catch(function(){
      return caches.match('./index.html').then(function(r){ return r || caches.match('./'); });
    }));
    return;
  }

  e.respondWith(caches.match(req).then(function(hit){
    return hit || fetch(req).then(function(res){
      if(res.ok){ var copy = res.clone(); caches.open(VERSION).then(function(c){ c.put(req, copy); }); }
      return res;
    });
  }));
});
