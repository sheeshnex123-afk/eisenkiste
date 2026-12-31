// Hält die App ohne Internet benutzbar. Bei jeder Änderung an den Dateien die Nummer erhöhen.
const CACHE = "eisenkiste-v5";
const BILDER = "eisenkiste-bilder-2"; // eigener Speicher, damit Übungsbilder ein Update überstehen; nur erhöhen, wenn sich Bilder ändern
const TITEL = ["vorn", "vorn-brust", "vorn-schultern", "vorn-bizeps", "vorn-unterarme", "vorn-bauch", "vorn-beine-vorne", "hinten", "hinten-ruecken", "hinten-schultern", "hinten-trizeps", "hinten-unterarme", "hinten-beine-hinten", "hinten-po", "hinten-waden"].map(n => `bilder/titel/${n}.webp`);
const DATEIEN = ["./", "logik.js", "uebungen.js", "bilder.js", "anleitung.js", "bilder/klein.webp", ...TITEL, "training.js", "app.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"];

self.addEventListener("install", e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: "reload" })))).then(() => self.skipWaiting())));

// Nur eigene alte Stände löschen: die Plattenkiste teilt sich den Speicher mit dieser Adresse.
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("eisenkiste-") && k !== CACHE && k !== BILDER).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || !(url.origin === location.origin || /^fonts\.(googleapis|gstatic)\.com$/.test(url.host))) return;
  const anfrage = e.request.mode === "navigate" ? new Request("./") : e.request;
  const einzelbild = /\/bilder\/[^/]+\.webp$/.test(url.pathname) && !url.pathname.endsWith("/klein.webp");
  e.respondWith(caches.open(einzelbild ? BILDER : CACHE).then(async c => {
    const da = await c.match(anfrage);
    if (da) return da;
    const r = await fetch(anfrage);
    if (r.ok && r.type !== "opaque") c.put(anfrage, r.clone());
    return r;
  }));
});
