// Cambia VERSION en cada actualización
const VERSION='cam-6';
const FILES=['./','index.html','manifest.json','three.min.js','OrbitControls.js','icon-192.png','icon-512.png','icon-maskable.png','fonts/fonts.css','fonts/Figtree-0.woff2','fonts/PlayfairDisplay-1.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Primero internet (para recibir actualizaciones); si no hay señal, usa la copia guardada
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 e.respondWith(fetch(r).then(res=>{if(res.ok&&new URL(r.url).origin===location.origin){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))});
