/* Simple offline support for Owner9953 portfolio */
var CACHE = "owner9953-v3";
var CORE = [
  "/",
  "/index.html",
  "/assets/css/site.css",
  "/assets/js/site.js",
  "/assets/fonts/inter-latin.woff2",
  "/assets/fonts/syne-latin.woff2",
  "/assets/img/logo.webp",
  "/offline.html",
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(CORE);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key !== CACHE) return caches.delete(key);
        })
      );
    })
  );
  self.clients.claim();
});

/* Only successful, same-origin responses belong in the cache. */
function canCache(res) {
  return res && res.status === 200 && res.type === "basic";
}

function putInCache(req, res) {
  if (!canCache(res)) return;
  var copy = res.clone();
  caches.open(CACHE).then(function (cache) {
    cache.put(req, copy);
  });
}

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;

  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* Pages: try the network first, then the cache, then the offline page. */
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then(function (res) {
          putInCache(req, res);
          return res;
        })
        .catch(function () {
          return caches.match(req).then(function (cached) {
            return cached || caches.match("/offline.html");
          });
        })
    );
    return;
  }

  /* Files: serve the cache first, then refresh it in the background. */
  event.respondWith(
    caches.match(req).then(function (cached) {
      var network = fetch(req)
        .then(function (res) {
          putInCache(req, res);
          return res;
        })
        .catch(function () {
          /* Offline and not cached: fail this one file, not the page. */
          return new Response("", { status: 504, statusText: "Offline" });
        });

      return cached || network;
    })
  );
});
