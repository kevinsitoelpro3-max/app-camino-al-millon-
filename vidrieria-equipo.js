// =================== Vidriería: equipo, gerentes e IA de apoyo ===================
'use strict';
const DEPS={ger:['🧑‍💼','Gerencia','Coordina a todos los departamentos cada día.'],mkt:['📣','Marketing','Trae clientes nuevos y lanza campañas.'],ven:['🤝','Ventas','Atiende clientes y negocia contratos.'],cor:['✂️','Corte','Corta las piezas en la mesa.'],arm:['🔧','Armado y acabado','Arma aluminio, pule, perfora y esmerila.'],ins:['🛠️','Instalación','Mide en sitio e instala.'],bod:['📦','Bodega y compras','Compra el vidrio a tiempo y más barato.'],log:['🚚','Logística','Entrega lo listo con tus vehículos.'],pos:['☎️','Atención al cliente','Reclamos, garantías y clientes que vuelven.'],con:['🧮','Contabilidad','Cuida los números y recupera el IVA.']};
const ROLES={
 ayud:{n:'Ayudante',ic:'👷',dep:'arm',does:['armar','pulir','fabrica'],base:3900,q:[64,82],col:'#e67e22',d:'Arma aluminio y pule cantos.'},
 cort:{n:'Cortador',ic:'✂️',dep:'cor',does:['cortar'],base:4500,q:[70,94],col:'#2a7fa8',d:'Corta las piezas en la mesa. Con más estrellas, casi no quiebra.'},
 inst:{n:'Instalador',ic:'🧰',dep:'ins',does:['medir','instalar','taladrar'],base:4800,q:[68,92],col:'#8e44ad',d:'Mide en sitio, perfora e instala. Con más estrellas, mide exacto.'},
 puli:{n:'Pulidor',ic:'✨',dep:'arm',does:['pulir','taladrar','esmerilar'],base:4200,q:[68,92],col:'#16a085',d:'Pule, perfora y esmerila.'},
 maes:{n:'Maestro vidriero',ic:'👨‍🔧',dep:'arm',does:['medir','cortar','pulir','taladrar','armar','instalar','esmerilar','fabrica'],base:6500,q:[80,96],col:'#27ae60',d:'Hace de todo con buena calidad.'},
 vend:{n:'Vendedor',ic:'🛍️',dep:'ven',does:[],base:4000,col:'#e84393',d:'Atiende hasta 4 clientes cada mañana con tu política de precios.'},
 mkt:{n:'Encargado de marketing',ic:'📣',dep:'mkt',does:[],base:5000,col:'#fd79a8',d:'+2 clientes al día y puede lanzar campañas en redes.'},
 bod:{n:'Bodeguero (compras)',ic:'📦',dep:'bod',does:[],base:4000,col:'#a0522d',d:'Compra el vidrio que falta cada mañana con 10% de descuento del proveedor.'},
 cont:{n:'Contador',ic:'🧮',dep:'con',does:[],base:5500,col:'#636e72',d:'Recupera el IVA: materiales 8% más baratos. Te da el estado de resultados cada mes.'},
 chof:{n:'Chofer',ic:'🚚',dep:'log',does:[],base:4200,col:'#d35400',d:'Con pickup o camión: entrega todo lo listo al cerrar el día e instalaciones 30 min más rápidas.'},
 aten:{n:'Atención al cliente',ic:'☎️',dep:'pos',does:[],base:4000,col:'#00b894',d:'Resuelve reclamos de garantía solo, evita descuentos por quejas y +5% de clientes que aceptan.'},
 jproy:{n:'Jefe de proyecto',ic:'📐',dep:'ger',does:[],base:11000,col:'#0984e3',d:'Se asigna a un proyecto: el equipo le da prioridad y la calidad de esas unidades sube 6.'},
 gerT:{n:'Gerente general',ic:'🧑‍💼',dep:'ger',does:[],base:9000,mgr:1,col:'#34495e',d:'Al cerrar cada día reparte el trabajo entre todos los departamentos, compra vidrio si falta y entrega lo que esté listo.'},
 gerC:{n:'Jefe de ventas',ic:'💼',dep:'ven',does:[],base:8500,mgr:1,col:'#2c3e50',d:'Negocia los contratos nuevos y sube 5% la probabilidad de que los clientes acepten. Si no hay vendedores, atiende él.'}};
// Dónde trabaja cada puesto: solo los del taller ocupan espacio del local
const WHERE={ayud:'taller',cort:'taller',puli:'taller',maes:'taller',bod:'taller',gerT:'taller',inst:'campo',chof:'campo',jproy:'campo',vend:'casa',mkt:'casa',aten:'casa',cont:'casa',gerC:'casa'};
const WHERE_TXT={taller:['🏭','En el taller'],campo:['🚧','En la calle y en obra'],casa:['🏡','Desde casa']};
const REMOTO=300;
const whereOf=r=>WHERE[r]||'taller';
const inShop=()=>(S.emp||[]).filter(e=>whereOf(e.r)==='taller').length;
const remoteN=()=>(S.emp||[]).filter(e=>whereOf(e.r)==='casa').length;
const NOMBRES=['Carlos','María','José','Ana','Luis','Rosa','Pedro','Sofía','Juan','Karla','Miguel','Lucía','Byron','Wendy','Edgar','Mayra','Selvin','Heidy','Otto','Glendy','Brenda','Wilson'];
const APELL=['López','García','Pérez','Ajú','Cifuentes','Morales','Xicará','Hernández','Coc','Méndez','Batz','Ramírez','Tzoc','Orellana'];
const FRASES=['Trabajé 3 años en una vidriería de la zona 1.','Soy puntual y aprendo rápido.','Sé manejar pickup y tengo licencia.','Hice instalaciones en edificios de la zona 10.','Busco estabilidad y crecer con ustedes.','Tengo experiencia con aluminio serie 25 y 35.','Me recomendó Don Beto, el de la ferretería.'];

const teamWorkers=()=>(S.emp||[]).filter(e=>ROLES[e.r].does.length);
const hasRole=r=>(S.emp||[]).some(e=>e.r===r);
function mkEmp(r,sk){const R=ROLES[r];return{id:S.seq++,n:pick(NOMBRES)+' '+pick(APELL),r,sk,sal:Math.round(R.base*(.8+.1*sk)/50)*50,xp:0,hrs:0,av:pick(['👨','👩','🧔','👱‍♀️','👨‍🦱','👩‍🦱','👴']),fr:pick(FRASES)}}
function genCands(){const pool=Object.keys(ROLES).filter(k=>!(ROLES[k].mgr&&S.rep<45)&&!(k==='jproy'&&(S.lvl||1)<2));S.cands=Array.from({length:3},()=>{const r=pick(pool);return mkEmp(r,clamp(rint(1,3)+(Math.random()<.25?2:0)+(S.rep>=75?1:0),1,5))});S.candDay=S.day}
// Vacantes: publicas un anuncio para un puesto y en 2 días llegan candidatos de ese puesto.
const VACANTE=300;
function vacBlock(r){if(ROLES[r].mgr&&S.rep<45)return 'Necesitas reputación 45: con menos, ningún gerente quiere venir.';if(r==='jproy'&&(S.lvl||1)<2)return 'Los jefes de proyecto solo vienen a partir del local comercial.';if((S.vac||[]).some(v=>v.r===r))return 'Ya tienes publicada esa vacante.';return null}
function postVacancy(r){if(!ROLES[r])return;const bl=vacBlock(r);if(bl)return toast(bl);if(S.cash<VACANTE)return toast('No te alcanza para el anuncio.');money(-VACANTE);S.vac=S.vac||[];S.vac.push({r,day:S.day+2});
 log(`📢 Publicaste una vacante de ${ROLES[r].n.toLowerCase()} (${fmt(VACANTE)}). Los candidatos llegan en 2 días.`);SFX.coin();toast(`📢 Vacante publicada: llegan candidatos en 2 días`);save();render()}
function vacDaily(){const out=[];for(const v of [...(S.vac||[])])if(v.day<=S.day){S.vac=S.vac.filter(x=>x!==v);const n=rint(2,3);for(let i=0;i<n;i++)S.cands.push(mkEmp(v.r,clamp(rint(1,4)+(S.rep>=75?1:0),1,5)));out.push(`📢 Llegaron ${n} candidatos para ${ROLES[v.r].n.toLowerCase()}: revísalos en Equipo`)}return out}
const canDo=(e,k)=>ROLES[e.r].does.includes(k);
function empQ(e,k){const R=ROLES[e.r];return Math.round(clamp(R.q[0]+(R.q[1]-R.q[0])*(e.sk-1)/4+rnd(-4,4),30,99))}
function bestEmp(k,h){return teamWorkers().filter(e=>canDo(e,k)&&e.hrs+1e-9>=h).sort((a,b)=>b.sk-a.sk||b.hrs-a.hrs)[0]||null}
function empXp(e){e.xp=(e.xp||0)+1;if(e.xp>=15*e.sk&&e.sk<5){e.sk++;e.xp=0;const old=e.sal;e.sal=Math.round(e.sal*1.1/50)*50;log(`⭐ ${e.n} subió a ${e.sk} estrellas como ${ROLES[e.r].n.toLowerCase()}. Su sueldo pasa de ${fmt(old)} a ${fmt(e.sal)}.`)}}
function hireEmp(id){const c=(S.cands||[]).find(x=>x.id===id);if(!c)return;if(whereOf(c.r)==='taller'&&inShop()>=maxEmp())return toast(`Tu ${LOC[(S.lvl||1)-1].n.toLowerCase()} tiene espacio para ${maxEmp()} personas adentro. Múdate a un local más grande, o contrata gente que trabaje en la calle o desde casa.`);if(ROLES[c.r].mgr&&hasRole(c.r))return toast('Ya tienes un '+ROLES[c.r].n.toLowerCase()+'.');
 c.hrs=0;S.emp.push(c);S.cands=S.cands.filter(x=>x!==c);log(`${ROLES[c.r].ic} Contrataste a ${c.n} como ${ROLES[c.r].n.toLowerCase()} (${'⭐'.repeat(c.sk)}, ${fmt(c.sal)} al mes). Empieza mañana.`);SFX.win();toast(`${c.av} ${c.n.split(' ')[0]} empieza mañana`);save();render()}
function fireEmp(id){const e=S.emp.find(x=>x.id===id);if(!e)return;confirmBox(`¿Despedir a ${e.n}?`,`Le pagas una indemnización de medio sueldo: ${fmt(e.sal/2)}.`,()=>{money(-Math.round(e.sal/2));S.emp=S.emp.filter(x=>x!==e);log(`👋 Despediste a ${e.n}.`);save();render()})}
function migrateVid(s){if(!s)return s;s.lvl=s.lvl||1;s.claims=s.claims||[];s.emp=s.emp||[];s.cands=s.cands||[];s.pol=s.pol||'auto';if(s.brief===undefined)s.brief=true;s.wk=s.wk||{};s.report=s.report||[];
 if(s.staff){const S0=S;S=s;if(s.staff.ayudante)s.emp.push(Object.assign(mkEmp('ayud',3),{hrs:8}));if(s.staff.maestro)s.emp.push(Object.assign(mkEmp('maes',4),{hrs:8}));S=S0;delete s.staff}
 if(!s.cands.length){const S0=S;S=s;genCands();S=S0}return s}

// ---------- trabajo del equipo ----------
// Corta todas las piezas pendientes: primero en retazos, luego en láminas nuevas.
function autoCutAll(prefer,autoBuy,onlyG){const out=[];let tot=0,br=0;
 for(const g of Object.keys(GL)){if(onlyG&&g!==onlyG)continue;let guard=0;
  while(piecesFor(g).length&&guard++<12){let who=null,mode='auto';
   if(prefer==='team'){who=bestEmp('cortar',cutT());if(!who)break;mode='emp'}else if(S.hrs+1e-9<cutT())break;
   let ok=false;for(const rt of S.ret.filter(x=>x.g===g)){setCut(g,rt.id);if(nest()){ok=true;break}}
   if(!ok){if(S.stock[g]<1){const c=Math.round(GL[g].c*pf());if(autoBuy&&S.cash>c+500){money(-c);S.stock[g]++;out.push(`🟦 Compró 1 lámina de ${GL[g].n}`)}else{cut=null;break}}setCut(g,'new');if(!nest()){cut=null;break}}
   const maxN=Math.floor((who?who.hrs:S.hrs)/cutT()+1e-9);if(maxN<1){cut=null;break}if(cut.placed.length>maxN)cut.placed.length=maxN;
   const r=doCut(mode,who,true);if(!r){cut=null;break}tot+=r.ok;br+=r.br}}
 cut=null;sel=null;if(tot||br)out.push(`✂️ ${tot} pieza${tot===1?'':'s'} cortada${tot===1?'':'s'}${br?` (${br} quebrada${br>1?'s':''})`:''}`);return out}
// El equipo avanza los pasos de los trabajos, del más urgente al menos urgente.
function teamSteps(){let n=0,guard=0,prog=true;while(prog&&guard++<200){prog=false;for(const o of [...S.ord].sort((a,b)=>((conPM(b.cid)?1:0)-(conPM(a.cid)?1:0))||a.due-b.due)){const s=curStep(o);if(!s||s.k==='cortar'||(s.k==='fabrica'&&!o.fabNow)||stepNeed(o,s).length)continue;
  const e=bestEmp(s.k,stepHours(o,s));if(!e)continue;doStep(o.id,'emp');if(s.done){n++;prog=true}}}return n}
function teamWork(autoBuy){const out=[];out.push(...autoCutAll('team',autoBuy));const n=teamSteps();if(n)out.push(`🛠️ Tu equipo avanzó ${n} paso${n>1?'s':''}`);out.push(...autoCutAll('team',autoBuy));const n2=teamSteps();if(n2)out.push(`🛠️ …y ${n2} paso${n2>1?'s':''} más`);return out}
function deliverReady(){const out=[];let tot=0,k=0;for(const o of [...S.ord])if(!o.cid&&ready(o)){tot+=deliver(o.id,true)||0;k++}if(k)out.push(`📦 Entregó ${k} trabajo${k>1?'s':''} y cobró ${fmt(tot)}`);
 for(const c of S.cons)if(c.st==='activo'&&S.ord.some(o=>o.cid===c.id&&ready(o))){deliverUnits(c.id);out.push(`🏢 Entregó unidades a ${c.emp}`)}return out}
function bodegaRun(){if(!hasRole('bod'))return [];const out=[];for(const g of Object.keys(GL)){const need=piecesFor(g).length;if(!need||S.stock[g]>=1)continue;const n=need>4?2:1,c=Math.round(GL[g].c*pf()*.9)*n;if(S.cash>c+1000){money(-c);S.stock[g]+=n;out.push(`📦 Compró ${n} lámina${n>1?'s':''} de ${GL[g].n} con descuento`)}}return out.length?['📦 Reporte de bodega:',...out]:[]}
function managerRun(){if(!hasRole('gerT'))return [];const r=[...teamWork(true),...deliverReady()];return r.length?['🧑‍💼 Reporte del gerente general:',...r]:['🧑‍💼 Reporte del gerente general:','😌 No hubo trabajo pendiente para el equipo.']}
function capLeft(days){return S.hrs+(days-1)*9+teamWorkers().reduce((a,e)=>a+(e.hrs+(days-1)*(8+(S.extra||0)))*.55,0)-committedH()}
function iaPick(r,pol){if(hoursOf(r)>capLeft(r.days)*.85)return -1;if(pol==='bajo')return 0;if(pol==='justo')return 1;if(pol==='alto')return 2;
 const opts=quoteOpts(r).map(([l,p,pr],k)=>({k,ev:pr*(p-r.mat-r.ex*pf())}));if(S.req.length>=4&&committedH()>capLeft(1))return 2;return opts.reduce((a,b)=>b.ev>a.ev?b:a).k}
function salesRun(){const nv=(S.emp||[]).filter(e=>e.r==='vend').length,boss=hasRole('gerC'),ger=hasRole('gerT');if(!nv&&!boss&&!ger)return [];if(!S.req.length&&!S.cofs.some(f=>!f.gc&&!f.bid))return [];
 // Sin vendedores ni jefe de ventas, el gerente general atiende él mismo (y cubre a los clientes que sobran)
 if(!nv&&!boss){const out=['🧑‍💼 El gerente general atendió ventas:'];let acc=0,rej=0,no=0;for(const r of [...S.req].slice(0,6)){const k=iaPick(r,S.pol);const b=S.ord.length;answer(r.id,k);if(k<0)no++;else if(S.ord.length>b)acc++;else rej++}
  if(acc+rej+no)out.push(`🤝 Atendió a ${acc+rej+no} cliente${acc+rej+no===1?'':'s'}: ${acc} ${acc===1?'aceptó':'aceptaron'}${rej?`, ${rej} se ${rej===1?'fue':'fueron'}`:''}${no?`, ${no} sin tomar por falta de tiempo`:''}`);out.push(...salesContracts());return out.length>1?out:[]}
 const out=['🤝 Reporte de ventas:'];let acc=0,rej=0,no=0;const cap=nv?nv*4+(ger?3:0):99;
 if(S.req.length)for(const r of [...S.req].slice(0,cap)){const k=iaPick(r,S.pol);const before=S.ord.length;answer(r.id,k);if(k<0)no++;else if(S.ord.length>before)acc++;else rej++}
 if(acc+rej+no)out.push(`🤝 Atendió a ${acc+rej+no} cliente${acc+rej+no===1?'':'s'}: ${acc} ${acc===1?'aceptó':'aceptaron'}${rej?`, ${rej} se ${rej===1?'fue':'fueron'}`:''}${no?`, ${no} sin tomar por falta de tiempo`:''}`);
 if(boss)out.push(...salesContracts());
 return out}

function campaign(){if(!hasRole('mkt'))return;const c=800;if(S.cash<c)return toast('No te alcanza para la campaña.');if((S.camp||0)>S.day)return toast('Ya tienes una campaña activa.');money(-c);S.camp=S.day+7;log(`📣 Lanzaste una campaña en redes (${fmt(c)}): +3 clientes al día por 7 días.`);SFX.win();toast('📣 ¡Campaña lanzada!');save();render()}
// ---------- jefe de ventas: evalúa, negocia y firma contratos ----------
// Ganancia, ganancia por hora, si alcanza el tiempo del equipo y qué falta para poder firmar.
function evalOffer(f){let prof=f.monto;for(const l of fLines(f)){const u=makeOrder(l.t,{W:l.W,H:l.H,cl:'',holes:l.holes});S.seq--;prof-=l.N*(TY[l.t].ex*pf()*matF()+u.mat*(u.g==='templado'?tF():1))}prof=Math.round(prof);
 const hours=f.N*f.unitH,cap=capLeft(f.plazo),fits=hours<=cap*.85,ph=prof/Math.max(1,hours);const miss=[];
 for(const k of missing(f.need))miss.push(`🧰 ${TOOLS[k].n}`);if(S.rep<CT[f.k].rep)miss.push(`⭐ reputación ${CT[f.k].rep} (tienes ${Math.round(S.rep)})`);if((S.lvl||1)<(f.lvl||1))miss.push(`${LOC[f.lvl-1].ic} ${LOC[f.lvl-1].n}`);
 const needCash=fLines(f).reduce((a,l)=>a+l.N*TY[l.t].ex*pf()*matF(),0)-f.monto*f.ant;
 return{prof,ph,hours,cap,fits,miss,needCash:Math.round(needCash)}}
function negotiateQuiet(f,k){const boss=(S.emp||[]).find(e=>e.r==='gerC');const p=clamp(.42+(S.rep-50)/150-f.asks*.12+(boss?boss.sk*.03:0),.08,.85);
 if(Math.random()<p){f.asks++;if(k==='precio')f.monto=Math.round(f.monto*1.08/50)*50;if(k==='plazo')f.plazo+=3;if(k==='ant')f.ant=.5;return true}f.pat--;return false}
const ASK={plazo:'+3 días de plazo',precio:'+8% de precio',ant:'50% de anticipo'};
function salesContracts(){const offers=S.cofs.filter(f=>!f.bid&&!f.gcDone);if(!offers.length)return [];const out=[];
 const ranked=offers.map(f=>({f,e:evalOffer(f)})).sort((a,b)=>b.e.prof-a.e.prof);const best=ranked[0];
 out.push(`🏆 La más rentable: ${best.f.ic} ${best.f.emp} (ganancia ≈${fmt(best.e.prof)}, ${fmt(best.e.ph)}/h)`);
 for(const{f}of ranked){if(!S.cofs.includes(f))continue;f.gcDone=1;f.gc=1;let e=evalOffer(f);const said=[];
  if(e.miss.length){f.rec={ok:false,txt:`🔒 Todavía no se puede firmar. Falta: ${e.miss.join(', ')}`,neg:''};out.push(`📜 ${f.emp}: no se puede firmar todavía. Falta: ${e.miss.join(', ')}.`);continue}
  // negocia lo que más hace falta, hasta 3 veces mientras haya paciencia
  for(let t=0;t<3&&f.pat>0;t++){const k=!e.fits?'plazo':(f.ant<.5&&e.needCash>S.cash*.5)?'ant':(e.ph<LABOR*1.1)?'precio':null;if(!k)break;const ok=negotiateQuiet(f,k);said.push(`${ok?'✅':'❌'} ${ASK[k]}`);
   if(f.pat<=0){S.cofs=S.cofs.filter(x=>x!==f);break}e=evalOffer(f)}
  const neg=said.length?` Negoció: ${said.join(', ')}.`:'';
  if(!S.cofs.includes(f)){out.push(`😤 ${f.emp}:${neg} Se molestaron y se fueron con otra vidriería.`);continue}
  const why=!e.fits?`son ${Math.round(e.hours)} h y al equipo solo le caben ≈${Math.max(0,Math.round(e.cap*.85))} h en ${f.plazo} días`:(e.prof<=0||e.ph<LABOR*.7)?`dejaría solo ≈${fmt(e.ph)}/h`:'';
  f.rec={ok:!why,prof:e.prof,ph:e.ph,txt:why?(!e.fits?`⏳ No alcanza el tiempo: ${why}`:`👎 No conviene: ${why}`):`👍 Conviene: ganancia ≈${fmt(e.prof)} (${fmt(e.ph)}/h)`,neg:said.join(', ')};
  if(S.autoSign===true&&!why){f.byBoss=1;f.sig='M8 28 C20 6 30 34 44 14 S70 30 92 12';startContract(f,f.monto);out.push(`✍️ ${f.emp}:${neg} ¡Firmó! ${f.N} unidades por ${fmt(f.monto)} (≈${fmt(e.prof)} de ganancia, anticipo ${Math.round(f.ant*100)}%).`);continue}
  out.push(`📝 ${f.emp}:${neg} Te lo deja listo para que tú lo firmes. ${f.rec.txt}.`)}
 return out}
// ---------- IA de apoyo ----------
function iaQuoteAll(){if(!S.req.length)return toast('No hay clientes esperando.');BATCH=true;let acc=0,rej=0,no=0;for(const r of [...S.req]){const k=iaPick(r,'auto');const b=S.ord.length;answer(r.id,k);if(k<0)no++;else if(S.ord.length>b)acc++;else rej++}BATCH=false;save();render();
 SFX.coin();toast(`🤖 Cotizado: ${acc} aceptaron, ${rej} se fueron${no?`, ${no} no los tomé (no te alcanza el tiempo)`:''}`)}
function iaCutAll(){const team=teamWorkers().some(e=>canDo(e,'cortar')&&e.hrs>=cutT());BATCH=true;const r=autoCutAll(team?'team':'owner',false);BATCH=false;save();render();toast(r.length?`🤖 ${r.join(' · ')}`:'🤖 No hay nada que cortar, falta vidrio o no hay horas.')}
function iaPlan(){BATCH=true;const lines=[...teamWork(false)];let n=0,guard=0;
 for(const o of [...S.ord].sort((a,b)=>a.due-b.due)){while(guard++<80){const s=curStep(o);if(!s||s.k==='cortar'||(s.k==='fabrica'&&!o.fabNow)||stepNeed(o,s).length||(s.k==='medir'&&!has('laser')))break;if(S.hrs+1e-9<stepHours(o,s))break;doStep(o.id,'auto');if(!s.done)break;n++}}
 if(n)lines.push(`⚡ Tú hiciste ${n} paso${n>1?'s':''} rápido`);lines.push(...autoCutAll('owner',false),...deliverReady());BATCH=false;save();render();
 const left=[];for(const o of S.ord){const s=curStep(o);if(s&&s.k==='medir'&&!has('laser'))left.push(`📏 medir ${o.n}${o.unit?' #'+o.unit:''}`)}
 iaSay('organiza',`Listo, así quedó el día:<br>• ${lines.length?lines.join('<br>• '):'No había nada que el equipo pudiera hacer.'}<br>Te quedan ${h1(S.hrs)}.${left.length?`<br>Te toca a ti (o a un instalador): ${left.slice(0,3).join(', ')}.`:''}`)}
function forecast(){const days=DPM-dom();let por=0;for(const o of S.ord)if(!o.cid&&o.due<=S.day+days)por+=o.price-o.paid;for(const con of S.cons)if(con.st==='activo'){const hv=con.monto*(1-con.ant-con.ret)/con.hit;for(const h of con.hitos)if(!h.paid&&h.due<=S.day+days)por+=hv}
 const c=costsTot();return{days,por:Math.round(por),c,proj:Math.round(S.cash+por-c)}}
function atRisk(){return S.ord.filter(o=>{const left=o.steps.filter(s=>!s.done).reduce((a,s)=>a+(s.k==='cortar'?o.pcs.filter(p=>!p.cut).length*cutT():s.k==='fabrica'?0:s.h),0);return o.due-S.day<=1&&left>0||o.due<S.day})}
function morningBrief(){const f=forecast(),risk=atRisk(),lines=[];
 if(S.report&&S.report.length>1)lines.push(...S.report.map(x=>x.replace(/^(🧑‍💼|💼) Reporte.*$/,'<b>$&</b>')));
 if(S.req.length)lines.push(`🔔 ${S.req.length} cliente${S.req.length>1?'s':''} esperando${hasRole('gerC')?'':' — puedo cotizarlos por ti'}.`);
 if(risk.length)lines.push(`⚠️ ${risk.length} trabajo${risk.length>1?'s':''} vence${risk.length>1?'n':''} hoy o ya va atrasado: ${risk.slice(0,3).map(o=>`${o.ic} ${o.n}${o.unit?' #'+o.unit:''}`).join(', ')}.`);
 {const pw=pendingWork();if(pw.tot>0){const dn=daysNeeded(pw);lines.push(`🛠️ Te faltan ${r1(pw.tot)} h de trabajo (≈${r1(Math.max(.1,dn.days))} días con tu equipo)${dn.bott?`; el cuello de botella es ${STEP[dn.bott][1].toLowerCase()}`:''}.`)}const gn=glassNeeds(),sh=Object.entries(gn.byG).filter(([,x])=>x.short);if(sh.length)lines.push(`🟦 Para lo pendiente te faltan láminas: ${sh.map(([g,x])=>`${x.short} de ${GL[g].n}`).join(', ')}.`)}
 lines.push(f.proj>=0?`💰 Proyección al fin de mes (en ${f.days} d): te quedarían ≈${fmt(f.proj)} después de pagar ${fmt(f.c)}.`:`🔴 Proyección: al fin de mes te faltarían ≈${fmt(-f.proj)} para pagar ${fmt(f.c)}. Consigue trabajos rápidos o pide prestado.`);
 if((S.idleY||0)>=4&&!hasRole('gerT'))lines.push(`😴 Ayer tu equipo tuvo ${Math.round(S.idleY)} h sin trabajo. Encárgales tareas o contrata un gerente general.`);
 const top=Object.entries(S.wk||{}).sort((a,b)=>b[1]-a[1])[0];if(top&&top[1]>=12){const role={cortar:'cortador',pulir:'pulidor',instalar:'instalador',medir:'instalador',armar:'ayudante',taladrar:'pulidor'}[top[0]];if(role)lines.push(`👷 Llevas ${Math.round(top[1])} h ${STEP[top[0]][1].toLowerCase()}. Un ${role} te liberaría ese tiempo.`)}
 showModal({title:`☀️ Buenos días · ${DIAS[(S.day-1)%7]} ${dom()}`,html:`<div class="brief">${lines.map(l=>`<p>${l}</p>`).join('')}</div><p class="mut" style="margin-top:6px">🤖 Resumen de tu asistente. Lo puedes apagar en la pestaña IA.</p>`,
  buttons:[...(S.req.length?[['🤖 Cotizar todo',iaQuoteAll,'ai']]:[]),...(Object.values(glassNeeds().byG).some(x=>x.short)?[['🟦 Comprar vidrio que falta',iaBuyShort,'sec']]:[]),['🗓️ Organizar el día',iaPlan,S.req.length?'sec':'ai'],['Cerrar',null]]})}
function iaTeamAnswer(){const w=Object.entries(S.wk||{}).sort((a,b)=>b[1]-a[1]),team=S.emp||[];const tips=[];
 if(w.length){tips.push(`Tu tiempo se va en: ${w.slice(0,3).map(([k,v])=>`${STEP[k][1].toLowerCase()} ${Math.round(v)} h`).join(', ')}.`);const role={cortar:'cort',pulir:'puli',instalar:'inst',medir:'inst',armar:'ayud',taladrar:'puli',esmerilar:'puli'}[w[0][0]];if(role&&!hasRole(role))tips.push(`Te conviene un <b>${ROLES[role].n.toLowerCase()}</b> (≈${fmt(ROLES[role].base)} al mes).`)}
 if(teamWorkers().length>=2&&!hasRole('gerT'))tips.push('Con 2 o más trabajadores, un <b>gerente general</b> evita que se queden sin hacer nada y entrega por ti.');
 if(S.req.length>=4&&!hasRole('vend'))tips.push('Llegan muchos clientes: un <b>vendedor</b> los atiende cada mañana con tu política de precios.');
 if(!hasRole('bod')&&S.tot.sheets>=15)tips.push('Ya compras bastante vidrio: un <b>bodeguero</b> te consigue 10% de descuento y no te quedas sin material.');
 if(!hasRole('cont')&&avgIn()>40000)tips.push('Con tus ventas, un <b>contador</b> se paga solo recuperando el IVA de tus materiales.');
 if(!hasRole('mkt')&&teamWorkers().length>=3)tips.push('Tienes gente con horas libres: alguien de <b>marketing</b> te trae más clientes.');
 if(!team.length)tips.push('Aún trabajas solo. Empieza con un ayudante o un cortador: son los más baratos y te liberan horas.');
 const c=(S.cands||[]).slice().sort((a,b)=>b.sk-a.sk)[0];if(c)tips.push(`Entre los candidatos, el mejor es ${c.av} ${c.n} (${ROLES[c.r].n}, ${'⭐'.repeat(c.sk)}).`);
 return tips.join(' ')||'Tu equipo se ve completo y organizado. Si te sobra trabajo, contrata otro cortador o instalador; si sobra gente, no reemplaces al próximo que se vaya.'}
function iaMarginAnswer(){const t=S.tot,r=[];if(t.comp)r.push(`${t.comp} cliente${t.comp>1?'s':''} se quej${t.comp>1?'aron':'ó'} por mala calidad (te descontaron 15%)`);if(t.pen)r.push(`pagaste ${fmt(t.pen)} en descuentos y multas por atraso`);if(t.rej)r.push(`te rechazaron ${t.rej} unidad${t.rej>1?'es':''} de contratos`);if(t.nofit)r.push(`${t.nofit} medida${t.nofit>1?'s':''} no cupieron (cortaste dos veces)`);if(t.broken)r.push(`se quebraron ${t.broken} piezas`);
 const sal=(S.emp||[]).reduce((a,e)=>a+e.sal,0);if(sal>avgIn()*.5&&avgIn())r.push(`los sueldos (${fmt(sal)}) se comen más de la mitad de lo que entra`);
 return r.length?`Lo que más te quita dinero: ${r.join('; ')}. ${t.comp||t.rej?'Sube la calidad: haz tú los pasos o contrata gente con más estrellas.':''}${t.pen?' Acepta menos trabajos o entrega antes.':''}`:'Vas bien: no veo pérdidas grandes. Para ganar más, cobra “Alto” cuando tengas mucha demanda y busca contratos.'}

// ===== Horas extra y escenario de tiempos =====
const EXTRA_OPTS=[0,2,3,4];
const empH=()=>8+(S.extra||0);
function extraDayCost(x){x=x==null?(S.extra||0):x;return Math.round(teamWorkers().reduce((a,e)=>a+e.sal/30/8*1.5*x,0))}
function setExtra(x){S.extra=x;const tw=teamWorkers();save();render();toast(x?`⏰ Horas extra: +${x} h por trabajador desde mañana (${fmt(extraDayCost(x))} al día).`:'⏰ Sin horas extra desde mañana.')}
function extraCard(){const tw=teamWorkers();if(!tw.length)return '';const x=S.extra||0;
 return `<div class="card"><h3>⏰ Horas extra</h3><p class="mut">Tus trabajadores hacen 8 h. Con horas extra trabajan más cada día y se les paga 1.5× la hora (ley laboral). Empieza mañana.</p>
 <div class="btns">${EXTRA_OPTS.map(o=>`<button class="${o===x?'':'sec'}" onclick="setExtra(${o})">${o?`+${o} h`:'Sin extra'}</button>`).join('')}</div>
 <div class="kv"><span>Horas de tu equipo al día</span><b>${tw.length*8} h${x?` → ${tw.length*(8+x)} h`:''}</b></div>
 <div class="kv"><span>Costo de horas extra</span><b>${x?`${fmt(extraDayCost(x))} al día · ${fmt(extraDayCost(x)*DPM)} al mes`:'Q0'}</b></div></div>`}
// Horas que necesita un pedido (o una muestra de unidad) por paso
function unitHours(o){const by={};let wait=0;for(const s of o.steps){if(s.done)continue;let h;
  if(s.k==='cortar')h=(o.pcs.length?o.pcs.filter(p=>!p.cut).length:o.truePcs.length)*cutT();
  else if(s.k==='fabrica'){if(has('hornoInd'))h=0;else if(o.fabNow||(!o.fab&&has('horno')))h=2;else{h=0;wait=Math.max(wait,o.fab?Math.max(0,o.fab-S.day):3)}}
  else h=stepHours(o,s);if(h>0)by[s.k]=(by[s.k]||0)+h}return{by,wait}}
// Simula: horas por paso, capacidad diaria por paso (tú + quien sabe hacerlo) y días
function scenario(by,extra,pre){const eh=8+extra,tw=teamWorkers();const rows=[];let tot=0,days=0,bott=null;
 for(const[k,h]of Object.entries(by)){if(h<=0)continue;const n=tw.filter(e=>canDo(e,k)).length,cap=9+n*eh*.85,d=h/cap;rows.push({k,h,n,cap,d});tot+=h;if(d>days){days=d;bott=k}}
 const all=9+tw.length*eh*.85,dt=(tot+(pre||0))/all;if(dt>days){days=dt;bott=null}return{rows,tot,days:Math.ceil(days),bott,cap:all}}
function scenarioHTML(by,wait,plazo,titulo,own){const pre=Math.max(0,committedH()-(own||0));const a=scenario(by,S.extra||0,pre),xs=EXTRA_OPTS.filter(x=>x>(S.extra||0));const b=xs.length?scenario(by,xs[xs.length-1],pre):null;
 const tot=a.days+wait,ok=tot<=plazo;
 let h=`<div class="card scen"><h3>📊 ${titulo||'Escenario de tiempo'}</h3>`;
 h+=a.rows.map(r=>`<div class="kv"><span>${r.k==='fabrica'?'🔥 Templar en horno':STEP[r.k][0]+' '+STEP[r.k][1]} · ${Math.round(r.h)} h<br><small class="mut">${r.n?`tú + ${r.n} trabajador${r.n>1?'es':''}`:'solo tú'} · ${Math.round(r.cap)} h al día</small></span><b>${Math.max(1,Math.ceil(r.d))} día${Math.ceil(r.d)>1?'s':''}</b></div>`).join('');
 if(wait)h+=`<div class="kv"><span>🏭 Espera del templado de la fábrica</span><b>+${wait} días</b></div>`;
 h+=`<div class="kv"><span>Horas de trabajo en total</span><b>${Math.round(a.tot)} h</b></div>`;
 if(pre>0)h+=`<div class="kv"><span>Trabajo que ya tienes pendiente</span><b>${Math.round(pre)} h</b></div>`;
 h+=`<div class="kv"><span>Con tu equipo${S.extra?` (+${S.extra} h extra)`:''}</span><b class="${ok?'pos':'neg'}">≈ ${tot} días de ${plazo}</b></div>`;
 if(b)h+=`<div class="kv"><span>Con +${xs[xs.length-1]} h extra<br><small class="mut">${fmt(extraDayCost(xs[xs.length-1]))} al día</small></span><b class="${b.days+wait<=plazo?'pos':'neg'}">≈ ${b.days+wait} días</b></div>`;
 h+=`<p class="mut" style="margin:8px 0 0">${ok?'✅ Te alcanza el tiempo.':`⚠️ No alcanza: ${a.bott?`el cuello de botella es <b>${STEP[a.bott][1].toLowerCase()}</b>; contrata a alguien que lo haga o pon horas extra.`:'contrata más gente, pon horas extra o negocia +3 días.'}`}</p></div>`;return h}
function offerScenario(f){const by={};let wait=0;for(const l of fLines(f)){const u=makeOrder(l.t,{W:l.W,H:l.H,cl:'',holes:l.holes});S.seq--;const r=unitHours(u);wait=Math.max(wait,r.wait);for(const k in r.by)by[k]=(by[k]||0)+r.by[k]*l.N}return scenarioHTML(by,wait,f.plazo,'Escenario: cuánto te tardarías')}
function conScenario(cid){const con=S.cons.find(c=>c.id===cid);if(!con)return;const by={};let wait=0;for(const o of S.ord.filter(x=>x.cid===cid)){const r=unitHours(o);wait=Math.max(wait,r.wait);for(const k in r.by)by[k]=(by[k]||0)+r.by[k]}
 const left=Math.max(1,con.start+con.plazo-S.day),own=pendingWork().ord.filter(x=>x.o.cid===cid).reduce((a,x)=>a+x.h,0);showModal({title:`📊 ${esc(con.emp)}`,html:`<p class="mut">Lo que falta de ${con.N-con.del} unidades. Quedan ${left} días de plazo.</p>${scenarioHTML(by,wait,left,'Escenario de lo que falta',own)}`,buttons:[['Cerrar',null]]})}

// Reporte del gerente general al pasar el día
function gerReport(cash0){const d=Math.round(S.cash-cash0),pw=pendingWork(),dn=pw.tot>0?daysNeeded(pw):null,act=S.cons.filter(c=>c.st==='activo');
 const body=(S.report||[]).map(x=>/Reporte|atendió ventas|Logística/.test(x)?`<h4>${x}</h4>`:`<p>${x}</p>`).join('');
 showModal({title:`🧑‍💼 Reporte del día · ${DIAS[(S.day-2+7)%7]}`,html:`<div class="kv"><span>Efectivo</span><b>${fmt(S.cash)} <span class="${d>=0?'pos':'neg'}">(${d>=0?'+':''}${fmt(d)})</span></b></div>
  <div class="kv"><span>Trabajos en proceso</span><b>${S.ord.filter(o=>!o.cid).length}</b></div>${act.map(c=>`<div class="kv"><span>${c.ic} ${esc(c.emp)}</span><b>${c.del}/${c.N} entregadas</b></div>`).join('')}
  ${dn?`<div class="kv"><span>Trabajo pendiente</span><b>${Math.round(pw.tot)} h ≈ ${Math.max(1,Math.ceil(dn.days))} día${Math.ceil(dn.days)>1?'s':''}</b></div>`:''}
  ${S.req.length?`<div class="kv"><span>Clientes esperando respuesta</span><b>${S.req.length}</b></div>`:''}
  <div class="rep" style="margin-top:8px">${body||'<p class="mut">Sin novedades.</p>'}</div>
  <label class="mut" style="display:flex;gap:8px;align-items:center;margin-top:10px"><input type="checkbox" id="gpop" style="width:22px;height:22px;min-height:0;flex:none;margin:0;padding:0" ${S.gerPop===false?'':'checked'}> Mostrarme este reporte cada día</label>`,
  buttons:[['👍 Entendido',null,'gold'],['▶ Pasar otro día',()=>setTimeout(()=>{if(S)document.querySelector('#ft button')&&document.querySelector('#ft button').click()},50)]],
  onDraw:el=>{const c=el.querySelector('#gpop');if(c)c.onchange=()=>{S.gerPop=c.checked;save()}}})}
