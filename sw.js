// Service worker بسيط: الشبكة أولاً دائماً، والكاش للطوارئ فقط (لا يعرض صفحات قديمة لو النت شغال)
const CACHE = 'fekrah-offline-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    // الصفحات بس بتتأكد من النسخة الأحدث كل مرة، والصور وCSS وJS بتستفيد من كاش المتصفح العادي
    (req.mode === 'navigate' ? fetch(req, { cache: 'no-cache' }) : fetch(req)).then(res => {
      if (res.status === 200) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('/index.html')))
  );
});
