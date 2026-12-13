// =================== Vidriería: vista 3D del taller y de las obras ===================
// Carga three.js solo cuando se abre. Todo se construye con figuras simples (cajas, cilindros).
'use strict';
let V3=null,v3view=null;
function load3(cb){if(window.THREE&&THREE.OrbitControls)return cb();const add=(src,next)=>{const sc=document.createElement('script');sc.src=src;sc.onload=next;sc.onerror=()=>{const l=document.querySelector('.v3l');if(l)l.textContent='No se pudo cargar el 3D. Revisa tu conexión.'};document.head.appendChild(sc)};
 if(window.THREE)add('OrbitControls.js',cb);else add('three.min.js',()=>add('OrbitControls.js',cb))}
function open3D(view){v3view=view||{k:'shop',lvl:S.lvl||1};
 showModal({cls:'full',html:()=>{const act=S.cons.filter(c=>c.st==='activo');const lv=S.lvl||1;
  return `<div class="v3"><div id="v3c" class="v3c"><div class="v3l">Cargando 3D…</div></div>
  <div class="v3top"><div class="v3tabs">${[...LOC.map((L,i)=>({k:'shop',lvl:i+1,n:`${L.ic} ${L.n}`,lock:i+1>lv})),{k:'shop',lvl:5,n:'🏆 Fábrica',lock:!S.factory},...act.map(c=>({k:'proj',cid:c.id,n:`🏗️ ${c.emp}`}))].map(t=>`<button class="${(t.k===v3view.k&&(t.k==='shop'?t.lvl===v3view.lvl:t.cid===v3view.cid))?'on':''}${t.lock?' lock':''}" data-v3='${JSON.stringify({k:t.k,lvl:t.lvl,cid:t.cid})}'>${t.lock?'🔒 ':''}${esc(t.n)}</button>`).join('')}</div></div>
  <div id="v3hud" class="v3hud"></div><button class="v3x" aria-label="Cerrar">✕</button><div class="v3help">☝️ Gira con un dedo · 🤏 acerca con dos</div></div>`},
  onDraw:el=>{el.querySelector('.v3x').onclick=()=>{stop3();closeModal()};el.querySelectorAll('[data-v3]').forEach(b=>b.onclick=()=>{v3view=JSON.parse(b.dataset.v3);stop3();drawModal();load3(()=>build3(v3view))})}});
 load3(()=>build3(v3view))}
function stop3(){if(!V3)return;cancelAnimationFrame(V3.raf);if(V3.onR)window.removeEventListener('resize',V3.onR);try{V3.renderer.dispose();V3.scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.map)m.map.dispose();m.dispose()})}})}catch(e){}V3=null}
// ---------- utilidades ----------
const MATS={};
function mat(col,o){const k=col+JSON.stringify(o||{});if(MATS[k]&&V3&&MATS[k].__v===V3.id)return MATS[k];const m=new THREE.MeshStandardMaterial(Object.assign({color:col,roughness:.8,metalness:0},o||{}));m.__v=V3.id;MATS[k]=m;return m}
const glassM=(tint)=>mat(tint||0x8fd3f4,{transparent:true,opacity:.5,roughness:.05,metalness:.5});
function box(g,w,h,d,m,x,y,z,ry){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);if(ry)b.rotation.y=ry;b.castShadow=b.receiveShadow=true;g.add(b);return b}
function cyl(g,r1,r2,h,m,x,y,z,seg){const c=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg||12),m);c.position.set(x,y,z);c.castShadow=true;g.add(c);return c}
function label3(text,w,h,bg,fg){const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const x=c.getContext('2d');x.fillStyle=bg||'#1d5f80';x.fillRect(0,0,c.width,c.height);x.fillStyle=fg||'#fff';x.font=`800 ${Math.round(c.height*.5)}px Figtree,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(text,c.width/2,c.height/2,c.width*.94);
 const t=new THREE.CanvasTexture(c);return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}))}
function person(g,col,x,z,y){const p=new THREE.Group();cyl(p,.22,.26,.9,mat(col),0,.75,0,10);const head=new THREE.Mesh(new THREE.SphereGeometry(.2,12,10),mat(0xc68b59));head.position.y=1.38;p.add(head);cyl(p,.1,.1,.5,mat(0x2c3e50),-.1,.25,0,6);cyl(p,.1,.1,.5,mat(0x2c3e50),.1,.25,0,6);
 const hat=new THREE.Mesh(new THREE.CylinderGeometry(.22,.24,.12,10),mat(0xf1c40f));hat.position.y=1.55;p.add(hat);p.position.set(x,y||0,z);p.rotation.y=Math.random()*6;p.userData.bob=Math.random()*6;g.add(p);V3.people.push(p);return p}
function tree(g,x,z){cyl(g,.15,.2,1.2,mat(0x7a5b3c),x,.6,z,6);const c=new THREE.Mesh(new THREE.ConeGeometry(1,2.2,8),mat(0x3f9b5a));c.position.set(x,2.2,z);c.castShadow=true;g.add(c)}
function vehicle(g,col,x,z,big){const v=new THREE.Group();const L=big?5:3.6;box(v,L,big?1.6:.9,1.7,mat(col,{metalness:.4,roughness:.4}),0,big?1.3:.8,0);box(v,1.3,big?1.6:1,1.6,mat(col,{metalness:.4,roughness:.4}),L/2-.4,big?1.3:1.4,0);box(v,.05,.6,1.3,glassM(0x9fd6ef),L/2+.25,big?1.7:1.5,0);
 for(const[dx,dz]of[[-L/2+.7,.85],[-L/2+.7,-.85],[L/2-.6,.85],[L/2-.6,-.85]]){const w=cyl(v,.4,.4,.3,mat(0x111111),dx,.4,dz,14);w.rotation.x=Math.PI/2}
 if(big)for(let i=0;i<3;i++)box(v,.05,1.2,1.4,glassM(),-L/2+1+i*.8,2.6,0);v.position.set(x,0,z);g.add(v);return v}
// ---------- escena base ----------
function build3(view){const host=$('v3c');if(!host)return;stop3();const W=host.clientWidth||360,H=host.clientHeight||500;host.innerHTML='';
 const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.setSize(W,H);renderer.shadowMap.enabled=true;host.appendChild(renderer.domElement);
 const scene=new THREE.Scene(),f=clamp(S.hrs/hrsMax(),0,1),sky=new THREE.Color().lerpColors(new THREE.Color(0xf2a36b),new THREE.Color(0x87c5ef),f);scene.background=sky;scene.fog=new THREE.Fog(sky,60,180);
 const camera=new THREE.PerspectiveCamera(50,W/H,.1,500);const controls=new THREE.OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.maxPolarAngle=Math.PI/2.05;controls.minDistance=4;controls.maxDistance=140;
 V3={renderer,scene,camera,controls,raf:0,people:[],spin:[],smoke:[],id:Math.random()};
 scene.add(new THREE.HemisphereLight(0xffffff,0x6b8f71,.75));const sun=new THREE.DirectionalLight(0xfff1d6,.85);sun.position.set(30*(f-.5)*2,40,25);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,far:150});scene.add(sun);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(400,400),mat(0x8fb27a));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 const road=new THREE.Mesh(new THREE.PlaneGeometry(400,10),mat(0x4b5157));road.rotation.x=-Math.PI/2;road.position.set(0,.02,18);scene.add(road);for(let i=-20;i<20;i++){const l=new THREE.Mesh(new THREE.PlaneGeometry(3,.3),mat(0xf4d35e));l.rotation.x=-Math.PI/2;l.position.set(i*8,.03,18);scene.add(l)}
 const g=new THREE.Group();scene.add(g);let fit;
 if(view.k==='proj'){const con=S.cons.find(c=>c.id===view.cid);fit=con?buildProject(g,con):buildShop(g,S.lvl||1)}else fit=buildShop(g,view.lvl||1);
 const asp=W/H,k=asp<1?1/Math.sqrt(asp):1;controls.target.set(0,fit.h*.4,0);camera.position.set(fit.r*.75*k,fit.h*.6+fit.r*.4*k,fit.r*1.05*k);controls.update();
 const onR=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()};window.addEventListener('resize',onR);V3.onR=onR;
 const loop=t=>{if(!V3||!document.body.contains(renderer.domElement))return stop3();controls.update();const k=t/1000;
  for(const p of V3.people){p.position.y=(p.userData.y0||0)+Math.abs(Math.sin(k*3+p.userData.bob))*.06;p.rotation.y+=Math.sin(k+p.userData.bob)*.003}
  for(const s of V3.spin)s.rotation.y=k*.12;for(const s of V3.smoke){s.position.y+=.03;s.material.opacity=Math.max(0,.6-(s.position.y-s.userData.y0)/14);s.scale.setScalar(1+(s.position.y-s.userData.y0)*.12);if(s.position.y-s.userData.y0>14)s.position.y=s.userData.y0}
  renderer.render(scene,camera);V3.raf=requestAnimationFrame(loop)};V3.raf=requestAnimationFrame(loop)}
// ---------- tu taller ----------
function buildShop(g,lvl){const real=lvl===(S.lvl||1)||(lvl===5&&S.factory),dims=[[10,4.5,8],[16,5,11],[26,8,18],[40,10,26],[40,10,26]][lvl-1],[W,H,D]=dims;
 const wall=mat(lvl>=3?0xdfe6e9:0xefe6d2),roofM=mat(lvl>=3?0xb2bec3:0x8b6b4a,{transparent:true,opacity:.25});
 box(g,W,.2,D,mat(0xa5a5a5),0,.1,0);box(g,W,H,.3,wall,0,H/2,-D/2);box(g,.3,H,D,wall,-W/2,H/2,0);box(g,.3,H,D,wall,W/2,H/2,0);
 if(lvl<=2)box(g,W,.25,D,roofM,0,H,0);else{const rw=Math.hypot(W/2,H*.35);for(const s of[-1,1]){const r=box(g,rw,.25,D,roofM,s*W/4,H+H*.17,0);r.rotation.z=-s*Math.atan2(H*.35,W/2)}}
 if(lvl>=4){const ch=cyl(g,.8,1,14,mat(0x95a5a6),W/2-3,7,-D/2+3);for(let i=0;i<5;i++){const sm=new THREE.Mesh(new THREE.SphereGeometry(1.2,10,8),new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.5}));sm.position.set(W/2-3,14+i*2.8,-D/2+3);sm.userData.y0=14;g.add(sm);V3.smoke.push(sm)}}
 // fachada
 if(lvl===1){box(g,W*.2,H,.3,wall,-W*.4,H/2,D/2);box(g,W*.2,H,.3,wall,W*.4,H/2,D/2);box(g,W*.6,.6,.3,mat(0x6b7178),0,H-.3,D/2)}
 else if(lvl===2){box(g,W*.25,H,.3,wall,W*.375,H/2,D/2);for(let i=0;i<4;i++)box(g,W*.17,H*.7,.1,glassM(),-W/2+W*.11+i*W*.17,H*.4,D/2);box(g,W,.3,.3,mat(0x8b949b),0,H*.78,D/2)}
 else{const n=3,gap=W/n;for(let i=0;i<n;i++){box(g,gap*.25,H,.3,wall,-W/2+gap*i+gap*.125,H/2,D/2);box(g,gap*.75,H*.25,.3,wall,-W/2+gap*i+gap*.625,H*.875,D/2)}}
 const sign=label3(lvl>=3?`${lvl===5?'FÁBRICA':lvl===4?'PLANTA':'BODEGA'} · VIDRIOS ${S.name.toUpperCase()}`:`VIDRIOS Y ALUMINIOS ${S.name.toUpperCase()}`,Math.min(W*.8,18),Math.min(W*.8,18)/8);sign.position.set(0,H+(lvl>=3?H*.36:.7),D/2+.25);g.add(sign);
 // interior
 const items=[];if(real){box(g,4,1,1.6,mat(0xb08a5a),0,.6,0);box(g,3.6,.05,1.2,glassM(),0,1.13,0);
  const stock=[];for(const[gk,n]of Object.entries(S.stock))for(let i=0;i<Math.min(n,lvl>=3?6:3);i++)stock.push(gk);const rackX=-W/2+1.5;box(g,.3,.3,Math.min(D*.7,6),mat(0x7a5b3c),rackX,.15,-D/4);
  stock.slice(0,lvl>=3?24:10).forEach((gk,i)=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.04,2.2,1.6),glassM(new THREE.Color(GL[gk].col).getHex()));p.position.set(rackX+.3+i*.12,1.2,-D/4);p.rotation.z=-.18;g.add(p)});
  box(g,.1,1.6,3,mat(0x8b6b4a),W/2-.25,2.4,-D/4);Object.keys(TOOLS).filter(k=>has(k)).slice(0,12).forEach((k,i)=>box(g,.15,.3,.3,mat([0xe74c3c,0x3498db,0xf1c40f,0x2ecc71,0x9b59b6][i%5]),W/2-.38,1.9+Math.floor(i/4)*.45,-D/4-1.2+(i%4)*.8));
  let sx=-W/2+4;const slot=(w)=>{const x=sx+w/2;sx+=w+1.2;return x};
  if(has('cnc2')){const x=slot(7);box(g,7,1,3.4,mat(0x636e72),x,.5,D/4);box(g,6.6,.05,3,glassM(),x,1.05,D/4);box(g,.4,2.6,.4,mat(0xf39c12),x-3.3,1.3,D/4-1.7);box(g,.4,2.6,.4,mat(0xf39c12),x+3.3,1.3,D/4-1.7);box(g,7,.4,.4,mat(0xf39c12),x,2.6,D/4-1.7)}
  else if(has('cnc')){const x=slot(4);box(g,4,1,2.4,mat(0x636e72),x,.5,D/4);box(g,4.2,.3,.3,mat(0x0984e3),x,1.9,D/4);box(g,.2,1.4,.2,mat(0x0984e3),x-2,1.2,D/4);box(g,.2,1.4,.2,mat(0x0984e3),x+2,1.2,D/4)}
  else if(has('mesa')){const x=slot(3);box(g,3,1,2,mat(0x8e8e8e),x,.5,D/4)}
  if(has('hornoInd')){const x=slot(9);box(g,9,2.2,2.6,mat(0xd35400),x,1.1,D/4);box(g,7,1,.1,mat(0xff7675,{emissive:0xff4500,emissiveIntensity:.8}),x,1.2,D/4+1.31)}
  else if(has('horno')){const x=slot(3);box(g,3,2.4,2.4,mat(0xd35400),x,1.2,D/4);box(g,2,1,.1,mat(0xff7675,{emissive:0xff4500,emissiveIntensity:.8}),x,1.3,D/4+1.21)}
  if(has('lavVert')){const x=slot(3);box(g,3,3,1.2,mat(0x74b9ff),x,1.5,D/4)}else if(has('lavadora')){const x=slot(2);box(g,2,1.2,1.2,mat(0x74b9ff),x,.6,D/4)}
  if(has('arenadora')){const x=slot(1.6);box(g,1.6,2,1.4,mat(0x95a5a6),x,1,D/4)}
  if(has('grua')){box(g,W-1,.5,.5,mat(0xfdcb6e),0,H-.6,0);const hk=cyl(g,.05,.05,2,mat(0x333333),2,H-1.8,0,6);V3.spin.push(hk)}
  // gente
  const team=S.emp||[];person(g,0xf6cf6a,0,1.2,0);team.slice(0,lvl>=3?40:12).forEach((e,i)=>{const cols=lvl>=3?8:5,xx=-W/2+2+((i%cols)+.5)*(W-4)/cols,zz=-D/2+2.5+Math.floor(i/cols)*2.4;person(g,new THREE.Color(ROLES[e.r].col).getHex(),xx,Math.min(D/2-1,zz))});
  if(has('pickup'))vehicle(g,0xc0392b,-W/2-3,D/2+5);if(has('camion'))vehicle(g,0x0984e3,W/2+4,D/2+5,true);
 }
 if(lvl===5||(real&&S.factory)){const fx=W/2+18;box(g,20,10,14,mat(0x636e72),fx,5,-2);cyl(g,1,1.3,18,mat(0x7f8c8d),fx+6,9,-6);box(g,14,3,.2,mat(0xfd9644,{emissive:0xff6b00,emissiveIntensity:.6}),fx,3,5.1);const s2=label3('VIDRIO FLOTADO',10,1.3,'#2d3436');s2.position.set(fx,8.5,5.15);g.add(s2);for(let i=0;i<5;i++){const sm=new THREE.Mesh(new THREE.SphereGeometry(1.4,10,8),new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.5}));sm.position.set(fx+6,18+i*2.8,-6);sm.userData.y0=18;g.add(sm);V3.smoke.push(sm)}}
 for(let i=0;i<6;i++)tree(g,-W/2-8-i*5,-D/2+i*3);for(let i=0;i<4;i++)tree(g,W/2+(lvl===5||S.factory?40:8)+i*5,-D/2+i*4);
 const L=lvl===5?{ic:'🏆',n:'Fábrica de vidrio flotado'}:LOC[lvl-1];
 $('v3hud').innerHTML=`<b>${L.ic} ${L.n}</b>${real?`<small>${(S.emp||[]).length} persona${(S.emp||[]).length===1?'':'s'} · ${Object.keys(S.tools).filter(has).length} herramientas · ${Object.values(S.stock).reduce((a,b)=>a+b,0)} láminas</small>`:`<small>🔒 Así se verá cuando llegues a esta fase.${lvl<=4?` Requiere reputación ${LOC[lvl-1].rep} y ${fmt(LOC[lvl-1].cost)}.`:` Inversión ${fmt(FACTORY.c)}.`}</small>`}`;
 return{r:Math.max(W,D,H*1.5)*(lvl===5||(real&&S.factory)?1.45:1.15)+7,h:H}}
// ---------- tus obras ----------
function buildProject(g,con){const ls=lineStats(con),k=(con.doc&&con.doc.k)||'edif';const st=l=>({N:l.N,del:l.del,ready:l.cnt.listo||0,work:l.N-l.del-(l.cnt.listo||0)-Object.entries(l.cnt).filter(([s])=>s==='medir').reduce((a,[,n])=>a+n,0)});
 const winLine=ls.find(l=>['vent','ventT','urg'].includes(l.t)),baran=ls.find(l=>l.t==='baran'),fach=ls.find(l=>l.t==='fach');
 const tot=ls.reduce((a,l)=>a+l.N,0),done=ls.reduce((a,l)=>a+l.del,0);
 const concrete=mat(0xbdbdbd),frame=mat(0x2d3436),hole=mat(0x1e272e),inst=glassM(0x7ec8f0),ready=glassM(0x7ef0b5),wip=mat(0x95a5a6);
 const winState=(i,s)=>i<s.del?inst:i<s.del+s.ready?ready:i<s.del+s.ready+Math.max(0,s.work)?wip:hole;
 let Wd=14,Dd=10,F=3,perF=8,big=tot>=40;
 const kind=['torre','edif100','edif','hotelN','hotel'].includes(k)?'tower':k==='mall'?'mall':k==='casas'?'houses':['colegio','lic'].includes(k)?'school':'small';
 let Hh=0;
 if(kind==='tower'||kind==='school'||kind==='small'){const nWin=winLine?winLine.N:Math.max(8,Math.round(tot*.6));perF=kind==='school'?Math.min(14,Math.ceil(nWin/2)):kind==='small'?Math.min(6,nWin):8;F=Math.max(kind==='school'?2:kind==='small'?1:4,Math.ceil(nWin/perF));Wd=kind==='school'?perF*2.4+2:perF*2.2+2;Dd=kind==='school'?9:12;const fh=3.2;Hh=F*fh;
  for(let f=0;f<=F;f++)box(g,Wd,.3,Dd,concrete,0,f*fh,0);for(const[x,z]of[[-Wd/2,-Dd/2],[Wd/2,-Dd/2],[-Wd/2,Dd/2],[Wd/2,Dd/2]])box(g,.5,Hh,.5,concrete,x,Hh/2,z);box(g,Wd,Hh,.3,mat(0xd6cfc4),0,Hh/2,-Dd/2);
  const s=winLine?st(winLine):{N:F*perF,del:Math.round(F*perF*done/Math.max(1,tot)),ready:0,work:0};let idx=0;
  for(let f=0;f<F;f++)for(let i=0;i<perF;i++){const x=-Wd/2+1.1+i*((Wd-2.2)/(perF-1||1)),y=f*fh+1.7;box(g,1.6,1.9,.12,frame,x,y,Dd/2);box(g,1.45,1.75,.16,winState(idx,s),x,y,Dd/2+.02);
   if(i<perF-1){box(g,(Wd-2.2)/(perF-1||1)-1.6,1.9,.2,mat(0xe8e2d4),x+((Wd-2.2)/(perF-1||1))/2,y,Dd/2)}idx++}
  box(g,Wd,1.4,.2,mat(0xe8e2d4),0,.7,Dd/2);for(let f=1;f<F;f++)box(g,Wd,1.3,.2,mat(0xe8e2d4),0,f*fh+.15,Dd/2+.01);
  if(baran){const b=st(baran);const per=Math.ceil(baran.N/Math.max(1,F-1));let bi=0;for(let f=1;f<F&&bi<baran.N;f++){box(g,Wd*.6,.2,1.6,concrete,0,f*fh,Dd/2+.9);for(let j=0;j<per&&bi<baran.N;j++,bi++){const x=-Wd*.3+.5+j*((Wd*.6-1)/Math.max(1,per-1));const m=bi<b.del?inst:bi<b.del+b.ready?ready:null;if(m)box(g,(Wd*.6)/per-.1,1,.06,m,x,f*fh+.6,Dd/2+1.65);else box(g,.08,1,.08,frame,x,f*fh+.6,Dd/2+1.65)}}}
  if(con.doc&&con.doc.alto||big){const top=Math.max(1,Math.ceil(F*Math.max(.2,(done+1)/Math.max(1,tot))));for(let f=0;f<top;f++)for(let i=0;i<=4;i++)box(g,.08,3.2,.08,mat(0xe17055),-Wd/2+i*(Wd/4),f*3.2+1.6,Dd/2+2.4);for(let f=0;f<=top;f++)box(g,Wd,.08,.08,mat(0xe17055),0,f*3.2,Dd/2+2.4)}}
 else if(kind==='mall'){Wd=36;Dd=18;Hh=9;box(g,Wd,.3,Dd,concrete,0,0,0);box(g,Wd,Hh,Dd-1,mat(0xe8e2d4),0,Hh/2,-.5);const s=fach?st(fach):{N:10,del:0,ready:0,work:0};const n=s.N;for(let i=0;i<n;i++){const x=-Wd/2+1.2+i*((Wd-2.4)/Math.max(1,n-1));box(g,(Wd-2.4)/n-.2,6,.15,winState(i,s),x,3.4,Dd/2)}const sg=label3(con.emp.toUpperCase(),16,1.8,'#6c5ce7');sg.position.set(0,7.8,Dd/2+.1);g.add(sg)}
 else if(kind==='houses'){const s=winLine?st(winLine):{N:12,del:0,ready:0,work:0};const nh=Math.max(3,Math.ceil(s.N/4));Wd=nh*7;Dd=8;Hh=6;let idx=0;for(let h=0;h<nh;h++){const x=-Wd/2+3.5+h*7;box(g,6,4.5,7,mat([0xffeaa7,0xfab1a0,0x81ecec,0xdfe6e9][h%4]),x,2.25,0);const roof=new THREE.Mesh(new THREE.ConeGeometry(5,2,4),mat(0xc0392b));roof.position.set(x,5.5,0);roof.rotation.y=Math.PI/4;g.add(roof);for(let w=0;w<4;w++){box(g,1.3,1.3,.12,frame,x-1.6+(w%2)*3.2,1.4+Math.floor(w/2)*1.8,3.52);box(g,1.15,1.15,.16,winState(idx,s),x-1.6+(w%2)*3.2,1.4+Math.floor(w/2)*1.8,3.55);idx++}}}
 if(big&&kind!=='houses'){const cx=Wd/2+5,ch=Hh+10,crane=new THREE.Group();crane.position.set(cx,0,-2);g.add(crane);for(let y=0;y<ch;y+=2)box(crane,.9,2,.9,mat(0xf1c40f,{wireframe:true}),0,y+1,0);const jib=new THREE.Group();jib.position.y=ch;crane.add(jib);box(jib,22,.6,.6,mat(0xf1c40f),-6,0,0);box(jib,2,1.2,1.2,mat(0x2d3436),5,-.3,0);cyl(jib,.04,.04,6,mat(0x333333),-12,-3,0,4);box(jib,1.6,.2,1,glassM(),-12,-6.1,0);V3.spin.push(jib)}
 const team=Math.min(14,(S.emp||[]).filter(e=>['inst','maes','ayud'].includes(e.r)).length+1);for(let i=0;i<team;i++){const p=person(g,i?0xe67e22:0xf6cf6a,-Wd/2+2+i*1.6,Dd/2+4.5);p.userData.y0=0}
 vehicle(g,0x0984e3,Wd/2+3,Dd/2+7,true);for(let i=0;i<5;i++)tree(g,-Wd/2-8-i*4,-Dd/2+i*3);
 $('v3hud').innerHTML=`<b>${con.ic} ${esc(con.emp)}</b><small>${con.n} · ${Math.round(done/Math.max(1,tot)*100)}% entregado</small>${ls.map(l=>`<div class="v3ln"><span>${TY[l.t].ic} ${TY[l.t].n}</span><i><em style="width:${l.del/l.N*100}%"></em><em class="r" style="width:${(l.cnt.listo||0)/l.N*100}%"></em></i><b>${l.del}/${l.N}</b></div>`).join('')}<small class="v3leg"><span class="i"></span>instalado <span class="r"></span>listo <span class="w"></span>en proceso <span class="h"></span>pendiente</small>`;
 return{r:Math.max(Wd*.75,Hh*.9)+7,h:Hh}}
