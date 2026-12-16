// Service worker do Panther: Terra em Chamas
// Ao publicar uma versão nova, aumente o número em VERSION para os jogadores receberem os arquivos novos.
const VERSION = 'v5';
const CACHE = 'panther-' + VERSION;
const CDN = 'panther-cdn-' + VERSION;
const CORE = [
  './', './index.html', './manifest.webmanifest',
  './assets/models/panther_lite.glb', './assets/models/house_model.glb', './assets/models/airplane_model.glb',
  './assets/icons/icon-192.png', './assets/icons/icon-512.png', './assets/icons/icon-maskable-512.png', './assets/icons/apple-touch-icon.png', './assets/icons/favicon-48.png',
  './assets/audio/intro.mp3', './assets/audio/end-music.mp3', './assets/audio/points.mp3', './assets/audio/alarm.mp3',
  './assets/audio/engine.mp3', './assets/audio/transform.mp3', './assets/audio/gameover.mp3',
  './assets/audio/stomp1.mp3', './assets/audio/stomp2.mp3', './assets/audio/stomp3.mp3',
  './assets/audio/servo1.mp3', './assets/audio/servo2.mp3'
];
// bibliotecas de fora (three.js e fontes): guardadas na primeira visita para o jogo abrir sem internet depois
const CDN_HOSTS = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k !== CACHE && k !== CDN).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // página: tenta a rede primeiro (pega atualizações), cai no cache se estiver offline
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return r;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  // three.js e fontes: cache primeiro, atualiza em segundo plano
  if (CDN_HOSTS.includes(url.hostname)) {
    e.respondWith(caches.open(CDN).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  // arquivos do jogo (modelo, sons, ícones): cache primeiro; o modelo completo (qualidade Alta) entra no cache na primeira vez que for usado
  if (url.origin === self.location.origin) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    })));
  }
});
