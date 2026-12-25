// Keeps the whole siddur on the phone, so it opens with no internet.
// Change VERSION with every update; phones pick up the new copy the next time they are online.
const VERSION = 'siddur-35';
const FILES = ['./', 'index.html', 'day.js', 'lang.js', 'menorah.js', 'data/daily.json', 'data/leyn.json', 'data/more.json', 'data/tehillim.json', 'data/tefilos.json', 'fonts/serif-400.woff2', 'fonts/serif-700.woff2', 'fonts/sans-400.woff2', 'fonts/sans-700.woff2', 'fonts/siddur-stam.woff2', 'fonts/hadassah-400.woff2', 'fonts/hadassah-700.woff2', 'fonts/haimish-400.woff2', 'fonts/haimish-700.woff2', 'fonts/ksavyad-400.woff2', 'fonts/ksavyad-700.woff2', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('siddur-') && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
