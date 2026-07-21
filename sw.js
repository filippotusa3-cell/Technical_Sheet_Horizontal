const CACHE_NAME = 'euroledwall-pwa-en-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './LOGO.png',
  './STRUTTURA.png',
  './ESEMPIO1.png',
  './ESEMPIO2.png',
  './ESEMPIO1.jpg',
  './ESEMPIO2.jpg'
];

// Install Event: cache core assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[Service Worker] Caching core assets');
        // Use addAll while ignoring individual missing file extension errors
        return Promise.allSettled(
          ASSETS_TO_CACHE.map(url => cache.add(url).catch(e => console.warn(`Failed to cache ${url}:`, e)))
        );
      })
      .then(() => self.skipWaiting())
  );
});

// Activate Event: clean up old caches if version changes
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(key => {
          if (key !== CACHE_NAME) {
            console.log('[Service Worker] Removing old cache:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: Network First with Cache Fallback for maximum reliability
self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request)
      .then(response => {
        // If request succeeds, store an updated copy in cache
        if (event.request.method === 'GET' && response.status === 200) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseClone);
          });
        }
        return response;
      })
      .catch(() => {
        // If offline, return from cache
        return caches.match(event.request);
      })
  );
});