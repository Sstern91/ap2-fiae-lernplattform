/* ==========================================================================
   AP2 FIAE Lernplattform – Offline-First Service Worker (PWA)
   Network-First für App-Assets (Updates sofort aktiv, offline aus Cache).
   GitHub API Requests werden NIEMALS gecacht.
   ========================================================================== */

const CACHE_NAME = "ap2-fiae-trainer-v1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/styles.css",
  "./js/data/topics.js",
  "./js/data/flashcards.js",
  "./js/data/quizzes.js",
  "./js/data/matching.js",
  "./js/data/drills.js",
  "./js/data/cheatsheets.js",
  "./js/storage.js",
  "./js/sync.js",
  "./js/app.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // Never intercept cross-origin API calls (e.g. api.github.com for Gist sync)
  if (url.origin !== self.location.origin) return;

  // Network-first with automatic cache update & offline fallback
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then((cached) => cached || caches.match("./index.html"))
      )
  );
});
