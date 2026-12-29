// Service worker minimal: syarat agar aplikasi bisa diinstal. Data selalu diambil dari internet.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
