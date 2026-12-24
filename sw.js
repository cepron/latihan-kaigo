// Tetap bisa dipakai tanpa internet. Naikkan versi setiap kali soal atau aplikasi berubah.
const VERSI = 'kaigo-2', INTI = ['./', 'style.css', 'config.js', 'soal.js', 'logika.js', 'app.js', 'manifest.json', 'icon-192.png', 'fonts/zen-500.woff2', 'fonts/zen-700.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(INTI)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('kaigo-') && n !== VERSI).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
