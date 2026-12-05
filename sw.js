// Supaya aplikasi tetap bisa dibuka walau tanpa internet
const CACHE = "pesanan-cabai-v1";
const FILES = ["./", "index.html", "style.css", "script.js", "manifest.json", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

// Ambil versi terbaru kalau ada internet, kalau tidak pakai simpanan
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const salin = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, salin));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
