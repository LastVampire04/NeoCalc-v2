const CACHE_NAME = 'neocalc-v1';
const ASSETS = [
  'index.html',
  'style.css', // replace with your CSS filename
  'script.js', // replace with your JS filename
  'icon.png'
];

// Install the service worker and cache files
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// Serve files from cache when offline
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request))
  );
});