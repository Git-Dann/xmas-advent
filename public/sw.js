/*
 * The 25th Key service worker.
 * Caches ONLY the public application shell and public static assets (scripts, styles, fonts,
 * icons, sounds, textures). It never caches /api responses, family media or puzzle content,
 * which are always fetched fresh and authenticated.
 */
const CACHE = 'k25-shell-v2';

/**
 * A response is only kept if it really is the file asked for. While a deploy is spreading, Pages can
 * answer a missing script or stylesheet with the HTML page; caching that would leave the app blank.
 */
function cacheable(request, res) {
  if (!res.ok || res.type === 'opaque') return false;
  const type = res.headers.get('content-type') || '';
  if (type.includes('text/html')) return false;
  const path = new URL(request.url).pathname;
  if (path.endsWith('.js')) return type.includes('javascript');
  if (path.endsWith('.css')) return type.includes('text/css');
  return true;
}

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(['/', '/manifest.webmanifest', '/icons/icon.svg'])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(async (keys) => {
      const stale = keys.filter((k) => k !== CACHE);
      await Promise.all(stale.map((k) => caches.delete(k)));
      await self.clients.claim();
      // Replacing an older cache (which may hold a bad copy): reload open pages once so they heal.
      if (stale.length) {
        const windows = await self.clients.matchAll({ type: 'window' });
        await Promise.all(windows.map((w) => w.navigate(w.url).catch(() => undefined)));
      }
    }),
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return; // Never touch authenticated or dynamic data.

  if (event.request.mode === 'navigate') {
    // Network first for the page, falling back to the cached shell when offline.
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put('/', copy));
          }
          return res;
        })
        .catch(() => caches.match('/')),
    );
    return;
  }

  if (url.pathname.startsWith('/static/') || url.pathname.startsWith('/assets/') || url.pathname.startsWith('/icons/')) {
    event.respondWith(
      caches.match(event.request).then((hit) => {
        if (hit && cacheable(event.request, hit)) return hit;
        if (hit) caches.open(CACHE).then((cache) => cache.delete(event.request));
        return fetch(event.request).then((res) => {
          if (cacheable(event.request, res)) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          }
          return res;
        });
      }),
    );
  }
});
