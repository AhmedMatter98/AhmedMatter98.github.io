const CACHE_NAME = "ahmed-matter-darkmatter-v1";
const CORE_ASSETS = [
    "./",
    "./index.html",
    "./diploma.html",
    "./projects.html",
    "./about.html",
    "./contact.html",
    "./offline.html",
    "./style.css",
    "./assets/css/pages.css",
    "./script.js",
    "./assets/js/projects.js",
    "./assets/js/diploma.js",
    "./assets/data/projects-data.js",
    "./assets/data/diploma-data.js",
    "./manifest.webmanifest"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
        ).then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET") return;
    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;

    if (event.request.mode === "navigate") {
        event.respondWith(
            fetch(event.request)
                .then((res) => {
                    const copy = res.clone();
                    caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
                    return res;
                })
                .catch(() => caches.match(event.request).then((m) => m || caches.match("./offline.html")))
        );
        return;
    }

    event.respondWith(
        caches.match(event.request).then((cached) =>
            cached || fetch(event.request).then((res) => {
                const copy = res.clone();
                caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
                return res;
            })
        )
    );
});
