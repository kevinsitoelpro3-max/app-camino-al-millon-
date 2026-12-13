// Cambia VERSION en cada actualización
const VERSION='cam-29';
const FILES=['./','index.html','clasico.html','vidrieria.html','vidrieria.js','vidrieria-equipo.js','vidrieria-empresa.js','vidrieria-3d.js','vidrieria-vista.js','comun.css','comun.js','manifest.json','three.min.js','OrbitControls.js','Sky.js','icon-192.png','icon-512.png','icon-maskable.png','fonts/fonts.css','fonts/Figtree-0.woff2','fonts/PlayfairDisplay-1.woff2'];
// 'reload' y 'no-cache' evitan la copia de 10 minutos que guarda el navegador: siempre se pregunta al servidor si hay versión nueva
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='version'&&e.source)e.source.postMessage({version:VERSION})});
// Primero internet (para recibir actualizaciones), pero si tarda más de 3 s y hay copia guardada, usa la copia
// (la descarga sigue y actualiza la copia en segundo plano). Así la app nunca se queda esperando con la pantalla vacía.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const same=new URL(r.url).origin===location.origin;
 const net=(same?fetch(r.url,{cache:'no-cache',credentials:'same-origin'}):fetch(r)).then(res=>{if(res.ok&&same){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{const cached=await caches.match(r,{ignoreSearch:true});
  if(!cached){try{return await net}catch(err){const idx=r.mode==='navigate'?await caches.match('index.html'):null;return idx||new Response('Sin conexión',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}}
  const slow=new Promise(res=>setTimeout(()=>res(null),3000));
  try{return (await Promise.race([net,slow]))||cached}catch(err){return cached}})())});
