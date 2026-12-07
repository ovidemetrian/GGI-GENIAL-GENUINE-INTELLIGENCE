/* GGI How-To — offline shell. Network first, cache fallback. */
const CACHE = 'ggi-howto-v1';
const FILES = ['./', './index.html', './manifest.json', './img/lumina_answer.webp', './img/lumina_armed.webp', './img/lumina_audit.webp', './img/lumina_broken.webp', './img/lumina_cards.webp', './img/lumina_gauge.webp', './img/lumina_hero.webp', './img/lumina_os.webp', './img/lumina_prompt.webp', './img/lumina_proof.webp', './img/lumina_rules.webp', './img/lumina_synth.webp', './img/lumina_timeline.webp', './img/stewardship_answer.webp', './img/stewardship_armed.webp', './img/stewardship_audit.webp', './img/stewardship_broken.webp', './img/stewardship_cards.webp', './img/stewardship_gauge.webp', './img/stewardship_hero.webp', './img/stewardship_os.webp', './img/stewardship_prompt.webp', './img/stewardship_proof.webp', './img/stewardship_rules.webp', './img/stewardship_synth.webp', './img/stewardship_timeline.webp'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
