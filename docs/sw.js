// Newest version when online, last saved version when offline.
const PREFIX = 'quit-smoking-';
const CACHE = `${PREFIX}4`;
const FILES = [
  './', 'manifest.webmanifest', 'css/tokens.css', 'css/app.css',
  'js/analysis.js', 'js/analysis-screen.js', 'js/app.js', 'js/art.js', 'js/content.js', 'js/dates.js', 'js/format.js', 'js/game.js',
  'js/logic.js', 'js/onboarding.js', 'js/puzzles.js', 'js/quiz.js', 'js/screens.js', 'js/store.js',
  'fonts/baloo-bhaijaan-2-arabic-wght-normal.woff2', 'fonts/baloo-bhaijaan-2-latin-wght-normal.woff2',
  'fonts/vazirmatn-arabic-wght-normal.woff2', 'fonts/vazirmatn-latin-wght-normal.woff2',
  'img/flame-calm.svg', 'img/flame-happy.svg', 'img/flame-breathing.svg', 'img/flame-protected.svg', 'img/flame-low.svg',
  'icons/icon-192.png', 'icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  // Other sites can share this address on GitHub Pages, so only touch our own caches.
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(fetch(request).then((response) => {
    if (response.ok) {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE).then((c) => c.put(request, copy)));
    }
    return response;
  }).catch(async () => (await caches.match(request, { ignoreSearch: true })) ?? Response.error()));
});
