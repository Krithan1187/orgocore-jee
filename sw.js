const CACHE_NAME = 'orgocore-jee-cache-v6';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/icon.svg',
  './css/styles.css',
  './data/modules.js',
  './data/svgs.js',
  './data/glossary.js',
  './data/lessons.js',
  './data/faded.js',
  './data/microcards.js',
  './data/curriculum.js',
  './js/storage.js',
  './js/sm2.js',
  './js/sprint.js',
  './js/app.js',
  './electron-flow-lab/lab.css',
  './electron-flow-lab/core.js',
  './electron-flow-lab/lab.js',
  './electron-flow-lab/scenes/scene1-pi.js',
  './electron-flow-lab/scenes/scene2-inductive.js',
  './electron-flow-lab/scenes/scene3-resonance.js',
  './electron-flow-lab/scenes/scene4-hyper.js',
  './electron-flow-lab/scenes/scene5-rearr.js',
  './electron-flow-lab/scenes/scene6-acidbase.js',
  './electron-flow-lab/scenes/scene7-arom.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request)
        .then((networkResponse) => {
          if (
            networkResponse &&
            networkResponse.status === 200 &&
            networkResponse.type === 'basic'
          ) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return networkResponse;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
