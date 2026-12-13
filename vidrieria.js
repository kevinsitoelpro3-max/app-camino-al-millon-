// =================== Vidriería 2 ===================
// Pedidos con pasos reales (medir, cortar, pulir, perforar, armar, instalar), herramientas que desbloquean
// trabajos, contratos y licitaciones con documento y firma, y un asistente de IA que analiza tu taller.
'use strict';
const SAVE='of_vid_save2',DPM=30,SW=180,SH=240,U=10;
const DIAS=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const GL={claro4:{n:'Claro 4 mm',c:420,col:'#8fd3f4'},claro6:{n:'Claro 6 mm',c:640,col:'#58b4de'},bronce:{n:'Bronce 4 mm',c:540,col:'#d4a373'},espejo:{n:'Espejo 4 mm',c:590,col:'#c9d6df'}};
const TEMPL_M2=420,LABOR=75,VISITA=100,FLETE=120;
const CLIENTES=['Doña Marta','Don Julio','Licda. Paola','Seño Rosa','Ing. Méndez','Don Beto','Familia López','Arq. Castillo','Doña Chepita','Don Neto','Dra. Ajú','Familia Xicará','Don Chus','Licda. Morales','Profe Toño'];
const EMP={rest:['Restaurante El Fogón','Cafetería La Ceiba','Comedor Doña Tere'],hotel:['Hotel Las Flores','Hotel Casa Antigua','Hotel Pacífico'],colegio:['Colegio Belén','Colegio San José','Liceo Guatemala'],ofic:['Oficinas Grupo Atlántico','Bufete Méndez & Asociados','Coworking Cayalá'],edif:['Torre Reforma','Edificio Vista Hermosa','Condominio Los Álamos'],muni:['Municipalidad de Mixco','Municipalidad de Villa Nueva','Municipalidad de Antigua Guatemala'],mall:['Centro Comercial Valle Verde','Plaza Los Volcanes','Mall Las Ceibas']};
const RIVALES=['Vidriería El Cristal','Aluminios del Sur','Vidrios Hermanos Paz','Cristalería Monte Sion'];

const TOOLS={
 aceite:{n:'Cortavidrio de aceite',ic:'🖊️',c:350,d:'Tu trazo puede desviarse el doble sin que se quiebre el vidrio.'},
 angular:{n:'Pulidora con disco de diamante',ic:'💿',c:1200,d:'Pules los cantos el doble de rápido.'},
 taladro:{n:'Taladro con brocas de diamante',ic:'🔩',c:900,d:'Desbloquea repisas, espejos con perforaciones y contratos de hotel.'},
 laser:{n:'Medidor láser',ic:'📡',c:800,d:'Mide los huecos solo y sin error.'},
 ventosas:{n:'Ventosas dobles',ic:'🫳',c:650,d:'Para cargar e instalar piezas grandes: puertas templadas y fachadas.'},
 mesa:{n:'Mesa de corte con escuadra',ic:'📐',c:2800,d:'El corte sigue la escuadra: líneas perfectas y 30% más rápido.'},
 aluminio:{n:'Kit de aluminio',ic:'🪚',c:3200,d:'Sierra ingletadora y troqueladora: desbloquea ventanas, vitrinas y contratos de colegios.'},
 pickup:{n:'Pickup usado',ic:'🛻',c:14000,mes:600,d:`Sin flete en instalaciones (Q${FLETE} c/u) y +1 cliente al día. Gasolina Q600 al mes.`},
 andamio:{n:'Andamio',ic:'🏗️',c:4500,d:'Instalar en segundo piso: contratos de edificios.'},
 canteadora:{n:'Biseladora',ic:'💎',c:15000,lvl:2,d:'Espejos biselados (pagan el doble) y pulido automático perfecto.'},
 cnc2:{n:'CNC doble puente con carga automática',ic:'🏗️',c:180000,lvl:3,d:'Corta casi solo: calidad 98 y 12 veces más rápido. La usan tus cortadores.'},
 hornoInd:{n:'Línea de templado industrial',ic:'🏭',c:650000,lvl:4,d:'El templado sale al momento, de calidad 94 y al 30% del costo.'},
 lavVert:{n:'Lavadora vertical industrial',ic:'🌊',c:60000,lvl:3,d:'+8 de calidad en cada instalación.'},
 grua:{n:'Puente grúa con ventosas',ic:'🪝',c:75000,lvl:3,d:'Armar e instalar 30% más rápido: tu equipo mueve piezas grandes sin esfuerzo.'},
 carretilla:{n:'Carretilla porta-vidrio',ic:'🛒',c:1500,d:'Instalaciones 30 minutos más rápidas.'},
 compresor:{n:'Compresor y remachadora neumática',ic:'💨',c:2500,d:'Armar aluminio 30% más rápido.'},
 lavadora:{n:'Lavadora de vidrio',ic:'🫧',c:6000,d:'+6 de calidad en cada instalación.'},
 arenadora:{n:'Arenadora (sandblast)',ic:'🌫️',c:8500,d:'Desbloquea vidrio esmerilado para baños y oficinas (paga más).'},
 cnc:{n:'Mesa de corte CNC',ic:'🦾',c:45000,lvl:2,d:'Corta sola: calidad 96, casi nunca quiebra y 5 veces más rápido.'},
 camion:{n:'Camión con rack para vidrio',ic:'🚚',c:55000,lvl:2,mes:1200,d:'+2 clientes al día e instalaciones 1 hora más rápidas. Diésel Q1,200 al mes.'},
 horno:{n:'Horno de templado',ic:'🔥',c:90000,lvl:3,d:'Templas en tu taller: no esperas 3 días a la fábrica y cuesta 40% menos.'},
 ia:{n:'Asistente IA',ic:'🤖',c:0,mes:300,d:'Acomoda tus cortes, te aconseja al cotizar, revisa contratos, organiza el día y responde tus preguntas. Q300 al mes.'}};

const STEP={medir:['📏','Medir',''],cortar:['✂️','Cortar',''],pulir:['✨','Pulir cantos',''],taladrar:['🔩','Perforar','taladro'],armar:['🔧','Armar aluminio','aluminio'],instalar:['🛠️','Instalar',''],fabrica:['🏭','Fábrica',''],biselar:['💎','Biselar','canteadora'],esmerilar:['🌫️','Esmerilar','arenadora']};

const TY={
 urg:{n:'Reposición de vidrio',ic:'🔨',g:()=>Math.random()<.25?'bronce':'claro4',need:[],rep:0,w:1.1,meas:1,steps:[['medir',.5],['cortar'],['instalar',1]],dims:()=>[rint(35,90),rint(35,110)],days:()=>1,mult:1.4,ex:25,inst:1},
 esp:{n:'Espejo de baño',ic:'🪞',g:()=>'espejo',need:[],rep:0,w:2,steps:[['cortar'],['pulir',1]],dims:()=>[rint(4,9)*10,rint(5,12)*10],days:()=>rint(2,3),ex:40},
 espB:{n:'Espejo biselado',ic:'💎',g:()=>'espejo',need:['canteadora'],rep:50,w:1.2,steps:[['cortar'],['biselar',1.5]],dims:()=>[rint(5,10)*10,rint(6,14)*10],days:()=>rint(2,4),ex:60,mult:2},
 mesa:{n:'Vidrio para mesa',ic:'🍽️',g:()=>'claro6',need:[],rep:0,w:1.5,steps:[['cortar'],['pulir',1.5]],dims:()=>[rint(6,12)*10,rint(6,18)*10],days:()=>rint(2,4),ex:0},
 rep:{n:'Repisas de vidrio',ic:'📚',g:()=>'claro6',need:['taladro'],rep:0,w:1.4,multi:()=>rint(2,4),steps:[['cortar'],['pulir',1],['taladrar',.5],['instalar',.5]],dims:()=>[rint(2,3)*10,rint(5,9)*10],days:()=>rint(2,4),ex:35,inst:1},
 vent:{n:'Ventana corrediza',ic:'🪟',g:()=>Math.random()<.3?'bronce':'claro4',need:['aluminio'],rep:0,w:2.4,meas:1,steps:[['medir',.5],['cortar'],['armar',3],['instalar',1.5]],dims:()=>[rint(90,190),rint(80,140)],days:()=>rint(3,5),ex:0,alu:1,inst:1},
 vit:{n:'Vitrina para tienda',ic:'🏪',g:()=>'claro6',need:['aluminio'],rep:55,w:1.2,steps:[['cortar'],['pulir',1],['armar',3],['instalar',1]],dims:()=>[rint(8,15)*10,rint(6,10)*10],days:()=>rint(4,6),ex:350,inst:1},
 esm:{n:'Vidrio esmerilado',ic:'🌫️',g:()=>'claro6',need:['arenadora'],rep:45,w:1.2,steps:[['cortar'],['esmerilar',1.5],['instalar',1]],dims:()=>[rint(6,10)*10,rint(8,20)*10],days:()=>rint(3,5),ex:60,mult:1.5,inst:1},
 ventT:{n:'Ventana con vidrio templado',ic:'🪟',g:()=>'templado',need:['aluminio'],rep:65,w:.6,meas:1,steps:[['medir',.5],['fabrica'],['armar',3],['instalar',1.5]],dims:()=>[rint(90,180),rint(90,150)],days:()=>rint(6,9),ex:0,alu:1,inst:1},
 cancel:{n:'Cancel de baño templado',ic:'🛁',g:()=>'templado',need:['ventosas','taladro'],rep:60,w:.9,meas:1,steps:[['medir',.5],['fabrica'],['instalar',2]],dims:()=>[rint(80,140),rint(180,195)],days:()=>rint(5,7),ex:550,inst:1},
 baran:{n:'Barandal de vidrio templado',ic:'🛗',g:()=>'templado',need:['ventosas','taladro','andamio'],rep:70,w:.5,meas:1,steps:[['medir',.5],['fabrica'],['instalar',2.5]],dims:()=>[rint(100,200),rint(90,110)],days:()=>rint(6,8),ex:900,inst:1},
 pta:{n:'Puerta de baño templada',ic:'🚿',g:()=>'templado',need:['ventosas','taladro'],rep:60,w:1,meas:1,steps:[['medir',.5],['fabrica'],['instalar',2.5]],dims:()=>[rint(60,90),rint(180,195)],days:()=>rint(5,7),ex:450,inst:1},
 fach:{n:'Fachada de local',ic:'🏬',g:()=>'claro6',need:['ventosas','aluminio'],rep:68,w:.8,meas:1,steps:[['medir',.5],['cortar'],['armar',4],['instalar',3]],dims:()=>[rint(300,460),rint(200,228)],days:()=>rint(5,7),ex:0,alu:1,inst:1}};
const CT={
 rest:{n:'Vidrios para mesas',who:'rest',ic:'🍽️',L:[{t:'mesa',N:[8,14]}],hit:2,rep:35},
 hotel:{n:'Espejos con perforaciones para habitaciones',who:'hotel',ic:'🏨',L:[{t:'esp',N:[8,16],holes:2}],hit:2,rep:45,need:['taladro']},
 colegio:{n:'Ventanas para aulas',who:'colegio',ic:'🏫',L:[{t:'vent',N:[10,18]}],hit:3,rep:50},
 ofic:{n:'Puertas templadas para oficinas',who:'ofic',ic:'🏢',L:[{t:'pta',N:[4,8]}],hit:2,rep:60},
 edif:{n:'Ventanas en 2º y 3er piso',who:'edif',ic:'🏙️',L:[{t:'vent',N:[14,24]}],hit:3,rep:65,need:['andamio'],alto:1},
 divi:{n:'Divisiones esmeriladas para oficinas',who:'ofic',ic:'🌫️',L:[{t:'esm',N:[8,14]}],hit:2,rep:55},
 lic:{n:'Ventanas para escuela pública',who:'muni',ic:'🏛️',L:[{t:'vent',N:[16,26]}],hit:3,rep:40,bid:1},
 casas:{n:'Condominio: ventanas y canceles',who:'edif',ic:'🏘️',L:[{t:'vent',N:[20,40]},{t:'cancel',N:[10,20]}],hit:3,rep:62,lvl:2},
 edif100:{n:'100 ventanas templadas para edificio',who:'edif',ic:'🏢',L:[{t:'ventT',N:[95,110]}],hit:4,rep:70,lvl:3,need:['andamio'],alto:1},
 hotelN:{n:'Hotel nuevo: canceles, espejos y puertas',who:'hotel',ic:'🏨',L:[{t:'cancel',N:[40,80]},{t:'esp',N:[40,80],holes:2},{t:'pta',N:[10,25]}],hit:4,rep:72,lvl:3,need:['taladro']},
 torre:{n:'Torre de apartamentos completa',who:'edif',ic:'🏙️',L:[{t:'ventT',N:[60,110]},{t:'cancel',N:[30,70]},{t:'baran',N:[15,40]}],hit:5,rep:76,lvl:3,need:['andamio'],alto:1},
 mall:{n:'Centro comercial',who:'mall',ic:'🛍️',L:[{t:'fach',N:[8,16]},{t:'vit',N:[15,30]},{t:'pta',N:[10,20]}],hit:4,rep:78,lvl:4}};

// Prestamistas (ficticios): banco barato con requisitos, cooperativa intermedia y prestamista caro sin requisitos
const LENDERS={
 banco:{n:'Banco del País · Crédito PYME',ic:'🏦',tasa:.18,plazos:[6,12,24],req:()=>S.rep>=55&&mon()>=2,reqTxt:'Reputación 55 y 1 mes de historial',max:()=>Math.max(15000,Math.round(avgIn()*1.5/1000)*1000),ratio:.4},
 coop:{n:'Cooperativa El Progreso',ic:'🤝',tasa:.26,plazos:[6,12],req:()=>S.rep>=40,reqTxt:'Reputación 40',max:()=>Math.max(10000,Math.round(avgIn()*.8/1000)*1000),ratio:.5},
 rebuild:{n:'Crédito para reconstruir historial',ic:'🌱',tasa:.3,plazos:[3,6],req:()=>true,reqTxt:'Para cualquier historial, aunque esté muy malo',max:()=>Math.min(25000,3000+2500*(S.rebuildDone||0)),ratio:.5},
 presta:{n:'Don Chepe · Préstamos al instante',ic:'💸',tasa:1.2,plazos:[3],req:()=>true,reqTxt:'Sin requisitos',max:()=>8000,ratio:9}};
const cred=()=>S.cred==null?650:S.cred;
const credTxt=c=>c>=750?['Excelente','#2fbf7f']:c>=670?['Bueno','#7cd992']:c>=580?['Regular','#f2c14e']:c>=480?['Malo','#ff8a6b']:['Muy malo','#e74c3c'];
const CREDMIN={banco:620,coop:520,indus:650,presta:0,rebuild:0};
// Con mal historial, banco y cooperativa cobran más interés.
const mRate=k=>LENDERS[k].tasa/12*(k==='presta'||k==='rebuild'?1:1+Math.max(0,680-cred())/400);
const cuotaOf=(P,r,n)=>Math.round(P*r/(1-Math.pow(1+r,-n)));
const avgIn=()=>{const h=(S.hist||[]).slice(-3);return h.length?h.reduce((a,b)=>a+b,0)/h.length:0};
const debt=()=>(S.loans||[]).reduce((a,l)=>a+l.bal,0);
let S=null,tab='ped',cut=null,cutSrc=null,sel=null,chat=[];
const mon=()=>Math.floor((S.day-1)/DPM)+1,dom=()=>(S.day-1)%DPM+1,pf=()=>Math.pow(1.03,mon()-1);
const hrsMax=()=>9;
const rent=m=>Math.round(LOC[(S.lvl||1)-1].renta*Math.pow(1.03,(m||mon())-1)/10)*10;
const tF=()=>S.factory?.3:1;
const monthCosts=()=>{const c=[['Renta del local',rent()],['Luz, agua e internet',700]];for(const e of S.emp||[])c.push([`Sueldo: ${e.n} (${ROLES[e.r].n})`,e.sal]);if(typeof remoteN==='function'&&remoteN())c.push([`Internet y teléfono (${remoteN()} desde casa)`,remoteN()*REMOTO]);for(const k in TOOLS)if(S.tools[k]&&TOOLS[k].mes)c.push([k==='ia'?'Suscripción Asistente IA':k==='camion'?'Diésel del camión':'Gasolina del pickup',TOOLS[k].mes]);for(const l of S.loans||[])if(l.start<mon())c.push([`Cuota: ${LENDERS[l.k].n.split(' ·')[0]}`,l.cuota]);if((S.arrears||0)>0)c.push(['⚠️ Deuda atrasada (con mora)',S.arrears]);return c};
const matF=()=>(S.emp||[]).some(e=>e.r==='cont')?.92:1;
const costsTot=()=>monthCosts().reduce((a,c)=>a+c[1],0);
const cutT=()=>S.tools.cnc2?.02:S.tools.cnc?.05:S.tools.mesa?.17:.25;
const h1=n=>(Math.round(n*100)/100).toString().replace('.',',')+' h';
const area=p=>p.w*p.h/1e4;
const has=k=>!!S.tools[k];
const missing=need=>(need||[]).filter(k=>!has(k));
const save=()=>{if(S)Store.set(SAVE,S)};
function log(t){S.log.unshift({d:S.day,t});if(S.log.length>80)S.log.length=80}
function money(v,why){S.cash+=v;if(v>=0)S.ms.in+=v;else S.ms.out+=-v}

function newGame(name){S={v:2,name:name||'La Transparencia',day:1,cash:4000,rep:45,hrs:9,stock:{claro4:1,claro6:1,bronce:0,espejo:1},ret:[],req:[],ord:[],cons:[],cofs:[],bids:[],tools:{},staff:{},ms:{in:0,out:0},tot:{gan:0,done:0,late:0,broken:0,cuts:0,q:0,qn:0,sheets:0,nofit:0},log:[],seq:1,tut:0,loans:[],hist:[],emp:[],cands:[],pol:'auto',brief:true,wk:{},report:[],lvl:1,claims:[]};genCands();genRequests();genOffers(true);save()}

// ---------- pedidos: armado y precio ----------
function piecesOf(t,W,H,o){const P=(w,h)=>({w:Math.round(w),h:Math.round(h),cut:false});
 switch(t){case 'vent':case 'ventT':{const w=Math.round(W/2)+4;return[P(w,H-6),P(w,H-6)]}
  case 'cancel':{const w=Math.round(W/2)+3;return[P(w,H-2),P(w,H-2)]}
  case 'baran':return[P(W-2,H)];
  case 'vit':{const D=o.D||40;return[P(W,H),P(D,H),P(D,H),P(W,D),P(W,D)]}
  case 'pta':return[P(W-1,H-1)];
  case 'fach':{const k=Math.ceil(W/115),w=Math.floor(W/k)-1;return Array.from({length:k},()=>P(w,H-2))}
  case 'rep':return Array.from({length:o.cnt||3},()=>P(W,H));
  default:return[P(W,H)]}}
function makeOrder(tk,opt){const T=TY[tk],[W,H]=opt&&opt.W?[opt.W,opt.H]:T.dims();const o={id:S.seq++,t:tk,n:T.n,ic:T.ic,cl:opt&&opt.cl||pick(CLIENTES),g:opt&&opt.g||T.g(),W,H,meas:!!T.meas,inst:!!T.inst,ex:T.ex,mult:T.mult||1,steps:T.steps.map(s=>({k:s[0],h:s[1]||0,done:false,q:null}))};
 if(tk==='vit')o.D=rint(3,5)*10;if(tk==='rep')o.cnt=T.multi();
 const holes=opt&&opt.holes!=null?opt.holes:(tk==='esp'&&has('taladro')&&Math.random()<.4?2:0);if(holes){o.holes=holes;if(!o.steps.some(s=>s.k==='taladrar'))o.steps.push({k:'taladrar',h:.5,done:false,q:null});if(tk==='esp')o.n='Espejo con perforaciones'}
 if(tk==='rep')o.holes=Math.min(4,o.cnt*2);
 o.pcs=o.meas?[]:piecesOf(tk,W,H,o);o.truePcs=piecesOf(tk,W,H,o);
 if(T.alu)o.ex=Math.round((W+H)*2/100*55);
 if(opt&&opt.alto)o.alto=1;
 if(o.steps.some(s=>s.k==='taladrar')&&!o.holes)o.holes=2;
 Object.assign(o,priceOf(o));return o}
function hoursOf(o){return o.steps.reduce((a,s)=>a+s.h,0)+o.truePcs.length*.25}
function priceOf(o){const a=o.truePcs.reduce((x,p)=>x+area(p),0);const mat=o.g==='templado'?a*TEMPL_M2*pf():a/(SW*SH/1e4)*GL[o.g].c*pf()*1.3;
 const fair=Math.round(((mat+o.ex*pf())*1.2+hoursOf(o)*LABOR*pf()+(o.inst?VISITA*pf():0))*o.mult/5)*5;return{mat:Math.round(mat),fair}}
function quoteOpts(o){const f=o.fair,r=S.rep;const vb=((S.emp||[]).some(e=>e.r==='gerC')?.05:0)+((S.emp||[]).some(e=>e.r==='aten')?.05:0);return[['Bajo',Math.round(f*.9/5)*5,.95],['Justo',f,clamp(.45+(r-50)/100+vb,.25,.8)],['Alto',Math.round(f*1.2/5)*5,clamp(.18+(r-50)/120+vb,.06,.47)]]}
const availTypes=()=>Object.entries(TY).filter(([k,t])=>S.rep>=t.rep&&!missing(t.need).length);
function genRequests(){let n=2+Math.floor((S.rep-40)/20)+(has('pickup')?1:0)+(has('camion')?2:0)+(S.emp||[]).filter(e=>e.r==='mkt').length*2+LOC[(S.lvl||1)-1].clients+((S.camp||0)>S.day?3:0)+Math.floor((S.emp||[]).filter(e=>ROLES[e.r].does.length).length*1.2)+rint(-1,1);n=clamp(n,1,14);S.req=[];const pool=availTypes();
 for(let i=0;i<n;i++){let tot=pool.reduce((a,[,t])=>a+t.w,0),x=Math.random()*tot,key=pool[0][0];for(const[k,t]of pool){x-=t.w;if(x<=0){key=k;break}}
  const o=makeOrder(key);o.days=Math.max(1,TY[key].days()-(mon()>=5?1:0));S.req.push(o)}}
function answer(id,k){const r=S.req.find(x=>x.id===id);if(!r)return;S.req=S.req.filter(x=>x!==r);if(k<0){redraw();return}
 const [,price,p]=quoteOpts(r)[k];
 if(Math.random()>p){if(BATCH)return;toast(`${r.cl} dijo que lo va a pensar… y se fue a otra vidriería.`);SFX.soft();save();render();return}
 const ant=Math.round(price*.5),ex=Math.round(r.ex*pf()*matF()),fab=0;
 Object.assign(r,{due:S.day+r.days,price,paid:ant});delete r.days;
 money(ant);money(-(ex+fab));S.ord.push(r);
 log(`🤝 ${r.cl} aceptó: ${r.n} por ${fmt(price)}. Anticipo ${fmt(ant)}${ex?`, materiales ${fmt(ex)}`:''}.`);
 if(BATCH)return;toast(`🤝 ¡Trato! Te dieron ${fmt(ant)} de anticipo`);SFX.coin();save();render()}

// ---------- pasos de trabajo ----------
const curStep=o=>o.steps.find(s=>!s.done);
const allCut=o=>o.pcs.length>0&&o.pcs.every(p=>p.cut);
const ready=o=>o.steps.every(s=>s.done);
const autoQ=()=>58;
let BATCH=false;
const redraw=()=>{if(!BATCH){save();render()}};
function stepNeed(o,s){const need=[];const t=STEP[s.k][2];if(t&&!has(t))need.push(t);if(s.k==='instalar'){if(o.truePcs.some(p=>area(p)>1.2)&&!has('ventosas'))need.push('ventosas');if(o.alto&&!has('andamio'))need.push('andamio')}return need}
function refreshCutStep(o){const s=o.steps.find(x=>x.k==='cortar');if(!s||s.done)return;if(allCut(o)){s.done=true;const q=o.pcs.map(p=>p.q||70);s.q=Math.round(q.reduce((a,b)=>a+b,0)/q.length)}}
function stepHours(o,s){let h=s.h;if(s.k==='pulir'&&has('angular'))h/=2;if(s.k==='medir'&&has('laser'))h=.25;if(s.k==='armar'&&has('compresor'))h*=.7;if(s.k==='armar'&&has('grua'))h*=.7;if(s.k==='instalar'){if(has('grua'))h*=.7;if(has('carretilla'))h=Math.max(.5,h-.5);if(has('camion'))h=Math.max(.5,h-1);if((S.emp||[]).some(e=>e.r==='chof')&&(has('pickup')||has('camion')))h=Math.max(.5,h-.5)}if(s.k==='fabrica')h=2;return Math.round(h*100)/100}
// mode: 'play' (lo haces tú con minijuego), 'auto' (tú, rápido), 'emp' (el mejor empleado disponible)
function doStep(id,mode){const o=S.ord.find(x=>x.id===id);if(!o)return;const s=curStep(o);if(!s)return;
 if(s.k==='cortar'){if(mode==='emp'){const r=autoCutAll('team',false,o.g);if(!BATCH){save();render();toast(r.length?r.join(' · '):'Ningún cortador tiene horas o falta vidrio.')}return}toTaller(o.g);return}
 if(s.k==='fabrica'&&!o.fabNow)return toast('El templado todavía viene en camino de la fábrica.');
 const nd=stepNeed(o,s);if(nd.length)return toast(`Necesitas: ${nd.map(k=>TOOLS[k].n).join(', ')}.`);
 const h=stepHours(o,s);let who=null;
 if(mode==='emp'){who=bestEmp(s.k,h);if(!who)return toast('Nadie de tu equipo puede hacer esto ahora (o ya no tiene horas).')}else if(S.hrs+1e-9<h)return toast(`Necesitas ${h1(h)} y te quedan ${h1(S.hrs)} hoy.`);
 const charge=x=>{if(who){who.hrs-=x;empXp(who)}else{S.hrs-=x;S.wk[s.k]=(S.wk[s.k]||0)+x}};
 const qa=()=>who?empQ(who,s.k):autoQ();
 const fin=q=>{s.done=true;s.q=Math.round(clamp(q+(s.k==='instalar'&&has('lavadora')?6:0)+(s.k==='instalar'&&has('lavVert')?8:0)+pmBonus(o),0,100));charge(h);
  if(s.k==='instalar'&&!has('pickup')&&!has('camion')&&!o.cid){money(-FLETE);log(`🚚 Flete para instalar ${o.n}: ${fmt(FLETE)}.`)}
  redraw();if(ready(o)&&!o.cid&&!BATCH)toast(`✅ ¡Listo para entregar!${who?` (lo hizo ${who.n.split(' ')[0]})`:''}`)};
 switch(s.k){
  case 'medir':{const ap=(a,b)=>{applyMeasure(o,a,b);charge(h);redraw()};
   if(has('laser')){ap(o.W,o.H);if(!BATCH)toast(`📡 Láser: ${o.W}×${o.H} cm`);return}
   if(who){const e=()=>Math.random()<.35+who.sk*.13?0:pick([-2,-1,1,2]);ap(o.W+e(),o.H+e());return}
   if(mode==='auto'){const e=()=>(Math.random()<.45?0:pick([-3,-2,2,3]));ap(o.W+e(),o.H+e());toast('📏 Medido a la carrera…');return}
   mgMeasure(o.W,'el ancho',a=>mgMeasure(o.H,'el alto',b=>ap(a,b)));return}
  case 'pulir':if(mode!=='play'||has('canteadora'))return fin(has('canteadora')?92:qa());return mgPolish(q=>fin(q));
  case 'taladrar':{const crack=()=>{charge(h);crackPiece(o);redraw()};
   if(mode!=='play')return Math.random()<(who?(6-who.sk)*.025:.15)?crack():fin(qa());
   return mgDrill(Math.min(4,o.holes||2),(q,cr)=>cr?crack():fin(q))}
  case 'armar':return fin(who?empQ(who,'armar'):75);
  case 'biselar':return fin(92);
  case 'esmerilar':return fin(who?empQ(who,'esmerilar'):85);
  case 'fabrica':{money(-Math.round(o.mat*.6*tF()));o.pcs=piecesOf(o.t,o.mW||o.W,o.mH||o.H,o).map(p=>({...p,cut:true,q:90}));delete o.fabNow;log(`🔥 Templaste en tu horno: ${o.n}.`);return fin(90)}
  case 'instalar':{if(o.bad)return noFit(o,h,who);if(mode!=='play')return fin(qa());return mgSeal(q=>fin(q))}}}
function applyMeasure(o,a,b){const err=Math.max(Math.abs(a-o.W),Math.abs(b-o.H));const q=clamp(100-err*22,10,100);
 const group=o.cid?S.ord.filter(x=>x.cid===o.cid&&x.t===o.t&&x.meas&&!x.steps[0].done):[o];
 for(const x of group){x.mW=a;x.mH=b;x.bad=err>1;x.pcs=piecesOf(x.t,a,b,x);x.steps[0].done=true;x.steps[0].q=q;if(x.g==='templado'){x.pcs=[];if(has('hornoInd')){money(-Math.round(x.mat*.3*tF()));x.pcs=piecesOf(x.t,a,b,x).map(p=>({...p,cut:true,q:94}));const fs=x.steps.find(z=>z.k==='fabrica');if(fs){fs.done=true;fs.q=94}}else if(has('horno')){x.fabNow=true}else{x.fab=S.day+3;money(-Math.round(x.mat*tF()));log(`🏭 Pediste el templado ${a-1}×${b-1} a la fábrica: ${fmt(x.mat)}. Llega en 3 días.`)}}}
 log(`📏 Mediste ${a}×${b} cm${o.cid?` (para ${group.length} unidades)`:''}.`);
 toast(err===0?'📏 ¡Medida exacta!':err<=1?'📏 Buena medida (±1 cm)':`📏 Anotado ${a}×${b} cm`);SFX.tick()}
function noFit(o,h,who){if(who)who.hrs-=Math.min(h,1);else S.hrs-=Math.min(h,1);S.tot.nofit++;S.rep=clamp(S.rep-2,0,100);
 log(`😬 ¡No cupo! ${o.n} de ${o.cl}: mediste ${o.mW}×${o.mH} y el hueco es ${o.W}×${o.H}. Hay que cortar de nuevo.`);
 o.pcs=piecesOf(o.t,o.W,o.H,o);o.mW=o.W;o.mH=o.H;o.bad=false;let after=false;for(const s of o.steps){if(s.k==='cortar'||s.k==='fabrica')after=true;if(after&&s.k!=='instalar'){s.done=false;s.q=null}}
 if(o.g==='templado'){o.pcs=[];if(has('horno'))o.fabNow=true;else{o.fab=S.day+3;money(-o.mat);log(`🏭 Pediste otra vez el templado a la fábrica: ${fmt(o.mat)}.`)}}
 SFX.bad();if(BATCH){log(`😬 ${who?who.n.split(' ')[0]+' fue a instalar y':''} no cupo ${o.n}: hay que rehacerlo.`);return}save();render();showModal({title:'😬 ¡No cupo!',html:`<p>Al presentar el vidrio en el hueco, no entró bien: mediste <b>${o.mW}×${o.mH}</b>… bueno, ahora ya sabes que el hueco real es <b>${o.W}×${o.H} cm</b>.</p><p class="mut">Hay que volver a cortar${o.g==='templado'?' (y pedir otra vez a la fábrica)':''}. Mide con calma: alinea el gancho de la cinta justo en la orilla del hueco.</p>`,buttons:[['Ni modo',null]]})}
function crackPiece(o){const i=Math.floor(Math.random()*o.pcs.length);if(o.pcs[i])o.pcs[i].cut=false;S.tot.broken++;let after=false;for(const s of o.steps){if(s.k==='cortar'){after=true;s.done=false;s.q=null;continue}if(after){s.done=false;s.q=null}}
 log(`💥 Se rajó una pieza al perforar (${o.n}). Hay que cortarla de nuevo.`);SFX.bad();toast('💥 ¡Se rajó el vidrio al perforar!')}
function orderQ(o){const q=o.steps.filter(s=>s.q!=null).map(s=>s.q);return q.length?Math.round(q.reduce((a,b)=>a+b,0)/q.length):70}
function deliver(id,quiet){const o=S.ord.find(x=>x.id===id);if(!o||!ready(o)||o.cid)return;const late=Math.max(0,S.day-o.due),q=orderQ(o);
 let pen=Math.round(o.price*.1*late),tip=0,comp=0;if(q>=88)tip=Math.round(o.price*.07);if(q<60&&!(S.emp||[]).some(e=>e.r==='aten'))comp=Math.round(o.price*.15);if(q<70)maybeClaim(o);
 const pay=o.price-o.paid-pen-comp+tip;money(pay);S.tot.gan+=o.price-pen-comp+tip;S.tot.done++;if(late)S.tot.late++;S.tot.q+=q;S.tot.qn++;
 let dr=late?-4*late:Math.max(1,Math.round((100-S.rep)/25))+(o.due-S.day>=1?1:0);if(q>=88)dr+=1;if(q<60)dr-=3;S.rep=clamp(S.rep+dr,0,100);S.ord=S.ord.filter(x=>x!==o);
 log(`📦 Entregaste ${o.n} a ${o.cl} (calidad ${q}): cobraste ${fmt(pay)}${tip?`, propina ${fmt(tip)}`:''}${comp?`, descuento por queja ${fmt(comp)}`:''}${pen?`, atraso −${fmt(pen)}`:''}. Reputación ${dr>0?'+':''}${dr}.`);
 if(comp)S.tot.comp=(S.tot.comp||0)+1;S.tot.pen=(S.tot.pen||0)+pen;if(quiet)return pay;(late||comp?SFX.soft:SFX.coin)();save();render();
 const said=q>=88?pick(['¡Quedó precioso! Lo voy a recomendar.','¡Qué buen trabajo! Aquí está su propina.','Bien profesional, muchas gracias.']):q>=60?pick(['Gracias, quedó bien.','Bueno, gracias por la entrega.','Está bien, gracias.']):pick(['Mmm… tiene los cantos feos y quedó con silicón chueco.','No quedó como esperaba, le voy a descontar.']);
 showModal({title:late?'📦 Entregado con atraso':'📦 ¡Entregado!',html:`${installSVG(o)}<p style="margin:10px 0 4px"><b>${esc(o.cl)}:</b> “${said}”</p><div class="kv"><span>Calidad del trabajo</span><b>${q} ${q>=88?'⭐⭐⭐':q>=72?'⭐⭐':q>=60?'⭐':'⚠️'}</b></div><div class="kv"><span>Cobraste</span><b class="pos">${fmt(pay)}</b></div><div class="kv"><span>Reputación</span><b>${dr>0?'+':''}${dr}</b></div>`,buttons:[['Seguir',null]]})}

// ---------- taller y corte ----------
function piecesFor(g){const out=[];for(const o of S.ord)if(o.g===g)o.pcs.forEach((p,i)=>{if(!p.cut&&o.steps.find(s=>s.k==='cortar'&&!s.done))out.push({o,i,p})});return out}
function setCut(g,src){const R=src==='new'?{w:SW,h:SH}:S.ret.find(r=>r.id===src);if(!R)return false;cut={g,src,W:R.w,H:R.h,placed:[]};const f=piecesFor(g)[0];sel=f?{oid:f.o.id,i:f.i,rot:false}:null;return true}
function startCut(g,src){if(setCut(g,src))render()}
const isPlaced=(oid,i)=>cut&&cut.placed.some(x=>x.oid===oid&&x.i===i);
const overlaps=(px,py,w,h)=>cut.placed.some(q=>px<q.x+q.w&&px+w>q.x&&py<q.y+q.h&&py+h>q.y);
function boardTap(ev){if(!cut)return;const svg=ev.currentTarget,b=svg.getBoundingClientRect();const x=(ev.clientX-b.left)/b.width*cut.W,y=(ev.clientY-b.top)/b.height*cut.H;
 const hit=cut.placed.findIndex(q=>x>=q.x&&x<q.x+q.w&&y>=q.y&&y<q.y+q.h);if(hit>=0){cut.placed.splice(hit,1);SFX.soft();render();return}
 if(!sel)return toast('Primero elige una pieza de abajo.');
 const o=S.ord.find(z=>z.id===sel.oid),p=o.pcs[sel.i],w=sel.rot?p.h:p.w,h=sel.rot?p.w:p.h;
 if(w>cut.W||h>cut.H)return toast('Esa pieza no cabe en este vidrio. Prueba girarla.');
 const px=clamp(Math.floor(x/U)*U,0,cut.W-w),py=clamp(Math.floor(y/U)*U,0,cut.H-h);
 if(overlaps(px,py,w,h))return toast('Se encima con otra pieza.');
 cut.placed.push({oid:sel.oid,i:sel.i,x:px,y:py,w,h});SFX.tick();nextSel();render()}
function nextSel(){const n=piecesFor(cut.g).find(z=>!isPlaced(z.o.id,z.i));sel=n?{oid:n.o.id,i:n.i,rot:false}:null}
function freeRects(W,H,occ){const gw=Math.floor(W/U),gh=Math.floor(H/U),out=[];const g=[];for(let y=0;y<gh;y++)g.push(new Array(gw).fill(0));
 for(const q of occ)for(let y=Math.floor(q.y/U);y<Math.min(gh,Math.ceil((q.y+q.h)/U));y++)for(let x=Math.floor(q.x/U);x<Math.min(gw,Math.ceil((q.x+q.w)/U));x++)g[y][x]=1;
 for(let k=0;k<3;k++){const ps=[];for(let y=0;y<=gh;y++)ps.push(new Array(gw+1).fill(0));for(let y=0;y<gh;y++)for(let x=0;x<gw;x++)ps[y+1][x+1]=g[y][x]+ps[y][x+1]+ps[y+1][x]-ps[y][x];
  let best=null,ba=0;for(let y1=0;y1<gh;y1++)for(let x1=0;x1<gw;x1++){if(g[y1][x1])continue;for(let y2=y1+1;y2<=gh;y2++){if(g[y2-1][x1])break;for(let x2=x1+1;x2<=gw;x2++){if(ps[y2][x2]-ps[y1][x2]-ps[y2][x1]+ps[y1][x1])break;const a=(x2-x1)*(y2-y1);if(a>ba&&x2-x1>=2&&y2-y1>=2){ba=a;best=[x1,y1,x2,y2]}}}}
  if(!best||ba<12)break;const[x1,y1,x2,y2]=best;for(let y=y1;y<y2;y++)for(let x=x1;x<x2;x++)g[y][x]=1;out.push({w:(x2-x1)*U,h:(y2-y1)*U})}
 return out}
// IA: acomoda las piezas pendientes con el método "abajo-izquierda", probando ambas orientaciones, de la más grande a la más chica
function nest(){const pend=piecesFor(cut.g).filter(z=>!isPlaced(z.o.id,z.i)).sort((a,b)=>Math.max(b.p.w,b.p.h)*Math.min(b.p.w,b.p.h)-Math.max(a.p.w,a.p.h)*Math.min(a.p.w,a.p.h));let n=0;
 for(const z of pend){let best=null;for(const rot of [false,true]){const w=rot?z.p.h:z.p.w,h=rot?z.p.w:z.p.h;if(w>cut.W||h>cut.H)continue;
   outer:for(let y=0;y+h<=cut.H;y+=U)for(let x=0;x+w<=cut.W;x+=U){if(!overlaps(x,y,w,h)){if(!best||y<best.y||(y===best.y&&x<best.x))best={x,y,w,h};break outer}}}
  if(best){cut.placed.push({oid:z.o.id,i:z.i,...best});n++}}
 nextSel();return n}
function iaNest(){if(!cut)return;const n=nest();SFX.ok();render();toast(n?`🤖 Acomodé ${n} pieza${n>1?'s':''}. Revisa y corta.`:'🤖 Ya no cabe ninguna otra pieza aquí.')}
function doCut(mode,who,quiet){if(!cut||!cut.placed.length)return quiet?null:toast('Pon al menos una pieza en el vidrio.');const need=cut.placed.length*cutT();
 if(mode==='emp'){who=who||bestEmp('cortar',need);if(!who)return quiet?null:toast('Ningún cortador de tu equipo tiene horas.')}else if(S.hrs+1e-9<need)return quiet?null:toast(`Necesitas ${h1(need)} y te quedan ${h1(S.hrs)} hoy.`);
 if(cut.src==='new'&&S.stock[cut.g]<1)return quiet?null:toast('No tienes láminas de ese vidrio.');
 const list=cut.placed.slice(),res=[];
 if(mode!=='play'){for(const q of list){let br,qq;if(has('cnc2')){br=.005;qq=98}else if(has('cnc')){br=.01;qq=96}else if(who){br=(6-who.sk)*.03;qq=empQ(who,'cortar')}else{br=has('mesa')?.05:.18;qq=has('mesa')?85:65}res.push(Math.random()<br?0:qq)}return finishCut(res,who,quiet)}
 let i=0;const step=()=>{if(i>=list.length)return finishCut(res);mgCut(list[i],sc=>{res.push(sc);i++;step()})};step()}
function finishCut(res,who,quiet){const c=cut,need=c.placed.length*cutT();if(who){who.hrs-=need;empXp(who)}else{S.hrs-=need;S.wk.cortar=(S.wk.cortar||0)+need}
 if(c.src==='new'){S.stock[c.g]--;S.tot.sheets++}else S.ret=S.ret.filter(r=>r.id!==c.src);
 let ok=0,br=0,used=0;c.placed.forEach((q,k)=>{const o=S.ord.find(z=>z.id===q.oid);if(res[k]>=45){if(o){o.pcs[q.i].cut=true;o.pcs[q.i].q=res[k];refreshCutStep(o)}ok++;used+=q.w*q.h}else br++});
 const rs=freeRects(c.W,c.H,c.placed);let keep=0;for(const r of rs){S.ret.push({id:'r'+S.seq++,g:c.g,w:r.w,h:r.h});keep+=r.w*r.h}
 S.ret.sort((a,b)=>b.w*b.h-a.w*a.h);if(S.ret.length>12)S.ret.length=12;
 const eff=used/Math.max(1,c.W*c.H-keep);S.tot.cuts+=ok;S.tot.broken+=br;
 const stars=eff>=.9?'⭐⭐⭐':eff>=.75?'⭐⭐':eff>=.55?'⭐':'';cut=null;sel=null;if(quiet)return{ok,br,eff};save();render();
 showModal({title:br?`Cortaste ${ok} de ${ok+br}`:'¡Cortes limpios!',html:`<p>${br?`💥 Se ${br>1?'quebraron':'quebró'} ${br} pieza${br>1?'s':''}: hay que cortarla${br>1?'s':''} otra vez.`:'✅ Todas las piezas salieron bien.'}</p>
  <div class="kv"><span>Aprovechamiento del vidrio</span><b>${Math.round(eff*100)}% ${stars}</b></div>${rs.length?`<div class="kv"><span>Retazos guardados</span><b>${rs.map(r=>r.w+'×'+r.h).join(', ')}</b></div>`:'<div class="kv"><span>Retazos</span><b>ninguno útil</b></div>'}`,buttons:[['Seguir',null]]});
 if(!br&&eff>=.75)SFX.win()}

// ---------- contratos y licitaciones ----------
const fLines=f=>f.lines||[{t:f.t,N:f.N,W:f.W,H:f.H,D:f.D,g:f.g,holes:f.holes,unitH:f.unitH}];
function genOffers(first){S.cofs=S.cofs.filter(f=>f.exp>=S.day);const want=first?1:(S.cofs.length<3+Math.floor((S.emp||[]).length/3)&&Math.random()<.32+.06*(S.emp||[]).length?1:0);
 for(let i=0;i<want;i++){const ks=Object.keys(CT).filter(k=>S.rep>=CT[k].rep-10&&(S.lvl||1)>=(CT[k].lvl||1)-1&&!S.cofs.some(f=>f.k===k));if(!ks.length)return;const k=first?'rest':pick(ks),C=CT[k];
  let monto=0,tot=0;const lines=C.L.map(l=>{const N=rint(l.N[0],l.N[1]),u=makeOrder(l.t,{cl:'',holes:l.holes||0}),uh=hoursOf(u);monto+=u.fair*N;tot+=uh*N;return{t:l.t,N,W:u.W,H:u.H,D:u.D,g:u.g,holes:l.holes||0,unitH:uh}});
  const N=lines.reduce((a,l)=>a+l.N,0),cap=9+teamWorkers().length*8;
  const plazo=Math.ceil(tot/(cap*.5))+(lines.length>1?8:3);monto=Math.round(monto*rnd(.8,.92)/50)*50;
  const need=[...new Set([...lines.flatMap(l=>TY[l.t].need||[]),...(C.need||[])])];
  S.cofs.push({id:S.seq++,k,emp:pick(EMP[C.who]),t:lines[0].t,n:C.n,ic:C.ic,N,W:lines[0].W,H:lines[0].H,g:lines[0].g,lines,alto:C.alto||0,unitH:tot/N,monto,ant:C.bid?.2:.3,plazo,hit:C.hit,multa:.02,ret:.05,pat:3,asks:0,exp:S.day+(C.bid?2:(N>60?6:4)),need,lvl:C.lvl||1,bid:!!C.bid,nog:C.bid?String(rint(18000000,23999999)):null})}}
const reqOk=f=>!missing(f.need).length&&S.rep>=CT[f.k].rep&&(S.lvl||1)>=(f.lvl||1);
function contractDoc(f,signed){const hv=f.monto*(1-f.ant-f.ret)/f.hit,u=Math.ceil(f.N/f.hit);
 return `<div class="doc"><div class="dh"><div class="seal">${f.ic}</div><div><b>CONTRATO DE OBRA</b><br><small>No. ${String(f.id).padStart(4,'0')}-${2026+Math.floor((S.day-1)/(DPM*12))}${f.nog?` · NOG ${f.nog} (Guatecompras)`:''}</small></div></div>
 <p>En la ciudad de Guatemala, comparecen <b>${esc(f.emp)}</b>, en adelante “EL CONTRATANTE”, y <b>Vidrios y Aluminios ${esc(S.name)}</b>, en adelante “EL CONTRATISTA”, quienes acuerdan:</p>
 <ol><li><b>Objeto:</b> ${f.n}${f.alto?', con instalación en niveles altos':''}:<ul>${fLines(f).map(l=>`<li>${l.N} × ${TY[l.t].n.toLowerCase()}${l.holes?' con perforaciones':''}, ${l.W}×${l.H} cm${TY[l.t].meas?' (aprox.; se mide en sitio)':''}</li>`).join('')}</ul></li>
 <li><b>Monto total:</b> ${fmt(f.monto)}, IVA incluido.</li>
 <li><b>Anticipo:</b> ${Math.round(f.ant*100)}% (${fmt(f.monto*f.ant)}) al firmar.</li>
 <li><b>Entregas:</b> ${f.hit} fases de ${u} unidades. Cada fase paga ${fmt(hv)} al completarse.</li>
 <li><b>Plazo:</b> ${f.plazo} días hábiles. Fases el día ${Array.from({length:f.hit},(_,i)=>Math.round(f.plazo*(i+1)/f.hit)).join(', ')}.</li>
 <li><b>Multa:</b> ${Math.round(f.multa*100)}% del valor de la fase por cada día de atraso. Con más de 8 días de atraso, el contrato se rescinde.</li>
 <li><b>Supervisión:</b> cada unidad se revisa al entregarla; las de calidad menor a 65 se rechazan y deben rehacerse.</li>
 <li><b>Garantía:</b> se retiene ${Math.round(f.ret*100)}% (${fmt(f.monto*f.ret)}) que se paga 6 días después de la última entrega si la calidad promedio es de 65 o más.</li></ol>
 <div class="sig"><div>${signed&&f.sig?`<svg viewBox="0 0 100 40" class="sg"><path d="${f.sig}" fill="none" stroke="#1a3a8a" stroke-width="1.6" stroke-linecap="round"/></svg>`:'<div class="sgl"></div>'}<small>EL CONTRATISTA</small></div><div><div class="sgl"><i>${esc(f.emp.split(' ').slice(-2).join(' '))}</i></div><small>EL CONTRATANTE</small></div></div></div>`}
function iaContract(f){let prof=f.monto;for(const l of fLines(f)){const u=makeOrder(l.t,{W:l.W,H:l.H,cl:'',holes:l.holes});prof-=l.N*(TY[l.t].ex*pf()*matF()+u.mat*(u.g==='templado'?tF():1)+(TY[l.t].inst&&!has('pickup')&&!has('camion')?FLETE:0))}prof=Math.round(prof);const cap=committedH();const dayCap=(9+teamWorkers().length*8*.6)*f.plazo-cap;const fits=f.N*f.unitH<=dayCap*.85;
 const ph=prof/(f.N*f.unitH),tips=[];if(!fits)tips.push(`⚠️ No te alcanza el tiempo: son ${Math.round(f.N*f.unitH)} h de trabajo y tienes unas ${Math.max(0,Math.round(dayCap))} h libres en el plazo. Pide más días o contrata más gente.`);
 if(f.ant<.4)tips.push('💬 Pide más anticipo: te ayuda a comprar vidrio y aluminio sin quedarte sin efectivo.');if(ph<LABOR*.9)tips.push('💬 El precio está bajo para el trabajo que lleva: pide un poco más.');
 if(missing(f.need).length)tips.push(`🧰 Te falta: ${missing(f.need).map(k=>TOOLS[k].n).join(', ')}.`);
 return `<div class="ia"><b>🤖 Análisis de la IA</b><div class="kv"><span>Ganancia estimada</span><b class="${prof>0?'pos':'neg'}">${fmt(prof)}</b></div><div class="kv"><span>Por hora de trabajo</span><b>${fmt(ph)}/h</b></div><div class="kv"><span>¿Te alcanza el tiempo?</span><b>${fits?'✅ Sí':'⚠️ Justo o no'}</b></div>${tips.map(t=>`<p style="margin:6px 0 0">${t}</p>`).join('')||'<p style="margin:6px 0 0">✅ Se ve buen contrato. Puedes firmarlo así.</p>'}</div>`}
function openOffer(id){const f=S.cofs.find(x=>x.id===id);if(!f)return;
 showModal({title:`${f.ic} ${esc(f.emp)}`,html:()=>`${contractDoc(f)}${offerScenario(f)}${has('ia')?iaContract(f):''}
  ${f.won?`<div class="hint">🏆 Ganaste esta licitación con ${fmt(f.monto)}. Fírmala antes de que venza.</div>`:f.bid?`<p class="mut">Licitación pública: presentas tu oferta en sobre cerrado y pagas una fianza de sostenimiento de 2% (se devuelve si no ganas). El ${DIAS[(f.exp-1)%7]} se abren las ofertas.</p>`:`<h4>Negociar <span class="mut" style="text-transform:none;letter-spacing:0">Paciencia: ${'●'.repeat(f.pat)}${'○'.repeat(3-f.pat)}</span></h4><div class="btns"><button class="sec" data-ng="precio">💬 +8% precio</button><button class="sec" data-ng="plazo">💬 +3 días</button><button class="sec" data-ng="ant" ${f.ant>=.5?'disabled':''}>💬 50% anticipo</button></div>`}
  ${reqOk(f)?'':`<div class="hint">Para firmar necesitas: ${[...missing(f.need).map(k=>TOOLS[k].n),S.rep<CT[f.k].rep?`reputación ${CT[f.k].rep}`:''].filter(Boolean).join(', ')}.</div>`}`,
  buttons:[[f.bid&&!f.won?'📨 Presentar oferta':'✍️ Firmar contrato',()=>f.bid&&!f.won?bidOffer(f):signOffer(f),'gold'],['Cerrar',null]],
  onDraw:el=>{el.querySelectorAll('[data-ng]').forEach(b=>b.onclick=()=>negotiate(f,b.dataset.ng));const g=el.querySelector('.gold');if(g&&!reqOk(f))g.disabled=true}})}
function negotiate(f,k){const p=clamp(.42+(S.rep-50)/150-f.asks*.12,.08,.8);if(Math.random()<p){f.asks++;if(k==='precio')f.monto=Math.round(f.monto*1.08/50)*50;if(k==='plazo')f.plazo+=3;if(k==='ant')f.ant=.5;SFX.ok();toast(`🤝 ${f.emp.split(' ')[0]} aceptó tu propuesta`)}
 else{f.pat--;SFX.soft();if(f.pat<=0){S.cofs=S.cofs.filter(x=>x!==f);closeModal();save();render();return toast(`😤 ${f.emp} se molestó y buscó otra vidriería.`)}toast('🙅 No aceptaron. Les queda menos paciencia.')}save();drawModal()}
function signOffer(f){if(!reqOk(f))return;mgSign(sig=>{f.sig=sig;startContract(f,f.monto)})}
function startContract(f,monto){S.cofs=S.cofs.filter(x=>x!==f);const lines=fLines(f);const con={id:f.id,emp:f.emp,n:f.n,ic:f.ic,t:lines[0].t,N:f.N,W:lines[0].W,H:lines[0].H,lines,monto,ant:f.ant,ret:f.ret,multa:f.multa,start:S.day,plazo:f.plazo,hit:f.hit,del:0,qs:[],st:'activo',sig:f.sig,doc:{...f,monto},
  hitos:Array.from({length:f.hit},(_,i)=>({n:Math.round(f.N*(i+1)/f.hit),due:S.day+Math.round(f.plazo*(i+1)/f.hit),paid:false}))};
 S.cons.push(con);const ant=Math.round(monto*f.ant);money(ant);let i=0,ex=0;
 for(const l of lines)for(let k=0;k<l.N;k++){const u=makeOrder(l.t,{W:l.W,H:l.H,cl:f.emp,holes:l.holes,alto:f.alto,g:l.g});u.cid=con.id;u.unit=i+1;if(l.D)u.D=l.D;u.pcs=u.meas?[]:piecesOf(u.t,u.W,u.H,u);u.due=con.hitos.find(h=>h.n>i).due;u.price=0;u.paid=0;ex+=Math.round(u.ex*pf()*matF());S.ord.push(u);i++}
 money(-ex);
 log(`✍️ ${f.byBoss?'Tu jefe de ventas firmó':'Firmaste'} con ${con.emp}: ${con.n} (${con.N} unidades) por ${fmt(monto)}. Anticipo ${fmt(ant)}${ex?`, herrajes y aluminio ${fmt(ex)}`:''}.`);if(BATCH)return con;SFX.win();confetti();save();tab='con';render();toast(`✍️ ¡Contrato firmado! Anticipo ${fmt(ant)}`);return con}
function bidOffer(f){const st={v:Math.round(f.monto*.95/50)*50};
 showModal({title:'📨 Tu oferta',html:()=>`<p class="mut">Monto de referencia de la municipalidad: <b>${fmt(f.monto)}</b>. Gana la oferta más baja (una buena reputación ayuda). Fianza: 2% de tu oferta (${fmt(st.v*.02)}), se devuelve al final.</p>${has('ia')?`<div class="ia">🤖 Te sugiero ofertar alrededor de <b>${fmt(Math.round(f.monto*.93/50)*50)}</b>: suele ganar sin regalar tu trabajo.</div>`:''}<input id="bidv" type="number" inputmode="numeric" value="${st.v}"><p class="mut" style="margin:6px 0 0">Las ofertas se abren el ${DIAS[(f.exp-1)%7]} (día ${(f.exp-1)%DPM+1}). El resultado te llega esa mañana.</p>`,
  onDraw:el=>{const inp=el.querySelector('#bidv');inp.oninput=()=>{st.v=Math.round(+inp.value||0)}},
  buttons:[['📨 Presentar',()=>{const v=st.v;if(v<f.monto*.6||v>f.monto*1.2){toast('Oferta fuera de rango (entre 60% y 120% de la referencia).');return}const fz=Math.round(v*.02);if(S.cash<fz)return toast('No te alcanza para la fianza.');money(-fz);S.bids.push({f,v,fz,day:f.exp});S.cofs=S.cofs.filter(x=>x!==f);log(`📨 Presentaste oferta de ${fmt(v)} en la licitación de ${f.emp} (NOG ${f.nog}). Fianza ${fmt(fz)}. Resultados el día ${(f.exp-1)%DPM+1}.`);SFX.coin();save();render();toast(`📨 Oferta presentada: resultados el ${DIAS[(f.exp-1)%7]}`)},'gold'],['Cancelar',null]]})}
function resolveBids(){const out=[];for(const b of S.bids.filter(x=>x.day<=S.day)){S.bids=S.bids.filter(x=>x!==b);money(b.fz);const f=b.f;const rivals=RIVALES.slice(0,3).map(n=>({n,v:Math.round(f.monto*rnd(.86,1.08)/50)*50}));const me={n:`Vidrios ${S.name} (tú)`,v:b.v};const eff=b.v*(1-(S.rep-50)/400);const win=rivals.every(r=>eff<r.v);
  const all=[...rivals,me].sort((a,c)=>a.v-c.v);S.bidHist=S.bidHist||[];S.bidHist.unshift({emp:f.emp,nog:f.nog,v:b.v,win,day:S.day,tab:all});if(S.bidHist.length>12)S.bidHist.length=12;
  if(win){f.won=1;f.monto=b.v;f.exp=S.day+3;f.pat=3;S.cofs.push(f)}
  log(`🏛️ Licitación de ${f.emp} (NOG ${f.nog}): ${win?`¡GANASTE con ${fmt(b.v)}! Firma el contrato en Proyectos.`:`la ganó ${all[0].n} con ${fmt(all[0].v)}; tu oferta fue ${fmt(b.v)}.`} Te devolvieron la fianza de ${fmt(b.fz)}.`);
  out.push(win?`🏛️ ¡Ganaste la licitación de ${f.emp}! Fírmala en Proyectos (tienes 3 días).`:`🏛️ Perdiste la licitación de ${f.emp}: ganó ${all[0].n} con ${fmt(all[0].v)} (tú ofreciste ${fmt(b.v)}).`);
  showModal({title:win?'🏛️ ¡Ganaste la licitación!':'🏛️ Perdiste la licitación',html:`<p>${esc(f.emp)} · NOG ${f.nog}</p>${all.map(r=>`<div class="kv"><span>${esc(r.n)}${r===all[0]?' 🏆':''}</span><b>${fmt(r.v)}</b></div>`).join('')}<p class="mut" style="margin-top:8px">${win?'El contrato te espera en Proyectos durante 3 días: fírmalo para empezar.':'La próxima vez intenta un precio más bajo o sube tu reputación.'} Te devolvieron la fianza de ${fmt(b.fz)}.</p>`,buttons:[[win?'✍️ Firmar ahora':'Ok',()=>{if(win&&reqOk(f))signOffer(f)}],...(win?[['Después',null]]:[])]})}
 return out}
function deliverUnits(cid){const con=S.cons.find(c=>c.id===cid);if(!con)return;const all=S.ord.filter(o=>o.cid===cid&&ready(o));if(!all.length)return;
 const rd=all.filter(o=>orderQ(o)>=65),bad=all.filter(o=>orderQ(o)<65);
 for(const o of bad){o.pcs=o.meas&&o.g!=='templado'?piecesOf(o.t,o.mW||o.W,o.mH||o.H,o):o.pcs.map(p=>({...p,cut:o.g==='templado'}));for(const st of o.steps)if(st.k!=='medir'&&st.k!=='fabrica'){st.done=false;st.q=null}}
 if(bad.length){S.tot.rej=(S.tot.rej||0)+bad.length;S.rep=clamp(S.rep-1,0,100);log(`🔍 La supervisión de ${con.emp} rechazó ${bad.length} unidad${bad.length>1?'es':''} por calidad menor a 65: hay que rehacerlas.`)}
 for(const o of rd){con.qs.push(orderQ(o));con.delT=con.delT||{};con.delT[o.t]=(con.delT[o.t]||0)+1;S.ord=S.ord.filter(x=>x!==o)}con.del+=rd.length;S.tot.done+=rd.length;
 const hv=con.monto*(1-con.ant-con.ret)/con.hit;let msg=`${bad.length?`🔍 Rechazaron ${bad.length} por calidad. `:''}Entregaste ${rd.length} unidad${rd.length===1?'':'es'}.`;
 for(const h of con.hitos){if(h.paid||con.del<h.n)continue;const late=Math.max(0,S.day-h.due),fine=Math.round(hv*con.multa*late),pay=Math.round(hv-fine);h.paid=true;S.tot.pen=(S.tot.pen||0)+fine;money(pay);S.tot.gan+=pay;msg+=` ✅ Fase pagada: ${fmt(pay)}${fine?` (multa ${fmt(fine)})`:''}.`;S.rep=clamp(S.rep+(late?-2:2),0,100);SFX.coin()}
 if(con.hitos.every(h=>h.paid)){con.st='garantia';con.retDay=S.day+6;msg+=' 🎉 ¡Contrato terminado! La garantía se paga en 6 días.';SFX.win();confetti()}
 log(`🏢 ${con.emp}: ${msg}`);if(BATCH)return;save();render();toast(msg.slice(0,110))}
function contractsDaily(){for(const con of S.cons){if(con.st==='activo'){const h=con.hitos.find(x=>!x.paid);if(h&&S.day>h.due+8){con.st='rescindido';S.ord=S.ord.filter(o=>o.cid!==con.id);S.rep=clamp(S.rep-20,0,100);log(`📜 ${con.emp} rescindió el contrato por atraso. Reputación −20.`);showModal({title:'📜 Contrato rescindido',html:`<p>${esc(con.emp)} canceló el contrato por más de 8 días de atraso. Pierdes los pagos pendientes y tu reputación cae 20 puntos.</p>`,buttons:[['Ni modo',null]]})}}
  if(con.st==='garantia'&&S.day>=con.retDay){const avg=con.qs.reduce((a,b)=>a+b,0)/Math.max(1,con.qs.length),r=Math.round(con.monto*con.ret*(avg>=65?1:.5));money(r);S.tot.gan+=r;con.st='cerrado';S.rep=clamp(S.rep+4,0,100);log(`💰 ${con.emp} pagó la garantía: ${fmt(r)} (calidad promedio ${Math.round(avg)}).`)}}}

// ---------- asistente IA ----------
// ---------- lo que la IA sabe del taller ----------
// Horas que faltan, por paso y por trabajo, con las mismas reglas que el juego (herramientas incluidas).
function pendingWork(){const by={},ord=[];let tot=0;for(const o of S.ord){let oh=0;for(const s of o.steps){if(s.done)continue;let h;
  if(s.k==='cortar'){const n=o.pcs.length?o.pcs.filter(p=>!p.cut).length:o.truePcs.length;h=n*cutT()}else if(s.k==='fabrica')h=o.fabNow?stepHours(o,s):0;else h=stepHours(o,s);
  if(h>0){by[s.k]=(by[s.k]||0)+h;oh+=h}}if(oh>0)ord.push({o,h:oh});tot+=oh}return{tot,by,ord}}
function committedH(){return pendingWork().tot}
// Capacidad diaria para un tipo de paso: tú (9 h) más quienes del equipo lo saben hacer.
function capFor(k){return 9+(S.emp||[]).filter(e=>ROLES[e.r]&&ROLES[e.r].does.includes(k)).length*(8+(S.extra||0))}
function daysNeeded(pw){const team=9+(S.emp||[]).filter(e=>ROLES[e.r]&&ROLES[e.r].does.length).length*(8+(S.extra||0));let d=pw.tot/team,bott=null;for(const[k,h]of Object.entries(pw.by)){const dk=h/capFor(k);if(dk>d){d=dk;bott=k}}return{days:d,bott,team}}
// Acomoda piezas en retazos y láminas (abajo-izquierda, ambas orientaciones) para saber cuántas láminas se necesitan.
function packEstimate(pieces,rets){const bins=rets.map(r=>({w:r.w,h:r.h,p:[],ret:1}));let sheets=0,fromRet=0,unfit=0;
 const fits=(b,x,y,w,h)=>x+w<=b.w&&y+h<=b.h&&!b.p.some(q=>x<q.x+q.w&&x+w>q.x&&y<q.y+q.h&&y+h>q.y);
 const place=(b,pc)=>{for(const[w,h]of[[pc.w,pc.h],[pc.h,pc.w]]){if(w>b.w||h>b.h)continue;for(let y=0;y+h<=b.h;y+=U)for(let x=0;x+w<=b.w;x+=U)if(fits(b,x,y,w,h)){b.p.push({x,y,w,h});return true}}return false};
 for(const pc of [...pieces].sort((a,b)=>b.w*b.h-a.w*a.h)){if(Math.min(pc.w,pc.h)>Math.min(SW,SH)||Math.max(pc.w,pc.h)>Math.max(SW,SH)){unfit++;continue}let ok=false;
  for(const b of bins)if(place(b,pc)){ok=true;if(b.ret)fromRet++;break}
  if(!ok){const b={w:SW,h:SH,p:[]};bins.push(b);sheets++;place(b,pc)}}
 return{sheets,fromRet,unfit}}
function glassNeeds(){const out={};for(const g of Object.keys(GL)){const pend=piecesFor(g).map(z=>({w:z.p.w,h:z.p.h}));const rets=S.ret.filter(r=>r.g===g);const pk=packEstimate(pend,rets);
  const unmeasured=S.ord.filter(o=>o.g===g&&o.meas&&!o.pcs.length&&o.steps.some(s=>s.k==='cortar'&&!s.done));
  out[g]={stock:S.stock[g],rets:rets.length,pcs:pend.length,area:pend.reduce((a,p)=>a+p.w*p.h/1e4,0),sheets:pk.sheets,fromRet:pk.fromRet,short:Math.max(0,pk.sheets-S.stock[g]),unmeasured:unmeasured.length,price:Math.round(GL[g].c*pf()*matF()*(S.factory?.4:1)*((S.emp||[]).some(e=>e.r==='bod')?.9:1))}}
 const temp=S.ord.filter(o=>o.g==='templado'&&o.steps.some(s=>s.k==='fabrica'&&!s.done));
 return{byG:out,tempWait:temp.filter(o=>o.fab).length,tempNow:temp.filter(o=>o.fabNow).length,tempMeasure:temp.filter(o=>!o.fab&&!o.fabNow).length}}
function iaBuyShort(){const gn=glassNeeds();let n=0,c=0;for(const[g,x]of Object.entries(gn.byG))if(x.short>0){const cost=x.price*x.short;if(S.cash<cost){toast(`No te alcanza para todo el ${GL[g].n}.`);continue}money(-cost);S.stock[g]+=x.short;n+=x.short;c+=cost}
 if(n){log(`🤖 Compré ${n} lámina${n>1?'s':''} que faltaban (${fmt(c)}).`);SFX.coin();toast(`🟦 Compraste ${n} lámina${n>1?'s':''} por ${fmt(c)}`)}else toast('No falta vidrio para lo que tienes pendiente.');save();render()}
function iaQuote(r){const H=hoursOf(r),cap=S.hrs+hrsMax()*(r.days-1),busy=committedH()*.7,fits=busy+H<=cap;const opts=quoteOpts(r).map(([l,p,pr])=>({l,p,pr,prof:p-r.mat-r.ex*pf()-(r.inst&&!has('pickup')?FLETE:0)}));
 const best=opts.reduce((a,b)=>b.prof*b.pr>a.prof*a.pr?b:a);const many=S.req.length>=4&&busy>hrsMax();const pickO=many?opts[2]:best;
 return fits?`🤖 Te conviene <b>${pickO.l}</b>: ganarías ≈${fmt(pickO.prof)} en ${h1(H)} (${fmt(pickO.prof/H)}/h).${many?' Tienes mucha demanda: cobra más.':''}`:`🤖 ⚠️ Ojo: ya tienes ≈${h1(busy)} comprometidas y este trabajo lleva ${h1(H)}. Si lo aceptas, probablemente te atrases.`}
const IAQ=[['hoy','¿Qué hago hoy?'],['trabajo','¿Cuánto trabajo me falta?'],['vidrio','¿Cuánto vidrio tengo y necesito?'],['renta','¿Me alcanza para la renta?'],['herr','¿Qué herramienta compro?'],['mes','¿Cómo voy este mes?'],['con','¿Qué contrato me conviene?'],['corte','¿Cómo aprovecho mis retazos?'],['prest','¿Me conviene un préstamo?'],['equipo','¿A quién contrato?'],['margen','¿Por qué gano poco?']];
const r1=n=>(Math.round(n*10+1e-6)/10).toString().replace('.',',');
function iaWorkAnswer(){const pw=pendingWork();if(pw.tot<=0)return 'No tienes trabajo pendiente: todos tus pedidos están listos o entregados. Buen momento para aceptar más clientes o buscar contratos.';
 const dn=daysNeeded(pw),retail=pw.ord.filter(x=>!x.o.cid),cons={};for(const x of pw.ord)if(x.o.cid){cons[x.o.cid]=(cons[x.o.cid]||{h:0,n:0});cons[x.o.cid].h+=x.h;cons[x.o.cid].n++}
 const steps=Object.entries(pw.by).sort((a,b)=>b[1]-a[1]).map(([k,h])=>`${STEP[k][0]} ${STEP[k][1].toLowerCase()} ${r1(h)} h`).join(', ');
 const late=pw.ord.filter(x=>{const left=x.o.due-S.day+1;return left<=0||x.h>left*Math.max(1,9)}).map(x=>`${x.o.ic} ${x.o.n}${x.o.unit?' #'+x.o.unit:''}`);
 let t=`Te faltan <b>${r1(pw.tot)} h</b> de trabajo en ${pw.ord.length} trabajo${pw.ord.length===1?'':'s'}: ${steps}.`;
 if(retail.length)t+=`<br>• Pedidos de clientes: ${retail.length} (${r1(retail.reduce((a,x)=>a+x.h,0))} h).`;
 for(const[cid,v]of Object.entries(cons)){const c=S.cons.find(z=>z.id===+cid);if(c)t+=`<br>• ${c.ic} ${esc(c.emp)}: ${v.n} unidad${v.n===1?'':'es'} sin terminar (${r1(v.h)} h).`}
 t+=`<br>Con tu capacidad (${dn.team} h al día entre tú y tu equipo) terminarías en ≈<b>${r1(Math.max(.1,dn.days))} día${dn.days>1.05?'s':''}</b>.`;
 if(dn.bott){const role={cortar:'cortador',pulir:'pulidor',instalar:'instalador',medir:'instalador',armar:'ayudante',taladrar:'pulidor',esmerilar:'pulidor',fabrica:'ayudante'}[dn.bott];t+=` El cuello de botella es <b>${STEP[dn.bott][1].toLowerCase()}</b> (${r1(pw.by[dn.bott])} h para ${capFor(dn.bott)} h diarias)${role?`: un ${role} más lo destraba`:''}.`}
 if(late.length)t+=`<br>⚠️ En riesgo de atraso: ${late.slice(0,4).join(', ')}${late.length>4?` y ${late.length-4} más`:''}.`;return t}
function iaGlassAnswer(){const gn=glassNeeds(),rows=[];let cost=0;
 for(const[g,x]of Object.entries(gn.byG)){if(!x.stock&&!x.rets&&!x.pcs&&!x.unmeasured)continue;let r=`• <b>${GL[g].n}</b>: tienes ${x.stock} lámina${x.stock===1?'':'s'}${x.rets?` y ${x.rets} retazo${x.rets===1?'':'s'}`:''}.`;
  if(x.pcs){r+=` Faltan cortar ${x.pcs} pieza${x.pcs===1?'':'s'} (${r1(x.area)} m²)`;r+=x.sheets?`: necesitas ${x.sheets} lámina${x.sheets===1?'':'s'}${x.fromRet?` (${x.fromRet} pieza${x.fromRet===1?' cabe':'s caben'} en retazos)`:''}.`:`: todo cabe en tus retazos.`;
   if(x.short){r+=` <b class="neg">Te falta${x.short===1?'':'n'} ${x.short} (${fmt(x.price*x.short)})</b>.`;cost+=x.price*x.short}else r+=' ✅ Te alcanza.'}
  if(x.unmeasured)r+=` Además hay ${x.unmeasured} trabajo${x.unmeasured===1?'':'s'} por medir (aún no sé sus piezas exactas).`;rows.push(r)}
 const t=[];if(gn.tempMeasure)t.push(`${gn.tempMeasure} por medir`);if(gn.tempWait)t.push(`${gn.tempWait} en camino de la fábrica`);if(gn.tempNow)t.push(`${gn.tempNow} listos para templar en tu horno`);
 return `${rows.length?rows.join('<br>'):'No tienes vidrio en bodega ni piezas pendientes.'}${t.length?`<br>• <b>Templado</b>: ${t.join(', ')}.`:''}${cost?`<br>🟦 Para cubrir todo te faltan ${fmt(cost)} en láminas. Toca “Comprar el vidrio que falta”.`:''}`}
function iaStatus(){const pw=pendingWork(),gn=glassNeeds(),f=forecast();const short=Object.entries(gn.byG).filter(([,x])=>x.short);return `Así va tu taller: ${pw.tot>0?`te faltan ${r1(pw.tot)} h de trabajo`:'no tienes trabajo pendiente'}, ${short.length?`te falta vidrio (${short.map(([g,x])=>`${x.short} de ${GL[g].n}`).join(', ')})`:'el vidrio te alcanza'} y al fin de mes te quedarían ≈${fmt(f.proj)}. Pregúntame por trabajo, vidrio, renta, equipo, préstamos o contratos.`}
function iaAnswer(k){const c=costsTot(),days=DPM-dom();
 if(k==='trabajo')return iaWorkAnswer();
 if(k==='vidrio')return iaGlassAnswer();
 if(k==='estado')return iaStatus();
 if(k==='hoy'){const urg=[...S.ord].filter(o=>!o.cid||o.due-S.day<=2).sort((a,b)=>a.due-b.due).slice(0,4);return `Hoy tienes ${h1(S.hrs)}. ${S.req.length?`Primero atiende a ${S.req.length} cliente${S.req.length>1?'s':''} (te digo el mejor precio en cada uno). `:''}${urg.length?'Lo más urgente:<br>'+urg.map(o=>`• ${o.ic} ${o.n}${o.unit?' #'+o.unit:''} (${o.cid?'contrato':esc(o.cl)}): entrega ${o.due-S.day<=0?'¡hoy o atrasado!':`en ${o.due-S.day} días`}, sigue: ${curStep(o)?STEP[curStep(o).k][1]:'entregar'}`).join('<br>'):'No tienes trabajos pendientes.'}<br>Si quieres, toca “Organiza mi día” y pongo al equipo a trabajar.`}
 if(k==='renta'){let por=0;for(const o of S.ord)if(!o.cid&&o.due<=S.day+days)por+=o.price-o.paid;for(const con of S.cons)if(con.st==='activo'){const hv=con.monto*(1-con.ant-con.ret)/con.hit;for(const h of con.hitos)if(!h.paid&&h.due<=S.day+days)por+=hv}
  const tot=S.cash+por;return `Al final del mes (en ${days} día${days===1?'':'s'}) pagas ${fmt(c)}. Tienes ${fmt(S.cash)} y te faltan por cobrar ≈${fmt(por)} si entregas a tiempo. ${S.cash>=c?'✅ Ya tienes para la renta.':tot>=c?'🟡 Te alcanza solo si entregas lo pendiente a tiempo.':`🔴 Te faltan ≈${fmt(c-tot)}. Acepta trabajos rápidos (espejos, reposiciones) y no compres herramientas caras ahora.`}`}
 if(k==='herr'){const lock={};for(const f of S.cofs)for(const t of missing(f.need))lock[t]=(lock[t]||0)+f.monto;for(const[tk,t]of Object.entries(TY))for(const n of missing(t.need))lock[n]=(lock[n]||0)+2000;
  const sug=Object.entries(lock).sort((a,b)=>b[1]-a[1]).slice(0,2);const extra=!has('aceite')?'El cortavidrio de aceite es barato y casi elimina los vidrios quebrados.':!has('laser')&&S.tot.nofit?`Ya te han fallado ${S.tot.nofit} medidas: el medidor láser lo resuelve.`:!has('angular')?'La pulidora de diamante te ahorra la mitad de horas en cantos.':'';
  return sug.length?`Lo que más trabajo te está bloqueando: ${sug.map(([t,v])=>`<b>${TOOLS[t].n}</b> (${fmt(TOOLS[t].c)}), te abre ≈${fmt(v)} en trabajos`).join(' y ')}. ${extra}`:`Ya tienes lo principal. ${extra}`}
 if(k==='mes'){const n=S.ms.in-S.ms.out,q=S.tot.qn?Math.round(S.tot.q/S.tot.qn):0;return `Este mes entró ${fmt(S.ms.in)} y salió ${fmt(S.ms.out)}: vas ${n>=0?'ganando':'perdiendo'} ${fmt(Math.abs(n))}. Calidad promedio ${q||'—'}, reputación ${Math.round(S.rep)}. ${q&&q<70?'Tu calidad está baja: haz tú los pasos importantes (pulir, sellar) en lugar de “rápido”.':''}`}
 if(k==='con'){if(!S.cofs.length)return 'No hay ofertas de contrato ahora. Llegan cada pocos días; con más reputación llegan mejores.';return S.cofs.map(f=>{const r=missing(f.need);return `• ${f.ic} <b>${esc(f.emp)}</b>: ${f.N} u. por ${fmt(f.monto)} en ${f.plazo} días. ${r.length?`Te falta ${r.map(t=>TOOLS[t].n).join(', ')}.`:f.N*f.unitH>hrsMax()*f.plazo*.8?'Muy apretado de tiempo: pide +3 días.':'✅ Te conviene.'}`}).join('<br>')}
 if(k==='corte'){const out=[];for(const r of S.ret){const fit=Object.keys(GL).flatMap(g=>g===r.g?piecesFor(g):[]).filter(z=>(z.p.w<=r.w&&z.p.h<=r.h)||(z.p.h<=r.w&&z.p.w<=r.h));if(fit.length)out.push(`Retazo ${GL[r.g].n} ${r.w}×${r.h} → sirve para ${fit.slice(0,3).map(z=>`${z.o.ic} ${z.p.w}×${z.p.h}`).join(', ')}`)}
  return out.length?'Usa primero tus retazos:<br>• '+out.join('<br>• '):'Ahora no hay piezas que quepan en tus retazos. Consejo: junta varias piezas en una lámina, en filas y desde una esquina, para que el sobrante quede en un solo retazo grande.'}
 if(k==='equipo')return iaTeamAnswer();
 if(k==='margen')return iaMarginAnswer();
 if(k==='prest'){const ls=S.loans||[],cu=ls.reduce((a,l)=>a+l.cuota,0),inc=avgIn();const lock=S.cofs.flatMap(f=>missing(f.need)).filter((v,i,a)=>a.indexOf(v)===i);
  return `${ls.length?`Ya debes ${fmt(debt())} y pagas ${fmt(cu)} de cuotas al mes${inc?` (${Math.round(cu/inc*100)}% de lo que te entra)`:''}. `:'No tienes deudas. '}${inc?`Te entran ≈${fmt(inc)} al mes. `:'Todavía no tienes historial: el banco no te presta hasta el mes 2. '}`+
  `Un préstamo conviene si lo usas para algo que te deja más de lo que cuesta: ${lock.length?`por ejemplo <b>${TOOLS[lock[0]].n}</b> (${fmt(TOOLS[lock[0]].c)}), que te abre contratos que hoy no puedes firmar.`:'una herramienta que te abra trabajos nuevos o te ahorre horas.'} `+
  `Evita a Don Chepe salvo emergencia: 10% al mes es carísimo. ${LENDERS.banco.req()?'El banco (18% al año) es tu mejor opción.':'La cooperativa (26% al año) es la mejor opción que tienes ahora.'}`}
 return ''}
// Entiende la pregunta por palabras clave con puntaje (sin importar acentos ni mayúsculas).
const IAKW={trabajo:[['que me falta por hacer',6],['tiempo me falta',6],['cuanto me falta para terminar',7],['falta',2],['pendiente',3],['trabajo',2],['tarea',2],['hora',1],['atras',2],['terminar',2],['termino',2],['carga',2],['produccion',4],['avance',3],['cuanto me falta',4],['me falta trabajo',4]],
 vidrio:[['me quedan laminas',5],['cuanto vidrio',5],['vidrio',3],['lamina',3],['stock',3],['inventario',3],['material',2],['bodega',1],['templado',2],['espejo',1],['claro',1],['bronce',1],['necesito',1],['cuanto hay',2],['tengo',1]],
 corte:[['retazo',5],['aprovech',5],['desperdic',5],['sobra',2],['cortar',1],['corte',1]],
 renta:[[' renta ',4],[' rentas ',4],['alcanza para',3],['pagar',2],['dinero',2],['efectivo',2],['fin de mes',3],['plata',2],['pisto',2]],
 herr:[['herramienta',4],['maquina',3],['comprar',1],['compro',1],['invertir',2],['equipo de trabajo',1]],
 mes:[['como voy',4],['este mes',2],['ganancia',2],['gane',2],['resultado',2],['numeros',2]],
 con:[['contrato',4],['licitaci',4],['proyecto',3],['obra',2],['edificio',2],['firmar',2]],
 prest:[['vale la pena el banco',6],['pedir prestado',6],['prestamo',4],['banco',3],['deuda',3],['credito',3],['cooperativa',3],['cuota',3],['endeudar',3]],
 equipo:[['a quien contrat',6],['contratar',3],['despid',4],['a quien',2],['contrat',2],['emplead',4],['trabajador',4],['gerente',5],['equipo',2],['quien',2],['personal',3],['vendedor',4],['cortador',4],['instalador',4],['chofer',4],['contador',4],['bodeguero',4],['marketing',4]],
 margen:[['gano poco',5],['pierdo',4],['perdiendo',5],['perder',3],['perdida',4],['margen',4],['por que',2],['no gano',4],['gasto mucho',5],['en que gasto',5],['se me va el dinero',6],['rentable',4]],
 hoy:[['que hago primero',6],['por donde empiezo',6],['hoy',3],['que hago',4],['hacer',1],['plan',2],['organiza',3],['dia',1]],
 estado:[['como esta',3],['resumen',4],['estado',3],['como va',2],['situacion',3],['todo',1]]};
const normT=t=>t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[¿?¡!.,;:]/g,' ').replace(/\s+/g,' ').trim();
function iaRoute(t){const n=' '+normT(t)+' ';let best=null,bs=0;for(const[k,kws]of Object.entries(IAKW)){let sc=0;for(const[w,p]of kws)if(n.includes(w))sc+=p;if(sc>bs){bs=sc;best=k}}return bs>=2?best:null}
function iaSay(k,text,q){chat.push({me:1,t:q||(IAQ.find(x=>x[0]===k)||[,'Organiza mi día'])[1]});chat.push({ai:1,t:'…'});tab='ia';render();setTimeout(()=>{chat[chat.length-1].t=text||iaAnswer(k);render();const el=$('chatend');el&&el.scrollIntoView({block:'end'})},550)}
function iaAsk(){const v=($('iaq').value||'').trim();if(!v)return;const k=iaRoute(v)||'estado';iaSay(k,null,v)}

// ---------- fin del día / mes ----------
function endDay(){const wasEnd=dom()===DPM,cash0=S.cash;
 BATCH=true;S.report=[...bodegaRun(),...managerRun(),...choferRun()];S.idleY=(S.emp||[]).filter(e=>ROLES[e.r].does.length).reduce((a,e)=>a+Math.max(0,e.hrs),0);BATCH=false;S.req=[];
 if(wasEnd&&!monthEnd())return;
 S.day++;S.hrs=hrsMax();for(const e of S.emp||[])e.hrs=ROLES[e.r].does.length?8+(S.extra||0):8;if(S.extra&&teamWorkers().length){const xc=extraDayCost();money(-xc);S.ms.extra=(S.ms.extra||0)+xc;log(`⏰ Horas extra del equipo: ${fmt(xc)}.`)}if(S.day-(S.candDay||0)>=7)genCands();
 for(const o of [...S.ord]){if(o.fab&&o.fab<=S.day&&!allCut(o)){o.pcs=piecesOf(o.t,o.mW||o.W,o.mH||o.H,o).map(p=>({...p,cut:true,q:88}));const fs=o.steps.find(s=>s.k==='fabrica');if(fs){fs.done=true;fs.q=88}delete o.fab;log(`🚚 Llegó de la fábrica el templado de ${esc(o.cl)}.`)}
  if(!o.cid&&S.day>o.due+3){S.ord=S.ord.filter(x=>x!==o);money(-o.paid);S.rep=clamp(S.rep-10,0,100);log(`😠 ${o.cl} canceló ${o.n} por el atraso: le devolviste ${fmt(o.paid)}. Reputación −10.`);toast(`😠 ${o.cl} canceló su pedido y pidió su dinero`)}}
 contractsDaily();const bidRep=resolveBids();genOffers();genRequests();BATCH=true;S.report.push(...bidRep,...vacDaily(),...claimsDaily(),...salesRun());BATCH=false;tab=tab==='ia'?'ia':'ped';save();render();toTabs();if(hasRole('gerT')&&S.gerPop!==false&&!Modals.length&&!BATCH)gerReport(cash0);else if(has('ia')&&S.brief!==false&&!Modals.length)morningBrief();
 const att=(S.report.find(x=>/Atendió a/.test(x))||'').match(/Atendió a (\d+)/);toast(att?`☀️ ${DIAS[(S.day-1)%7]}: tu gerente comercial atendió a ${att[1]} cliente${att[1]==='1'?'':'s'}`:`☀️ ${DIAS[(S.day-1)%7]}: ${S.req.length} cliente${S.req.length===1?'':'s'} nuevo${S.req.length===1?'':'s'}`)}
function monthEnd(){const m=mon(),costs=monthCosts(),tot=costs.reduce((a,c)=>a+c[1],0);
 const had=S.arrears||0,paid=Math.max(0,Math.min(S.cash,tot)),short=Math.round(tot-paid);money(-paid);let credMsg='',emb='';
 if(short>0){S.arrears=Math.round(short*1.05);const d=had>0?80:60;S.cred=clamp(cred()-d,300,850);S.lateM=(S.lateM||0)+1;S.rep=clamp(S.rep-2,0,100);credMsg=`<div class="hint">⚠️ No te alcanzó: faltaron <b>${fmt(short)}</b>. Quedan como <b>deuda atrasada</b> (${fmt(S.arrears)} con 5% de mora). Tu historial crediticio bajó ${d} puntos: ahora es <b>${cred()}</b> (${credTxt(cred())[0]}).</div>`;log(`⚠️ Fin de mes: faltaron ${fmt(short)}. Deuda atrasada ${fmt(S.arrears)}. Historial crediticio −${d} (${cred()}).`);const em=embargo(tot-had);emb=em.html;if(em.lost){gameOver(m,tot,true);return false}}
 else{const pays=(S.loans||[]).filter(l=>l.start<m&&l.k!=='presta'),lb=pays.reduce((a,l)=>a+(l.k==='rebuild'?20:8),0);let up=15+(had>0?15:0)+Math.min(30,lb);if(cred()<580)up=Math.round(up*1.5);S.arrears=0;S.lateM=0;S.cred=clamp(cred()+up,300,850);credMsg=`<p class="mut">✅ Pagaste todo a tiempo: historial crediticio +${up}${lb?` (incluye ${pays.length} cuota${pays.length>1?'s':''} de préstamo pagada${pays.length>1?'s':''} a tiempo)`:''} → ${cred()}, ${credTxt(cred())[0]}.</p>`}let fac=0;if(S.factory){fac=Math.round(rnd(170000,260000)*pf())-Math.round(110000*pf());money(fac);log(`🏭 Tu fábrica de vidrio vendió láminas a otras vidrierías: ${fac>=0?'+':''}${fmt(fac)} netos.`)}const net=S.ms.in-S.ms.out;S.hist=S.hist||[];S.hist.push(S.ms.in);amortize(m);
 showModal({title:`📅 Fin del mes ${m}`,html:`${costs.map(c=>`<div class="kv"><span>${c[0]}</span><b class="neg">−${fmt(c[1])}</b></div>`).join('')}${S.factory?`<div class="kv"><span>🏭 Fábrica de vidrio (ventas a otras vidrierías)</span><b class="${fac>=0?'pos':'neg'}">${fmt(fac)}</b></div>`:''}
  <div class="kv"><span>Entró en el mes</span><b class="pos">${fmt(S.ms.in)}</b></div><div class="kv"><span>Salió en el mes</span><b class="neg">${fmt(S.ms.out)}</b></div><div class="kv"><span><b>Resultado</b></span><b class="${net>=0?'pos':'neg'}">${fmt(net)}</b></div>
  ${(S.emp||[]).some(e=>e.r==='cont')?`<h4>🧮 Estado de resultados (tu contador)</h4><div class="kv"><span>Margen del mes</span><b>${S.ms.in?Math.round(net/S.ms.in*100):0}%</b></div><div class="kv"><span>Sueldos</span><b>${fmt((S.emp||[]).reduce((a,e)=>a+e.sal,0))}</b></div><div class="kv"><span>Deuda pendiente</span><b>${fmt(debt())}</b></div><div class="kv"><span>IVA recuperado en compras (≈8%)</span><b class="pos">sí</b></div>`:''}<p class="mut" style="margin-top:10px">${credMsg}${emb}Llevas ${m} mes${m>1?'es':''}. Renta del próximo mes: <b>${fmt(rent(m+1))}</b>.</p>`,buttons:[['Seguir',null]]});
 S.ms={in:0,out:0};if(short>0)SFX.soft();else{SFX.win();confetti()}return true}
// Si la deuda atrasada pasa de 3 meses de gastos, embargan: primero herramientas y máquinas (50% de su precio),
// luego el vidrio en bodega (60%) y, si tienes un local grande, te desalojan a uno más chico.
// Solo pierdes (quiebra) cuando ya no queda nada que embargar y sigues debiendo. El primer mes nunca.
function embargo(base){const lim=Math.max(15000,base*3);if((S.arrears||0)<=lim)return{html:'',lost:false};const taken=[];
 for(const k of Object.keys(TOOLS).filter(has).sort((a,b)=>TOOLS[b].c-TOOLS[a].c)){if(S.arrears<=0)break;const v=Math.round(TOOLS[k].c*.5);if(v<=0)continue;delete S.tools[k];S.arrears=Math.max(0,S.arrears-v);taken.push(TOOLS[k].n)}
 for(const g of Object.keys(GL)){if(S.arrears<=0)break;if(S.stock[g]>0){const n=S.stock[g],v=Math.round(GL[g].c*pf()*.6*n);S.stock[g]=0;S.arrears=Math.max(0,S.arrears-v);taken.push(`${n} lámina${n>1?'s':''} de ${GL[g].n}`)}}
 if(S.arrears>lim&&(S.lvl||1)>1){const L=LOC[S.lvl-1];S.lvl--;S.arrears=Math.max(0,S.arrears-Math.round(L.cost*.3));taken.push(`tu ${L.n.toLowerCase()} (te desalojaron a ${LOC[S.lvl-1].n.toLowerCase()})`)}
 if(taken.length){S.cred=clamp(cred()-40,300,850);log(`🏛️ Embargo: se llevaron ${taken.join(', ')}.`)}
 const lost=mon()>1&&S.arrears>lim&&!Object.keys(TOOLS).some(has)&&!Object.values(S.stock).some(n=>n>0)&&(S.lvl||1)<=1;
 return{lost,html:taken.length?`<div class="hint">🏛️ <b>Embargo:</b> se llevaron ${taken.join(', ')}. Historial −40.${S.arrears>0?` Todavía debes ${fmt(S.arrears)}.`:''}${S.arrears>lim?' <b>Si el próximo mes sigues así y ya no queda nada que embargar, quiebras.</b>':''}</div>`:''}}
function payArrears(v){v=Math.min(Math.round(v||S.arrears||0),S.arrears||0,Math.floor(S.cash));if(v<=0)return toast('No tienes efectivo para abonar.');money(-v);S.arrears-=v;if(S.arrears<=0){S.arrears=0;S.cred=clamp(cred()+20,300,850);log(`✅ Saldaste tu deuda atrasada. Historial +20 (${cred()}).`);toast('✅ ¡Te pusiste al día! Historial +20')}else{log(`💵 Abonaste ${fmt(v)} a tu deuda atrasada.`);toast(`Abonaste ${fmt(v)}`)}SFX.coin();save();render()}
function amortize(m){for(const l of [...(S.loans||[])]){if(l.start>=m)continue;const r=mRate(l.k),int=Math.round(l.bal*r);l.bal=Math.max(0,Math.round(l.bal-(l.cuota-int)));l.left--;l.intPaid=(l.intPaid||0)+int;
  if(l.left<=0||l.bal<=1){S.loans=S.loans.filter(x=>x!==l);log(`✅ Terminaste de pagar tu préstamo con ${LENDERS[l.k].n}. Pagaste ${fmt(l.intPaid)} de intereses.`);if(l.k!=='presta'){S.rep=clamp(S.rep+2,0,100);loanDone(l)}}}}
function loanDone(l){const b=l.k==='rebuild'?40:25;S.cred=clamp(cred()+b,300,850);let t=`📈 Préstamo terminado: historial crediticio +${b} (${cred()}).`;if(l.k==='rebuild'){S.rebuildDone=(S.rebuildDone||0)+1;t+=` Te suben el límite del crédito para reconstruir a ${fmt(LENDERS.rebuild.max())}.`}log(t);toast(t)}
function takeLoan(k,P,n,sig){const L=LENDERS[k],r=mRate(k),c=cuotaOf(P,r,n);S.loans=S.loans||[];S.loans.push({id:S.seq++,k,P,bal:P,n,left:n,cuota:c,start:mon(),sig,intPaid:0});S.cash+=P;
 log(`${L.ic} Préstamo de ${fmt(P)} con ${L.n}: ${n} cuotas de ${fmt(c)} (desde el fin del mes ${mon()+1}).`);SFX.coin();toast(`${L.ic} Te depositaron ${fmt(P)}`);save();render()}
function payOff(id){const l=(S.loans||[]).find(x=>x.id===id);if(!l)return;if(S.cash<l.bal)return toast(`Necesitas ${fmt(l.bal)} para pagarlo todo.`);
 confirmBox('¿Pagar todo el préstamo?',`Pagas ${fmt(l.bal)} y ya no tendrás cuotas con ${LENDERS[l.k].n}.`,()=>{money(-l.bal);S.loans=S.loans.filter(x=>x!==l);log(`✅ Pagaste por adelantado tu préstamo con ${LENDERS[l.k].n}.`);if(l.k!=='presta'){S.rep=clamp(S.rep+2,0,100);if(l.left<l.n)loanDone(l)}SFX.win();save();render()})}
function loanCheck(k,P,n){const L=LENDERS[k];if(!L.req())return `No cumples: ${L.reqTxt}.`;if(cred()<(CREDMIN[k]||0))return `Tu historial crediticio (${cred()}) es muy bajo: ${L.n.split(' ·')[0]} pide al menos ${CREDMIN[k]}. Paga tus deudas a tiempo para subirlo.`;if((S.arrears||0)>0&&k!=='presta'&&k!=='rebuild')return 'Tienes deuda atrasada: primero ponte al día (pestaña Préstamos).';const used=(S.loans||[]).filter(l=>l.k===k).reduce((a,l)=>a+l.bal,0);if(P+used>L.max())return `El máximo con ${L.n.split(' ·')[0]} es ${fmt(L.max()-used)}.`;
 const c=cuotaOf(P,mRate(k),n)+(S.loans||[]).reduce((a,l)=>a+l.cuota,0),inc=avgIn()||8000;if(k!=='presta'&&c>inc*L.ratio)return `No lo aprobaron: tus cuotas serían ${fmt(c)} al mes y eso pasa del ${Math.round(L.ratio*100)}% de lo que te entra (≈${fmt(inc)} al mes${avgIn()?'':', estimado para un taller nuevo'}).`;return null}
function gameOver(m,tot,quiebra){addRecord('vidrieria',{mes:m-1,gan:S.tot.gan,n:S.name,lvl:S.lvl||1,fab:!!S.factory},'gan');Store.del(SAVE);
 showModal({title:quiebra?'🏛️ Quiebra: te embargaron todo':'🔒 Cerraste la vidriería',locked:true,html:`<p>${quiebra?`Te embargaron herramientas, vidrio y local, y aun así quedó una deuda de ${fmt(S.arrears||0)}. Tu historial crediticio terminó en ${cred()}.`:`Al final del mes ${m} tenías ${fmt(S.cash)} y debías pagar ${fmt(tot)}.`}</p>
  <div class="kv"><span>Meses completos</span><b>${m-1}</b></div><div class="kv"><span>Total cobrado</span><b>${fmt(S.tot.gan)}</b></div><div class="kv"><span>Trabajos entregados</span><b>${S.tot.done}</b></div><div class="kv"><span>Contratos cumplidos</span><b>${S.cons.filter(c=>c.st==='cerrado'||c.st==='garantia').length}</b></div><div class="kv"><span>Calidad promedio</span><b>${S.tot.qn?Math.round(S.tot.q/S.tot.qn):'—'}</b></div>
  <h4 style="margin-top:14px">🏆 Tus mejores vidrierías</h4>${getRecords('vidrieria').map((r,i)=>`<div class="kv"><span>${i+1}. ${esc(r.n||'')} · ${r.mes} meses</span><b>${fmt(r.gan)}</b></div>`).join('')}`,
  buttons:[['Jugar otra vez',()=>{S=null;render()}],['Menú de juegos',()=>location.href='index.html']]});SFX.bad();S=null}

// ---------- tienda ----------
function buy(g,n){const c=Math.round(GL[g].c*pf()*matF()*(S.factory?.4:1)*((S.emp||[]).some(e=>e.r==='bod')?.9:1))*n;if(S.cash<c)return toast('No te alcanza el efectivo.');money(-c);S.stock[g]+=n;SFX.coin();toast(`Compraste ${n} lámina${n>1?'s':''} de ${GL[g].n}`);save();render()}
function buyTool(k){const t=TOOLS[k];if(has(k))return;if((t.lvl||1)>(S.lvl||1))return toast(`Necesitas un local más grande: ${LOC[t.lvl-1].n}.`);if(S.cash<t.c)return toast('No te alcanza el efectivo.');money(-t.c);S.tools[k]=true;log(`${t.ic} Compraste: ${t.n}.`);SFX.win();toast(`${t.ic} ¡${t.n}!`);if(k==='ia'){tab='ia';chat=[{ai:1,t:`¡Hola! Soy tu asistente. Reviso tus números, acomodo tus cortes y te ayudo a decidir. Pregúntame lo que quieras.`}]}save();render()}
function toTaller(g){tab='tal';cut=null;cutSrc=g;render();toTabs()}
