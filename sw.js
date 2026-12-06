/* Service worker de Pouki : met TOUT le jeu en cache dès la première visite, pour jouer hors ligne.
   (Le jeu n'a pas d'autres fichiers : sons et images sont créés par le code.)
   Stratégie : réseau d'abord, cache en secours. Changer VERSION si on ajoute des fichiers. */
const VERSION = "pouki-v6";
const FILES = [
  "./", "./index.html", "./manifest.webmanifest",
  "./js/levels.js", "./js/audio.js", "./js/input.js", "./js/temps.js", "./js/game.js",
  "./icons/icon.svg", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("pouki-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Réseau d'abord (pour recevoir les mises à jour), cache si hors ligne.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // cache: "no-cache" : on redemande toujours au serveur si le fichier a changé (évite un mélange d'anciennes et nouvelles versions)
  e.respondWith(fetch(e.request.url, { cache: "no-cache", credentials: "same-origin" }).then(resp => {
    if (resp.ok) { const copy = resp.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return resp;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("./index.html"))));
});
