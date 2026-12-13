// Cambia VERSION en cada actualización
const VERSION='cam-16';
const FILES=['./','index.html','clasico.html','vidrieria.html','vidrieria.js','vidrieria-equipo.js','vidrieria-empresa.js','vidrieria-3d.js','vidrieria-vista.js','comun.css','comun.js','manifest.json','three.min.js','OrbitControls.js','icon-192.png','icon-512.png','icon-maskable.png','fonts/fonts.css','fonts/Figtree-0.woff2','fonts/PlayfairDisplay-1.woff2'];
// 'reload' y 'no-cache' evitan la copia de 10 minutos que guarda el navegador: siempre se pregunta al servidor si hay versión nueva
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='version'&&e.source)e.source.postMessage({version:VERSION})});
// Primero internet (para recibir actualizaciones); si no hay señal, usa la copia guardada
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const same=new URL(r.url).origin===location.origin;
 const net=same?fetch(r.url,{cache:'no-cache',credentials:'same-origin'}):fetch(r);
 e.respondWith(net.then(res=>{if(res.ok&&same){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))});
