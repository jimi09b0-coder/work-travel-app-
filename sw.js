// WorkWay Smart offline support: network-first navigation, cached assets fallback.
const CACHE_NAME = "workway-smart-v38";
const CORE = ["./", "./index.html", "./offline.html", "./privacy.html", "./terms.html", "./style.css", "./app.js", "./manifest.webmanifest", "./favicon.svg", "./icons/icon-192.svg", "./icons/icon-512.svg"];
async function matchCachedAsset(request) {
  const exact = await caches.match(request);
  if (exact) return exact;
  // HTML references versioned assets (for example app.js?v=...).
  // The pre-cache stores canonical paths, so retry without the cache-busting query.
  const canonicalUrl = new URL(request.url);
  canonicalUrl.search = "";
  canonicalUrl.hash = "";
  return caches.match(new Request(canonicalUrl.href));
}

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    event.respondWith(fetch(req).then(response => {
      if (response && response.ok) caches.open(CACHE_NAME).then(cache => cache.put(req, response.clone()));
      return response;
    }).catch(() => matchCachedAsset(req).then(cached => cached || caches.match("./offline.html") || caches.match("./index.html"))));
    return;
  }
  event.respondWith(fetch(req).then(response => {
    if (response && response.ok) caches.open(CACHE_NAME).then(cache => cache.put(req, response.clone()));
    return response;
  }).catch(() => matchCachedAsset(req).then(cached => cached || Response.error())));
});
