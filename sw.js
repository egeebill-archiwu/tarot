const CACHE_NAME = 'stardust-tarot-v1';
const STATIC_ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './js/tarot-data.js',
  './js/app.js',
  './pic/tarot-astrology.jpg',
  './pic/app-icon.png',
  './pic/app-icon-512.png'
];

// Programmatically generate the 78 tarot card local URLs
const CARD_ASSETS = [];
for (let i = 0; i <= 21; i++) {
  CARD_ASSETS.push(`./pic/maj${String(i).padStart(2, '0')}.jpg`);
}
const suits = ['wands', 'cups', 'swords', 'pents'];
for (const suit of suits) {
  for (let i = 1; i <= 14; i++) {
    CARD_ASSETS.push(`./pic/${suit}${String(i).padStart(2, '0')}.jpg`);
  }
}

const ASSETS_TO_CACHE = [...STATIC_ASSETS, ...CARD_ASSETS];

// Install Service Worker and cache all assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[Service Worker] Caching all static assets and tarot cards');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate Service Worker and clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log('[Service Worker] Clearing old cache', cache);
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch with Cache-First strategy
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) {
        return cachedResponse;
      }
      
      return fetch(event.request).then(networkResponse => {
        // Cache new fetch requests dynamically (e.g. Google Fonts)
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      }).catch(err => {
        console.log('[Service Worker] Fetch failed:', err);
      });
    })
  );
});
