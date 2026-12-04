/* Palavra a Dois: funciona sem internet e recebe notificações (Firebase Cloud Messaging). */
const CACHE = "pad-v2";
const CORE = ["./", "index.html", "manifest.json", "firebase-config.js", "media/evangelhos.json", "media/leituras.json", "media/icloud-453.jpg", "media/sao-pedro-poster.jpg", "icons/icon-192.png"];

/* Notificações: só liga se o firebase-config.js estiver preenchido */
try {
  importScripts("firebase-config.js");
  const c = self.FIREBASE_CONFIG || {};
  if (c.apiKey && !/COLE|SEU_/.test(c.apiKey + c.projectId) && c.vapidKey) {
    importScripts("https://www.gstatic.com/firebasejs/12.18.0/firebase-app-compat.js",
                  "https://www.gstatic.com/firebasejs/12.18.0/firebase-messaging-compat.js");
    firebase.initializeApp(c);
    firebase.messaging();
  }
} catch (e) {}

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  if (r.mode === "navigate") {
    /* página: tenta a versão nova, usa a guardada se estiver sem internet */
    e.respondWith(fetch(r).then(res => { caches.open(CACHE).then(c => c.put(r, res.clone())); return res; }).catch(() => caches.match(r).then(m => m || caches.match("index.html"))));
    return;
  }
  /* fotos, vídeos e dados: usa o que já está guardado, e guarda o que for novo */
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
    if (res.ok && res.status === 200) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
    return res;
  })));
});
self.addEventListener("notificationclick", e => {
  if (e.notification.data && e.notification.data.FCM_MSG) return; /* o Firebase já abre o app */
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(cs => {
    for (const c of cs) { if ("focus" in c) { c.navigate && c.navigate("./#recados"); return c.focus(); } }
    return self.clients.openWindow("./#recados");
  }));
});
