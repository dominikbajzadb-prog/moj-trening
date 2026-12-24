// Aplikácia funguje aj bez internetu: najprv sa použije uložená kópia, nová sa stiahne na pozadí.
const CACHE = 'moj-trening-v66';
const FILES = ['./', 'index.html', 'cviky.js', 'treningy.js', 'texty.js', 'odmeny.js', 'trener/mava.webp', 'trener/ukazuje.webp', 'trener/palec.webp', 'trener/oslavuje.webp',
  ...['beh1', 'beh2', 'skrc', 'vyhra', 'bic1', 'bic2', 'bickopec', 'bicciel'].map(f => `tato/${f}.webp`),
  ...['mava', 'dlan', 'ukazuje', 'telefon', 'palec', 'minca', 'boj', 'poklona'].map(f => `sprievodca/${f}.webp`),
  ...['pozadie', 'vrchol', 'trofeje', 'trnava', 'hlohovec', 'topolcany', 'partizanske', 'velkepole', 'zarnovica', 'ziar', 'podbrezova', 'zvolen', 'lupca', 'certovica', 'vychodna', 'pleso', 'matliare'].map(f => `cesta/${f}.webp`),
  ...['stena', 'podlaha', 'token', 'kettle', 'cinka', 'lavica', 'kotuce', 'debna', 'vrece'].map(f => `hra/${f}.webp`),
  ...['beh1', 'beh2', 'skrc', 'skok', 'cinka', 'stopky', 'voda', 'zapisuje', 'minca', 'graf', 'prekvapeny', 'spi', 'vrece', 'zlodej', 'chyteny', 'uteka'].map(f => `trener/${f}.webp`),
  'obrazky/bench.webp', 'obrazky/biceps.webp', 'obrazky/bicepskladka.webp', 'obrazky/bicepsos.webp', 'obrazky/brucho.webp', 'obrazky/bruchostroj.webp', 'obrazky/cinkaveslo.webp', 'obrazky/cinkyhrud.webp', 'obrazky/drep.webp', 'obrazky/hrudstroj.webp', 'obrazky/kladivo.webp', 'obrazky/kladka.webp', 'obrazky/legpress.webp', 'obrazky/lytka.webp', 'obrazky/pecdeck.webp', 'obrazky/predkop.webp', 'obrazky/ramena.webp', 'obrazky/ramstroj.webp', 'obrazky/triceps.webp', 'obrazky/strojveslo.webp', 'obrazky/tricepshlava.webp', 'obrazky/upaz.webp', 'obrazky/veslo.webp', 'obrazky/zakop.webp',
  ...['bricolage', 'dmsans', 'inter'].flatMap(f => ['latin', 'latin-ext'].map(x => `pisma/${f}-${x}.woff2`)),
  'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maska.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('moj-trening-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    // Súbor s tréningami sa skúsi stiahnuť hneď, aby sa zmena z GitHubu ukázala pri najbližšom otvorení
    if (hit && /(treningy|texty|odmeny)\.js/.test(e.request.url)) {
      e.waitUntil(net.catch(() => {}));
      return Promise.race([net.then(r => r.ok ? r : hit), new Promise(ok => setTimeout(ok, 1500, hit))]).catch(() => hit);
    }
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
