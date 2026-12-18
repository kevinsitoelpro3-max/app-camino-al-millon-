// =================== Vidriería: ciudad 3D (taller, obras, gente, carros, cielo, música) ===================
// Carga three.js solo cuando se abre. Todo se arma con código: no hay modelos ni imágenes externas.
'use strict';
let V3=null,v3view=null,V3TOD=null,V3CUT=-1;
const V3O=Object.assign({q:null,music:true,walk:false,hud:true},(typeof Store!=='undefined'&&Store.get('v3opt',{}))||{});
const saveV3O=()=>{try{Store.set('v3opt',V3O)}catch(e){}};
function v3q(){if(V3O.q)return V3O.q;const c=navigator.hardwareConcurrency||4,m=navigator.deviceMemory||4;return c>=8&&m>=8?'alta':c>=4?'media':'baja'}
const QP={alta:{pr:2,sh:2048,peds:22,cars:16,sky:40,det:1},media:{pr:1.5,sh:1024,peds:12,cars:10,sky:24,det:1},baja:{pr:1,sh:0,peds:6,cars:6,sky:12,det:0}};
function load3(cb){if(window.THREE&&THREE.OrbitControls&&THREE.Sky)return cb();const add=(src,next)=>{const sc=document.createElement('script');sc.src=src;sc.onload=next;sc.onerror=()=>{const l=document.querySelector('.v3l');if(l)l.textContent='No se pudo cargar el 3D. Revisa tu conexión.'};document.head.appendChild(sc)};
 const sky=()=>THREE.Sky?cb():add('Sky.js',cb),orb=()=>THREE.OrbitControls?sky():add('OrbitControls.js',sky);if(window.THREE)orb();else add('three.min.js',orb)}
const TODS=['mañana','mediodía','tarde','noche'],TODIC={'mañana':'🌅','mediodía':'☀️','tarde':'🌇','noche':'🌙'};
function todDefault(){const f=clamp(S.hrs/hrsMax(),0,1);return f>.66?'mañana':f>.3?'mediodía':f>0?'tarde':'noche'}
function open3D(view){v3view=view||{k:'shop',lvl:S.lvl||1};V3CUT=-1;if(!V3TOD)V3TOD=todDefault();
 showModal({cls:'full',html:()=>{const act=S.cons.filter(c=>c.st==='activo');const lv=S.lvl||1;
  return `<div class="v3"><div id="v3c" class="v3c"><div class="v3l">Armando la ciudad…</div></div>
  <div class="v3top"><div class="v3tabs">${[...LOC.map((L,i)=>({k:'shop',lvl:i+1,n:`${L.ic} ${L.n}`,lock:i+1>lv})),{k:'shop',lvl:5,n:'🏆 Fábrica',lock:!S.factory},...act.map(c=>({k:'proj',cid:c.id,n:`🏗️ ${c.emp}`}))].map(t=>`<button class="${(t.k===v3view.k&&(t.k==='shop'?t.lvl===v3view.lvl:t.cid===v3view.cid))?'on':''}${t.lock?' lock':''}" data-v3='${JSON.stringify({k:t.k,lvl:t.lvl,cid:t.cid})}'>${t.lock?'🔒 ':''}${esc(t.n)}</button>`).join('')}</div></div>
  <div class="v3bar"><button data-a="walk"><b>${V3O.walk?'🛸':'🚶'}</b><small>${V3O.walk?'Volar':'Caminar'}</small></button><button data-a="tod"><b>${TODIC[V3TOD]}</b><small>${V3TOD}</small></button><button data-a="in"><b>🏢</b><small id="v3inl">${V3CUT<0?'Adentro':'Afuera'}</small></button><button data-a="mus"><b>${V3O.music&&flag('camino_snd',true)?'🎵':'🔇'}</b><small>Música</small></button><button data-a="q"><b>⚡</b><small>${v3q()}</small></button></div>
  <div class="v3joy${V3O.walk?' on':''}"><i></i></div>
  <div id="v3hud" class="v3hud${V3O.hud&&!V3O.walk?'':' min'}"></div><button class="v3x" aria-label="Cerrar">✕</button><div class="v3help" id="v3help">${V3O.walk?'🕹️ Muévete con el círculo · 👆 mira arrastrando':'☝️ Gira con un dedo · 🤏 acerca con dos'}</div><div class="v3msg" id="v3msg"></div></div>`},
  onDraw:el=>{el.querySelector('.v3x').onclick=()=>{stop3();closeModal()};
   el.querySelectorAll('[data-v3]').forEach(b=>b.onclick=()=>{v3view=JSON.parse(b.dataset.v3);V3CUT=-1;stop3(true);drawModal();load3(()=>build3(v3view))});
   el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>v3act(b.dataset.a));
   const hud=el.querySelector('#v3hud');if(hud)hud.onclick=()=>{V3O.hud=hud.classList.contains('min');saveV3O();hud.classList.toggle('min',!V3O.hud)};
   joyInit(el.querySelector('.v3joy'))}});
 load3(()=>build3(v3view))}
function v3act(a){if(!V3)return;
 if(a==='walk'){V3O.walk=!V3O.walk;saveV3O();walkMode(V3O.walk);redrawBar();return}
 if(a==='tod'){V3TOD=TODS[(TODS.indexOf(V3TOD)+1)%4];applyTOD(V3TOD);redrawBar();v3say(`${TODIC[V3TOD]} ${V3TOD[0].toUpperCase()+V3TOD.slice(1)}`);return}
 if(a==='in'){cutNext();return}
 if(a==='mus'){if(!flag('camino_snd',true)){v3say('🔇 El sonido está apagado en Ajustes');return}V3O.music=!V3O.music;saveV3O();V3O.music?musStart():musStop();redrawBar();return}
 if(a==='q'){const qs=['alta','media','baja'];V3O.q=qs[(qs.indexOf(v3q())+1)%3];saveV3O();v3say(`⚡ Calidad ${V3O.q}`);stop3(true);drawModal();load3(()=>build3(v3view))}}
function redrawBar(){const el=document.querySelector('.v3bar');if(!el)return;const s=(a,ic,t)=>{const b=el.querySelector(`[data-a="${a}"]`);if(b)b.innerHTML=`<b>${ic}</b><small>${t}</small>`};
 s('walk',V3O.walk?'🛸':'🚶',V3O.walk?'Volar':'Caminar');s('tod',TODIC[V3TOD],V3TOD);s('in','🏢',V3CUT<0?'Adentro':'Afuera');s('mus',V3O.music&&flag('camino_snd',true)?'🎵':'🔇','Música');s('q','⚡',v3q());
 const j=document.querySelector('.v3joy');if(j)j.classList.toggle('on',!!V3O.walk);const h=$('v3help');if(h)h.textContent=V3O.walk?'🕹️ Muévete con el círculo · 👆 mira arrastrando':'☝️ Gira con un dedo · 🤏 acerca con dos';
 const hud=$('v3hud');if(hud)hud.classList.toggle('min',!V3O.hud||V3O.walk)}
function v3say(t){const m=$('v3msg');if(!m)return;m.textContent=t;m.classList.add('on');clearTimeout(v3say.t);v3say.t=setTimeout(()=>m.classList.remove('on'),1800)}
function stop3(keepMusic){if(!keepMusic)musStop();if(!V3)return;cancelAnimationFrame(V3.raf);if(V3.onR)window.removeEventListener('resize',V3.onR);if(V3.onK){window.removeEventListener('keydown',V3.onK);window.removeEventListener('keyup',V3.onK)}
 try{V3.renderer.dispose();if(V3.envRT)V3.envRT.dispose();V3.scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{for(const k of['map','emissiveMap'])if(m[k])m[k].dispose();m.dispose()})}})}catch(e){}V3=null}
// ---------- utilidades ----------
const MATS={};
function mat(col,o){const k=col+JSON.stringify(o||{});if(MATS[k]&&V3&&MATS[k].__v===V3.id)return MATS[k];const m=new THREE.MeshStandardMaterial(Object.assign({roughness:.8,metalness:0,envMapIntensity:.28},o||{}));m.color=new THREE.Color(col).convertSRGBToLinear();if(o&&o.emissive!=null)m.emissive=new THREE.Color(o.emissive).convertSRGBToLinear();m.__v=V3.id;MATS[k]=m;return m}
const glassM=(tint)=>mat(tint||0x8fd3f4,{transparent:true,opacity:.42,roughness:.04,metalness:.9,envMapIntensity:1.6});
function night(m,base){m.userData.nE=base==null?1:base;V3.nightM.push(m);return m}
function canv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]}
function texOf(c,rx,ry){const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;if(rx){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry||rx)}return t}
function box(g,w,h,d,m,x,y,z,ry){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);if(ry)b.rotation.y=ry;b.castShadow=b.receiveShadow=true;g.add(b);return b}
function cyl(g,r1,r2,h,m,x,y,z,seg){const c=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg||12),m);c.position.set(x,y,z);c.castShadow=true;c.receiveShadow=true;g.add(c);return c}
function label3(text,w,h,bg,fg){const[c,x]=canv(512,Math.round(512*h/w));x.fillStyle=bg||'#1d5f80';x.fillRect(0,0,c.width,c.height);x.fillStyle=fg||'#fff';x.font=`800 ${Math.round(c.height*.5)}px Figtree,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(text,c.width/2,c.height/2,c.width*.94);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:texOf(c),toneMapped:false}));return m}
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hashS=s=>{let h=2166136261;for(const ch of String(s))h=Math.imul(h^ch.charCodeAt(0),16777619);return h>>>0};
// ---------- personas: cuerpo articulado con cara ----------
const SKINS=['#8d5a3b','#a86b45','#c68a5e','#e0ac7e','#6f4329','#b97a50'],HAIRS=['#1b1410','#2b1d14','#3d2a1c','#5a3d27','#16110d','#0e0b09'],EYES=['#3b2416','#2a1a10','#4a3420'];
const SHIRTS=['#2f6fb0','#c0392b','#ecf0f1','#27ae60','#8e44ad','#f39c12','#34495e','#d35400','#16a085','#7f8c8d','#e84393','#2d3436'],PANTS=['#2c3e50','#1e272e','#34495e','#5d4037','#3d5a80','#4b4b4b'];
let V3PG=null;const FT={};
function pgeo(){if(V3PG&&V3PG.v===V3.id)return V3PG;const top=(g,h)=>{g.translate(0,-h/2,0);return g};
 V3PG={v:V3.id,head:new THREE.SphereGeometry(.115,22,16),hair:new THREE.SphereGeometry(.124,18,12,0,Math.PI*2,0,Math.PI*.5),neck:new THREE.CylinderGeometry(.045,.052,.1,10),torso:new THREE.CylinderGeometry(.19,.15,.56,14),hips:new THREE.CylinderGeometry(.155,.165,.18,12),
  sh:new THREE.SphereGeometry(.072,10,8),upA:top(new THREE.CylinderGeometry(.056,.046,.3,8),.3),foA:top(new THREE.CylinderGeometry(.046,.038,.27,8),.27),hand:new THREE.SphereGeometry(.043,8,6),
  thigh:top(new THREE.CylinderGeometry(.078,.062,.43,10),.43),shin:top(new THREE.CylinderGeometry(.06,.046,.43,10),.43),shoe:new THREE.BoxGeometry(.1,.07,.25),
  helmet:new THREE.SphereGeometry(.138,16,10,0,Math.PI*2,0,Math.PI*.5),brim:new THREE.CylinderGeometry(.17,.17,.014,18),pony:new THREE.SphereGeometry(.065,10,8),nose:new THREE.ConeGeometry(.02,.045,8),ear:new THREE.SphereGeometry(.026,8,6),
  vest:new THREE.CylinderGeometry(.197,.157,.48,14,1,true),plan:new THREE.BoxGeometry(.32,.01,.24),pane:new THREE.BoxGeometry(.9,1.1,.02)};return V3PG}
function faceTex(skin,hair,eye,fem,open,beard){const k=[skin,hair,eye,fem,open,beard].join('|');if(FT[k]&&FT[k].__v===V3.id)return FT[k];
 const[c,x]=canv(256,128);x.fillStyle=skin;x.fillRect(0,0,256,128);const cx=64,el=(a,b,rx,ry,f)=>{x.beginPath();x.ellipse(a,b,rx,ry,0,0,Math.PI*2);x.fillStyle=f;x.fill()};
 const g=x.createRadialGradient(cx,66,8,cx,66,70);g.addColorStop(0,'rgba(255,255,255,.08)');g.addColorStop(1,'rgba(0,0,0,.12)');x.fillStyle=g;x.fillRect(0,0,256,128);
 el(cx-16,73,7,4,'rgba(200,80,70,.16)');el(cx+16,73,7,4,'rgba(200,80,70,.16)');
 x.strokeStyle=hair;x.lineCap='round';x.lineWidth=fem?2:3.2;for(const s of[-1,1]){x.beginPath();x.moveTo(cx+s*17,54);x.quadraticCurveTo(cx+s*12,49,cx+s*6,52);x.stroke()}
 for(const s of[-1,1]){const ex=cx+s*11,ey=61;el(ex,ey,5.6,3.4,'#f7f3ee');el(ex,ey,2.9,2.9,eye);el(ex,ey,1.4,1.4,'#050505');el(ex+1,ey-1.1,.8,.8,'#fff');x.strokeStyle='rgba(30,15,8,.85)';x.lineWidth=fem?1.8:1.2;x.beginPath();x.ellipse(ex,ey,5.8,3.6,0,Math.PI*1.08,Math.PI*1.92);x.stroke()}
 el(cx,74,3.2,2,'rgba(0,0,0,.13)');
 const lip=fem?'#a8434a':'rgba(120,50,40,.85)';if(open){el(cx,85,6,3.6,'#3a0d0d');x.fillStyle='#f2eee8';x.fillRect(cx-4.5,82,9,1.6)}else{x.strokeStyle=lip;x.lineWidth=fem?2.6:2;x.beginPath();x.moveTo(cx-7,84);x.quadraticCurveTo(cx,87.5,cx+7,84);x.stroke()}
 if(beard){x.fillStyle='rgba(20,12,8,.22)';x.beginPath();x.ellipse(cx,90,16,12,0,0,Math.PI);x.fill();x.fillRect(cx-9,79,18,3)}
 x.fillStyle=hair;x.fillRect(0,0,256,fem?40:34);x.fillRect(120,0,136,fem?112:70);x.fillRect(0,0,22,fem?100:60);
 const t=texOf(c);t.__v=V3.id;FT[k]=t;return t}
function mkPerson(o){o=o||{};const P=pgeo(),r=o.r||Math.random,pick2=a=>a[Math.floor(r()*a.length)];
 const fem=o.fem!=null?o.fem:r()<.45,skin=o.skin||pick2(SKINS),hair=o.hair||pick2(HAIRS),eye=pick2(EYES),beard=!fem&&r()<.25;
 const shirt=o.shirt||pick2(SHIRTS),pants=o.pants||pick2(PANTS),skM=mat(skin,{roughness:.6}),shM=mat(shirt,{roughness:.85}),paM=mat(pants,{roughness:.9}),hrM=mat(hair,{roughness:.55}),shoeM=mat(o.boots?'#5d4037':'#151515',{roughness:.5});
 const root=new THREE.Group(),body=new THREE.Group();root.add(body);const add=(geo,m,p,x,y,z)=>{const n=new THREE.Mesh(geo,m);n.position.set(x||0,y||0,z||0);n.castShadow=true;(p||body).add(n);return n};
 add(P.hips,paM,body,0,.98);add(P.torso,shM,body,0,1.3);if(o.vest){const vm=V3.vestM||(V3.vestM=(()=>{const[c,x]=canv(64,64);x.fillStyle='#ff7a00';x.fillRect(0,0,64,64);x.fillStyle='#e8e8e8';x.fillRect(0,22,64,6);x.fillRect(0,40,64,6);const m=new THREE.MeshStandardMaterial({map:texOf(c),roughness:.6,emissive:new THREE.Color(0x401800)});m.side=THREE.DoubleSide;return m})());add(P.vest,vm,body,0,1.31)}
 add(P.neck,skM,body,0,1.62);
 const head=new THREE.Group();head.position.set(0,1.73,0);body.add(head);
 const fm=new THREE.MeshStandardMaterial({map:faceTex(skin,hair,eye,fem,false,beard),roughness:.6});const hm=add(P.head,fm,head);hm.scale.set(1,1.12,1.05);
 const nose=add(P.nose,skM,head,0,-.012,.118);nose.rotation.x=Math.PI/2;add(P.ear,skM,head,.112,0,0).scale.set(.5,1,.8);add(P.ear,skM,head,-.112,0,0).scale.set(.5,1,.8);
 if(o.helmet){const hc=o.helmet===true?0xf1c40f:o.helmet;const hmM=mat(hc,{roughness:.35,metalness:.1});const h=add(P.helmet,hmM,head,0,.035,0);h.rotation.x=-.12;const br=add(P.brim,hmM,head,0,.04,.02);br.rotation.x=-.12}
 else{const hr=add(P.hair,hrM,head,0,.004,-.006);hr.rotation.x=-.42;hr.scale.set(1,1.1,1.08);if(fem){const pn=add(P.pony,hrM,head,0,-.03,-.12);pn.scale.set(.9,1.6,.9);if(r()<.5){const lg=add(P.hair,hrM,head,0,-.07,-.03);lg.rotation.x=Math.PI*.55;lg.scale.set(1.02,1.3,.9)}}}
 const limb=(x,y,g1,g2,m1,m2,end,endM)=>{const a=new THREE.Group();a.position.set(x,y,0);body.add(a);add(g1,m1,a);const b=new THREE.Group();b.position.y=-(g1.parameters.height);a.add(b);add(g2,m2,b);const e=add(end,endM,b,0,-(g2.parameters.height)-.01,end===P.shoe?.05:0);return[a,b,e]};
 add(P.sh,shM,body,.215,1.5);add(P.sh,shM,body,-.215,1.5);
 const long=r()<.35;const[la,le,lh]=limb(.225,1.5,P.upA,P.foA,shM,long?shM:skM,P.hand,skM),[ra,re,rh]=limb(-.225,1.5,P.upA,P.foA,shM,long?shM:skM,P.hand,skM);
 la.rotation.z=.07;ra.rotation.z=-.07;
 const[lt,lk]=limb(.09,.95,P.thigh,P.shin,paM,paM,P.shoe,shoeM),[rt,rk]=limb(-.09,.95,P.thigh,P.shin,paM,paM,P.shoe,shoeM);
 if(o.plan){const pl=add(P.plan,mat(0x2e86de,{roughness:.7}),rh,0,-.02,.08);pl.rotation.x=.4}
 if(o.pane){const pn=new THREE.Mesh(P.pane,glassM(0x9fe0ff));pn.position.set(0,1.15,.42);body.add(pn);la.rotation.x=-1.1;ra.rotation.x=-1.1;root.userData.carry=1}
 root.userData={P:{body,head,la,le,ra,re,lt,lk,rt,rk},face:fm,mouth:[faceTex(skin,hair,eye,fem,false,beard),faceTex(skin,hair,eye,fem,true,beard)],mode:o.mode||'idle',ph:r()*6,spd:o.spd||1.3,talk:0,carry:root.userData.carry};
 V3.people.push(root);return root}
function animPerson(p,dt,t){const u=p.userData,P=u.P,m=u.mode;u.ph+=dt*(m==='walk'?u.spd*4.4:1.6);const s=Math.sin(u.ph);
 if(m==='walk'){P.lt.rotation.x=-s*.5;P.rt.rotation.x=s*.5;P.lk.rotation.x=.12+Math.max(0,s)*.75;P.rk.rotation.x=.12+Math.max(0,-s)*.75;P.body.position.y=Math.abs(Math.cos(u.ph))*.035;
  if(!u.carry){P.la.rotation.x=s*.42;P.ra.rotation.x=-s*.42;P.le.rotation.x=-.25;P.re.rotation.x=-.25}else{P.le.rotation.x=-.3;P.re.rotation.x=-.3}P.head.rotation.y=Math.sin(t*.4+u.ph*.1)*.15}
 else{P.lt.rotation.x=P.rt.rotation.x=0;P.lk.rotation.x=P.rk.rotation.x=.04;P.body.position.y=Math.sin(t*1.6+u.ph)*.006;
  if(m==='work'){P.ra.rotation.x=-1.25+Math.sin(t*5.5+u.ph)*.45;P.re.rotation.x=-.55;P.la.rotation.x=-.85;P.le.rotation.x=-.5;P.head.rotation.x=.25;P.body.rotation.x=.08}
  else if(m==='talk'){const on=u.talk>0;P.ra.rotation.x=on?-.55+Math.sin(t*3.1+u.ph)*.35:-.1;P.re.rotation.x=on?-.9:-.2;P.la.rotation.x=on?Math.sin(t*2.3)*.12:-.05;P.le.rotation.x=-.15;P.head.rotation.x=on?Math.sin(t*5)*.05:0;P.head.rotation.y=Math.sin(t*.7+u.ph)*.25;
   if(on){u.talk-=dt;const o=Math.sin(t*14+u.ph)>0?1:0;if(u.mo!==o){u.mo=o;u.face.map=u.mouth[o];u.face.needsUpdate=true}}else if(u.mo){u.mo=0;u.face.map=u.mouth[0];u.face.needsUpdate=true}}
  else{P.la.rotation.x=Math.sin(t*.9+u.ph)*.04;P.ra.rotation.x=-Math.sin(t*.9+u.ph)*.04;P.le.rotation.x=P.re.rotation.x=-.12;P.head.rotation.y=Math.sin(t*.35+u.ph)*.5}}
 if(u.path)followPath(p,u,dt)}
// Caminos: rectángulo de banqueta (loop) o ida y vuelta entre dos puntos
function followPath(p,u,dt){const q=u.path;q.s+=dt*u.spd*q.dir;
 if(q.k==='loop'){const a=q.a,L=8*a;q.s=((q.s%L)+L)%L;let s=q.s,x,z,dx,dz;if(s<2*a){x=-a+s;z=a;dx=1;dz=0}else if((s-=2*a)<2*a){x=a;z=a-s;dx=0;dz=-1}else if((s-=2*a)<2*a){x=a-s;z=-a;dx=-1;dz=0}else{s-=2*a;x=-a;z=-a+s;dx=0;dz=1}
  p.position.set(q.cx+x,q.y||0,q.cz+z);p.rotation.y=Math.atan2(dx*q.dir,dz*q.dir)}
 else{const len=q.b.distanceTo(q.a);if(q.s>len){q.s=len;q.dir=-1;u.wait=1.2}if(q.s<0){q.s=0;q.dir=1;u.wait=1.2}if(u.wait>0){u.wait-=dt;u.mode='idle';q.s-=dt*u.spd*q.dir;return}u.mode='walk';
  p.position.lerpVectors(q.a,q.b,q.s/len);const d=q.b.clone().sub(q.a).multiplyScalar(q.dir);p.rotation.y=Math.atan2(d.x,d.z)}}
function bubble(text,who){const[c,x]=canv(512,200);x.font='600 30px Figtree,sans-serif';const words=String(text).split(' '),lines=[];let ln='';for(const w of words){const tt=ln?ln+' '+w:w;if(x.measureText(tt).width>440&&ln){lines.push(ln);ln=w}else ln=tt}lines.push(ln);
 const H=Math.min(3,lines.length)*36+(who?40:0)+28;x.fillStyle='rgba(255,255,255,.96)';x.beginPath();x.moveTo(30,4);x.arcTo(508,4,508,H,22);x.arcTo(508,H,4,H,22);x.lineTo(70,H);x.lineTo(46,H+26);x.lineTo(50,H);x.arcTo(4,H,4,4,22);x.arcTo(4,4,508,4,22);x.closePath();x.fill();
 let y=36;if(who){x.fillStyle='#1f8a63';x.font='800 26px Figtree,sans-serif';x.fillText(who,24,y);y+=38;x.font='600 30px Figtree,sans-serif'}x.fillStyle='#1d2b25';lines.slice(0,3).forEach(l=>{x.fillText(l,24,y);y+=36});
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:texOf(c),depthTest:false,toneMapped:false,transparent:true,sizeAttenuation:false}));sp.scale.set(.42,.42*200/512,1);sp.center.set(.08,0);sp.renderOrder=99;return sp}
// ---------- carros ----------
const CARP={sedan:{L:4.5,W:1.76,r:.33,wx:1.38,b:[[-2.25,.32],[2.2,.32],[2.3,.5],[2.28,.72],[1.05,.86],[.36,1.36],[-.9,1.38],[-1.75,.95],[-2.25,.9],[-2.32,.55]],g:[[1.0,.89],[.38,1.33],[-.88,1.35],[-1.68,.97]]},
 suv:{L:4.7,W:1.9,r:.38,wx:1.45,b:[[-2.35,.4],[2.3,.4],[2.38,.65],[2.33,.95],[1.45,1.08],[.95,1.75],[-2.1,1.78],[-2.35,1.6],[-2.4,.7]],g:[[1.38,1.1],[.97,1.69],[-2.02,1.71],[-2.05,1.12]]},
 pick:{L:5.2,W:1.85,r:.4,wx:1.62,b:[[-2.6,.42],[2.5,.42],[2.6,.7],[2.55,.98],[1.4,1.1],[.95,1.78],[-.4,1.8],[-.5,1.12],[-2.6,1.12],[-2.65,.7]],g:[[1.35,1.12],[.97,1.72],[-.36,1.74],[-.42,1.14]]},
 bus:{L:10,W:2.45,r:.52,wx:3.3,b:[[-5,.55],[5,.55],[5.05,2.9],[4.7,3.15],[-5,3.15]],g:[[4.92,1.75],[4.72,2.85],[-4.92,2.85],[-4.92,1.78]]}};
let CG=null;
function carGeo(){if(CG&&CG.v===V3.id)return CG;CG={v:V3.id};for(const[k,p]of Object.entries(CARP)){const ex=(pts,W,bev)=>{const sh=new THREE.Shape();pts.forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));const g=new THREE.ExtrudeGeometry(sh,{depth:W,bevelEnabled:!!bev,bevelThickness:.05,bevelSize:.05,bevelSegments:2});g.translate(0,0,-W/2);g.computeVertexNormals();return g};
  CG[k]={body:ex(p.b,p.W-.1,1),glass:ex(p.g,p.W+.0,0),wheel:new THREE.CylinderGeometry(p.r,p.r,.24,18).rotateX(Math.PI/2)}}CG.light=new THREE.BoxGeometry(.06,.14,.34);CG.tail=new THREE.BoxGeometry(.06,.12,.3);return CG}
const CARCOL=['#f4f4f4','#c9ccd1','#1b1d21','#55595f','#b3202a','#1f4e8c','#d9c9a8','#2e7d4f','#f2f2f2','#8a8f95'];
function mkCar(type,col){const G=carGeo(),g=G[type],p=CARP[type],c=new THREE.Group();
 const body=new THREE.Mesh(g.body,mat(col,{metalness:.65,roughness:.28,envMapIntensity:1.3}));body.castShadow=true;c.add(body);
 const gl=new THREE.Mesh(g.glass,mat(0x0e151c,{metalness:.9,roughness:.06,envMapIntensity:1.8}));c.add(gl);
 if(type==='bus'){box(c,p.L,.25,p.W-.05,mat(0xffffff),0,1.5,0).castShadow=false;box(c,p.L,.18,p.W-.05,mat(['#f1c40f','#e74c3c','#27ae60'][Math.floor(Math.random()*3)]),0,1.15,0).castShadow=false}
 const wm=[mat(0x111111,{roughness:.9}),mat(0xbfc5cc,{metalness:.8,roughness:.3}),mat(0xbfc5cc,{metalness:.8,roughness:.3})];const wh=[];
 for(const sx of[-1,1])for(const sz of[-1,1]){const w=new THREE.Mesh(g.wheel,[wm[0],wm[1],wm[1]]);w.position.set(sx*p.wx,p.r,sz*(p.W/2-.08));w.castShadow=true;c.add(w);wh.push(w)}
 const hl=V3.headM,tl=V3.tailM;for(const sz of[-1,1]){const h=new THREE.Mesh(G.light,hl);h.position.set(p.L/2+.02,type==='bus'?.9:.68,sz*(p.W/2-.35));c.add(h)}
 const t=new THREE.Mesh(new THREE.BoxGeometry(.06,.12,p.W-.4),tl);t.position.set(-p.L/2-.02,type==='bus'?.9:.74,0);c.add(t);
 c.userData={wh,r:p.r,L:p.L};return c}
// ---------- cielo, sol y luces por hora del día ----------
const TODP={'mañana':{el:20,az:115,sun:0xffd2a0,si:3.4,hemi:.32,hs:0xbfd8ff,hg:0x6a5a40,fog:0xc4d2de,exp:.5,tur:4,ray:1.6},'mediodía':{el:58,az:160,sun:0xfff4e0,si:3.6,hemi:.34,hs:0xcfe6ff,hg:0x5d6a40,fog:0xbcd2e6,exp:.44,tur:3,ray:1.2},
 'tarde':{el:7,az:250,sun:0xff9d5c,si:3,hemi:.28,hs:0xffc7a0,hg:0x5a4535,fog:0xd9a580,exp:.55,tur:8,ray:2.4},'noche':{el:-12,az:250,sun:0x9fb7ff,si:.32,hemi:.16,hs:0x2a3a66,hg:0x0d0f14,fog:0x0b1022,exp:.95,tur:2,ray:.6}};
function applyTOD(name){const P=TODP[name],v=V3;if(!v)return;const sunDir=new THREE.Vector3().setFromSphericalCoords(1,THREE.MathUtils.degToRad(90-P.el),THREE.MathUtils.degToRad(P.az));
 for(const sk of[v.sky,v.sky2]){const u=sk.material.uniforms;u.turbidity.value=P.tur;u.rayleigh.value=P.ray;u.mieCoefficient.value=.005;u.mieDirectionalG.value=.8;u.sunPosition.value.copy(sunDir)}
 const nt=name==='noche';v.sky.visible=!nt;v.stars.visible=nt;v.moon.visible=nt;v.scene.background=nt?new THREE.Color(0x070b18).convertSRGBToLinear():null;
 const ld=nt?new THREE.Vector3().setFromSphericalCoords(1,THREE.MathUtils.degToRad(50),THREE.MathUtils.degToRad(200)):sunDir;v.sunDir=ld.clone();v.sun.color.set(P.sun).convertSRGBToLinear();v.sun.intensity=P.si;
 v.hemi.color.set(P.hs).convertSRGBToLinear();v.hemi.groundColor.set(P.hg).convertSRGBToLinear();v.hemi.intensity=P.hemi;v.scene.fog.color.set(P.fog).convertSRGBToLinear();v.renderer.toneMappingExposure=P.exp;
 for(const m of v.nightM){m.emissiveIntensity=nt?m.userData.nE:name==='tarde'?m.userData.nE*.12:0}
 v.headM.emissiveIntensity=nt?2.2:.15;v.tailM.emissiveIntensity=nt?1.6:.25;for(const l of v.lamps)l.visible=nt;
 if(v.pmrem){if(v.envRT)v.envRT.dispose();try{v.envRT=v.pmrem.fromScene(v.skyScene,0,1,4000);v.scene.environment=v.envRT.texture}catch(e){}}}
function stars(){const n=700,a=new Float32Array(n*3);for(let i=0;i<n;i++){const t=Math.random()*Math.PI*2,p=Math.acos(Math.random()*.9);a[i*3]=Math.sin(p)*Math.cos(t)*900;a[i*3+1]=Math.cos(p)*900;a[i*3+2]=Math.sin(p)*Math.sin(t)*900}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));return new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:2,sizeAttenuation:false,fog:false}))}
// ---------- ciudad ----------
const FAC=['glass','office','resid','old'];
function facadeMats(){const out=[];const R=rng(77);
 const mk=(type,v)=>{const[c,x]=canv(256,256),[e,y]=canv(256,256);y.fillStyle='#000';y.fillRect(0,0,256,256);
  const wall={glass:['#3d6f8a','#2f5d6e'],office:['#c9c4bb','#a9b0b6'],resid:['#e8d5b5','#d9a88a'],old:['#9c5a44','#8a4e3a']}[type][v%2];
  x.fillStyle=wall;x.fillRect(0,0,256,256);for(let i=0;i<1400;i++){x.fillStyle=`rgba(${R()<.5?0:255},${R()<.5?0:255},${R()<.5?0:255},.035)`;x.fillRect(R()*256,R()*256,2,2)}
  const lit=(px,py,w,h)=>{if(R()<.38){y.fillStyle=R()<.7?'#ffcf7a':'#d8ecff';y.fillRect(px,py,w,h)}};
  if(type==='glass'){const gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#7fb7d6');gr.addColorStop(1,'#35617a');x.fillStyle=gr;x.fillRect(0,0,256,256);x.fillStyle='rgba(20,30,40,.75)';for(let f=0;f<4;f++)x.fillRect(0,f*64,256,9);x.fillStyle='rgba(220,230,235,.6)';for(let i=0;i<=8;i++)x.fillRect(i*32-1,0,2,256);for(let f=0;f<4;f++)for(let i=0;i<8;i++)lit(i*32+2,f*64+11,28,51)}
  else if(type==='office'){for(let f=0;f<4;f++){x.fillStyle='#24384a';x.fillRect(0,f*64+18,256,32);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(0,f*64+18,256,5);x.fillStyle='#d9dde0';for(let i=0;i<=8;i++)x.fillRect(i*32-1,f*64+18,3,32);for(let i=0;i<8;i++)lit(i*32+2,f*64+19,28,30)}}
  else{for(let f=0;f<4;f++)for(let i=0;i<4;i++){const px=i*64+16,py=f*64+14;x.fillStyle=type==='old'?'#efe6d6':'#fafafa';x.fillRect(px-4,py-4,40,44);x.fillStyle='#1d2a33';x.fillRect(px,py,32,36);x.fillStyle='rgba(160,200,230,.35)';x.fillRect(px,py,32,12);x.fillStyle=type==='old'?'#efe6d6':'#fafafa';x.fillRect(px+14,py,4,36);
   if(type==='resid'){x.fillStyle='#555';x.fillRect(px-6,py+40,44,4)}lit(px,py,32,36)}}
  const m=new THREE.MeshStandardMaterial({map:texOf(c,1,1),emissiveMap:texOf(e,1,1),emissive:new THREE.Color(1,1,1),emissiveIntensity:0,roughness:type==='glass'?.12:.85,metalness:type==='glass'?.65:0,envMapIntensity:type==='glass'?1.4:.6});night(m,1);return m};
 for(const t of FAC)for(let v=0;v<2;v++)out.push({t,m:mk(t,v)});return out}
function bldMesh(w,h,d,fm,roof){const g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv;for(let f=0;f<6;f++){if(f===2||f===3)continue;const fw=f<2?d:w;for(let i=0;i<4;i++){const j=f*4+i;uv.setXY(j,uv.getX(j)*fw/16,uv.getY(j)*h/14)}}uv.needsUpdate=true;
 const b=new THREE.Mesh(g,[fm,fm,roof,roof,fm,fm]);b.castShadow=b.receiveShadow=true;return b}
function roadTex(){const[c,x]=canv(256,128);x.fillStyle='#3b3f44';x.fillRect(0,0,256,128);for(let i=0;i<2500;i++){const v=40+Math.random()*40;x.fillStyle=`rgb(${v},${v+2},${v+5})`;x.fillRect(Math.random()*256,Math.random()*128,1.5,1.5)}
 x.fillStyle='#e8e2c8';x.fillRect(0,6,256,3);x.fillRect(0,119,256,3);x.fillStyle='#f2c94c';for(let i=0;i<2;i++)x.fillRect(i*128+20,62,80,4);return c}
function grassTex(col){const[c,x]=canv(128,128);x.fillStyle=col;x.fillRect(0,0,128,128);for(let i=0;i<1800;i++){const k=Math.random();x.fillStyle=k<.5?'rgba(0,40,0,.13)':'rgba(255,255,200,.08)';x.fillRect(Math.random()*128,Math.random()*128,2,2)}return c}
function buildCity(scene,q){const R=rng(hashS(S.name||'vid')+7),V=V3,fac=facadeMats(),roof=mat(0x4a4e54,{roughness:.95}),side=mat(0xc9c6bd,{roughness:.9});V.solids=[];
 const grass=new THREE.MeshStandardMaterial({map:texOf(grassTex('#6f9a52'),120),roughness:1});const ground=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),grass);ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 const rt=roadTex(),RW=12,EXT=250,roads=[-180,-60,60,180];
 for(const r of roads)for(const ax of[0,1]){const t=texOf(rt);t.wrapS=THREE.RepeatWrapping;t.repeat.set(EXT*2/24,1);const m=new THREE.Mesh(new THREE.PlaneGeometry(EXT*2,RW),new THREE.MeshStandardMaterial({map:t,roughness:.92}));m.rotation.x=-Math.PI/2;if(ax){m.rotation.z=Math.PI/2;m.position.set(r,.02,0)}else m.position.set(0,.02,r);m.receiveShadow=true;scene.add(m)}
 const ink=mat(0x3b3f44,{roughness:.92}),zebra=mat(0xf0f0f0,{roughness:.7});for(const a of roads)for(const b of roads){const s=new THREE.Mesh(new THREE.PlaneGeometry(RW,RW),ink);s.rotation.x=-Math.PI/2;s.position.set(a,.03,b);scene.add(s);
  if(Math.abs(a)<100&&Math.abs(b)<100)for(let i=0;i<6;i++){for(const[dx,dz,rot]of[[-RW/2-2,0,0],[RW/2+2,0,0],[0,-RW/2-2,1],[0,RW/2+2,1]]){const z=new THREE.Mesh(new THREE.PlaneGeometry(rot?.7:3,rot?3:.7),zebra);z.rotation.x=-Math.PI/2;z.position.set(a+dx+(rot?-4.5+i*1.8:0),.04,b+dz+(rot?0:-4.5+i*1.8));scene.add(z)}}}
 // manzanas: banqueta + interior
 const blocks=[-120,0,120],walk=mat(0xa9a59c,{roughness:.9});V.blocks=[];
 for(const bx of blocks)for(const bz of blocks){const sw=new THREE.Mesh(new THREE.BoxGeometry(108,.18,108),walk);sw.position.set(bx,.09,bz);sw.receiveShadow=true;scene.add(sw);V.blocks.push([bx,bz]);
  if(bx===0&&bz===0){const ig=new THREE.Mesh(new THREE.PlaneGeometry(100,100),grass);ig.rotation.x=-Math.PI/2;ig.position.set(0,.19,0);ig.receiveShadow=true;scene.add(ig);continue}const park=R()<.18;const inner=new THREE.Mesh(new THREE.PlaneGeometry(100,100),park?grass:mat(0x8f8a80,{roughness:.95}));inner.rotation.x=-Math.PI/2;inner.position.set(bx,.19,bz);inner.receiveShadow=true;scene.add(inner);
  if(park){for(let i=0;i<14;i++)tree(null,bx-40+R()*80,bz-40+R()*80);continue}
  const n=3,cell=100/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(R()<.12)continue;const cx=bx-50+cell*(i+.5),cz=bz-50+cell*(j+.5);const tall=Math.hypot(bx,bz)>150?R()<.5:R()<.25;const f=fac[Math.floor(R()*fac.length)];
   const h=f.t==='old'?6+R()*8:f.t==='glass'?(tall?50+R()*70:24+R()*30):tall?30+R()*40:10+R()*22,w=cell*(.6+R()*.3),d=cell*(.6+R()*.3);const b=bldMesh(w,h,d,f.m,roof);b.position.set(cx,h/2+.18,cz);scene.add(b);V.solids.push([cx-w/2,cx+w/2,cz-d/2,cz+d/2]);
   if(q.det&&R()<.6){box(scene,w*.25,1.6,d*.2,mat(0x9aa1a6),cx-w*.2,h+1,cz).castShadow=false;if(R()<.4)cyl(scene,.08,.08,6,mat(0x888888),cx+w*.3,h+3,cz-d*.3,5).castShadow=false}
   if(f.t!=='old'&&h>20){const lb=box(scene,w+.4,4,d+.4,mat(0x1f2a33,{roughness:.15,metalness:.7}),cx,2.2,cz);lb.castShadow=false}}
  for(let i=0;i<6;i++){tree(null,bx-52+i*20+4,bz+52.5);tree(null,bx-52+i*20+4,bz-52.5)}}
 // perfil lejano de la ciudad
 for(let i=0;i<q.sky;i++){const a=R()*Math.PI*2,rr=290+R()*170,h=20+R()*110,w=14+R()*26,f=fac[Math.floor(R()*fac.length)];const b=bldMesh(w,h,w,f.m,roof);b.castShadow=false;b.receiveShadow=false;b.position.set(Math.cos(a)*rr,h/2,Math.sin(a)*rr);scene.add(b)}
 // postes de luz (instanciados)
 const pts=[];for(const r of roads)for(let s=-EXT+10;s<EXT;s+=32)for(const sd of[-1,1]){if(roads.some(o=>Math.abs(o-s)<10))continue;pts.push([s,r+sd*(RW/2+1.2),sd,0]);pts.push([r+sd*(RW/2+1.2),s,sd,1])}
 const pole=new THREE.InstancedMesh(new THREE.CylinderGeometry(.09,.12,7,6),mat(0x4b5258,{metalness:.5,roughness:.5}),pts.length),head=new THREE.InstancedMesh(new THREE.BoxGeometry(1.1,.18,.4),night(mat(0x333333,{emissive:0xfff0c8,emissiveIntensity:0}),2.4),pts.length),M=new THREE.Matrix4();
 pts.forEach(([x,z,sd,ax],i)=>{M.makeTranslation(x,3.5,z);pole.setMatrixAt(i,M);const ox=ax?-sd*.5:0,oz=ax?0:-sd*.5;M.makeRotationY(ax?0:Math.PI/2);M.setPosition(x+ox,7,z+oz);head.setMatrixAt(i,M)});pole.castShadow=true;scene.add(pole,head);
 // árboles (instanciados)
 plantTrees(scene)}
function tree(g,x,z){(V3.trees=V3.trees||[]).push([x,z,.8+Math.random()*.6])}
function plantTrees(scene){const T=V3.trees||[];if(!T.length)return;const tr=new THREE.InstancedMesh(new THREE.CylinderGeometry(.16,.24,2.4,6),mat(0x6b4f35,{roughness:1}),T.length),fo=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.5,1),new THREE.MeshStandardMaterial({roughness:.95,flatShading:true}),T.length*2),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),Sv=new THREE.Vector3(),P=new THREE.Vector3(),C=new THREE.Color();
 T.forEach(([x,z,s],i)=>{M.compose(P.set(x,1.2*s,z),Q,Sv.set(s,s,s));tr.setMatrixAt(i,M);for(let k=0;k<2;k++){const yy=(2.8+k*1.1)*s;M.compose(P.set(x+(k?.4:-.3)*s,yy,z+(k?-.3:.2)*s),Q.setFromEuler(new THREE.Euler(0,i+k,0)),Sv.set(s*(1.2-k*.3),s*(1-k*.2),s*(1.2-k*.3)));fo.setMatrixAt(i*2+k,M);C.setHSL(.26+Math.random()*.08,.45,.27+Math.random()*.1).convertSRGBToLinear();fo.setColorAt(i*2+k,C)}});
 tr.castShadow=fo.castShadow=true;fo.receiveShadow=true;scene.add(tr,fo);V3.trees=[]}
function spawnTraffic(scene,q){const R=rng(91),lanes=[];for(const r of[-180,-60,60,180]){lanes.push({ax:0,c:r+3,dir:1,cars:[]},{ax:0,c:r-3,dir:-1,cars:[]},{ax:1,c:r-3,dir:1,cars:[]},{ax:1,c:r+3,dir:-1,cars:[]})}
 const types=['sedan','sedan','sedan','suv','suv','pick','bus'];for(let i=0;i<q.cars;i++){const ln=lanes[i%lanes.length],t=types[Math.floor(R()*types.length)],car=mkCar(t,CARCOL[Math.floor(R()*CARCOL.length)]);car.userData.s=-240+R()*480;car.userData.v=0;car.userData.vmax=t==='bus'?9:11+R()*6;car.userData.ln=ln;ln.cars.push(car);scene.add(car)}
 V3.lanes=lanes}
function trafficStep(dt){for(const ln of V3.lanes){const cs=ln.cars.slice().sort((a,b)=>(a.userData.s-b.userData.s)*ln.dir);for(let i=0;i<cs.length;i++){const c=cs[i],u=c.userData,ah=cs[(i+1)%cs.length];let gap=ah===c?999:(ah.userData.s-u.s)*ln.dir;if(gap<0)gap+=500;const want=gap<(u.L+ah.userData.L)/2+5?0:gap<u.L+16?Math.min(u.vmax,ah.userData.v):u.vmax;u.v+=clamp(want-u.v,-12*dt,4*dt);u.s+=u.v*dt*ln.dir;if(u.s>250)u.s-=500;if(u.s<-250)u.s+=500;
  if(ln.ax){c.position.set(ln.c,0,u.s);c.rotation.y=ln.dir>0?-Math.PI/2:Math.PI/2}else{c.position.set(u.s,0,ln.c);c.rotation.y=ln.dir>0?0:Math.PI}for(const w of u.wh)w.rotation.z-=u.v*dt/u.r}}}
function spawnWalkers(scene,q){const R=rng(33);for(let i=0;i<q.peds;i++){const[bx,bz]=V3.blocks[Math.floor(R()*V3.blocks.length)];const p=mkPerson({mode:'walk',spd:1+R()*.6,r:R});p.userData.path={k:'loop',cx:bx,cz:bz,a:52,s:R()*416,dir:R()<.5?1:-1,y:.18};scene.add(p)}}
// ---------- escena base ----------
function build3(view){const host=$('v3c');if(!host)return;stop3(true);const W=host.clientWidth||360,H=host.clientHeight||500;host.innerHTML='';const q=QP[v3q()];
 let renderer;try{renderer=new THREE.WebGLRenderer({antialias:v3q()!=='baja',powerPreference:'high-performance'})}catch(e){host.innerHTML='<div class="v3l">Tu teléfono no pudo abrir el 3D.</div>';return}
 renderer.setPixelRatio(Math.min(q.pr,window.devicePixelRatio||1));renderer.setSize(W,H);renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.shadowMap.enabled=!!q.sh;renderer.shadowMap.type=THREE.PCFSoftShadowMap;host.appendChild(renderer.domElement);
 const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0xc7d9ea,.0017);
 const camera=new THREE.PerspectiveCamera(55,W/H,.25,3000);camera.rotation.order='YXZ';const controls=new THREE.OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.maxPolarAngle=Math.PI/2.04;controls.minDistance=2.5;controls.maxDistance=260;
 V3={renderer,scene,camera,controls,raf:0,people:[],spin:[],smoke:[],talkers:[],lamps:[],nightM:[],trees:[],id:Math.random(),q,ft:[],walkS:{pos:new THREE.Vector3(),yaw:0,pitch:0,joy:{x:0,y:0},keys:{}}};
 V3.headM=new THREE.MeshStandardMaterial({color:0xffffff,emissive:new THREE.Color(0xfff4d6),emissiveIntensity:.15});V3.tailM=new THREE.MeshStandardMaterial({color:0x990000,emissive:new THREE.Color(0xff1a1a),emissiveIntensity:.25});
 const sky=new THREE.Sky();sky.scale.setScalar(2000);scene.add(sky);V3.sky=sky;V3.skyScene=new THREE.Scene();V3.sky2=new THREE.Sky();V3.sky2.scale.setScalar(2000);V3.skyScene.add(V3.sky2);V3.stars=stars();scene.add(V3.stars);
 V3.moon=new THREE.Mesh(new THREE.SphereGeometry(18,20,14),new THREE.MeshBasicMaterial({color:0xf4f1e6,fog:false}));V3.moon.position.set(-420,520,-760);scene.add(V3.moon);
 try{V3.pmrem=new THREE.PMREMGenerator(renderer)}catch(e){}
 V3.hemi=new THREE.HemisphereLight(0xcfe6ff,0x7d8a5e,.6);scene.add(V3.hemi);const sun=new THREE.DirectionalLight(0xffffff,3);sun.castShadow=!!q.sh;if(q.sh){sun.shadow.mapSize.set(q.sh,q.sh);Object.assign(sun.shadow.camera,{left:-75,right:75,top:75,bottom:-75,near:10,far:420});sun.shadow.bias=-.0004;sun.shadow.normalBias=.03}scene.add(sun,sun.target);V3.sun=sun;
 buildCity(scene,q);
 const g=new THREE.Group();scene.add(g);let fit;V3.site=view.k==='proj';
 if(view.k==='proj'){const con=S.cons.find(c=>c.id===view.cid);fit=con?buildProject(g,con):buildShop(g,S.lvl||1)}else fit=buildShop(g,view.lvl||1);
 plantTrees(g);spawnTraffic(scene,q);spawnWalkers(scene,q);
 for(let i=0;i<4;i++){const l=new THREE.PointLight(0xffd9a0,1.4,38,2);l.position.set([-1,1,-1,1][i]*(fit.w/2+6),6,(i<2?1:-1)*(fit.d/2+6));l.visible=false;scene.add(l);V3.lamps.push(l)}
 applyTOD(V3TOD||todDefault());
 const asp=W/H,k=asp<1?1/Math.sqrt(asp):1;V3.home={t:new THREE.Vector3(0,fit.h*.4,0),p:new THREE.Vector3(fit.r*.75*k,fit.h*.6+fit.r*.4*k,fit.r*1.05*k)};V3.front=fit.d/2;V3.fit=fit;
 controls.target.copy(V3.home.t);camera.position.copy(V3.home.p);controls.update();if(V3O.walk)walkMode(true,1);
 const onR=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()};window.addEventListener('resize',onR);V3.onR=onR;
 const onK=e=>{if(V3)V3.walkS.keys[e.key.toLowerCase()]=e.type==='keydown'};window.addEventListener('keydown',onK);window.addEventListener('keyup',onK);V3.onK=onK;
 lookInit(renderer.domElement);if(V3O.music)musStart();
 let last=performance.now(),slow=0,frames=0;
 const loop=t=>{if(!V3||!document.body.contains(renderer.domElement))return stop3();const dt=Math.min(.05,(t-last)/1000);last=t;const k=t/1000;
  if(V3O.walk)walkStep(dt,k);else controls.update();
  for(const p of V3.people)animPerson(p,dt,k);trafficStep(dt);talkStep(dt,k);
  for(const s of V3.spin)s.rotation.y=k*.12;for(const s of V3.smoke){s.position.y+=.03;s.material.opacity=Math.max(0,.6-(s.position.y-s.userData.y0)/14);s.scale.setScalar(1+(s.position.y-s.userData.y0)*.12);if(s.position.y-s.userData.y0>14)s.position.y=s.userData.y0}
  const c=V3O.walk?camera.position:controls.target;sun.target.position.set(c.x,0,c.z);sun.position.copy(sun.target.position).addScaledVector(V3.sunDir,160);
  renderer.render(scene,camera);
  frames++;if(dt>.045)slow++;if(frames===150){if(slow>100&&v3q()!=='baja'&&!V3O.q){V3O.q=v3q()==='alta'?'media':'baja';saveV3O();v3say(`⚡ Bajé la calidad a ${V3O.q} para que vaya fluido`);setTimeout(()=>{if(V3){stop3(true);drawModal();load3(()=>build3(v3view))}},50);return}}
  V3.raf=requestAnimationFrame(loop)};V3.raf=requestAnimationFrame(loop)}
// ---------- caminar (primera persona) ----------
function walkMode(on,init){const v=V3;if(!v)return;const W=v.walkS;v.controls.enabled=!on;if(on){W.pos.set(0,1.7,v.front+14);W.yaw=0;W.pitch=-.04;v.camera.fov=70;}else{v.camera.fov=55;v.camera.position.copy(v.home.p);v.controls.target.copy(v.home.t);v.controls.update()}v.camera.updateProjectionMatrix();if(!init)redrawBar()}
function walkStep(dt,k){const v=V3,W=v.walkS,K=W.keys;let jx=W.joy.x,jy=W.joy.y;if(K.w||K.arrowup)jy=-1;if(K.s||K.arrowdown)jy=1;if(K.a||K.arrowleft)jx=-1;if(K.d||K.arrowright)jx=1;
 const sp=(Math.hypot(jx,jy)>.92?6:3.6)*dt,fx=-Math.sin(W.yaw),fz=-Math.cos(W.yaw),rx=Math.cos(W.yaw),rz=-Math.sin(W.yaw);const nx=W.pos.x+(fx*-jy+rx*jx)*sp,nz=W.pos.z+(fz*-jy+rz*jx)*sp;
 const hit=(x,z)=>v.solids.some(([a,b,c,d])=>x>a-.5&&x<b+.5&&z>c-.5&&z<d+.5);if(!hit(nx,W.pos.z))W.pos.x=clamp(nx,-240,240);if(!hit(W.pos.x,nz))W.pos.z=clamp(nz,-240,240);
 const moving=Math.abs(jx)+Math.abs(jy)>.1;W.bob=(W.bob||0)+(moving?dt*9:0);v.camera.position.set(W.pos.x,1.7+(moving?Math.sin(W.bob)*.04:0),W.pos.z);v.camera.rotation.set(W.pitch,W.yaw,0)}
function joyInit(el){if(!el)return;const knob=el.querySelector('i');let id=null;const mv=e=>{if(e.pointerId!==id||!V3)return;const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=(e.clientX-cx)/(r.width/2),dy=(e.clientY-cy)/(r.height/2);const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}V3.walkS.joy={x:dx,y:dy};knob.style.transform=`translate(${dx*36}px,${dy*36}px)`};
 el.onpointerdown=e=>{id=e.pointerId;el.setPointerCapture(id);mv(e);e.preventDefault()};el.onpointermove=mv;el.onpointerup=el.onpointercancel=e=>{if(e.pointerId!==id)return;id=null;if(V3)V3.walkS.joy={x:0,y:0};knob.style.transform=''}}
function lookInit(cv){let id=null,lx=0,ly=0;cv.addEventListener('pointerdown',e=>{if(!V3O.walk||id!==null)return;id=e.pointerId;lx=e.clientX;ly=e.clientY});cv.addEventListener('pointermove',e=>{if(e.pointerId!==id||!V3)return;const W=V3.walkS;W.yaw-=(e.clientX-lx)*.005;W.pitch=clamp(W.pitch-(e.clientY-ly)*.004,-1.2,1.1);lx=e.clientX;ly=e.clientY});
 const up=e=>{if(e.pointerId===id)id=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}
// ---------- ver adentro (corte por pisos) ----------
function cutNext(){const v=V3;if(!v)return;const F=v.floors||[];
 if(v.shopCut){V3CUT=V3CUT<0?0:-1;for(const m of v.shopCut)m.visible=V3CUT<0;if(V3CUT>=0&&!V3O.walk){v.controls.target.set(0,1,-v.fit.d*.1);v.camera.position.set(v.fit.w*.28,Math.max(4,v.fit.h*.95),v.fit.d*.62+2.5)}else if(!V3O.walk){v.controls.target.copy(v.home.t);v.camera.position.copy(v.home.p)}v.controls.update();redrawBar();v3say(V3CUT<0?'🏢 Afuera':'🏢 Adentro del taller');return}
 if(!F.length){v3say('Esta obra no tiene pisos para ver por dentro');return}
 V3CUT=V3CUT+1>=F.length?-1:V3CUT+1;F.forEach((f,i)=>f.g.visible=V3CUT<0||i<=V3CUT);if(v.roofG)v.roofG.visible=V3CUT<0;
 if(!V3O.walk){if(V3CUT<0){v.controls.target.copy(v.home.t);v.camera.position.copy(v.home.p)}else{const y=F[V3CUT].y;v.controls.target.set(0,y+1.3,0);v.camera.position.set(v.fit.w*.55,y+v.fit.w*.45+4,v.fit.d*1.1+6)}v.controls.update()}
 redrawBar();v3say(V3CUT<0?'🏢 Afuera':`🏢 Piso ${V3CUT+1} de ${F.length}`)}
// ---------- diálogos ----------
function talkStep(dt,k){const v=V3;if(!v.talkers.length)return;v.tt=(v.tt||0)-dt;if(v.tt>0)return;v.tt=4.2;const lines=v.lines||[];if(!lines.length)return;const i=(v.ti=(v.ti||0)+1)%lines.length,[who,txt]=lines[i],p=v.talkers[who%v.talkers.length];
 for(const b of v.bubs)b.parent&&b.parent.remove(b);v.bubs=[];const sp=bubble(txt,p.userData.name);sp.position.set(0,2.05,0);p.add(sp);v.bubs.push(sp);p.userData.talk=3.4;
 for(const o of v.talkers)if(o!==p){o.lookAt(p.position.x,o.position.y,p.position.z)}}
function talkGroup(g,x,z,names,lines,opts){const ps=[];names.forEach((n,i)=>{const a=i/names.length*Math.PI*2;const p=mkPerson(Object.assign({mode:'talk'},opts&&opts[i]||{}));p.position.set(x+Math.cos(a)*.85,0,z+Math.sin(a)*.85);p.lookAt(x,0,z);p.userData.name=n;g.add(p);ps.push(p)});V3.talkers=ps;V3.lines=lines;V3.bubs=[];V3.tt=1;return ps}
// ---------- tu taller ----------
function buildShop(g,lvl){const real=lvl===(S.lvl||1)||(lvl===5&&S.factory),dims=[[10,4.5,8],[16,5,11],[26,8,18],[40,10,26],[40,10,26]][lvl-1],[W,H,D]=dims;V3.shopCut=[];
 const wall=mat(lvl>=3?0xdfe6e9:0xefe6d2),roofM=mat(lvl>=3?0xb2bec3:0x8b6b4a,{roughness:.6});
 const lot=new THREE.Mesh(new THREE.PlaneGeometry(W+30,D+34),mat(0x9a9a96,{roughness:.95}));lot.rotation.x=-Math.PI/2;lot.position.set(0,.2,6);lot.receiveShadow=true;g.add(lot);
 for(let i=0;i<5;i++)box(g,.12,.01,4.5,mat(0xf5f5f5),-W/2-2+i*3.2,.215,D/2+11).castShadow=false;
 box(g,W,.2,D,mat(0xcfc9bd,{roughness:.7}),0,.3,0);box(g,W,H,.3,wall,0,H/2,-D/2);box(g,.3,H,D,wall,-W/2,H/2,0);box(g,.3,H,D,wall,W/2,H/2,0);
 if(lvl<=2)V3.shopCut.push(box(g,W,.25,D,roofM,0,H,0));else{const rw=Math.hypot(W/2,H*.35);for(const s of[-1,1]){const r=box(g,rw,.25,D,roofM,s*W/4,H+H*.17,0);r.rotation.z=-s*Math.atan2(H*.35,W/2);V3.shopCut.push(r)}}
 for(const sx of(W>14?[-W/4,W/4]:[0])){const il=new THREE.PointLight(0xfff1dc,W>20?2.2:1.6,Math.max(W,D)*1.3,1);il.position.set(sx,H-.8,0);g.add(il)}
 const pl=new THREE.Mesh(new THREE.BoxGeometry(W*.6,.06,D*.6),night(mat(0xffffff,{emissive:0xfff3d6,emissiveIntensity:0}),1.2));pl.position.set(0,H-.25,0);g.add(pl);
 if(lvl>=4){cyl(g,.8,1,14,mat(0x95a5a6),W/2-3,7,-D/2+3);for(let i=0;i<5;i++){const sm=new THREE.Mesh(new THREE.SphereGeometry(1.2,10,8),new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.5}));sm.position.set(W/2-3,14+i*2.8,-D/2+3);sm.userData.y0=14;g.add(sm);V3.smoke.push(sm)}}
 const fr=[];if(lvl===1){fr.push(box(g,W*.2,H,.3,wall,-W*.4,H/2,D/2),box(g,W*.2,H,.3,wall,W*.4,H/2,D/2),box(g,W*.6,.6,.3,mat(0x6b7178),0,H-.3,D/2))}
 else if(lvl===2){fr.push(box(g,W*.25,H,.3,wall,W*.375,H/2,D/2));for(let i=0;i<4;i++)fr.push(box(g,W*.17,H*.7,.1,glassM(),-W/2+W*.11+i*W*.17,H*.4,D/2));fr.push(box(g,W,.3,.3,mat(0x8b949b),0,H*.78,D/2))}
 else{const n=3,gap=W/n;for(let i=0;i<n;i++){fr.push(box(g,gap*.25,H,.3,wall,-W/2+gap*i+gap*.125,H/2,D/2),box(g,gap*.75,H*.25,.3,wall,-W/2+gap*i+gap*.625,H*.875,D/2))}}V3.shopCut.push(...fr);
 const sign=label3(lvl>=3?`${lvl===5?'FÁBRICA':lvl===4?'PLANTA':'BODEGA'} · VIDRIOS ${S.name.toUpperCase()}`:`VIDRIOS Y ALUMINIOS ${S.name.toUpperCase()}`,Math.min(W*.8,18),Math.min(W*.8,18)/8);sign.position.set(0,H+(lvl>=3?H*.36:.7),D/2+.25);g.add(sign);V3.shopCut.push(sign);
 const talk=[];
 if(real){box(g,4,1,1.6,mat(0xb08a5a),0,.8,0);box(g,3.6,.05,1.2,glassM(),0,1.33,0);
  const stock=[];for(const[gk,n]of Object.entries(S.stock))for(let i=0;i<Math.min(n,lvl>=3?6:3);i++)stock.push(gk);const rackX=-W/2+1.5;box(g,.3,.3,Math.min(D*.7,6),mat(0x7a5b3c),rackX,.35,-D/4);
  stock.slice(0,lvl>=3?24:10).forEach((gk,i)=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.04,2.2,1.6),glassM(new THREE.Color(GL[gk].col).getHex()));p.position.set(rackX+.3+i*.12,1.4,-D/4);p.rotation.z=-.18;g.add(p)});
  box(g,.1,1.6,3,mat(0x8b6b4a),W/2-.25,2.6,-D/4);Object.keys(TOOLS).filter(k=>has(k)).slice(0,12).forEach((k,i)=>box(g,.15,.3,.3,mat([0xe74c3c,0x3498db,0xf1c40f,0x2ecc71,0x9b59b6][i%5]),W/2-.38,2.1+Math.floor(i/4)*.45,-D/4-1.2+(i%4)*.8));
  let sx=-W/2+4;const slot=(w)=>{const x=sx+w/2;sx+=w+1.2;return x};const stations=[[0,1.3]];
  if(has('cnc2')){const x=slot(7);box(g,7,1,3.4,mat(0x636e72),x,.7,D/4);box(g,6.6,.05,3,glassM(),x,1.25,D/4);box(g,.4,2.6,.4,mat(0xf39c12),x-3.3,1.5,D/4-1.7);box(g,.4,2.6,.4,mat(0xf39c12),x+3.3,1.5,D/4-1.7);box(g,7,.4,.4,mat(0xf39c12),x,2.8,D/4-1.7);stations.push([x,D/4-2.2])}
  else if(has('cnc')){const x=slot(4);box(g,4,1,2.4,mat(0x636e72),x,.7,D/4);box(g,4.2,.3,.3,mat(0x0984e3),x,2.1,D/4);box(g,.2,1.4,.2,mat(0x0984e3),x-2,1.4,D/4);box(g,.2,1.4,.2,mat(0x0984e3),x+2,1.4,D/4);stations.push([x,D/4-1.7])}
  else if(has('mesa')){const x=slot(3);box(g,3,1,2,mat(0x8e8e8e),x,.7,D/4);stations.push([x,D/4-1.5])}
  const oven=(w,h2,d2)=>{const x=slot(w);box(g,w,h2,d2,mat(0xd35400,{roughness:.5}),x,h2/2+.2,D/4);const gl=box(g,w*.75,1,.1,night(mat(0xff7675,{emissive:0xff4500,emissiveIntensity:.8}),1.6),x,1.4,D/4+d2/2+.01);gl.material.userData.nE=1.6;stations.push([x,D/4+d2/2+.8])};
  if(has('hornoInd'))oven(9,2.2,2.6);else if(has('horno'))oven(3,2.4,2.4);
  if(has('lavVert')){const x=slot(3);box(g,3,3,1.2,mat(0x74b9ff),x,1.7,D/4)}else if(has('lavadora')){const x=slot(2);box(g,2,1.2,1.2,mat(0x74b9ff),x,.8,D/4)}
  if(has('arenadora')){const x=slot(1.6);box(g,1.6,2,1.4,mat(0x95a5a6),x,1.2,D/4);stations.push([x,D/4-1.2])}
  if(has('grua')){box(g,W-1,.5,.5,mat(0xfdcb6e),0,H-.6,0);const hk=cyl(g,.05,.05,2,mat(0x333333),2,H-1.8,0,6);V3.spin.push(hk)}
  const team=(S.emp||[]).filter(e=>typeof whereOf==='function'?whereOf(e.r)==='taller':true);team.slice(0,lvl>=3?18:8).forEach((e,i)=>{const st=stations[(i+1)%stations.length]||[0,0],p=mkPerson({mode:'work',shirt:ROLES[e.r].col,vest:i%2===0,helmet:lvl>=3?0xffffff:false,boots:true});p.position.set(st[0]+((i%3)-1)*1.1,.4,st[1]+Math.floor(i/stations.length)*.9);p.lookAt(st[0],.4,D/4);p.userData.name=e.n.split(' ')[0];g.add(p)});
  const boss=mkPerson({mode:'talk',shirt:'#f6cf6a',pants:'#2c3e50'});boss.position.set(-1.2,.4,D/2-1.6);boss.userData.name=`👑 ${S.name}`;g.add(boss);
  const cl=mkPerson({mode:'talk'});cl.position.set(.2,.4,D/2-1.2);cl.userData.name='Cliente';g.add(cl);boss.lookAt(cl.position.x,.4,cl.position.z);cl.lookAt(boss.position.x,.4,boss.position.z);V3.talkers=[cl,boss];V3.bubs=[];V3.tt=1.5;V3.lines=shopLines();
  if(has('pickup')){const c=mkCar('pick','#b3202a');c.position.set(-W/2-4,.2,D/2+11);c.rotation.y=Math.PI/2;g.add(c)}if(has('camion')){const c=mkCar('bus','#1f4e8c');c.position.set(W/2+5,.2,D/2+11);c.rotation.y=Math.PI/2;g.add(c)}
  const drv=(S.emp||[]).find(e=>e.r==='chof');if(drv){const p=mkPerson({mode:'walk',shirt:ROLES.chof.col});p.userData.path={k:'line',a:new THREE.Vector3(-W/2-2,.2,D/2+8),b:new THREE.Vector3(-1,.4,D/2-.5),s:0,dir:1};g.add(p)}
 }
 if(lvl===5||(real&&S.factory)){const fx=W/2+18;box(g,20,10,14,mat(0x636e72),fx,5,-2);cyl(g,1,1.3,18,mat(0x7f8c8d),fx+6,9,-6);box(g,14,3,.2,night(mat(0xfd9644,{emissive:0xff6b00,emissiveIntensity:.6}),1.4),fx,3,5.1);const s2=label3('VIDRIO FLOTADO',10,1.3,'#2d3436');s2.position.set(fx,8.5,5.15);g.add(s2);for(let i=0;i<5;i++){const sm=new THREE.Mesh(new THREE.SphereGeometry(1.4,10,8),new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.5}));sm.position.set(fx+6,18+i*2.8,-6);sm.userData.y0=18;g.add(sm);V3.smoke.push(sm)}}
 for(let i=0;i<6;i++)tree(g,-W/2-8-i*5,-D/2+i*3);for(let i=0;i<4;i++)tree(g,W/2+(lvl===5||S.factory?40:8)+i*5,-D/2+i*4);
 V3.solids.push([-W/2,-W/2+.3,-D/2,D/2],[W/2-.3,W/2,-D/2,D/2],[-W/2,W/2,-D/2,-D/2+.3]);
 const L=lvl===5?{ic:'🏆',n:'Fábrica de vidrio flotado'}:LOC[lvl-1];
 $('v3hud').innerHTML=`<b>${L.ic} ${L.n}</b>${real?`<small>${(S.emp||[]).length} persona${(S.emp||[]).length===1?'':'s'} · ${Object.keys(S.tools).filter(has).length} herramientas · ${Object.values(S.stock).reduce((a,b)=>a+b,0)} láminas</small>`:`<small>🔒 Así se verá cuando llegues a esta fase.${lvl<=4?` Requiere reputación ${LOC[lvl-1].rep} y ${fmt(LOC[lvl-1].cost)}.`:` Inversión ${fmt(FACTORY.c)}.`}</small>`}<small class="v3tap">Toca aquí para ocultar o mostrar</small>`;
 return{r:Math.max(W,D,H*1.5)*(lvl===5||(real&&S.factory)?1.45:1.15)+7,h:H,w:W,d:D}}
function shopLines(){const o=[];const r=(S.req||[])[0],ord=S.ord.filter(x=>!x.cid);
 if(r)o.push([0,`Buenas, necesito ${r.n.toLowerCase()} de ${r.W}×${r.H} cm. ¿Cuánto me sale?`],[1,`Se lo dejo bien instalado y con garantía. Le doy precio ahorita.`]);
 o.push([0,'¿Ustedes hacen canceles de baño templados?'],[1,has('horno')||has('hornoInd')?'¡Claro! Templamos aquí mismo en nuestro horno.':'Sí, mandamos a templar y en 3 días está.']);
 if(ord.length)o.push([1,`Tenemos ${ord.length} trabajo${ord.length>1?'s':''} en proceso, pero le hago espacio.`]);o.push([0,'Me lo recomendó mi vecina, dice que quedó bien bonito.'],[1,'Gracias, aquí cuidamos cada corte.']);return o}
// ---------- tus obras ----------
function buildProject(g,con){const ls=lineStats(con),k=(con.doc&&con.doc.k)||'edif';const st=l=>({N:l.N,del:l.del,ready:l.cnt.listo||0,work:l.N-l.del-(l.cnt.listo||0)-Object.entries(l.cnt).filter(([s])=>s==='medir').reduce((a,[,n])=>a+n,0)});
 const winLine=ls.find(l=>['vent','ventT','urg'].includes(l.t)),baran=ls.find(l=>l.t==='baran'),fach=ls.find(l=>l.t==='fach');
 const tot=ls.reduce((a,l)=>a+l.N,0),done=ls.reduce((a,l)=>a+l.del,0);
 const concrete=mat(0xbdbdbd),frame=mat(0x2d3436,{metalness:.4,roughness:.4}),hole=mat(0x1e272e),inst=glassM(0x7ec8f0),ready=glassM(0x7ef0b5),wip=mat(0x95a5a6),plaster=mat(0xe8e2d4);
 const winState=(i,s)=>i<s.del?inst:i<s.del+s.ready?ready:i<s.del+s.ready+Math.max(0,s.work)?wip:hole;
 let Wd=14,Dd=10,F=3,perF=8,big=tot>=40;V3.floors=[];
 const kind=['torre','edif100','edif','hotelN','hotel'].includes(k)?'tower':k==='mall'?'mall':k==='casas'?'houses':['colegio','lic'].includes(k)?'school':'small';
 const furn=kind==='school'?'school':['hotelN','hotel'].includes(k)?'hotel':'office';let Hh=0,wipX=[];
 // terreno de obra: tierra, malla y rótulo
 const site=new THREE.Mesh(new THREE.PlaneGeometry(70,60),mat(0x9b7b55,{roughness:1}));site.rotation.x=-Math.PI/2;site.position.set(0,.2,4);site.receiveShadow=true;g.add(site);
 const fenceM=(()=>{const[c,x]=canv(512,128);x.fillStyle='#1f8a63';x.fillRect(0,0,512,128);x.fillStyle='#fff';x.font='800 40px Figtree,sans-serif';x.textAlign='center';x.fillText(`OBRA: ${con.emp.toUpperCase()}`,256,52,490);x.font='700 28px Figtree,sans-serif';x.fillText(`Ventanería: Vidrios ${S.name}`,256,96,490);return new THREE.MeshStandardMaterial({map:texOf(c),roughness:.8})})();
 for(const[x,z,w,ry]of[[0,34,30,0],[-34,4,26,Math.PI/2],[34,4,26,Math.PI/2]]){const f=box(g,w,2.2,.08,fenceM,x+(ry?0:(x?0:-20)),1.3,z,ry);if(!ry){const f2=box(g,w,2.2,.08,fenceM,20,1.3,z);}}
 if(kind==='tower'||kind==='school'||kind==='small'){const nWin=winLine?winLine.N:Math.max(8,Math.round(tot*.6));perF=kind==='school'?Math.min(14,Math.ceil(nWin/2)):kind==='small'?Math.min(6,nWin):8;F=Math.max(kind==='school'?2:kind==='small'?1:4,Math.ceil(nWin/perF));Wd=kind==='school'?perF*2.4+2:perF*2.2+2;Dd=kind==='school'?9:12;const fh=3.2;Hh=F*fh;
  const s=winLine?st(winLine):{N:F*perF,del:Math.round(F*perF*done/Math.max(1,tot)),ready:0,work:0};let idx=0;const sp=(Wd-2.2)/(perF-1||1);
  for(let f=0;f<F;f++){const fg=new THREE.Group();g.add(fg);const y0=f*fh+.2;V3.floors.push({g:fg,y:y0});
   box(fg,Wd,.3,Dd,concrete,0,y0,0);for(const[x,z]of[[-Wd/2,-Dd/2],[Wd/2,-Dd/2],[-Wd/2,Dd/2],[Wd/2,Dd/2]])box(fg,.5,fh,.5,concrete,x,y0+fh/2,z);box(fg,Wd,fh,.3,mat(0xd6cfc4),0,y0+fh/2,-Dd/2);
   for(const sx of[-1,1])box(fg,.25,fh,Dd,mat(0xd6cfc4),sx*Wd/2,y0+fh/2,0);
   for(let i=0;i<perF;i++){const x=-Wd/2+1.1+i*sp,y=y0+1.5;box(fg,1.6,1.9,.12,frame,x,y,Dd/2);const ws=winState(idx,s);box(fg,1.45,1.75,.16,ws,x,y,Dd/2+.02);if(ws===wip)wipX.push([x,y0,f]);
    if(i<perF-1)box(fg,sp-1.6,1.9,.2,plaster,x+sp/2,y,Dd/2);idx++}
   box(fg,Wd,1.3,.2,plaster,0,y0+(f?0:.5)+.15,Dd/2+.01);
   if(V3.q.det){for(let c=1;c<4;c++)cyl(fg,.18,.18,fh,concrete,-Wd/2+c*Wd/4,y0+fh/2,0,10);box(fg,.12,fh*.8,Dd*.45,plaster,-Wd/6,y0+fh*.4+.15,-Dd*.25);box(fg,.12,fh*.8,Dd*.45,plaster,Wd/6,y0+fh*.4+.15,-Dd*.25);
    for(const lx of[-Wd/3,0,Wd/3]){const lp=new THREE.Mesh(new THREE.BoxGeometry(1.4,.05,.5),night(mat(0xffffff,{emissive:0xfff1d0,emissiveIntensity:0}),1.3));lp.position.set(lx,y0+fh-.05,0);fg.add(lp)}
    if(furn==='school')for(let r=0;r<2;r++)for(let c=0;c<4;c++){box(fg,.9,.06,.6,mat(0xc8a06a),-Wd/3+c*1.4,y0+.9,-1+r*1.6);box(fg,.08,.75,.08,mat(0x555555),-Wd/3+c*1.4,y0+.5,-1+r*1.6)}
    else if(furn==='hotel')for(let c=0;c<3;c++){box(fg,1.6,.45,2,mat(0xffffff),-Wd/3+c*Wd/3,y0+.4,-Dd/2+1.6);box(fg,1.6,.6,.12,mat(0x6d4c41),-Wd/3+c*Wd/3,y0+.6,-Dd/2+.6)}
    else for(let c=0;c<3;c++){box(fg,1.4,.06,.7,mat(0xf5f5f5),-Wd/3+c*Wd/3,y0+.9,-1.5);box(fg,.5,.32,.04,night(mat(0x111111,{emissive:0x5dade2,emissiveIntensity:0}),1),-Wd/3+c*Wd/3,y0+1.12,-1.75)}
    if(f===0)for(let c=0;c<3;c++){const cr=box(fg,1.2,1.4,.35,mat(0xa0784f),Wd/2-2-c*1.5,y0+.85,1);for(let p=0;p<3;p++)box(fg,1.1,1.3,.02,glassM(0x9fe0ff),Wd/2-2-c*1.5,y0+.85,1.2+p*.05)}}
   if(baran&&f>0){const b=st(baran),per=Math.ceil(baran.N/Math.max(1,F-1));box(fg,Wd*.6,.2,1.6,concrete,0,y0,Dd/2+.9);for(let j=0;j<per;j++){const bi=(f-1)*per+j;if(bi>=baran.N)break;const x=-Wd*.3+.5+j*((Wd*.6-1)/Math.max(1,per-1));const m=bi<b.del?inst:bi<b.del+b.ready?ready:null;if(m)box(fg,(Wd*.6)/per-.1,1,.06,m,x,y0+.6,Dd/2+1.65);else box(fg,.08,1,.08,frame,x,y0+.6,Dd/2+1.65)}}
   if(con.doc&&con.doc.alto||big){const top=Math.max(1,Math.ceil(F*Math.max(.2,(done+1)/Math.max(1,tot))));if(f<top){for(let i=0;i<=4;i++)box(fg,.08,fh,.08,mat(0xe17055),-Wd/2+i*(Wd/4),y0+fh/2,Dd/2+2.4);box(fg,Wd,.08,.08,mat(0xe17055),0,y0+fh,Dd/2+2.4);box(fg,Wd,.06,1.2,mat(0x8d6e63),0,y0+.05,Dd/2+2)}}}
  const rg=new THREE.Group();g.add(rg);box(rg,Wd,.3,Dd,concrete,0,F*fh+.2,0);box(rg,3,2,3,mat(0xb2bec3),Wd/4,F*fh+1.3,-Dd/4);V3.roofG=rg;V3.solids.push([-Wd/2,Wd/2,-Dd/2,-Dd/2+.3])}
 else if(kind==='mall'){Wd=36;Dd=18;Hh=9;box(g,Wd,.3,Dd,concrete,0,.2,0);const rg=new THREE.Group();g.add(rg);box(rg,Wd,.4,Dd,mat(0xd0ccc4),0,Hh,0);V3.roofG=rg;box(g,Wd,Hh,.3,mat(0xe8e2d4),0,Hh/2,-Dd/2);for(const sx of[-1,1])box(g,.3,Hh,Dd,mat(0xe8e2d4),sx*Wd/2,Hh/2,0);
  const fg=new THREE.Group();g.add(fg);V3.floors.push({g:fg,y:.2});for(let i=0;i<5;i++){box(fg,5,3,.15,mat([0xe17055,0x00b894,0x0984e3,0xfdcb6e,0x6c5ce7][i]),-Wd/2+4+i*7,1.7,-Dd/2+3);box(fg,5,.4,.2,night(mat(0xffffff,{emissive:0xffffff,emissiveIntensity:0}),1),-Wd/2+4+i*7,3.4,-Dd/2+3.1)}
  const s=fach?st(fach):{N:10,del:0,ready:0,work:0};const n=s.N;for(let i=0;i<n;i++){const x=-Wd/2+1.2+i*((Wd-2.4)/Math.max(1,n-1));const ws=winState(i,s);box(g,(Wd-2.4)/n-.2,6,.15,ws,x,3.6,Dd/2);if(ws===wip)wipX.push([x,.2,0])}const sg=label3(con.emp.toUpperCase(),16,1.8,'#6c5ce7');sg.position.set(0,8,Dd/2+.1);g.add(sg)}
 else if(kind==='houses'){const s=winLine?st(winLine):{N:12,del:0,ready:0,work:0};const nh=Math.max(3,Math.ceil(s.N/4));Wd=Math.min(64,nh*7);Dd=8;Hh=6;let idx=0;for(let h=0;h<nh;h++){const x=-Wd/2+3.5+(h%9)*7,z=Math.floor(h/9)*-12;box(g,6,4.5,7,mat([0xffeaa7,0xfab1a0,0x81ecec,0xdfe6e9][h%4]),x,2.45,z);const roof=new THREE.Mesh(new THREE.ConeGeometry(5,2,4),mat(0xc0392b));roof.position.set(x,5.7,z);roof.rotation.y=Math.PI/4;roof.castShadow=true;g.add(roof);
  for(let w=0;w<4;w++){box(g,1.3,1.3,.12,frame,x-1.6+(w%2)*3.2,1.6+Math.floor(w/2)*1.8,z+3.52);const ws=winState(idx,s);box(g,1.15,1.15,.16,ws,x-1.6+(w%2)*3.2,1.6+Math.floor(w/2)*1.8,z+3.55);if(ws===wip&&wipX.length<6)wipX.push([x-1.6+(w%2)*3.2,.2,0,z]);idx++}}}
 if(big&&kind!=='houses'){const cx=Wd/2+5,ch=Hh+10,crane=new THREE.Group();crane.position.set(cx,0,-2);g.add(crane);for(let y=0;y<ch;y+=2)box(crane,.9,2,.9,mat(0xf1c40f,{wireframe:true}),0,y+1,0);const jib=new THREE.Group();jib.position.y=ch;crane.add(jib);box(jib,22,.6,.6,mat(0xf1c40f),-6,0,0);box(jib,2,1.2,1.2,mat(0x2d3436),5,-.3,0);cyl(jib,.04,.04,6,mat(0x333333),-12,-3,0,4);box(jib,1.6,.2,1,glassM(),-12,-6.1,0);V3.spin.push(jib)}
 // gente de la obra
 const crew=(S.emp||[]).filter(e=>['inst','maes','ayud'].includes(e.r));wipX.slice(0,V3.q.det?8:4).forEach(([x,y0,f,z],i)=>{const e=crew[i%Math.max(1,crew.length)];const p=mkPerson({mode:'work',vest:true,helmet:true,boots:true,shirt:e?ROLES[e.r].col:'#e67e22'});p.position.set(x,y0+.15,(z||0)+Dd/2-.7);p.rotation.y=0;if(e)p.userData.name=e.n.split(' ')[0];(V3.floors[f]?V3.floors[f].g:g).add(p)});
 const truck=mkCar('pick','#1f4e8c');truck.position.set(Wd/2+4,.2,Dd/2+12);truck.rotation.y=Math.PI;g.add(truck);
 for(let i=0;i<2;i++){const p=mkPerson({vest:true,helmet:true,boots:true,pane:true,spd:1.1});p.userData.path={k:'line',a:new THREE.Vector3(Wd/2+1.5+i,.2,Dd/2+10),b:new THREE.Vector3(-Wd/4+i*3,.2,Dd/2+1.5),s:i*4,dir:1};g.add(p)}
 // ingenieros platicando del avance
 const pm=(S.emp||[]).find(e=>e.id===con.pm),nx=-Wd/2-5,nz=Dd/2+8;talkGroup(g,nx,nz,[pm?`📐 ${pm.n.split(' ')[0]}`:'👷 Ing. Pérez','👷‍♀️ Ing. López',`🏢 ${con.emp.split(' ')[0]}`],projLines(con,ls,tot,done),[{helmet:0xffffff,shirt:'#2f6fb0',plan:true},{helmet:0xffffff,shirt:'#ecf0f1',fem:true},{shirt:'#34495e',pants:'#1e272e'}]);
 for(let i=0;i<5;i++)tree(g,-Wd/2-14-i*4,-Dd/2-6+i*3);
 V3.solids.push([-35,35,33.8,34.2]);
 $('v3hud').innerHTML=`<b>${con.ic} ${esc(con.emp)}</b><small>${con.n} · ${Math.round(done/Math.max(1,tot)*100)}% entregado</small>${ls.map(l=>`<div class="v3ln"><span>${TY[l.t].ic} ${TY[l.t].n}</span><i><em style="width:${l.del/l.N*100}%"></em><em class="r" style="width:${(l.cnt.listo||0)/l.N*100}%"></em></i><b>${l.del}/${l.N}</b></div>`).join('')}<small class="v3leg"><span class="i"></span>instalado <span class="r"></span>listo <span class="w"></span>en proceso <span class="h"></span>pendiente</small><small class="v3tap">Toca aquí para ocultar o mostrar</small>`;
 return{r:Math.max(Wd*.75,Hh*.9)+7,h:Hh,w:Wd,d:Dd}}
function projLines(con,ls,tot,done){const o=[];const pct=Math.round(done/Math.max(1,tot)*100),units=S.ord.filter(u=>u.cid===con.id),cnt=st=>units.filter(u=>{const s=curStep(u);return s&&s.k===st}).length;
 o.push([2,`¿Cómo vamos con la ventanería, ingenieros?`],[0,`Llevamos ${done} de ${tot} unidades entregadas, ${pct}% de la obra.`]);
 for(const l of ls.slice(0,3))o.push([1,`${TY[l.t].n}: ${l.del} de ${l.N} instaladas${l.cnt.listo?`, y ${l.cnt.listo} listas para traer`:''}.`]);
 const tf=cnt('fabrica');if(tf)o.push([0,has('horno')||has('hornoInd')?`Hay ${tf} esperando templarse en el horno del taller.`:`Tenemos ${tf} piezas templándose en la fábrica.`]);const cm=cnt('medir');if(cm)o.push([1,`Faltan ${cm} vanos por medir, los reviso hoy con el láser.`]);
 const h=con.hitos.find(x=>!x.paid);if(h){const d=h.due-S.day;o.push([2,d>=0?`La fase de ${h.n} unidades vence en ${d} día${d===1?'':'s'}. ¿Llegamos?`:`Ya vamos ${-d} días atrasados con la fase. Eso es multa.`],[0,d>=0?'Si el equipo mantiene el ritmo, sí llegamos.':'Voy a meter horas extra para recuperar.'])}
 o.push([1,'Revisé plomos y niveles: todo cuadra.'],[0,'Ojo con las ventosas en los pisos altos, arnés siempre.'],[2,'Me gusta cómo está quedando el acabado.']);return o}
// ---------- música y ambiente (Web Audio, sin archivos) ----------
const MUS={ac:null,on:false};
const mf=n=>440*Math.pow(2,(n-69)/12),CHR=[[57,60,64,67],[50,53,57,60],[55,59,62,65],[48,52,55,59]];
function musStart(){if(!flag('camino_snd',true)||!V3O.music||MUS.on)return;try{const ac=MUS.ac=MUS.ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.resume)ac.resume();MUS.on=true;
 const m=MUS.master=ac.createGain();m.gain.setValueAtTime(0,ac.currentTime);m.gain.linearRampToValueAtTime(.55,ac.currentTime+2.5);m.connect(ac.destination);
 const dl=MUS.dl=ac.createDelay(1);dl.delayTime.value=60/84*.75;const fb=ac.createGain();fb.gain.value=.3;const wet=ac.createGain();wet.gain.value=.3;dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(m);
 if(!MUS.nb){const nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;MUS.nb=nb;const bb=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),bd=bb.getChannelData(0);let l=0;for(let i=0;i<bd.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;bd[i]=l*3.5}MUS.bb=bb}
 const src=MUS.amb=ac.createBufferSource();src.buffer=MUS.bb;src.loop=true;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=420;const ag=ac.createGain();ag.gain.value=.22;src.connect(lp);lp.connect(ag);ag.connect(m);src.start();
 MUS.next=ac.currentTime+.15;MUS.step=0;MUS.timer=setInterval(musTick,90)}catch(e){MUS.on=false}}
function musStop(){if(!MUS.on)return;MUS.on=false;clearInterval(MUS.timer);try{const ac=MUS.ac,m=MUS.master,a=MUS.amb;m.gain.cancelScheduledValues(ac.currentTime);m.gain.setValueAtTime(m.gain.value,ac.currentTime);m.gain.linearRampToValueAtTime(0,ac.currentTime+.35);setTimeout(()=>{try{a.stop();m.disconnect()}catch(e){}},450)}catch(e){}}
function tone(t,f,dur,type,vol,dest,att,cut){const ac=MUS.ac,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+(att||.01));g.gain.exponentialRampToValueAtTime(.0001,t+dur);let n=o;if(cut){const fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.value=cut;o.connect(fl);n=fl}n.connect(g);g.connect(dest||MUS.master);o.start(t);o.stop(t+dur+.05)}
function noiz(t,dur,vol,type,freq){const ac=MUS.ac,s=ac.createBufferSource();s.buffer=MUS.nb;const f=ac.createBiquadFilter();f.type=type;f.frequency.value=freq;const g=ac.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(MUS.master);s.start(t,Math.random()*1.5);s.stop(t+dur+.02)}
function musTick(){const ac=MUS.ac;if(!ac||!MUS.on)return;if(document.hidden)return;const spb=60/84/2;
 while(MUS.next<ac.currentTime+.35){const t=MUS.next,st=MUS.step,bar=Math.floor(st/8)%4,e=st%8,ch=CHR[bar];
  if(e===0){for(const n of ch){tone(t,mf(n),spb*8.3,'triangle',.04,null,.3,1300);tone(t,mf(n)*1.004,spb*8.3,'sine',.028,null,.35)}tone(t,mf(ch[0]-12),spb*3.6,'sine',.17,null,.02)}
  if(e===4)tone(t,mf(ch[0]-12+(bar%2?7:0)),spb*3,'sine',.12,null,.02);
  if(e===0||e===5){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.0001,t+.25);o.connect(g);g.connect(MUS.master);o.start(t);o.stop(t+.3)}
  if(e===2||e===6)noiz(t,.16,.08,'bandpass',1800);noiz(t,.035,e%2?.02:.035,'highpass',7000);
  if(Math.random()<.3){const sc=[69,72,74,76,79,81];const n=sc[Math.floor(Math.random()*sc.length)];tone(t,mf(n),spb*1.8,'triangle',.045,MUS.dl,.01,2600);tone(t,mf(n),spb*1.8,'triangle',.03,null,.01,2600)}
  if(V3&&V3.site&&Math.random()<.07)noiz(t+spb*.5,.05,.14,'bandpass',900);
  MUS.next+=spb;MUS.step++}}
document.addEventListener('visibilitychange',()=>{if(!MUS.ac)return;try{document.hidden?MUS.ac.suspend():MUS.on&&MUS.ac.resume()}catch(e){}});
