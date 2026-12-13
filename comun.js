// Utilidades compartidas de los juegos de Oficios: tema, sonido, ventanas, ajustes, récords y actualizaciones.
'use strict';
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a);
const rint=(a,b)=>Math.floor(rnd(a,b+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>(n<0?'-':'')+'Q'+Math.round(Math.abs(n)).toLocaleString('en-US');
const Store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const flag=(k,def)=>{try{const v=localStorage.getItem(k);return v==null?def:v!=='0'}catch(e){return def}};

// ---------- sonido y vibración ----------
let AC=null;
function beep(seq){if(!flag('camino_snd',true))return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();let t=AC.currentTime;for(const[f,d]of seq){const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02);t+=d*.9}}catch(e){}}
function vib(p){if(!flag('camino_vib',true))return;try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
const SFX={ok:()=>{beep([[784,.07],[1047,.12]]);vib(15)},coin:()=>{beep([[988,.07],[1319,.14]]);vib(15)},soft:()=>{beep([[440,.08]])},bad:()=>{beep([[330,.12],[262,.18]]);vib(40)},win:()=>{beep([[523,.1],[659,.1],[784,.1],[1047,.25]]);vib([30,30,30,30,80])},tick:()=>beep([[1200,.03]])};

// ---------- avisos ----------
function toast(t){const el=$('toast');if(!el)return;el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2600)}
function confetti(){const c=document.createElement('div');c.className='conf';const cols=['#7cf2b8','#ffd166','#ff8a6b','#1f8a63','#fff'];for(let i=0;i<70;i++){const p=document.createElement('i');p.style.left=Math.random()*100+'%';p.style.background=pick(cols);p.style.animationDelay=Math.random()*.6+'s';c.appendChild(p)}document.body.appendChild(c);setTimeout(()=>c.remove(),2800)}

// ---------- ventanas (con botón atrás de Android) ----------
// showModal({title, html, buttons:[[texto, fn, clase]], locked}) — locked: atrás no la cierra (decisión obligatoria)
const Modals=[];let mSkip=0,mSync=0;
// Mientras haya alguna ventana abierta hay una sola entrada extra en el historial; se ajusta un instante después
// para que cerrar una ventana y abrir otra enseguida no la desordene.
function syncHist(){clearTimeout(mSync);mSync=setTimeout(()=>{const want=Modals.length?1:0,have=history.state&&history.state.md?1:0;try{if(want>have)history.pushState({md:1},'');else if(want<have){mSkip++;history.back()}}catch(e){}},30)}
function showModal(m){Modals.push(m);drawModal();syncHist()}
function closeModal(){if(!Modals.length)return;Modals.pop();drawModal();syncHist()}
function drawModal(){let el=$('modal');if(!el){el=document.createElement('div');el.id='modal';document.body.appendChild(el)}const m=Modals[Modals.length-1];if(!m){el.innerHTML='';return}
 const html=typeof m.html==='function'?m.html():m.html||'';
 el.innerHTML=`<div class="ov${m.cls?' ov-'+m.cls:''}"><div class="md${m.cls?' '+m.cls:''}" role="dialog" aria-modal="true">${m.title?`<h2>${m.title}</h2>`:''}<div class="mb">${html}</div>${m.buttons&&m.buttons.length?`<div class="btns">${m.buttons.map((b,i)=>`<button class="${b[2]||(i?'sec':'')}" data-mb="${i}">${b[0]}</button>`).join('')}</div>`:''}</div></div>`;
 el.querySelectorAll('[data-mb]').forEach(b=>b.onclick=()=>{const f=m.buttons[+b.dataset.mb][1];closeModal();if(f)f()});
 if(m.onDraw)m.onDraw(el)}
try{if(history.state&&history.state.md)history.replaceState(null,'')}catch(e){}
addEventListener('popstate',()=>{if(mSkip){mSkip--;return}const m=Modals[Modals.length-1];if(!m)return;if(!m.locked){Modals.pop();drawModal()}if(Modals.length)try{history.pushState({md:1},'')}catch(e){}});
function confirmBox(title,text,yes){showModal({title,html:`<p>${text}</p>`,buttons:[['Sí',yes],['Cancelar',null]]})}

// ---------- tema y ajustes ----------
const themeNow=()=>{try{return localStorage.getItem('camino_theme')||'dark'}catch(e){return 'dark'}};
function setTheme(t){try{localStorage.setItem('camino_theme',t)}catch(e){}if(t==='auto')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t}
let swVer=null;
function askVer(){try{const c=navigator.serviceWorker&&navigator.serviceWorker.controller;if(!c)return;navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.version&&swVer!==e.data.version){swVer=e.data.version;drawModal()}},{once:true});c.postMessage('version')}catch(e){}}
function forceUpdate(){toast('Buscando la versión más nueva…');const go=()=>location.replace(location.pathname+'?v='+Date.now());Promise.all([window.caches?caches.keys().then(k=>Promise.all(k.map(x=>caches.delete(x)))):0,navigator.serviceWorker?navigator.serviceWorker.getRegistrations().then(rs=>Promise.all(rs.map(r=>r.unregister()))):0]).then(go,go)}
// extra: [[texto, fn]] botones propios del juego (ej. cómo jugar, nueva partida)
function openSettings(extra){askVer();const tg=(k,lbl)=>`<button class="tog${flag(k,true)?' on':''}" data-tg="${k}"><span>${lbl}</span><i></i></button>`;
 showModal({title:'⚙️ Ajustes',html:()=>{const t=themeNow();return `<div class="stg"><h4>Apariencia</h4><div class="seg">${[['dark','🌙 Oscuro'],['light','☀️ Claro'],['auto','📱 Auto']].map(([k,n])=>`<button class="${t===k?'on':''}" data-th="${k}">${n}</button>`).join('')}</div>
  <h4>Sonido</h4>${tg('camino_snd','🔊 Efectos de sonido')}${tg('camino_vib','📳 Vibración')}
  ${extra&&extra.length?`<h4>Partida</h4><div class="btns">${extra.map((x,i)=>`<button class="sec" data-ex="${i}">${x[0]}</button>`).join('')}</div>`:''}
  <h4>Más</h4><div class="btns"><button class="sec" data-home="1">🏠 Menú de juegos</button></div>
  <h4>Actualizaciones</h4><div class="kv"><span>Versión instalada</span><b>${swVer||'—'}</b></div><div class="btns"><button class="sec" data-upd="1">🔄 Buscar actualización</button></div><p class="mut" style="margin:6px 0 0">Se actualiza solo. Si no ves los cambios, toca el botón: tus partidas no se borran.</p></div>`},
  buttons:[['Listo',null]],
  onDraw:el=>{el.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>{setTheme(b.dataset.th);drawModal();window.onThemeChange&&onThemeChange()});
   el.querySelectorAll('[data-tg]').forEach(b=>b.onclick=()=>{const k=b.dataset.tg,on=!flag(k,true);try{localStorage.setItem(k,on?'1':'0')}catch(e){}drawModal();if(on)SFX.tick()});
   el.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{const f=extra[+b.dataset.ex][1];closeModal();f()});
   const h=el.querySelector('[data-home]');if(h)h.onclick=()=>location.href='index.html';
   const u=el.querySelector('[data-upd]');if(u)u.onclick=forceUpdate}})}

// ---------- récords ----------
function getRecords(game){return Store.get('oficios_rec_'+game,[])}
function addRecord(game,rec,key){const r=getRecords(game);r.push(Object.assign({d:new Date().toISOString().slice(0,10)},rec));r.sort((a,b)=>b[key]-a[key]);Store.set('oficios_rec_'+game,r.slice(0,5));return r.slice(0,5).indexOf(r.find(x=>x===rec))}

// ---------- actualizaciones (service worker) ----------
window.__busy=()=>Modals.length>0;
(function(){if(!('serviceWorker' in navigator))return;let had=!!navigator.serviceWorker.controller,done=false;
 addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})});setInterval(()=>r.update(),3600000)}).catch(()=>{}));
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had){had=true;return}if(done)return;done=true;showUpdBar('✅ Versión nueva lista',()=>location.reload())})})();

// ---------- aviso de versión nueva ----------
// Compara la versión que está usando el celular con la más nueva publicada; si son distintas, ofrece actualizar.
function curVer(){return new Promise(res=>{const sw=navigator.serviceWorker,c=sw&&sw.controller;if(!c)return res(null);const h=e=>{if(e.data&&e.data.version){sw.removeEventListener('message',h);res(e.data.version)}};sw.addEventListener('message',h);c.postMessage('version');setTimeout(()=>res(null),2500)})}
async function checkLatest(){try{const t=await (await fetch('sw.js?t='+Date.now(),{cache:'no-store'})).text();const m=t.match(/VERSION='([^']+)'/);if(!m)return;const latest=m[1],cur=await curVer();window.__verCur=cur;window.__verNew=latest;const v=$('verlbl');if(v)v.textContent=`Versión ${cur||latest}${cur&&cur!==latest?` · nueva: ${latest}`:''}`;
  if(cur&&verNum(latest)>verNum(cur))showUpdBar(`🔄 Hay una versión nueva (${esc(latest)})`,forceUpdate)}catch(e){}}
const verNum=v=>+((String(v||'').match(/\d+/)||[0])[0]);
// Nunca recarga sola: muestra una barra y el jugador decide cuándo actualizar.
function showUpdBar(txt,fn){let b=$('updbar');if(!b){b=document.createElement('div');b.id='updbar';b.className='updbar';document.body.appendChild(b)}b.innerHTML=`<span>${txt}</span><button>Actualizar</button><button class="x" aria-label="Después">✕</button>`;b.querySelector('button').onclick=fn;b.querySelector('.x').onclick=()=>b.remove()}
addEventListener('load',()=>setTimeout(checkLatest,1500));document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(checkLatest,1500)});
