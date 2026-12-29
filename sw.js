// Serve from cache instantly, refresh the cache in the background, and tell
// the page when a new version of it has arrived.
const CACHE = 'uc-1-2';
const FILES = ['./', 'index.html', 'geist.woff2', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

// GitHub Pages lets browsers reuse files for 10 minutes. 'reload' and 'no-cache'
// go past that, so a stale copy is never saved as the new one.
self.addEventListener('install', e =>
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))
    .then(() => self.skipWaiting())));

self.addEventListener('activate', e =>
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => /^(mm-in|uc-1)-/.test(k) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

async function refresh(request, key) {
  const r = await fetch(request, {cache: 'no-cache'});
  if (!r.ok) return r;
  const c = await caches.open(CACHE), old = await c.match(key), copy = r.clone();
  const isPage = (r.headers.get('content-type') || '').includes('text/html');
  const changed = isPage && old && await old.text() !== await r.clone().text();
  await c.put(key, copy);
  if (changed) for (const w of await self.clients.matchAll()) w.postMessage('updated');
  return r;
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const key = url.origin + url.pathname;   // ?query variants share one copy
  const fresh = refresh(e.request, key);
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(hit => hit || fresh));
});
