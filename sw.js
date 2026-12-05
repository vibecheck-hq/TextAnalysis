const CACHE_NAME = "dodgycheck-v5.1";
const VENDOR_CACHE = "dodgycheck-vendor-v5.1";
const CORE_ASSETS = ["./", "./index.html", "./manifest.json"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.allSettled(CORE_ASSETS.map((a) => cache.add(new Request(a, { cache: "reload" })))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((k) => k.startsWith("dodgycheck-") && k !== CACHE_NAME && k !== VENDOR_CACHE)
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  // Strict same-origin lock: never intercept or cache any third-party domain
  if (url.origin !== self.location.origin || url.pathname.endsWith("/sw.js")) return;

  // Cache-first for immutable self-hosted OCR vendor assets (enables full Airplane-Mode OCR)
  if (url.pathname.includes("/vendor/tesseract/")) {
    event.respondWith(
      caches.open(VENDOR_CACHE).then((cache) =>
        cache.match(request).then((hit) => {
          if (hit) return hit;
          return fetch(request).then((res) => {
            if (res && res.status === 200 && res.type === "basic") {
              cache.put(request, res.clone());
            }
            return res;
          });
        })
      )
    );
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            event.waitUntil(caches.open(CACHE_NAME).then((c) => c.put("./index.html", copy)));
          }
          return res;
        })
        .catch(async () => (await caches.match("./index.html")) || (await caches.match("./")) || Response.error())
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const net = fetch(request).then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          event.waitUntil(caches.open(CACHE_NAME).then((c) => c.put(request, copy)));
        }
        return res;
      }).catch(() => cached);
      return cached || net;
    })
  );
});
