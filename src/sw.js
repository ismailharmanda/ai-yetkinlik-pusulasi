// Service worker: uygulama kabuğunu önbelleğe alır, sonra önce önbellekten sunar
// ve arka planda günceller (stale-while-revalidate). İçerik zaten index.html'e gömülü
// olduğundan önbellekte index.html olması uygulamanın tamamen çevrimdışı açılması için yeterli.
const CACHE = 'ai-pusula-__BUILD_ID__';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('ai-pusula-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  // Yalnızca uygulamanın kendi dosyaları. API cevabı ve giriş sayfası önbelleğe girmez,
  // yoksa herkes eski veriyi görür ve ikinci kez giriş yapılamaz.
  const own = ASSETS.map((a) => new URL(a, self.registration.scope).href);
  if (req.method !== 'GET' || !own.includes(req.url.split(/[?#]/)[0])) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached || caches.match('./index.html'));
      return cached || network;
    }),
  );
});
