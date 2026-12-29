// Menghapus tampilan lama yang tersimpan di HP, lalu membuka ulang halaman supaya diantar ke alamat baru.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); })
    .then(function () { return self.registration.unregister(); })
    .then(function () { return self.clients.matchAll({ type: 'window' }); })
    .then(function (c) {
      return Promise.all(c.map(function (x) { return x.navigate('./?pindah=1' + new URL(x.url).hash).catch(function () {}); }));
    }));
});
