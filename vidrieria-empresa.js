// =================== Vidriería: crecer la empresa ===================
// Locales (de taller a planta), fábrica de vidrio propia, reclamos de garantía, chofer,
// jefes de proyecto y crédito industrial.
'use strict';
const LOC=[
 {n:'Taller pequeño',ic:'🏠',renta:4000,max:4,cost:0,rep:0,clients:0,d:'Donde empieza todo: espacio para 4 personas en el taller y herramientas de mano.'},
 {n:'Local comercial',ic:'🏪',renta:9000,max:10,cost:30000,rep:55,clients:2,d:'Vitrina a la calle: +2 clientes al día, espacio para 10 personas en el taller, mesa CNC, camión y biseladora.'},
 {n:'Bodega industrial',ic:'🏭',renta:22000,max:20,cost:120000,rep:70,clients:3,d:'+3 clientes al día, 20 personas en el taller, horno de templado, maquinaria grande y proyectos de 100+ unidades.'},
 {n:'Planta de procesamiento',ic:'🏗️',renta:55000,max:40,cost:450000,rep:80,clients:5,d:'+5 clientes al día, 40 personas en el taller, línea de templado industrial, centros comerciales y el camino a tu propia fábrica.'}];
const FACTORY={c:3000000,rep:85,d:'Produces tu propio vidrio flotado: láminas 60% más baratas, templado 70% más barato y cada mes le vendes láminas a otras vidrierías.'};
LENDERS.indus={n:'Banco del País · Crédito industrial',ic:'🏭',tasa:.12,plazos:[24,36,60],req:()=>(S.lvl||1)>=3&&S.rep>=70,reqTxt:'Bodega industrial y reputación 70',max:()=>(S.lvl||1)>=4?3000000:800000,ratio:.6};
const maxEmp=()=>LOC[(S.lvl||1)-1].max;

function moveLocal(){const nx=(S.lvl||1);if(nx>=LOC.length)return;const L=LOC[nx];
 if(S.rep<L.rep)return toast(`Necesitas reputación ${L.rep}.`);if(S.cash<L.cost)return toast(`Necesitas ${fmt(L.cost)} para la mudanza y el depósito.`);
 confirmBox(`¿Mudarte a ${L.n}?`,`Pagas ${fmt(L.cost)} de mudanza, depósito y remodelación. La renta pasa a ${fmt(L.renta)} al mes.`,()=>{money(-L.cost);S.lvl=nx+1;log(`${L.ic} ¡Te mudaste a ${L.n}!`);SFX.win();confetti();save();render();
  showModal({title:`${L.ic} ¡Bienvenido a tu ${L.n.toLowerCase()}!`,html:`${shopSVG()}<p>${L.d}</p>`,buttons:[['¡A trabajar!',null]]})})}
function buyFactory(){if((S.lvl||1)<4)return toast('Primero necesitas una planta de procesamiento.');if(S.rep<FACTORY.rep)return toast(`Necesitas reputación ${FACTORY.rep}.`);if(S.cash<FACTORY.c)return toast(`Necesitas ${fmt(FACTORY.c)} (puedes pedir un crédito industrial).`);
 confirmBox('¿Comprar tu propia fábrica de vidrio?',`Inviertes ${fmt(FACTORY.c)}. ${FACTORY.d}`,()=>{money(-FACTORY.c);S.factory=true;S.facMonth=mon();log(`🏆 ¡Compraste tu propia fábrica de vidrio flotado en el mes ${mon()}!`);addRecord('vidrieria_fab',{mes:mon(),n:S.name},'mes');SFX.win();confetti();setTimeout(confetti,700);save();render();
  showModal({title:'🏆 ¡Tienes tu propia fábrica de vidrio!',html:`${shopSVG()}<p>Empezaste con un taller pequeño y Q4,000. Hoy, en el mes ${mon()}, produces tu propio vidrio.</p><p class="mut">Tu vidrio y tu templado salen mucho más baratos, y cada fin de mes ves lo que vendió la fábrica a otras vidrierías.</p>`,buttons:[['¡Seguir creciendo!',null]]})})}

// ---------- reclamos de garantía (atención al cliente) ----------
function maybeClaim(o){if(Math.random()<.3){S.claims=S.claims||[];S.claims.push({id:S.seq++,cl:o.cl,n:o.n,ic:o.ic,arr:S.day+rint(2,8),due:null})}}
function claimsDaily(){const out=[];S.claims=S.claims||[];const aten=(S.emp||[]).some(e=>e.r==='aten');
 for(const c of [...S.claims]){if(c.arr>S.day)continue;if(!c.due){c.due=S.day+3;log(`☎️ Reclamo de garantía: ${c.cl} dice que su ${c.n.toLowerCase()} tiene un detalle.`)}
  if(aten){const e=bestEmp('instalar',1);if(e)e.hrs-=1;S.claims=S.claims.filter(x=>x!==c);S.rep=clamp(S.rep+1,0,100);out.push(`☎️ Atención al cliente resolvió el reclamo de ${c.cl}${e?` (fue ${e.n.split(' ')[0]})`:''}`);continue}
  if(S.day>c.due){S.claims=S.claims.filter(x=>x!==c);S.rep=clamp(S.rep-5,0,100);log(`😡 No atendiste el reclamo de ${c.cl}: reputación −5.`);out.push(`😡 Se venció el reclamo de ${c.cl} (reputación −5)`)}}
 return out.length?['☎️ Postventa:',...out]:[]}
function resolveClaim(id){const c=(S.claims||[]).find(x=>x.id===id);if(!c)return;const e=bestEmp('instalar',1);if(e)e.hrs-=1;else{if(S.hrs<1)return toast('Necesitas 1 hora (o un instalador con horas).');S.hrs-=1}
 S.claims=S.claims.filter(x=>x!==c);S.rep=clamp(S.rep+1,0,100);log(`🔧 Atendiste el reclamo de ${c.cl}${e?` (fue ${e.n.split(' ')[0]})`:''}. Reputación +1.`);SFX.ok();toast('🔧 Reclamo resuelto: el cliente quedó contento');save();render()}
// ---------- chofer ----------
function choferRun(){if(!(S.emp||[]).some(e=>e.r==='chof')||!(has('pickup')||has('camion')))return [];const r=deliverReady();return r.length?['🚚 Logística:',...r]:[]}
// ---------- jefes de proyecto ----------
const conPM=cid=>{const c=S.cons.find(x=>x.id===cid);return c&&c.pm&&(S.emp||[]).some(e=>e.id===c.pm&&e.r==='jproy')?c.pm:null};
const pmBonus=o=>o&&o.cid&&conPM(o.cid)?6:0;
function setPM(cid,eid){for(const c of S.cons)if(c.pm===eid)c.pm=null;const c=S.cons.find(x=>x.id===cid);if(c)c.pm=eid||null;save();render()}
function lineStats(con){const lines=con.lines||[{t:con.t,N:con.N}];return lines.map(l=>{const us=S.ord.filter(o=>o.cid===con.id&&o.t===l.t);const cnt={};for(const u of us){const s=curStep(u);const k=s?s.k:'listo';cnt[k]=(cnt[k]||0)+1}return{...l,del:(con.delT||{})[l.t]||0,cnt}})}
