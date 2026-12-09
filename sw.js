const CACHE_NAME = "jarvis-hud-v8-crimson";
const ASSETS = [
  "./",
  "./index.html",
  "./main.js",
  "./manifest.json",
  "./icon.svg",
  "./192.png",
  "./512.png",
  "./styles/base.css",
  "./styles/layout.css",
  "./styles/hud-core.css",
  "./styles/components.css",
  "./styles/animations.css",
  "./styles/responsive.css",
  "./src/core/app.js",
  "./src/core/config.js",
  "./src/core/state.js",
  "./src/voice/recognition.js",
  "./src/voice/speech.js",
  "./src/commands/commandRouter.js",
  "./src/commands/commandRegistry.js",
  "./src/ai/aiEngine.js",
  "./src/ai/responseHandler.js",
  "./src/memory/memoryManager.js",
  "./src/memory/storage.js",
  "./src/modules/calculator.js",
  "./src/modules/weather.js",
  "./src/modules/wikipedia.js",
  "./src/modules/diagnostics.js",
  "./src/integrations/google.js",
  "./src/integrations/gmail.js",
  "./src/integrations/contacts.js",
  "./src/hud/hudController.js",
  "./src/hud/themeManager.js",
  "./src/hud/visualizer.js",
  "./src/services/network.js",
  "./src/services/device.js",
  "./src/services/audio.js",
  "./src/utils/helpers.js",
  "./src/utils/logger.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

/* Cache only same-origin static application assets; never cache private API payloads */
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
