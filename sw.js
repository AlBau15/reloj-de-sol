// Guarda la app en el celular para que abra sin internet.
// Muestra primero la copia guardada y baja la versión nueva para la siguiente vez.
const CAJA = 'reloj-de-sol-3';
const BASE = ['./', 'manifest.webmanifest', 'apple-touch-icon.png?v=2', 'icono-192.png?v=2', 'icono-512.png?v=2', 'favicon-48.png?v=2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CAJA).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('reloj-de-sol-') && k !== CAJA).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  const propia = u.origin === location.origin;
  const letras = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || !(propia || letras)) return;
  const abrirPagina = e.request.mode === 'navigate' && !u.pathname.endsWith('.pdf');
  const clave = abrirPagina ? './' : e.request;
  e.respondWith(caches.open(CAJA).then(async c => {
    const guardada = await c.match(clave);
    const nueva = fetch(e.request, propia ? { cache: 'no-cache' } : undefined).then(async r => {
      if (r.ok || r.type === 'opaque') await c.put(clave, r.clone());
      return r;
    });
    if (!guardada) return nueva;
    e.waitUntil(nueva.catch(() => {}));
    return guardada;
  }));
});
