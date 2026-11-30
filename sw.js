/* =====================================================================
   Service worker — rend le grimoire installable et utilisable hors ligne.
   Stratégie « réseau d'abord » : quand il y a du réseau, on charge toujours
   la dernière version publiée (tes modifications de config.js arrivent tout
   de suite) ; sans réseau, on sert la copie gardée en cache.
   Change CACHE si tu veux forcer un grand ménage du cache.
   ===================================================================== */
var CACHE = 'grimoire24-v5';
var CORE = [
  './', 'index.html', 'config.js', 'manifest.webmanifest', 'favicon.svg',
  'css/animations.css', 'css/style.css', 'css/illustrations.css', 'css/theme.css', 'js/ornaments.js', 'assets/illustre/couverture.webp',
  'js/core.js', 'js/art.js', 'js/cards.js', 'js/views.js', 'js/days-1.js', 'js/days-2.js', 'js/days-3.js', 'js/app.js',
  'assets/ornement.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'assets/illustre/calendrier-1200.webp', 'assets/illustre/calendrier-1800.webp'
];
['01-cle', '02-cristal', '03-oracle', '04-boussole', '05-bougie', '06-plume', '07-ruban', '08-enveloppe', '09-allumette', '10-romarin', '11-etoile', '12-grimoire', '13-sphere', '14-piece', '15-fiole', '16-papillon', '17-coffre', '18-parchemin', '19-lune', '20-oeil', '21-soleil', '22-porte', '23-sablier', '24-coeur'].forEach(function (n) {
  CORE.push('assets/portes/' + n + '.svg', 'assets/objets/' + n + '.svg');
  var k = n.slice(0, 2);
  CORE.push('assets/illustre/portes/porte-' + k + '.webp', 'assets/illustre/tresors/tresor-' + k + '.webp');
});

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  var fonts = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== self.location.origin && !fonts) return;
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && (res.ok || res.type === 'opaque')) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: req.mode === 'navigate' }).then(function (hit) {
        return hit || (req.mode === 'navigate' ? caches.match('index.html') : undefined);
      });
    })
  );
});
