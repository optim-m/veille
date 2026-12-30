const key = "veille-84a41280ef01";
self.addEventListener("install", (e) =>
  e.waitUntil(
    (async () => {
      const cache = await caches.open(key);
      await cache.add(new Request("./index.html", { cache: "reload" }));
      await self.skipWaiting();
    })(),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (const id of await caches.keys())
        if (id.startsWith("veille-") && id !== key) await caches.delete(id);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (
    e.request.mode === "navigate" &&
    ["./", "./index.html"].some((s) => new URL(s, self.registration.scope).pathname === url.pathname)
  )
    e.respondWith(fetch(e.request).catch(() => caches.open(key).then((c) => c.match("./index.html"))));
});
