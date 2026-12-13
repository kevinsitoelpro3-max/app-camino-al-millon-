// =================== Vidriería: dibujos, minijuegos y pantallas ===================
'use strict';
// ---------- dibujos ----------
let PG=0;
const GCOL={claro4:['#e6f7ff','#8fd3f4'],claro6:['#d6f0ff','#58b4de'],bronce:['#f6dcc0','#c58f5a'],espejo:['#ffffff','#93a3ae'],templado:['#e8fff7','#86d9bc']};
const grad=(id,g)=>{const c=GCOL[g]||GCOL.claro4;return `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>`};
const shine=(x,y,w,h)=>`<path d="M${x+w*.18} ${y+h}L${x+w*.5} ${y}L${x+w*.62} ${y}L${x+w*.3} ${y+h}Z" fill="#fff" opacity=".33"/><path d="M${x+w*.38} ${y+h}L${x+w*.68} ${y}L${x+w*.73} ${y}L${x+w*.43} ${y+h}Z" fill="#fff" opacity=".22"/>`;
const fitR=(W,H,bw,bh,cx,cy)=>{const s=Math.min(bw/W,bh/H),w=W*s,h=H*s;return{x:cx-w/2,y:cy-h/2,w,h}};
function prodSVG(o,size){const t=o.t,g=o.g,W=o.mW||o.W,H=o.mH||o.H,id='pg'+(PG++);let b='';
 switch(t){
  case 'esp':case 'espB':{const r=fitR(W,H,70,76,60,45);b=`<rect x="${r.x-3}" y="${r.y-3}" width="${r.w+6}" height="${r.h+6}" rx="3" fill="#7d8a94"/><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="2" fill="url(#${id})"/>${t==='espB'?`<rect x="${r.x+2.5}" y="${r.y+2.5}" width="${r.w-5}" height="${r.h-5}" rx="1.5" fill="none" stroke="#fff" stroke-width="1.6" opacity=".9"/>`:''}${shine(r.x,r.y,r.w,r.h)}${o.holes?`<circle cx="${r.x+5}" cy="${r.y+5}" r="1.8" fill="#4a5560"/><circle cx="${r.x+r.w-5}" cy="${r.y+5}" r="1.8" fill="#4a5560"/>`:''}`;break}
  case 'mesa':{const r=fitR(W,H,80,40,58,38),sk=12;b=`<line x1="${r.x+6}" y1="${r.y+r.h}" x2="${r.x+6}" y2="86" stroke="#6b4a2f" stroke-width="3"/><line x1="${r.x+r.w-2}" y1="${r.y+r.h}" x2="${r.x+r.w-2}" y2="86" stroke="#6b4a2f" stroke-width="3"/><line x1="${r.x+r.w+sk-4}" y1="${r.y+2}" x2="${r.x+r.w+sk-4}" y2="78" stroke="#5a3d26" stroke-width="2.5"/><polygon points="${r.x+sk},${r.y} ${r.x+r.w+sk},${r.y} ${r.x+r.w},${r.y+r.h} ${r.x},${r.y+r.h}" fill="url(#${id})" stroke="#4c9cc4" stroke-width="1" opacity=".92"/><polygon points="${r.x},${r.y+r.h} ${r.x+r.w},${r.y+r.h} ${r.x+r.w},${r.y+r.h+3} ${r.x},${r.y+r.h+3}" fill="#7cc4e6"/>`;break}
  case 'rep':{const n=o.cnt||3;b=`<rect x="14" y="6" width="92" height="80" rx="3" fill="#00000010"/>`;for(let i=0;i<n;i++){const y=16+i*(62/n);b+=`<rect x="22" y="${y}" width="76" height="5" rx="1" fill="url(#${id})" stroke="#4c9cc4" stroke-width=".8"/><rect x="28" y="${y+5}" width="3" height="6" fill="#9aa"/><rect x="89" y="${y+5}" width="3" height="6" fill="#9aa"/>`}break}
  case 'urg':{const r=fitR(W,H,86,68,60,45);b=`<rect x="${r.x-4}" y="${r.y-4}" width="${r.w+8}" height="${r.h+8}" fill="#a8a29a"/><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="url(#${id})"/>${shine(r.x,r.y,r.w,r.h)}`;break}
  case 'vent':{const r=fitR(W,H,92,70,60,45);b=`<rect x="${r.x-3}" y="${r.y-3}" width="${r.w+6}" height="${r.h+6}" rx="1.5" fill="#c3c9ce" stroke="#8b949b"/><rect x="${r.x}" y="${r.y}" width="${r.w/2+2}" height="${r.h}" fill="url(#${id})" stroke="#9aa3aa" stroke-width="1.6"/><rect x="${r.x+r.w/2-2}" y="${r.y}" width="${r.w/2+2}" height="${r.h}" fill="url(#${id})" stroke="#9aa3aa" stroke-width="1.6"/>${shine(r.x,r.y,r.w/2,r.h)}${shine(r.x+r.w/2,r.y,r.w/2,r.h)}<rect x="${r.x+r.w/2-6}" y="${r.y+r.h/2-6}" width="2" height="12" rx="1" fill="#555"/>`;break}
  case 'vit':{b=`<polygon points="18,30 92,30 104,20 30,20" fill="url(#${id})" stroke="#4c9cc4"/><rect x="18" y="30" width="74" height="48" fill="url(#${id})" stroke="#4c9cc4"/><polygon points="92,30 104,20 104,68 92,78" fill="url(#${id})" stroke="#4c9cc4" opacity=".8"/><line x1="18" y1="54" x2="92" y2="54" stroke="#4c9cc4"/><rect x="16" y="78" width="78" height="6" fill="#8b949b"/>${shine(18,30,74,48)}`;break}
  case 'pta':{const r=fitR(W,H,50,80,60,46);b=`<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="1.5" fill="url(#${id})" stroke="#7fcfb3" stroke-width="1.2"/>${shine(r.x,r.y,r.w,r.h)}<rect x="${r.x-2}" y="${r.y+8}" width="4" height="6" rx="1" fill="#bbb"/><rect x="${r.x-2}" y="${r.y+r.h-14}" width="4" height="6" rx="1" fill="#bbb"/><rect x="${r.x+r.w-8}" y="${r.y+r.h*.4}" width="3" height="${r.h*.22}" rx="1.5" fill="#d0d4d7"/>`;break}
  case 'fach':{const k=Math.ceil(W/115),r=fitR(W,H,108,62,60,52);b=`<rect x="${r.x-3}" y="${r.y-14}" width="${r.w+6}" height="11" fill="#1d5f80"/><text x="60" y="${r.y-6}" text-anchor="middle" font-size="7" font-weight="800" fill="#fff" font-family="Figtree,sans-serif">ABIERTO</text>`;for(let i=0;i<k;i++){const x=r.x+i*r.w/k;b+=`<rect x="${x}" y="${r.y}" width="${r.w/k}" height="${r.h}" fill="url(#${id})" stroke="#8b949b" stroke-width="2"/>${shine(x,r.y,r.w/k,r.h)}`}break}}
 return `<svg viewBox="0 0 120 90" class="prod"${size?` style="width:${size}px"`:''}><defs>${grad(id,g)}</defs>${b}</svg>`}
function installSVG(o){const t=o.t,inner=prodSVG(o).replace('<svg ','<svg x="70" y="22" width="160" height="120" ');
 const bg=['esp','espB','rep','pta'].includes(t)?`<rect width="300" height="150" fill="#dfe9ec"/>${Array.from({length:10},(_,i)=>`<line x1="${i*30}" y1="0" x2="${i*30}" y2="150" stroke="#c9d6da"/>`).join('')}${Array.from({length:5},(_,i)=>`<line x1="0" y1="${i*30}" x2="300" y2="${i*30}" stroke="#c9d6da"/>`).join('')}<rect y="150" width="300" height="20" fill="#9fb3b8"/>`
  :t==='mesa'?`<rect width="300" height="150" fill="#efe3cf"/><rect y="150" width="300" height="20" fill="#b58b5e"/><rect x="236" y="30" width="40" height="52" rx="3" fill="#c9a77a"/><rect x="240" y="34" width="32" height="44" fill="#7fb1c9"/>`
  :['vit','fach'].includes(t)?`<rect width="300" height="170" fill="#bfe3f5"/><rect y="12" width="300" height="140" fill="#e9dcc3"/><rect y="152" width="300" height="18" fill="#8d8d8d"/><rect x="18" y="128" width="20" height="24" rx="3" fill="#7a5b3c"/><circle cx="28" cy="120" r="14" fill="#3f9b5a"/>`
  :`<rect width="300" height="170" fill="#e8d7b8"/>${Array.from({length:6},(_,i)=>`<line x1="0" y1="${i*28+10}" x2="300" y2="${i*28+10}" stroke="#d8c49f"/>`).join('')}<rect x="68" y="20" width="164" height="124" fill="#a7d8f5"/><circle cx="210" cy="44" r="10" fill="#ffd166"/>`;
 return `<svg viewBox="0 0 300 170" class="scene">${bg}${inner}<text x="150" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#2b3a42" font-family="Figtree,sans-serif">${esc(o.n)} · ${(o.mW||o.W)}×${(o.mH||o.H)} cm</text></svg>`}
function shopSVG(){const f=clamp(S.hrs/hrsMax(),0,1),mix=(a,b)=>a.map((v,i)=>Math.round(b[i]+(v-b[i])*f));const sky=mix([135,197,239],[242,163,107]),sky2=mix([200,232,250],[250,210,160]);
 const stock=[];for(const[g,n]of Object.entries(S.stock))for(let i=0;i<Math.min(n,4);i++)stock.push(g);const sheets=stock.slice(0,9).map((g,i)=>`<polygon points="${44+i*6},122 ${54+i*6},66 ${58+i*6},66 ${48+i*6},122" fill="${GL[g].col}" opacity=".85" stroke="#fff" stroke-width=".4"/>`).join('');
 const tools=Object.keys(TOOLS).filter(k=>has(k)&&k!=='pickup'&&k!=='ia').map((k,i)=>`<text x="${156+(i%5)*13}" y="${76+Math.floor(i/5)*12}" font-size="10">${TOOLS[k].ic}</text>`).join('');
 const man=(x,c,hat)=>`<circle cx="${x}" cy="84" r="4.5" fill="#c68b59"/><rect x="${x-5}" y="89" width="10" height="16" rx="3" fill="${c}"/><rect x="${x-4}" y="105" width="3" height="12" fill="#2c3e50"/><rect x="${x+1}" y="105" width="3" height="12" fill="#2c3e50"/>${hat?`<rect x="${x-5}" y="78" width="10" height="3" rx="1" fill="${hat}"/>`:''}`;
 const sunX=40+(1-f)*280,sunY=26-Math.sin(f*Math.PI)*16;
 return `<svg viewBox="0 0 360 132" class="shop"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgb(${sky})"/><stop offset="1" stop-color="rgb(${sky2})"/></linearGradient></defs>
 <rect width="360" height="132" fill="url(#sky)"/><circle cx="${sunX}" cy="${sunY+10}" r="9" fill="${f>.25?'#ffd166':'#ff9f5a'}"/>
 <rect x="8" y="26" width="248" height="106" fill="#efe6d2"/><rect x="8" y="26" width="248" height="5" fill="#d8ccb2"/>
 <rect x="18" y="33" width="228" height="20" rx="3" fill="#1d5f80"/><text x="132" y="47" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff" font-family="Figtree,sans-serif">VIDRIOS Y ALUMINIOS ${esc(S.name.toUpperCase()).slice(0,22)}</text>
 <rect x="26" y="58" width="212" height="74" fill="#3a3f45"/><rect x="26" y="58" width="212" height="6" fill="#6b7178"/>
 ${sheets}<rect x="40" y="122" width="66" height="4" fill="#8b6b4a"/>
 <rect x="150" y="66" width="72" height="30" rx="2" fill="#8b6b4a"/>${tools}
 <rect x="104" y="106" width="88" height="5" rx="1" fill="#b08a5a"/><rect x="108" y="111" width="4" height="21" fill="#7a5b3c"/><rect x="184" y="111" width="4" height="21" fill="#7a5b3c"/><rect x="112" y="102" width="60" height="4" fill="#bfe6f7" opacity=".9"/>
 ${man(132,'#2a7fa8')}${(S.emp||[]).slice(0,5).map((e,i)=>man([92,206,114,184,226][i],ROLES[e.r].col,ROLES[e.r].mgr?'#2c3e50':'#f1c40f')).join('')}
 ${has('pickup')?`<g transform="translate(262,92)"><rect x="0" y="12" width="88" height="20" rx="4" fill="#c0392b"/><path d="M8 12 L18 0 H46 L52 12Z" fill="#c0392b"/><rect x="22" y="3" width="20" height="9" fill="#bfe6f7"/><circle cx="20" cy="33" r="7" fill="#222"/><circle cx="70" cy="33" r="7" fill="#222"/><rect x="56" y="6" width="30" height="6" fill="#9fd6ef" opacity=".7"/></g>`:`<rect x="268" y="96" width="4" height="36" fill="#7f8c8d"/><rect x="258" y="88" width="24" height="10" rx="2" fill="#16a085"/><text x="270" y="96" text-anchor="middle" font-size="6.5" fill="#fff" font-family="Figtree,sans-serif">BUS</text>`}
 ${has('ia')?`<rect x="196" y="98" width="26" height="8" rx="1.5" fill="#222"/><rect x="198" y="88" width="22" height="11" rx="1.5" fill="#1b2631" stroke="#5dade2"/><text x="209" y="97" text-anchor="middle" font-size="7">🤖</text>`:''}
 </svg>`}

// ---------- minijuegos ----------
// En pruebas automáticas, window.MG_AUTO = puntaje hace que se salten.
function mgOpen(title,desc,W,H,setup){let raf=0,last=0,api=null,ended=false;
 showModal({title,locked:true,html:`<p class="mut" style="margin:0 0 8px">${desc}</p><div class="mg"><canvas id="mgc"></canvas></div><div id="mgs" class="mgs"></div><div id="mgb"></div>`});
 const c=$('mgc'),dpr=window.devicePixelRatio||1,cw=c.clientWidth||300,ch=cw*H/W;c.width=cw*dpr;c.height=ch*dpr;c.style.height=ch+'px';const x=c.getContext('2d');x.setTransform(dpr*cw/W,0,0,dpr*cw/W,0,0);
 const pos=e=>{const r=c.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}};
 const M={x,W,H,status:t=>{const s=$('mgs');if(s)s.innerHTML=t},buttons:h=>{const b=$('mgb');b.innerHTML=h;return b},end:()=>{if(ended)return;ended=true;cancelAnimationFrame(raf);closeModal()}};
 api=setup(M);let down=false;
 c.addEventListener('pointerdown',e=>{e.preventDefault();down=true;try{c.setPointerCapture(e.pointerId)}catch(_){}api.down&&api.down(pos(e))});
 c.addEventListener('pointermove',e=>{if(api.move)api.move(pos(e),down)});
 const up=e=>{down=false;api.up&&api.up(pos(e))};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 const loop=t=>{const dt=last?Math.min(.05,(t-last)/1000):0;last=t;x.clearRect(0,0,W,H);api.draw(dt);if(!ended)raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);return M}
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function glassBg(g,x,y,w,h,col){const gr=g.createLinearGradient(x,y,x+w,y+h);gr.addColorStop(0,'#e9f7ff');gr.addColorStop(1,col||'#8fd3f4');g.fillStyle=gr;rr(g,x,y,w,h,8);g.fill();g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.moveTo(x+w*.2,y+h);g.lineTo(x+w*.45,y);g.lineTo(x+w*.55,y);g.lineTo(x+w*.3,y+h);g.fill()}
function mgCut(q,cb){if(window.MG_AUTO!=null)return cb(MG_AUTO);
 mgOpen('✂️ Rayar el vidrio',`Pieza <b>${q.w}×${q.h} cm</b>. Pon el dedo en el círculo y desliza hasta la bandera sin salirte de la línea.${has('mesa')?' La escuadra guía tu corte.':''}`,320,200,M=>{
  const tol=has('aceite')?2:1,guided=has('mesa'),a=rnd(-.2,.2),x1=34,x2=286,cy=rnd(82,118),y1=cy-Math.tan(a)*126,y2=cy+Math.tan(a)*126,L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L;
  window.__cutLine={x1,y1,x2,y2};let drawing=false,pts=[],done=false,res=null,tt=0;const pr=p=>({t:((p.x-x1)*ux+(p.y-y1)*uy)/L,d:Math.abs((p.x-x1)*uy-(p.y-y1)*ux)});
  const finish=ok=>{done=true;const ds=pts.map(p=>pr(p).d),avg=ds.reduce((s,v)=>s+v,0)/Math.max(1,ds.length),mx=Math.max(0,...ds);let sc=ok?clamp(100-avg*6/tol-mx*.9/tol,0,100):0;if(ok&&guided)sc=Math.max(sc,92);res=Math.round(sc);(res>=45?SFX.ok:SFX.bad)();
   M.status(res>=45?`<b class="pos">✅ Corte ${res>=85?'perfecto':'bueno'}</b> · calidad ${res}`:`<b class="neg">💥 ¡Se quebró!</b> ${ok?'El trazo se desvió mucho.':'Levantaste el dedo antes de terminar.'}`);setTimeout(()=>{M.end();cb(res)},900)};
  M.status('Empieza en el círculo blanco ⚪');
  return{draw(dt){tt+=dt;const g=M.x;g.fillStyle='#5b4a3a';g.fillRect(0,0,320,200);glassBg(g,14,16,292,168,GL[cut?cut.g:'claro4']?.col);
    g.setLineDash([7,6]);g.strokeStyle='rgba(20,60,90,.6)';g.lineWidth=2;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.setLineDash([]);
    g.fillStyle='#fff';g.beginPath();g.arc(x1,y1,11+Math.sin(tt*5)*2,0,7);g.fill();g.strokeStyle='#2a7fa8';g.lineWidth=2;g.stroke();
    g.font='18px sans-serif';g.fillText('🏁',x2-6,y2-8);
    if(pts.length>1){g.strokeStyle=done&&res<45?'#e74c3c':'#ffffff';g.lineWidth=3;g.shadowColor='#fff';g.shadowBlur=8;g.beginPath();g.moveTo(pts[0].x,pts[0].y);for(const p of pts)g.lineTo(p.x,p.y);g.stroke();g.shadowBlur=0;
     const l=pts[pts.length-1];if(!done){g.font='22px sans-serif';g.fillText('🖊️',l.x-4,l.y-4)}}
    if(done&&res<45){g.strokeStyle='rgba(80,80,80,.8)';g.lineWidth=1.2;const l=pts[pts.length-1]||{x:160,y:100};for(let i=0;i<7;i++){g.beginPath();g.moveTo(l.x,l.y);g.lineTo(l.x+Math.cos(i)*60,l.y+Math.sin(i*1.7)*50);g.stroke()}}},
   down(p){if(done)return;if(Math.hypot(p.x-x1,p.y-y1)<32){drawing=true;pts=[{x:x1,y:y1}]}else M.status('Empieza en el círculo blanco ⚪')},
   move(p,d){if(!drawing||done||!d)return;let q=p;if(guided){const t=clamp(pr(p).t,0,1);q={x:x1+ux*L*t,y:y1+uy*L*t}}pts.push(q);if(pr(q).t>=.97)finish(true)},
   up(){if(drawing&&!done)finish(false)}}})}
function mgPolish(cb){if(window.MG_AUTO!=null)return cb(MG_AUTO);
 mgOpen('✨ Pulir cantos',`Frota con el dedo sobre las 4 orillas del vidrio hasta que brillen. ${has('angular')?'La pulidora de diamante va el doble de rápido.':'Con piedra de pulir hay que frotar bastante.'}`,320,220,M=>{
  const r={x:46,y:46,w:228,h:128},prog=[0,0,0,0],rate=(has('angular')?2:1)/520;let T=10,last=null,done=false,sp=[];
  const near=p=>{const d=[Math.abs(p.y-r.y)+(p.x<r.x-10||p.x>r.x+r.w+10?99:0),Math.abs(p.x-(r.x+r.w))+(p.y<r.y-10||p.y>r.y+r.h+10?99:0),Math.abs(p.y-(r.y+r.h))+(p.x<r.x-10||p.x>r.x+r.w+10?99:0),Math.abs(p.x-r.x)+(p.y<r.y-10||p.y>r.y+r.h+10?99:0)];let i=0;for(let k=1;k<4;k++)if(d[k]<d[i])i=k;return[i,d[i]]};
  const finish=()=>{done=true;const sc=Math.round(prog.reduce((a,v)=>a+Math.min(1,v),0)/4*100);(sc>=70?SFX.ok:SFX.soft)();M.status(`Cantos pulidos: <b>${sc}%</b>`);setTimeout(()=>{M.end();cb(sc)},700)};
  return{draw(dt){const g=M.x;if(!done){T-=dt;if(T<=0||prog.every(v=>v>=1))finish()}g.fillStyle='#4a3b2e';g.fillRect(0,0,320,220);glassBg(g,r.x,r.y,r.w,r.h,'#9fd6ef');
    const E=[[r.x,r.y,r.x+r.w,r.y],[r.x+r.w,r.y,r.x+r.w,r.y+r.h],[r.x,r.y+r.h,r.x+r.w,r.y+r.h],[r.x,r.y,r.x,r.y+r.h]];
    E.forEach((e,i)=>{const v=Math.min(1,prog[i]);g.lineWidth=9;g.strokeStyle=`rgb(${Math.round(130+125*v)},${Math.round(130+125*v)},${Math.round(135+120*v)})`;if(v>=1){g.shadowColor='#bff';g.shadowBlur=12}g.beginPath();g.moveTo(e[0],e[1]);g.lineTo(e[2],e[3]);g.stroke();g.shadowBlur=0});
    sp=sp.filter(s=>(s.l-=dt)>0);for(const s of sp){g.fillStyle=`rgba(255,255,255,${s.l*2})`;g.fillRect(s.x,s.y,2,2)}
    g.fillStyle='rgba(0,0,0,.35)';g.fillRect(10,10,300,8);g.fillStyle=T>3?'#4fd39a':'#ff8a6b';g.fillRect(10,10,300*Math.max(0,T)/10,8);
    g.fillStyle='#fff';g.font='bold 12px Figtree,sans-serif';g.fillText(`${Math.round(prog.reduce((a,v)=>a+Math.min(1,v),0)/4*100)}%`,272,206)},
   down(p){last=p},up(){last=null},
   move(p,d){if(!d||done){last=null;return}if(last){const dd=Math.hypot(p.x-last.x,p.y-last.y);const[i,dist]=near(p);if(dist<26){prog[i]=Math.min(1.1,prog[i]+dd*rate);if(Math.random()<.5)sp.push({x:p.x+rnd(-6,6),y:p.y+rnd(-6,6),l:.4})}}last=p}}})}
function mgDrill(n,cb){if(window.MG_AUTO!=null)return cb(MG_AUTO,false);
 mgOpen('🔩 Perforar',`Mantén presionado para taladrar. La presión debe quedar en la zona <b>verde</b>; si llega a <b class="neg">rojo</b>, suelta o el vidrio se raja. ${n} agujero${n>1?'s':''}.`,320,220,M=>{
  const holes=Array.from({length:n},(_,i)=>({x:70+i*(180/Math.max(1,n-1||1)),y:i%2?140:90}));if(n===1)holes[0]={x:160,y:110};
  let p=0,hold=false,i=0,prog=0,red=0,redT=0,T=4+n*3.5,done=false,tt=0;
  const finish=(sc,cr)=>{done=true;(cr?SFX.bad:SFX.ok)();M.status(cr?'<b class="neg">💥 ¡Se rajó el vidrio!</b>':`Perforado · calidad <b>${sc}</b>`);setTimeout(()=>{M.end();cb(sc,cr)},800)};
  return{draw(dt){tt+=dt;const g=M.x;if(!done){T-=dt;p=clamp(p+(hold?.85:-1.2)*dt,0,1);if(p>=.38&&p<=.68)prog+=.55*dt;if(p>.85){red+=dt;redT+=dt}else red=Math.max(0,red-dt);
     if(red>.4)finish(0,true);else if(prog>=1){i++;prog=0;SFX.tick();if(i>=n)finish(Math.round(clamp(100-redT*70,50,100)),false)}else if(T<=0)finish(Math.round(30+40*i/n),false)}
    g.fillStyle='#4a3b2e';g.fillRect(0,0,320,220);glassBg(g,24,30,232,160,'#c9d6df');
    holes.forEach((h,k)=>{g.beginPath();g.arc(h.x,h.y,9,0,7);g.fillStyle=k<i?'#2d3436':'rgba(0,0,0,.08)';g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.stroke();if(k===i&&!done){g.beginPath();g.arc(h.x,h.y,13,-Math.PI/2,-Math.PI/2+prog*Math.PI*2);g.strokeStyle='#2fbf7f';g.lineWidth=4;g.stroke()}});
    if(i<n&&!done){const h=holes[i],sh=hold?Math.sin(tt*60)*1.5:0;g.font='26px sans-serif';g.fillText('🔩',h.x-10+sh,h.y-12)}
    g.fillStyle='rgba(0,0,0,.4)';rr(g,272,30,28,160,6);g.fill();g.fillStyle='#e74c3c';g.fillRect(274,32,24,160*.15);g.fillStyle='#2fbf7f';g.fillRect(274,32+160*(1-.68),24,160*.3);
    g.fillStyle='#fff';g.fillRect(268,32+160*(1-p)-2,36,4);
    g.fillStyle='rgba(0,0,0,.35)';g.fillRect(24,12,232,8);g.fillStyle='#4fd39a';g.fillRect(24,12,232*Math.max(0,T)/(4+n*3.5),8)},
   down(){if(!done)hold=true},up(){hold=false}}})}
function mgSeal(cb){if(window.MG_AUTO!=null)return cb(MG_AUTO);
 mgOpen('🛠️ Instalar y sellar',`Pasa el dedo por todo el marco para aplicar el silicón. Que no queden huecos.`,320,220,M=>{
  const r={x:50,y:34,w:220,h:150},N=60,cov=new Array(N).fill(false),per=2*(r.w+r.h);let T=9,done=false,lastI=-1;
  const ptAt=k=>{let d=k/N*per;if(d<r.w)return{x:r.x+d,y:r.y};d-=r.w;if(d<r.h)return{x:r.x+r.w,y:r.y+d};d-=r.h;if(d<r.w)return{x:r.x+r.w-d,y:r.y+r.h};d-=r.w;return{x:r.x,y:r.y+r.h-d}};
  const near=p=>{let bi=-1,bd=1e9;for(let k=0;k<N;k++){const q=ptAt(k+.5),d=Math.hypot(q.x-p.x,q.y-p.y);if(d<bd){bd=d;bi=k}}return[bi,bd]};
  const finish=()=>{done=true;const sc=Math.round(cov.filter(Boolean).length/N*100);(sc>=80?SFX.ok:SFX.soft)();M.status(`Sellado: <b>${sc}%</b> del marco`);setTimeout(()=>{M.end();cb(sc)},700)};
  return{draw(dt){const g=M.x;if(!done){T-=dt;if(T<=0||cov.every(Boolean))finish()}g.fillStyle='#e8d7b8';g.fillRect(0,0,320,220);g.strokeStyle='#d8c49f';for(let y=10;y<220;y+=26){g.beginPath();g.moveTo(0,y);g.lineTo(320,y);g.stroke()}
    g.fillStyle='#a7d8f5';g.fillRect(r.x,r.y,r.w,r.h);glassBg(g,r.x+6,r.y+6,r.w-12,r.h-12,'#8fd3f4');g.strokeStyle='#9aa3aa';g.lineWidth=8;g.strokeRect(r.x,r.y,r.w,r.h);
    g.lineCap='round';g.strokeStyle='#ffffff';g.lineWidth=6;for(let k=0;k<N;k++)if(cov[k]){const a=ptAt(k),b=ptAt(k+1);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}g.lineCap='butt';
    g.fillStyle='rgba(0,0,0,.35)';g.fillRect(10,10,300,8);g.fillStyle='#4fd39a';g.fillRect(10,10,300*Math.max(0,T)/9,8);g.fillStyle='#2b3a42';g.font='bold 12px Figtree,sans-serif';g.fillText(`${Math.round(cov.filter(Boolean).length/N*100)}%`,276,210)},
   down(p){const[i,d]=near(p);lastI=d<20?i:-1;if(lastI>=0)cov[i]=true},up(){lastI=-1},
   move(p,d){if(!d||done)return;const[i,dd]=near(p);if(dd<20){if(lastI>=0&&Math.abs(i-lastI)<6){const a=Math.min(i,lastI),b=Math.max(i,lastI);for(let k=a;k<=b;k++)cov[k]=true}cov[i]=true;lastI=i}else lastI=-1}}})}
function mgMeasure(T0,label,cb){if(window.MG_AUTO!=null)return cb(MG_AUTO>=80?T0:T0+2);
 const M=mgOpen(`📏 Medir ${label}`,`Arrastra la cinta para que el <b>gancho</b> quede justo en la orilla del hueco (lupa de cerca) y anota la medida.`,320,170,M=>{
  const k=13;let cur=T0+(Math.random()<.5?-1:1)*rnd(6,16),last=null;M.get=()=>Math.round(cur);M.nudge=d=>{cur=clamp(cur+d,10,500)};
  return{draw(){const g=M.x,tip=160,ex=tip+(T0-cur)*k;g.fillStyle='#1f2d38';g.fillRect(0,0,320,170);
    g.fillStyle='#d9c6a2';g.fillRect(Math.max(0,ex),0,320-Math.max(0,ex),170);g.strokeStyle='#c4ae86';for(let y=0;y<170;y+=18){g.beginPath();g.moveTo(ex,y);g.lineTo(320,y);g.stroke()}g.fillStyle='#9d8a66';g.fillRect(ex-1,0,3,170);
    g.fillStyle='#f2c94c';g.fillRect(0,64,tip,30);g.strokeStyle='#5a4500';g.fillStyle='#3a2c00';g.font='bold 10px Figtree,sans-serif';g.textAlign='center';
    for(let v=Math.floor(cur);v>cur-tip/k-1;v--){const x=tip-(cur-v)*k;if(x<0)break;const big=v%5===0;g.beginPath();g.moveTo(x,64);g.lineTo(x,64+(big?14:7));g.stroke();if(big)g.fillText(v,x,90)}
    g.textAlign='left';g.fillStyle='#9aa3aa';g.fillRect(tip,58,5,42);g.fillStyle='#fff';g.font='bold 13px Figtree,sans-serif';g.fillText('🔍 lupa',8,20);
    g.font='bold 22px Figtree,sans-serif';g.fillText(`${Math.round(cur)} cm`,8,150);if(ex<0||ex>320){g.font='bold 13px Figtree,sans-serif';g.fillStyle='#ffd166';g.fillText(ex<0?'◀ la orilla quedó atrás: recoge la cinta':'la orilla está más adelante: estira ▶',ex<0?110:90,40)}},
   down(p){last=p},up(){last=null},move(p,d){if(!d||!last)return;cur=clamp(cur+(p.x-last.x)/k,10,500);last=p}}});
 const b=M.buttons(`<div class="btns"><button class="sec" data-n="-1">◀ 1 cm</button><button class="sec" data-n="1">1 cm ▶</button></div><div class="btns"><button id="mgok" style="min-height:52px">📌 Anotar medida</button></div>`);
 b.querySelectorAll('[data-n]').forEach(x=>x.onclick=()=>{M.nudge(+x.dataset.n);SFX.tick()});b.querySelector('#mgok').onclick=()=>{const v=M.get();M.end();cb(v)}}
function mgSign(cb){if(window.MG_AUTO!=null)return cb('M10 30 L40 10 L60 32 L90 12');
 const M=mgOpen('✍️ Firma el contrato','Firma con el dedo en el recuadro.',320,140,M=>{const strokes=[];let curS=null;M.strokes=strokes;
  return{draw(){const g=M.x;g.fillStyle='#fbf8f1';g.fillRect(0,0,320,140);g.strokeStyle='#c9bfa8';g.beginPath();g.moveTo(20,110);g.lineTo(300,110);g.stroke();g.strokeStyle='#1a3a8a';g.lineWidth=2.4;g.lineCap='round';g.lineJoin='round';for(const s of strokes){g.beginPath();s.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke()}},
   down(p){curS=[p];strokes.push(curS)},up(){curS=null},move(p,d){if(d&&curS)curS.push(p)}}});
 const b=M.buttons(`<div class="btns"><button class="sec" id="sgc">Borrar</button><button id="sgo">✍️ Firmar</button></div>`);
 b.querySelector('#sgc').onclick=()=>{M.strokes.length=0};
 b.querySelector('#sgo').onclick=()=>{let len=0;for(const s of M.strokes)for(let i=1;i<s.length;i++)len+=Math.hypot(s[i].x-s[i-1].x,s[i].y-s[i-1].y);if(len<60)return toast('Firma un poco más grande.');
  const path=M.strokes.map(s=>s.map((p,i)=>`${i?'L':'M'}${(p.x/3.2).toFixed(1)} ${(p.y/3.5).toFixed(1)}`).join(' ')).join(' ');M.end();cb(path)}}

// ---------- pantallas ----------
function render(){const app=$('app');if(!S){app.innerHTML=startHTML();$('ft')&&$('ft').remove();return}
 const nreq=S.req.length,nof=S.cofs.length,hp=S.hrs/hrsMax()*100;
 let h=`<div class="hd"><button class="gear" onclick="settings()" aria-label="Ajustes">⚙️</button><div class="row"><small>Mes ${mon()} · ${DIAS[(S.day-1)%7]} ${dom()}/${DPM}</small><small>⭐ ${Math.round(S.rep)} reputación</small></div>
  ${shopSVG()}
  <div class="row" style="margin-top:8px;padding-right:0"><div class="big">${fmt(S.cash)}</div><small>Fin de mes: ${fmt(costsTot())} · ${DPM-dom()} días</small></div>
  <div class="stats"><div>⏱️ Horas hoy<b>${h1(S.hrs)}</b><div class="bar"><i style="width:${hp}%"></i></div></div><div>⭐ Reputación<b>${Math.round(S.rep)}</b><div class="bar"><i style="width:${S.rep}%"></i></div></div><div>🛠️ Trabajos<b>${S.ord.filter(o=>!o.cid).length}</b><small>${S.cons.filter(c=>c.st==='activo').length} contrato${S.cons.filter(c=>c.st==='activo').length===1?'':'s'}</small></div></div></div>
  <nav class="tabs">${[['ped',`📋 Pedidos${nreq?`<span class="badge">${nreq}</span>`:''}`],['con',`📜 Contratos${nof?`<span class="badge">${nof}</span>`:''}`],['tal','✂️ Taller'],['ia','🤖 IA'],['eq',`👥 Equipo${(S.emp||[]).length?` <small>${S.emp.length}</small>`:''}`],['bod','📦 Bodega'],['pre',`🏦 Préstamos${(S.loans||[]).length?`<span class="badge">${S.loans.length}</span>`:''}`],['his','📊 Historial']].map(([k,n])=>`<button class="${tab===k?'on':''}" onclick="go('${k}')">${n}</button>`).join('')}</nav>`;
 h+={ped:vPed,con:vCon,tal:vTal,bod:vBod,his:vHis,ia:vIA,pre:vPre,eq:vEq}[tab]();
 app.innerHTML=h;const bd=$('board');if(bd)bd.addEventListener('click',boardTap);
 if(!$('ft')){const f=document.createElement('div');f.className='ft';f.id='ft';document.body.appendChild(f)}
 $('ft').innerHTML=`<div class="in"><button onclick="closeDay()">Cerrar el día ▶</button></div>`;
 if(!S.tut){S.tut=1;save();help()}}
function go(t){tab=t;window.scrollTo(0,0);render()}
function dueChip(o){const d=o.due-S.day;return d<0?`<span class="chip warn">Atrasado ${-d} día${d<-1?'s':''}</span>`:d===0?'<span class="chip gold">Entrega hoy</span>':d===1?'<span class="chip gold">Entrega mañana</span>':`<span class="chip">Entrega en ${d} días</span>`}
const glName=g=>g==='templado'?'Templado 10 mm':GL[g].n;
function stepsHTML(o){const c=curStep(o);return `<div class="steps">${o.steps.map(s=>`<span class="st${s.done?' done':s===c?' cur':''}">${s.done?'✓':STEP[s.k][0]} ${STEP[s.k][1]}${s.q!=null?` <small>${s.q}</small>`:''}</span>`).join('<i>›</i>')}</div>`}
function stepButtons(o){const s=curStep(o);if(!s)return '';
 if(s.k==='cortar'){const ce=bestEmp('cortar',cutT());return `<button onclick="toTaller('${o.g}')">✂️ Ir a cortar (${o.pcs.filter(p=>!p.cut).length} pieza${o.pcs.filter(p=>!p.cut).length===1?'':'s'})</button>${ce?`<button class="sec" onclick="doStep(${o.id},'emp')">${ce.av} Encargar a ${ce.n.split(' ')[0]}</button>`:''}`}
 if(s.k==='fabrica'&&!o.fabNow)return `<button class="sec" disabled>🏭 Llega ${o.fab-S.day>0?`en ${o.fab-S.day} día${o.fab-S.day>1?'s':''}`:'mañana'}</button>`;
 const nd=stepNeed(o,s);if(nd.length)return `<button class="sec" disabled>🔒 Necesitas: ${nd.map(k=>TOOLS[k].n).join(', ')}</button>`;
 const hh=stepHours(o,s),emp=bestEmp(s.k,hh);
 const playable=['medir','pulir','taladrar','instalar'].includes(s.k)&&!(s.k==='pulir'&&has('canteadora'))&&!(s.k==='medir'&&has('laser'));
 return `${playable?`<button onclick="doStep(${o.id},'play')" ${S.hrs<hh?'disabled':''}>${STEP[s.k][0]} ${STEP[s.k][1]} yo (${h1(hh)})</button>`:''}<button class="${playable?'sec':''}" onclick="doStep(${o.id},'auto')" ${S.hrs<hh?'disabled':''}>⚡ ${playable?`Rápido (calidad ${autoQ()})`:`${STEP[s.k][1]} (${h1(hh)})`}</button>${emp?`<button class="sec" onclick="doStep(${o.id},'emp')">${emp.av} Encargar a ${emp.n.split(' ')[0]} ${'⭐'.repeat(emp.sk)}</button>`:''}`}
function vPed(){let h='';
 if(S.day<=2&&!S.ord.length)h+=`<div class="hint">💡 Empieza con trabajos sencillos (espejos, mesas, reposiciones). Con el anticipo compras vidrio. Cada trabajo tiene pasos: hazlos tú para mejor calidad, o “rápido” para ahorrar esfuerzo.</div>`;
 if(S.report&&S.report.length>1)h+=`<div class="card rep"><h3>📋 Lo que pasó mientras cerrabas</h3>${S.report.map(x=>/Reporte/.test(x)?`<h4>${x}</h4>`:`<p>${x}</p>`).join('')}</div>`;
 h+=`<div class="card"><h3>🔔 Clientes de hoy</h3>${S.req.length?(has('ia')?`<div class="btns"><button class="ai" onclick="iaQuoteAll()">🤖 Cotizar todo con IA</button></div>`:''):'<p class="mut">Ya atendiste a todos. Mañana llegan más.</p>'}`;
 for(const r of S.req){const q=quoteOpts(r);h+=`<div class="req"><div class="rq">${prodSVG(r,92)}<div><h3>${r.ic} ${r.n}</h3><div class="mut">${esc(r.cl)} · ${glName(r.g)}</div><div class="mut">${r.meas?`Hueco aprox. ${Math.round(r.W/10)*10}×${Math.round(r.H/10)*10} cm (hay que medir)`:`${r.truePcs.length>1?r.truePcs.length+' piezas de ':''}${r.truePcs[0].w}×${r.truePcs[0].h} cm`} · ${h1(hoursOf(r))}</div>
  <span class="chip">Entrega en ${r.days} día${r.days>1?'s':''}</span>${r.mult>1&&r.t==='urg'?'<span class="chip gold">Urgente</span>':''}</div></div>
  <div class="steps">${r.steps.map(s=>`<span class="st">${STEP[s.k][0]} ${STEP[s.k][1]}</span>`).join('<i>›</i>')}</div>
  ${has('ia')?`<div class="ia">${iaQuote(r)}</div>`:''}
  <div class="quote">${q.map(([l,p,pr],k)=>`<button class="${k===1?'':'sec'}" onclick="answer(${r.id},${k})"><small>${l}</small><b>${fmt(p)}</b><small>${Math.round(pr*100)}% acepta</small></button>`).join('')}</div>
  <div class="btns"><button class="sec" onclick="answer(${r.id},-1)" style="min-height:36px;font-size:13px">No me interesa</button></div></div>`}
 h+='</div>';const mine=S.ord.filter(o=>!o.cid).sort((a,b)=>a.due-b.due);
 h+=`<div class="card"><h3>🛠️ Trabajos en proceso</h3>${mine.length?'':'<p class="mut">No tienes trabajos. Acepta pedidos arriba.</p>'}`;
 for(const o of mine){const d=o.due-S.day;h+=`<div class="card ord${d<0?' late':d<=1?' today':''}" style="box-shadow:none;margin:10px 0"><div class="rq">${prodSVG(o,80)}<div><h3>${o.ic} ${o.n}</h3><div class="mut">${esc(o.cl)} · ${glName(o.g)} · cobras ${fmt(o.price-o.paid)} al entregar</div>${dueChip(o)}</div></div>
  ${stepsHTML(o)}${o.pcs.length?`<div class="pcs">${o.pcs.map(p=>`<span class="pc${p.cut?' cut':''}">${p.cut?'✅ ':''}${p.w}×${p.h}</span>`).join('')}</div>`:''}
  <div class="btns">${ready(o)?`<button class="gold" onclick="deliver(${o.id})">📦 Entregar y cobrar</button>`:stepButtons(o)}</div></div>`}
 if(S.ord.some(o=>o.cid))h+=`<div class="hint">📜 Tienes unidades de contratos en proceso: trabájalas en la pestaña <b>Contratos</b>.</div>`;
 return h+'</div>'}
function vCon(){let h='';const act=S.cons.filter(c=>c.st==='activo');
 for(const con of act){const units=S.ord.filter(o=>o.cid===con.id),rd=units.filter(ready),hv=con.monto*(1-con.ant-con.ret)/con.hit;
  const cnt={};for(const u of units){const s=curStep(u);const k=s?s.k:'listo';cnt[k]=(cnt[k]||0)+1}
  const next=units.filter(u=>{const s=curStep(u);return s&&s.k!=='cortar'&&s.k!=='fabrica'}).sort((a,b)=>a.unit-b.unit)[0];const cutN=units.reduce((a,u)=>a+(curStep(u)&&curStep(u).k==='cortar'?u.pcs.filter(p=>!p.cut).length:0),0);
  h+=`<div class="card con"><div class="rq">${prodSVG(units[0]||{t:con.t,g:'claro4',W:con.W,H:con.H},80)}<div><h3>${con.ic} ${esc(con.emp)}</h3><div class="mut">${con.n} · ${con.N} unidades · ${fmt(con.monto)}</div></div></div>
   <div class="kv"><span>Entregadas</span><b>${con.del}/${con.N}</b></div><div class="meter"><i style="width:${con.del/con.N*100}%"></i></div>
   ${con.hitos.map((ht,i)=>`<div class="kv"><span>Fase ${i+1}: ${ht.n} unidades · día ${(ht.due-1)%DPM+1} del mes ${Math.floor((ht.due-1)/DPM)+1}</span><b>${ht.paid?'<span class="pos">✅ pagada</span>':S.day>ht.due?`<span class="neg">atrasada ${S.day-ht.due} d</span>`:fmt(hv)}</b></div>`).join('')}
   <div class="steps">${Object.entries(cnt).map(([k,n])=>`<span class="st${k==='listo'?' done':''}">${k==='listo'?'✓ Listas':STEP[k][0]+' '+STEP[k][1]} <b>${n}</b></span>`).join('')}</div>
   <div class="btns">${rd.length?`<button class="gold" onclick="deliverUnits(${con.id})">📦 Entregar ${rd.length} unidad${rd.length>1?'es':''}</button>`:''}${cutN?`<button onclick="toTaller('${units.find(u=>curStep(u)&&curStep(u).k==='cortar').g}')">✂️ Cortar ${cutN} pieza${cutN>1?'s':''}</button>`:''}</div>
   ${next?`<p class="mut" style="margin:8px 0 0">Siguiente: unidad #${next.unit}</p><div class="btns">${stepButtons(next)}</div>`:''}
   <div class="btns"><button class="sec" onclick="showDoc(${con.id})">📄 Ver contrato firmado</button></div></div>`}
 h+=`<div class="card"><h3>📨 Ofertas de contrato</h3>${S.cofs.length?'':'<p class="mut">Ahora no hay ofertas. Llegan cada pocos días; con más reputación llegan contratos más grandes.</p>'}
  ${S.cofs.map(f=>{const mm=missing(f.need),rp=S.rep<CT[f.k].rep;return `<div class="req"><div class="rq"><div class="cic">${f.ic}</div><div><h3>${esc(f.emp)}</h3><div class="mut">${f.n}: ${f.N} unidades · ${fmt(f.monto)} · ${f.plazo} días</div>${f.bid?'<span class="chip gold">Licitación pública</span>':''}${mm.map(k=>`<span class="chip warn">🔒 ${TOOLS[k].n}</span>`).join('')}${rp?`<span class="chip warn">⭐ Reputación ${CT[f.k].rep}</span>`:''}<span class="chip">Vence en ${f.exp-S.day} día${f.exp-S.day===1?'':'s'}</span></div></div><div class="btns"><button onclick="openOffer(${f.id})">📄 Ver contrato</button></div></div>`}).join('')}</div>`;
 if(S.bids.length)h+=`<div class="card"><h3>🏛️ Licitaciones presentadas</h3>${S.bids.map(b=>`<div class="kv"><span>${esc(b.f.emp)} · NOG ${b.f.nog}</span><b>${fmt(b.v)} · resultados ${b.day<=S.day?'hoy':`en ${b.day-S.day} d`}</b></div>`).join('')}</div>`;
 const old=S.cons.filter(c=>c.st!=='activo');if(old.length)h+=`<div class="card"><h3>📁 Contratos anteriores</h3>${old.map(c=>`<div class="kv"><span>${c.ic} ${esc(c.emp)}</span><b>${{garantia:'🕒 esperando garantía',cerrado:'✅ cumplido',rescindido:'❌ rescindido'}[c.st]}</b></div>`).join('')}</div>`;
 return h}
function showDoc(id){const c=S.cons.find(x=>x.id===id);if(!c)return;showModal({title:'📄 Contrato firmado',html:contractDoc({...c.doc,sig:c.sig},true),buttons:[['Cerrar',null]]})}
function vTal(){let h='';
 if(!cut){const gs=Object.keys(GL);const g=cutSrc&&GL[cutSrc]?cutSrc:gs.find(k=>piecesFor(k).length)||'claro4';cutSrc=g;
  h+=`<div class="card"><h3>✂️ Mesa de corte</h3><p class="mut">Elige el vidrio y de dónde cortar. Puedes juntar piezas de varios trabajos (y de contratos) en la misma lámina.</p>
  <div class="seg">${gs.map(k=>{const n=piecesFor(k).length;return `<button class="${g===k?'on':''}" onclick="cutSrc='${k}';render()">${GL[k].n}${n?` · ${n}`:''}</button>`}).join('')}</div>
  <h4>Piezas por cortar en ${GL[g].n}</h4>${piecesFor(g).length?`<div class="pcs">${piecesFor(g).map(z=>`<span class="pc">${z.o.ic} ${z.p.w}×${z.p.h}</span>`).join('')}</div>`:'<p class="mut">No tienes piezas pendientes de este vidrio.</p>'}
  ${has('ia')||has('cnc')?`<div class="btns"><button class="ai" onclick="iaCutAll()">${has('cnc')?'🦾':'🤖'} Cortar todo lo pendiente</button></div>`:''}
  <h4>Material</h4><div class="srcs"><button ${S.stock[g]<1?'disabled':''} onclick="startCut('${g}','new')">🟦 Lámina nueva ${SW}×${SH} cm · tienes ${S.stock[g]}</button>
  ${S.ret.filter(r=>r.g===g).map(r=>`<button onclick="startCut('${g}','${r.id}')">🔹 Retazo ${r.w}×${r.h} cm</button>`).join('')}</div>
  ${S.stock[g]<1&&!S.ret.some(r=>r.g===g)?`<div class="hint">No tienes ${GL[g].n}. Cómpralo en <b>Bodega</b>.</div>`:''}</div>`;return h}
 const pcs=piecesFor(cut.g),need=cut.placed.length*cutT();
 h+=`<div class="card"><h3>${cut.src==='new'?'Lámina nueva':'Retazo'} · ${GL[cut.g].n} · ${cut.W}×${cut.H} cm</h3><p class="mut">Toca una pieza abajo y luego toca el vidrio donde la quieres. Toca una pieza puesta para quitarla.</p>
  <svg id="board" class="board" viewBox="0 0 ${cut.W} ${cut.H}" style="aspect-ratio:${cut.W}/${cut.H}">
  <rect x="0" y="0" width="${cut.W}" height="${cut.H}" fill="${GL[cut.g].col}" fill-opacity=".22" stroke="${GL[cut.g].col}" stroke-width="1.5"/>
  ${Array.from({length:Math.floor(cut.W/U)-1},(_,i)=>`<line x1="${(i+1)*U}" y1="0" x2="${(i+1)*U}" y2="${cut.H}" stroke="currentColor" stroke-opacity=".12" stroke-width=".4"/>`).join('')}
  ${Array.from({length:Math.floor(cut.H/U)-1},(_,i)=>`<line x1="0" y1="${(i+1)*U}" x2="${cut.W}" y2="${(i+1)*U}" stroke="currentColor" stroke-opacity=".12" stroke-width=".4"/>`).join('')}
  ${cut.placed.map(q=>{const o=S.ord.find(z=>z.id===q.oid);return `<g><rect x="${q.x+.6}" y="${q.y+.6}" width="${q.w-1.2}" height="${q.h-1.2}" rx="1.5" fill="${GL[cut.g].col}" fill-opacity=".9" stroke="#0b3a52" stroke-width="1"/><text x="${q.x+q.w/2}" y="${q.y+q.h/2}" text-anchor="middle" dominant-baseline="middle" font-size="${Math.min(11,q.w/5,q.h/2.2)}" font-weight="700" fill="#0b2a3a">${o?o.ic:''} ${q.w}×${q.h}</text></g>`}).join('')}
  </svg>
  <h4>Piezas de ${GL[cut.g].n}</h4><div class="palette">${pcs.map(z=>{const on=sel&&sel.oid===z.o.id&&sel.i===z.i;return isPlaced(z.o.id,z.i)?'':`<button class="${on?'on':''}" onclick="sel={oid:${z.o.id},i:${z.i},rot:${on&&sel.rot}};render()">${z.o.ic} ${on&&sel.rot?`${z.p.h}×${z.p.w}`:`${z.p.w}×${z.p.h}`}</button>`}).join('')||'<span class="mut">Ya pusiste todas las piezas.</span>'}</div>
  <div class="btns"><button class="sec" ${sel?'':'disabled'} onclick="sel.rot=!sel.rot;render()">↻ Girar</button><button class="sec" onclick="cut.placed=[];nextSel();render()">Quitar todo</button><button class="sec" onclick="cut=null;render()">Cambiar vidrio</button></div>
  <div class="btns"><button class="${has('ia')?'ai':'sec'}" onclick="${has('ia')?'iaNest()':"toast('Necesitas el Asistente IA (Bodega)')"}">🤖 Acomodar con IA</button>${bestEmp('cortar',need||cutT())&&cut.placed.length?`<button class="sec" onclick="doCut('emp')">${bestEmp('cortar',need||cutT()).av} Que lo corte ${bestEmp('cortar',need||cutT()).n.split(' ')[0]}</button>`:''}</div>
  <div class="btns"><button onclick="doCut('play')" ${cut.placed.length?'':'disabled'} style="min-height:54px;font-size:16px">✂️ Cortar yo (${h1(need)})</button><button class="sec" onclick="doCut('auto')" ${cut.placed.length?'':'disabled'}>⚡ Rápido</button></div></div>`;
 return h}
function vBod(){const costs=monthCosts();let h=`<div class="card"><h3>🟦 Láminas de vidrio (${SW}×${SH} cm)</h3>`;
 for(const[g,G]of Object.entries(GL)){const c=Math.round(G.c*pf()),nr=S.ret.filter(r=>r.g===g).length;h+=`<div class="tool"><span class="ti" style="color:${G.col}">▰</span><div><b>${G.n}</b><div class="mut">${fmt(c)} c/u · tienes ${S.stock[g]}${nr?` y ${nr} retazo${nr>1?'s':''}`:''}</div></div><button class="sec" onclick="buy('${g}',1)">+1</button><button class="sec" onclick="buy('${g}',3)">+3</button></div>`}
 h+=`<p class="mut">El templado se manda a hacer a la fábrica después de medir (3 días).</p></div>`;
 h+=`<div class="card"><h3>🧰 Herramientas</h3><p class="mut">Ya tienes: cortavidrio de rodaja, cinta métrica, piedra de pulir y pistola de silicón.</p>${Object.entries(TOOLS).map(([k,t])=>`<div class="tool"><span class="ti">${t.ic}</span><div><b>${t.n}</b><div class="mut">${t.d}</div></div>${has(k)?'<span class="chip ok">Tienes</span>':`<button onclick="buyTool('${k}')">${t.c?fmt(t.c):`${fmt(t.mes)}/mes`}</button>`}</div>`).join('')}</div>`;
 h+=`<div class="hint">👥 Para contratar gente ve a la pestaña <b>Equipo</b>.</div>`;
 h+=`<div class="card"><h3>📅 Este mes</h3><div class="kv"><span>Día</span><b>${dom()} de ${DPM}</b></div>${costs.map(c=>`<div class="kv"><span>${c[0]}</span><b>${fmt(c[1])}</b></div>`).join('')}<div class="kv"><span><b>A pagar el día ${DPM}</b></span><b>${fmt(costsTot())}</b></div><div class="kv"><span>Entró / salió en el mes</span><b>${fmt(S.ms.in)} / ${fmt(S.ms.out)}</b></div><p class="mut">Si el último día no te alcanza para pagar, la vidriería cierra. Cada mes la renta sube ${Math.round((RENTG-1)*100)}%.</p></div>`;
 return h}
function vIA(){if(!has('ia'))return `<div class="card iacard"><h3>🤖 Asistente IA</h3><p>Un asistente que trabaja contigo como lo haría una IA de verdad, con los números reales de tu taller:</p>
  <ul class="mut"><li><b>Acomoda tus cortes</b> en la lámina para desperdiciar menos.</li><li><b>Te aconseja al cotizar</b>: cuánto ganas por hora y si te alcanza el tiempo.</li><li><b>Revisa contratos</b>: riesgos, ganancia y qué negociar.</li><li><b>Organiza tu día</b>: pone a tu equipo a trabajar en lo más urgente.</li><li><b>Responde tus preguntas</b>: renta, herramientas, retazos, cómo vas.</li></ul>
  <div class="btns"><button class="ai" onclick="buyTool('ia')">Suscribirme · ${fmt(TOOLS.ia.mes)}/mes</button></div><p class="mut">Se cobra al final de cada mes, como cualquier suscripción.</p></div>`;
 if(!chat.length)chat=[{ai:1,t:'¡Hola! Soy tu asistente. Pregúntame lo que quieras sobre tu taller.'}];
 return `<div class="card"><h3>🤖 Asistente IA</h3><div class="chat">${chat.map(m=>`<div class="msg ${m.ai?'ai':'me'}">${m.t==='…'?'<span class="typing"><i></i><i></i><i></i></span>':m.t}</div>`).join('')}<div id="chatend"></div></div>
  ${(()=>{const f=forecast(),mx=Math.max(S.cash,f.por,f.c,1);return `<div class="fc"><h4>📈 Proyección al fin de mes (${f.days} d)</h4>${[['Efectivo hoy',S.cash,'#2a7fa8'],['Por cobrar',f.por,'#2fbf7f'],['A pagar',f.c,'#e8775f']].map(([l,v,c])=>`<div class="fb"><span>${l}</span><i style="width:${Math.max(2,v/mx*100)}%;background:${c}"></i><b>${fmt(v)}</b></div>`).join('')}<div class="kv"><span><b>Te quedaría</b></span><b class="${f.proj>=0?'pos':'neg'}">${fmt(f.proj)}</b></div></div>`})()}
  <div class="qs">${IAQ.map(([k,t])=>`<button class="sec" onclick="iaSay('${k}')">${t}</button>`).join('')}</div>
  <div class="btns"><button class="ai" onclick="iaPlan()">🗓️ Organiza mi día con el equipo</button></div>
  <button class="tog${S.brief!==false?' on':''}" onclick="S.brief=S.brief===false;save();render()"><span>☀️ Resumen cada mañana</span><i></i></button>
  <div class="ask"><input id="iaq" placeholder="Escribe tu pregunta…" onkeydown="if(event.key==='Enter')iaAsk()"><button onclick="iaAsk()">➤</button></div></div>`}
function vPre(){const ls=S.loans||[],cu=ls.reduce((a,l)=>a+l.cuota,0);let h='';
 if(ls.length)h+=`<div class="card"><h3>📋 Tus préstamos</h3>${ls.map(l=>{const L=LENDERS[l.k];return `<div class="req"><div class="rq"><div class="cic">${L.ic}</div><div><h3>${L.n}</h3><div class="mut">Prestaron ${fmt(l.P)} · ${l.n} cuotas de ${fmt(l.cuota)}</div></div></div>
  <div class="kv"><span>Saldo por pagar</span><b class="neg">${fmt(l.bal)}</b></div><div class="kv"><span>Cuotas que faltan</span><b>${l.left} de ${l.n}</b></div>${l.start>=mon()?'<span class="chip gold">La primera cuota se cobra el próximo mes</span>':''}<div class="meter"><i style="width:${(1-l.bal/l.P)*100}%"></i></div>
  <div class="btns"><button class="sec" onclick="payOff(${l.id})">Pagar todo (${fmt(l.bal)})</button></div></div>`}).join('')}<div class="kv"><span><b>Cuotas al mes</b></span><b>${fmt(cu)}</b></div></div>`;
 h+=`<div class="card"><h3>🏦 Pedir prestado</h3><p class="mut">Las cuotas se pagan el último día de cada mes junto con la renta. Si ese día no te alcanza, la vidriería cierra. Tus ingresos de los últimos meses: <b>${avgIn()?fmt(avgIn())+' al mes':'todavía sin historial'}</b>.</p>
  ${Object.entries(LENDERS).map(([k,L])=>{const ok=L.req();return `<div class="req"><div class="rq"><div class="cic">${L.ic}</div><div><h3>${L.n}</h3><div class="mut">${k==='presta'?'10% de interés al mes':`${Math.round(L.tasa*100)}% de interés al año`} · plazos de ${L.plazos.join(', ')} meses · hasta ${fmt(L.max())}</div>
  <span class="chip ${ok?'ok':'warn'}">${ok?'✓':'🔒'} ${L.reqTxt}</span></div></div><div class="btns"><button class="${k==='presta'?'warn':''}" ${ok?'':'disabled'} onclick="loanForm('${k}')">Solicitar</button></div></div>`}).join('')}</div>`;
 if(has('ia'))h+=`<div class="ia">${iaAnswer('prest')}</div>`;
 return h}
function loanForm(k){const L=LENDERS[k],st={P:Math.min(L.max(),Math.max(1000,Math.round(L.max()/2/500)*500)),n:L.plazos[Math.min(1,L.plazos.length-1)]};
 showModal({title:`${L.ic} ${L.n}`,html:()=>{const r=mRate(k),c=cuotaOf(st.P,r,st.n),tot=c*st.n,err=loanCheck(k,st.P,st.n);return `<label class="mut">¿Cuánto necesitas? (máx. ${fmt(L.max())})</label><input id="lnP" type="number" inputmode="numeric" value="${st.P}" min="500" step="500">
  <div class="seg" style="margin-top:6px">${[.25,.5,1].map(f=>`<button class="sec" data-lp="${Math.round(L.max()*f/500)*500}">${f===1?'Todo':f*100+'%'}</button>`).join('')}</div>
  <h4>Plazo</h4><div class="seg">${L.plazos.map(n=>`<button class="${st.n===n?'on':''}" data-ln="${n}">${n} meses</button>`).join('')}</div>
  <div class="kv" style="margin-top:10px"><span>Cuota mensual</span><b>${fmt(c)}</b></div><div class="kv"><span>Pagas en total</span><b>${fmt(tot)}</b></div><div class="kv"><span>Intereses</span><b class="neg">${fmt(tot-st.P)}</b></div>
  ${err?`<div class="hint">${err}</div>`:`<p class="mut">Te depositan hoy. La primera cuota se cobra al final del próximo mes.</p>`}`},
  buttons:[['✍️ Firmar pagaré',()=>{const e=loanCheck(k,st.P,st.n);if(e)return toast(e);mgSign(sig=>takeLoan(k,st.P,st.n,sig))},'gold'],['Cancelar',null]],
  onDraw:el=>{const inp=el.querySelector('#lnP');inp.onchange=()=>{st.P=clamp(Math.round((+inp.value||0)/100)*100,500,L.max());drawModal()};el.querySelectorAll('[data-lp]').forEach(b=>b.onclick=()=>{st.P=Math.max(500,+b.dataset.lp);drawModal()});el.querySelectorAll('[data-ln]').forEach(b=>b.onclick=()=>{st.n=+b.dataset.ln;drawModal()});const g=el.querySelector('.gold');if(g&&loanCheck(k,st.P,st.n))g.disabled=true}})}
function vEq(){const team=(S.emp||[]).slice().sort((a,b)=>Object.keys(DEPS).indexOf(ROLES[a.r].dep)-Object.keys(DEPS).indexOf(ROLES[b.r].dep));const ger=team.find(e=>e.r==='gerT');
 let h=`<div class="card"><h3>🏢 Organigrama</h3><div class="org"><div class="node boss">👑<div><b>Jefe</b><small>Tú · ${esc(S.name)}</small></div></div><i class="ln"></i>
  <div class="node ${ger?'':'vac'}">🧑‍💼<div><b>Gerente general</b><small>${ger?esc(ger.n):'Vacante'}</small></div></div><i class="ln"></i><div class="deps">
  ${Object.entries(DEPS).filter(([k])=>k!=='ger').map(([k,[ic,n,d]])=>{const m=team.filter(e=>ROLES[e.r].dep===k),fr=m.filter(e=>ROLES[e.r].does.length).reduce((a,e)=>a+Math.max(0,e.hrs),0);
   return `<div class="dep ${m.length?'':'vac'}"><div class="dh2">${ic} <b>${n}</b></div><div class="avs">${m.length?m.map(e=>`<span class="av sm" style="background:${ROLES[e.r].col}" title="${esc(e.n)}">${e.av}</span>`).join(''):'<small>Vacante</small>'}</div><small>${m.length?(m.some(e=>ROLES[e.r].does.length)?`${h1(fr)} libres hoy`:d):d}</small></div>`}).join('')}</div></div>
  <p class="mut" style="margin:10px 0 0">${team.length}/${MAXEMP} personas. ${!ger&&teamWorkers().length?'Sin gerente general, cada quien trabaja solo en lo que le encargas.':''}</p></div>`;
 if(hasRole('mkt'))h+=`<div class="card"><h3>📣 Marketing</h3><p class="mut">Una campaña en Facebook e Instagram trae +3 clientes al día durante 7 días.</p><div class="btns"><button onclick="campaign()" ${(S.camp||0)>S.day?'disabled':''}>${(S.camp||0)>S.day?`Campaña activa (${S.camp-S.day} días)`:`📣 Lanzar campaña · ${fmt(800)}`}</button></div></div>`;
 h+=`<div class="card"><h3>👥 Tu equipo</h3>${team.length?'':'<p class="mut">Trabajas solo. Contrata gente para que el taller avance aunque tú no estés en todo.</p>'}`;
 for(const e of team){const R=ROLES[e.r];h+=`<div class="emp"><div class="av" style="background:${R.col}">${e.av}</div><div><b>${esc(e.n)}</b><div class="mut">${R.ic} ${R.n} · ${'⭐'.repeat(e.sk)}${'☆'.repeat(5-e.sk)} · ${fmt(e.sal)}/mes</div>
  ${R.does.length?`<div class="meter" title="horas"><i style="width:${Math.max(0,e.hrs)/8*100}%"></i></div><small class="mut">${h1(Math.max(0,e.hrs))} libres hoy · experiencia ${e.xp||0}/${15*e.sk}${e.sk>=5?' (máximo)':''}</small>`:`<small class="mut">${R.d}</small>`}</div><button class="sec" onclick="fireEmp(${e.id})">Despedir</button></div>`}
 h+=`</div>`;
 if(hasRole('gerT')||teamWorkers().length)h+=`<div class="card"><h3>🧑‍💼 Trabajo del equipo</h3><p class="mut">${hasRole('gerT')?'Tu gerente general reparte el trabajo al cerrar el día. También puedes ponerlos a trabajar ahora.':'Sin gerente, tu equipo solo trabaja en lo que le encargas. Con un gerente general se organizan solos.'}</p><div class="btns"><button onclick="BATCH=true;const r=teamWork(${hasRole('gerT')});BATCH=false;save();render();toast(r.length?r.join(' · '):'Tu equipo no tiene nada que hacer ahora (o sin horas).')">👷 Repartir trabajo ahora</button></div></div>`;
 if(hasRole('gerC')||hasRole('vend'))h+=`<div class="card"><h3>🤝 Política de precios</h3><p class="mut">Cómo cotiza tu equipo de ventas cada mañana.</p><div class="seg">${[['auto','🤖 Inteligente'],['bajo','Bajo'],['justo','Justo'],['alto','Alto']].map(([k,n])=>`<button class="${S.pol===k?'on':''}" onclick="S.pol='${k}';save();render()">${n}</button>`).join('')}</div></div>`;
 h+=`<div class="card"><h3>📨 Candidatos</h3><p class="mut">Llegan nuevos cada semana (próximos en ${Math.max(0,7-(S.day-(S.candDay||0)))} días). Contratar no cuesta; pagas el sueldo a fin de mes.</p>`;
 for(const c of S.cands||[]){const R=ROLES[c.r];h+=`<div class="emp cv"><div class="av" style="background:${R.col}">${c.av}</div><div><b>${esc(c.n)}</b><div class="mut">${R.ic} ${R.n} · ${'⭐'.repeat(c.sk)}${'☆'.repeat(5-c.sk)} · pide ${fmt(c.sal)}/mes</div><small class="mut">${R.d}${R.does.length?` Calidad ≈${Math.round(R.q[0]+(R.q[1]-R.q[0])*(c.sk-1)/4)}.`:''} “${c.fr}”</small></div><button onclick="hireEmp(${c.id})">Contratar</button></div>`}
 if(has('ia'))h+=`<div class="ia">🤖 ${iaTeamAnswer()}</div>`;
 return h+'</div>'}
function vHis(){const q=S.tot.qn?Math.round(S.tot.q/S.tot.qn):0;return `<div class="card"><h3>📊 Tus números</h3><div class="kv"><span>Total cobrado</span><b>${fmt(S.tot.gan)}</b></div><div class="kv"><span>Trabajos entregados</span><b>${S.tot.done} (${S.tot.late} tarde)</b></div><div class="kv"><span>Calidad promedio</span><b>${q||'—'}</b></div><div class="kv"><span>Piezas cortadas / quebradas</span><b>${S.tot.cuts} / ${S.tot.broken}</b></div><div class="kv"><span>Medidas que no cupieron</span><b>${S.tot.nofit}</b></div><div class="kv"><span>Láminas usadas</span><b>${S.tot.sheets}</b></div><div class="kv"><span>Deuda actual</span><b>${fmt(debt())}</b></div></div>
 <div class="card"><h3>📜 Lo que ha pasado</h3>${S.log.length?S.log.map(l=>`<div class="kv" style="display:block"><span class="mut" style="font-size:12px">Mes ${Math.floor((l.d-1)/DPM)+1} · día ${(l.d-1)%DPM+1}</span><div>${l.t}</div></div>`).join(''):'<p class="mut">Aún nada.</p>'}</div>`}
function startHTML(){const rec=getRecords('vidrieria');return `<div class="start"><a class="back" href="index.html">← Oficios</a><br><span class="chip ok">🪟 Oficio: vidriero</span><h1>Vidriería</h1>
 <p class="mut">Tienes un taller con lo básico: cortavidrio, cinta métrica, piedra de pulir y silicón. Q4,000 y la renta que pagar cada mes. Mide, corta, pule, perfora, instala, firma contratos y compra herramientas para crecer. ¿Cuántos meses aguantas?</p>
 <label class="mut" for="vn" style="display:block;margin:14px 0 4px;font-weight:600">Nombre de tu vidriería</label><input id="vn" maxlength="22" placeholder="La Transparencia">
 <div class="btns"><button onclick="newGame((document.getElementById('vn').value||'').trim());render()" style="min-height:54px;font-size:18px">Abrir el taller</button><button class="sec" onclick="help()" style="flex:0 0 auto">❓ Cómo se juega</button></div>
 <div class="card" style="margin-top:20px"><h3>🏆 Mejores vidrierías</h3>${rec.length?rec.map((r,i)=>`<div class="kv"><span>${i+1}. ${esc(r.n||'')} · ${r.mes} meses</span><b>${fmt(r.gan)}</b></div>`).join(''):'<p class="mut">Todavía no hay récords. ¡Sé el primero!</p>'}</div></div>`}
function help(){showModal({title:'🪟 Cómo se juega',html:`<p><b>1. Cotiza.</b> Cada día llegan clientes. Precio bajo, justo o alto: más caro gana más, pero es más fácil que se vayan. Si aceptan, te dan 50% de anticipo.</p>
 <p><b>2. Haz el trabajo paso a paso.</b> 📏 Medir el hueco (si mides mal, no cabe al instalar), ✂️ cortar (desliza el dedo sobre la línea), ✨ pulir cantos, 🔩 perforar sin pasarte de presión, 🛠️ instalar y sellar. Hazlo tú para mejor calidad o “rápido” con calidad menor.</p>
 <p><b>3. Calidad.</b> Con calidad alta te dan propina y sube tu reputación; con calidad baja se quejan y te descuentan.</p>
 <p><b>4. Contratos.</b> Hoteles, colegios, oficinas y municipalidades ofrecen contratos grandes con anticipo, fases y multas. Puedes negociar y firmas con el dedo.</p>
 <p><b>5. Herramientas.</b> Cada una abre trabajos nuevos o te hace más rápido. El 🤖 Asistente IA te ayuda a cortar, cotizar y planear.</p>
 <p><b>6. Equipo.</b> Arma tu organigrama: marketing trae clientes, ventas los atiende, corte, armado e instalación hacen el trabajo (8 horas al día cada quien, calidad según sus estrellas), bodega compra el vidrio y contabilidad recupera el IVA. El gerente general coordina a todos; tú eres el jefe.</p>
 <p><b>7. Préstamos.</b> Banco, cooperativa o prestamista: te dan efectivo hoy y pagas cuotas cada fin de mes. Úsalos para herramientas que te dejen más de lo que cuestan.</p>
 <p><b>8. Renta.</b> Cada mes tiene ${DPM} días. El último pagas renta, sueldos y servicios. Si no te alcanza, cierras.</p>`,buttons:[['¡Entendido!',null]]})}
function settings(){openSettings(S?[['❓ Cómo se juega',help],['🆕 Empezar de nuevo',()=>confirmBox('¿Empezar de nuevo?','Se pierde esta vidriería.',()=>{Store.del(SAVE);S=null;render()})]]:[['❓ Cómo se juega',help]])}
function closeDay(){const pend=S.req.length;if(pend)confirmBox('¿Cerrar el día?',`Tienes ${pend} cliente${pend>1?'s':''} sin atender: se irán.`,endDay);else endDay()}

S=Store.get(SAVE,null);if(S&&S.v!==2)S=null;S=migrateVid(S);render();
