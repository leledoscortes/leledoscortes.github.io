// Service worker simples: permite instalar o site como app no celular.
// Sempre busca a versão mais nova na internet; sem internet, mostra a última página salva.
var CACHE = "lele-v2";

self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return; // banco e WhatsApp passam direto
  e.respondWith(
    fetch(req).then(function (res) {
      if (res.ok) { var copia = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copia); }); }
      return res;
    }).catch(function () { return caches.match(req, { ignoreSearch: true }); })
  );
});
