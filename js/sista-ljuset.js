/* Sista Ljuset v7 · Små staplar uppe till vänster (Robins val), inga ikoner runt karaktären.
   Vapen/försvar v6 behålls. Bett bara vid grepp, klösning ger ingen infektion.
   Fas 2 steg 1: Älvudden på riktigt.
   En stor zon (210x210) med älv och bro, alla hus går att gå in i,
   loot kommer tillbaka långsamt, många långsamma zombies farliga i grupp.
   Ingen koloni/säker zon i Älvudden (kolonin ligger senare i Norrhamn),
   PvP överallt. Mörkervalvs motor/karaktärer (18 vinklar), eget Firebase.
   Bas: en bas per lag, vilket hus som helst, generator = basens hjärta.
   Plundring 20:00-22:30 svensk tid, basen skyddad utanför. */
(function(){
'use strict';
const SL_KEY='sl_state_v4';
let SL2={hunger:82,thirst:76,inf:0,food:1,water:1,med:0,mat:0,book:0,ammo:0,arrows:0,cloth:0,weapon:{k:'hander',dur:100},
 baseHouse:-1,baseLocked:0,gen:0,barr:0,skill:1,lootTaken:{},store:{food:0,water:0,med:0,mat:0}};
try{const r=localStorage.getItem(SL_KEY);if(r)SL2=Object.assign(SL2,JSON.parse(r));
 else{const o=localStorage.getItem('sl_state_v2');if(o){const p=JSON.parse(o);
  SL2.hunger=p.hunger??82;SL2.thirst=p.thirst??76;SL2.food=p.food||0;SL2.water=p.water||0;
  SL2.med=p.med||0;SL2.mat=p.mat||0;SL2.book=p.book||0;SL2.skill=p.skill||1;SL2.barr=p.barr||0}}}catch(e){}
SL2.store=Object.assign({food:0,water:0,med:0,mat:0},SL2.store||{});
SL2.weapon=Object.assign({k:'hander',dur:100},SL2.weapon||{});SL2.arrows=SL2.arrows||0;SL2.arrowsWood=SL2.arrowsWood||0; /* v58 träpilar */SL2.cloth=SL2.cloth||0;
const saveSL=()=>{try{localStorage.setItem(SL_KEY,JSON.stringify(SL2))}catch(e){}};
window.SL2=SL2;
const START={x:34.5,y:176.5};
const slOutdoor=()=>!!(typeof Z!=='undefined'&&Z&&(Z.z==='lindbyn'||Z.z==='vagen'||Z.z==='norrhamn'));
const slHouseZone=i=>i<30?'lindbyn':i<40?'vagen':'norrhamn'; /* v86: 10 vagshus */
const HOUSES=[
 [52,52,7,5,'Villa','villa'] /* v45 provhuset vanligt hus, alla hus sa nu */,[64,50,7,5,'Villa','villa'],[76,52,7,5,'Villa','villa'],
 [52,64,7,5,'Villa','villa'],[64,66,7,5,'Villa','villa'],[76,64,7,5,'Villa','villa'],
 [58,78,7,5,'Villa','villa'],[72,78,7,5,'Villa','villa'],
 [88,88,12,7,'Mataffären','mat'],[108,88,9,6,'Apoteket','med'],
 [88,99,11,7,'Skolan','skola'],[108,99,10,6,'Biblioteket','bok'], /* v47: 4 rutor glapp sa mataffarens/apotekets dorr gar att na */
 [88,116,10,6,'Polisstationen','polis'],[108,114,11,6,'Centrumhuset','villa'],
 [92,128,8,5,'Villa','villa'],[108,128,8,5,'Villa','villa'],
 [146,62,14,8,'Sjukhuset','sjukhus'],[166,66,10,6,'Vårdcentralen','med'],
 [148,92,13,7,'Verkstaden','verkstad'],[166,92,12,7,'Industrihallen','industri'],
 [148,112,12,6,'Lagret','lager'],[166,112,11,6,'Hamnhuset','hamn'],
 [154,130,9,5,'Villa','villa'],[168,130,9,5,'Villa','villa'],
 [34,34,9,6,'Bondgården','gård'],[170,34,9,6,'Bondgården','gård'],
 [36,150,8,5,'Öde hus','villa'],[176,158,8,5,'Öde hus','villa'],
 [96,160,8,5,'Villa','villa'],[60,140,8,5,'Villa','villa']];
const STYLES={
 villa:{wall:'#e8dcc0',roof:'#8a4a34',door:'#5a3a26',acc:'#7a8a5a',sc:.85},
 mat:{wall:'#d8e2e8',roof:'#3e5a6e',door:'#2e4454',acc:'#c94a3a',sc:1.15,floors:3},
 med:{wall:'#eef2ee',roof:'#4a7a5e',door:'#33543f',acc:'#3a9a6a',sc:1},
 skola:{wall:'#e8c9a0',roof:'#7a3a2e',door:'#54301e',acc:'#c98a3a',sc:1.2,floors:3},
 bok:{wall:'#dcc8a8',roof:'#5e4630',door:'#42301e',acc:'#8a6a3a',sc:1},
 polis:{wall:'#c8d2dc',roof:'#33465e',door:'#22344a',acc:'#3a6ac9',sc:1.05},
 sjukhus:{wall:'#f0f2f0',roof:'#5e7a8a',door:'#3e5564',acc:'#c93a3a',sc:1.3,floors:3},
 verkstad:{wall:'#cbb59a',roof:'#5e4a34',door:'#42321e',acc:'#8d949c',sc:1},
 industri:{wall:'#b8b4ac',roof:'#4e565e',door:'#343a40',acc:'#c97a2e',sc:1.15},
 lager:{wall:'#c4b49a',roof:'#6e5638',door:'#4a3a24',acc:'#8a7a4a',sc:1.05},
 hamn:{wall:'#c9d4d8',roof:'#3e5e6e',door:'#2a424e',acc:'#3a8ab0',sc:.95},
 'gård':{wall:'#e2cfae',roof:'#9a3a2a',door:'#5e3420',acc:'#7a9a4a',sc:1}};
const FURN={
 villa:[['bed',4,4],['table',9,7,2],['shelf',13,4,2],['crate',14,9],['rug',8,9,3]],
 mat:[['counter',4,5,5],['shelf',11,4,4],['shelf',4,9,4],['crate',13,9],['crate',14,9]],
 med:[['shelf',4,4,4],['shelf',11,4,4],['counter',7,8,4],['crate',14,9]],
 skola:[['table',5,6,2],['table',10,6,2],['table',5,9,2],['table',10,9,2],['shelf',13,4,3]],
 bok:[['shelf',4,4,4],['shelf',10,4,4],['table',8,8,2],['chair',7,9]],
 polis:[['counter',4,5,4],['rack',12,4,3],['table',9,8,2],['crate',14,9]],
 sjukhus:[['bed',4,4],['bed',8,4],['bed',12,4],['shelf',4,9,4],['counter',11,8,4]],
 verkstad:[['forge',4,4,2],['anvil',8,6],['rack',12,4,3],['crate',4,10],['barrel',15,4]],
 industri:[['crate',4,5],['crate',6,5],['crate',12,5],['barrel',14,9],['rack',8,4,3]],
 lager:[['crate',4,5],['crate',6,5],['crate',10,5],['crate',13,8],['sack',5,10]],
 hamn:[['crate',4,6],['barrel',12,5],['table',8,8,2],['sack',13,9]],
 'gård':[['bed',4,4],['table',9,7,2],['sack',13,5],['crate',14,9],['fire',6,9,2]]};
try{
 LIND_HOUSES.length=0;for(const h of HOUSES)LIND_HOUSES.push(h.slice(0,5));
 LIND_STYLE.length=0;for(const h of HOUSES)LIND_STYLE.push(STYLES[h[5]]||STYLES.villa);
 LIND_IN.length=0;for(const h of HOUSES)LIND_IN.push({f:FURN[h[5]]||FURN.villa});
 try{LIND_SIGN.length=0;for(const h of HOUSES)LIND_SIGN.push(h[4])}catch(e){}
 ZN.lindbyn='Älvudden';ZN.stad='Älvudden';
 MT[1].n='Zombie';MT[1].sp=40;MT[1].col='#5f7a3a';MT[0].n='Zombie';MT[0].sp=38; /* v32 klassiskt långsamma */
 ZLV.lindbyn=[1,8];ZMOB.lindbyn=[1,1,1];RARES.lindbyn=[];
}catch(e){}
const RESPAWN_H={food:4,med:4,water:1,book:24,mat:24,ammo:168,weapon:168,arrows:24,cloth:48};
const LOOT=[];
HOUSES.forEach((h,i)=>{
 const kind=h[5],z='lindhus:'+i;
 const add=(k,n,x,y,w)=>LOOT.push({id:'h'+i+'_'+k+'_'+LOOT.length,z,x,y,k,n,w});
 if(kind==='mat'){add('food','Plocka mat · Mataffären',7,7);add('food','Plocka mat · Mataffären',12,7);add('water','Ta vatten · Mataffären',9,9)}
 else if(kind==='med'){add('med','Ta medicin · Apoteket',7,7);add('med','Ta medicin · Apoteket',12,7)}
 else if(kind==='sjukhus'){add('med','Ta medicin · Sjukhuset',6,7);add('med','Ta antibiotika · Sjukhuset',12,7);add('food','Plocka mat · Sjukhuset',9,9)}
 else if(kind==='bok'){add('book','Ta bok · Biblioteket',7,7);add('book','Ta bok · Biblioteket',12,7)}
 else if(kind==='skola'){add('book','Ta bok · Skolan',7,7);add('food','Plocka mat · Skolan',11,9)}
 else if(kind==='polis'){add('ammo','Ta ammunition · Polisstationen',12,7);add('weapon','Ta pistol · Polisstationen',10,7,'pistol');if(i%2===0)add('weapon','Ta gevär · Polisstationen',13,8,'gevar');else add('weapon','Ta hagelgevär · Polisstationen',13,8,'hagel')}
 else if(kind==='verkstad'){add('mat','Ta material · Verkstaden',7,7);add('weapon','Ta kofot · Verkstaden',10,7,'kofot');add('weapon','Ta hammare · Verkstaden',12,8,'hammare');add('weapon','Ta yxa · Verkstaden',13,9,'yxa')}
 else if(kind==='industri'){add('mat','Ta material · Industrihallen',7,7);add('weapon','Ta kofot · Industrihallen',12,8,'kofot')}
 else if(kind==='lager'){add('mat','Ta material · Lagret',7,7);add('weapon','Ta armborst · Lagret',12,8,'armborst');add('arrows','Ta pilar · Lagret',10,9)}
 else if(kind==='hamn'){add('food','Plocka mat · Hamnhuset',8,7);add('mat','Ta material · Hamnhuset',12,8)}
 else if(kind==='gård'){add('food','Plocka mat · Bondgården',8,7);add('water','Fyll vatten · Bondgården',12,8);add('weapon','Ta yxa · Bondgården',6,9,'yxa');add('weapon','Ta pilbåge · Bondgården',11,7,'bage');add('arrows','Ta pilar · Bondgården',12,9)}
 else{add('food','Plocka mat · '+h[4],8,7);if(i%3===0)add('med','Ta medicin · '+h[4],12,8);if(i%4===0)add('mat','Ta material · '+h[4],6,9);add('weapon',i%5===0?'Ta machete · '+h[4]:(i%2===0?'Ta kniv · '+h[4]:'Ta baseballträ · '+h[4]),10,8,i%5===0?'machete':(i%2===0?'kniv':'tra'));if(i%3===1)add('cloth','Ta tjocka kläder · '+h[4],6,8)}
});
LOOT.push({id:'alv1',z:'lindbyn',x:124,y:96,k:'water',n:'Fyll vatten · Älven'});
LOOT.push({id:'alv2',z:'lindbyn',x:140,y:118,k:'water',n:'Fyll vatten · Älven'});
const lootReady=l=>{const t=SL2.lootTaken[l.id];if(!t)return true;
 return Date.now()-t>(RESPAWN_H[l.k]||24)*3600e3};
try{GEN11.lindbyn=(Z,R,carve,P2)=>{
 const N=Z.N,M=Z.M;
 M.fill(1);
 const rect=(x0,y0,x1,y1,v=0)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)
  if(x>0&&y>0&&x<N-1&&y<N-1)M[y*N+x]=v};
 rect(46,44,120,140);rect(140,52,190,146);
 rect(28,28,48,46);rect(164,28,186,46);
 rect(30,144,48,160);rect(170,152,188,168);
 rect(90,154,110,168);rect(54,134,74,150);
 rect(26,168,44,186);
 rect(30,102,196,108);rect(94,40,100,150);rect(156,44,162,150);
 rect(94,1,100,44); /* v81 vägen ända till kanten */
 rect(30,172,60,178);rect(56,140,62,178);
 for(let y=2;y<N-2;y++){const cx=131+Math.round(Math.sin(y/17)*4);
  for(let x=cx-3;x<=cx+3;x++)M[y*N+x]=3}
 rect(120,102,144,108,0);
 for(const [x,y] of [[124,96],[140,118],[126,140],[138,70]])Z.fish.push({x:x*T,y:y*T,f:'gadda',cd:0});
 for(const [x0,y0,w,h,n] of HOUSES){
  for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)M[y*N+x]=2;
  Z.labels.push({x:(x0+w/2)*T,y:y0*T-26,t:n})}
 Z.doors=HOUSES.map(([x0,y0,w,h,n],i)=>({x:(x0+Math.floor(w/2)+.5)*T,y:(y0+h)*T+10,
  to:'lindhus:'+i,l:'Gå in · '+n,n,i}));
 Z.labels.push({x:105*T,y:84*T,t:'Älvudden · centrum'},{x:131*T,y:98*T,t:'Bron'},
  {x:131*T,y:60*T,t:'Älven'},{x:64*T,y:46*T,t:'Villaområdet'},
  {x:168*T,y:56*T,t:'Sjukhusområdet'},{x:164*T,y:86*T,t:'Industri · hamn'},
  {x:97*T,y:14*T,t:'Vägen mot Norrhamn · låst'},
  {x:35*T,y:166*T,t:'Skogsbrynet'},{x:38*T,y:27*T,t:'Bondgården'});
 for(let x=52;x<=188;x+=12){Z.torches.push({x:x*T,y:101*T,post:1});Z.torches.push({x:x*T,y:109*T,post:1})}
 for(const [x,y] of [[97,60],[97,140],[159,60],[159,140]])Z.torches.push({x:x*T,y:y*T,post:1});
 for(let k=0,tries=0;k<900&&tries<16000;tries++){
  const x=2+R()*(N-4)|0,y=2+R()*(N-4)|0;
  if(M[y*N+x]!==0)continue;
  const inTown=(x>44&&x<192&&y>42&&y<148);
  if(inTown&&R()<.93)continue;
  if(Math.hypot(x-START.x,y-START.y)<6)continue;
  Z.decor.push({x:(x+.5)*T+(R()-.5)*20,y:(y+.5)*T,k:R()<.8?'barr':'pil',s:.8+R()*.6,ph:R()*6});k++}
 let cid=0;
 const camp=(x,y,lv)=>{if(M[Math.round(y)*N+Math.round(x)]!==0)return;
  Z.camps.push({id:'alv:'+(cid++),x:(x+.5)*T,y:(y+.5)*T,t:1,lv})};
 const cluster=(cx,cy,n,lv,rad)=>{for(let i=0;i<n;i++)
  camp(Math.round(cx+(R()-.5)*rad*2),Math.round(cy+(R()-.5)*rad*2),lv+(R()<.3?1:0))};
 cluster(97,97,7,3,7);cluster(97,112,6,3,7);cluster(131,105,5,4,4);
 cluster(153,76,7,4,8);cluster(160,102,6,4,8);cluster(164,122,5,3,7);
 cluster(66,62,5,2,10);cluster(66,84,4,2,8);cluster(108,132,4,2,7);
 cluster(38,40,3,2,6);cluster(176,40,3,2,6);
 cluster(40,152,2,1,5);cluster(180,160,2,1,5);
 cluster(70,170,2,1,10);cluster(120,180,2,1,10);cluster(50,110,2,1,8);
 Z.npcs=[];Z.st=[];Z.portals=[];Z.wps=[];
 Z.sx=START.x*T;Z.sy=START.y*T;Z.safe=null;
 Z.gm=1;Z.pvp=1;
}}catch(e){}
let slOutMobs=null,slOutHouse=-1,slOutAt=0;
try{const _tr=travel;travel=function(to,o){
 const fromZ=typeof Z!=='undefined'&&Z?Z.z:null;
 if(['lindbyn','vagen','norrhamn'].includes(fromZ)&&typeof to==='string'&&to.startsWith('lindhus:')){
  /* Robin bugg v4: jagande zombies försvann vid husin/ut — travel() nollar mobs.
     Spara utomhus-zombies (position/hälsa/aggro) och återställ vid dörren. */
  slOutMobs=(typeof mobs!=='undefined'?mobs:[]).filter(m=>m&&!m.dead&&m.t<=1);
  slOutHouse=+to.slice(8);slOutAt=Date.now();
 }
 if(typeof to==='string'&&to.startsWith('lindhus:')){
  const i=+to.slice(8);
  if(!ZONES[to]||!ZONES[to].slIn){
   const Zi=lindInterior(i);Zi.slIn=1;Zi.safe=null;Zi.gm=1;Zi.pvp=1;
   const kind=(HOUSES[i]||[])[5];
   const nz=(kind==='sjukhus'||kind==='mat'||kind==='kopcentrum'||kind==='polis')?2:(i%2===0?1:0);
   for(let k=0;k<nz;k++)Zi.camps.push({id:'alv:hus'+i+':'+k,x:(5+k*8)*T,y:6*T,t:1,lv:2});
   Zi.labels.push({x:10*T,y:2.62*T,t:(HOUSES[i]||[])[4]||'Hus'});
   if(SL2.baseHouse===i&&!SL2.baseLocked)Zi.camps=[]; /* säkrad bas: inga nya zombies inne */
   ZONES[to]=Zi;
  }
 }
 if(to==='lindbyn'&&fromZ&&String(fromZ).startsWith('lindhus:')){
  const hi0=+String(fromZ).slice(8);
  if(hi0>=30)to=slHouseZone(hi0); /* hus på vägen/i Norrhamn: ut i rätt zon */
 }
 if(typeof to==='string'&&!['lindbyn','vagen','norrhamn'].includes(to)&&!to.startsWith('lindhus:')){
  try{msg('Dit går ingen väg. Älvudden, vägen norrut och Norrhamn är världen.')}catch(e){}
  return _tr.call(this,'lindbyn',{x:START.x*T,y:START.y*T});
 }
 const r=_tr.call(this,to,o);
 try{
  if(fromZ&&String(fromZ).startsWith('lindhus:')&&['lindbyn','vagen','norrhamn'].includes(to)&&slOutMobs&&slOutMobs.length){
   const hi=slOutHouse>=0?slOutHouse:+String(fromZ).slice(8);
   const h=HOUSES[hi];
   const doorX=h?(h[0]+Math.floor(h[2]/2)+.5)*T:P.x, doorY=h?(h[1]+h[3])*T+46:P.y;
   const waited=Math.min(120,(Date.now()-slOutAt)/1000);
   let i=0;
   for(const m of slOutMobs){
    if(m.dead)continue;
    if(m.aggro){
     /* jagande zombies samlas/väntar utanför dörren i stället för att resetas */
     const a=(i++)*2.399, rad=54+Math.min(70,waited)+((i*37)%46);
     m.x=doorX+Math.cos(a)*rad;m.y=doorY+Math.abs(Math.sin(a))*rad*.55+18;
     m.hx=m.x;m.hy=m.y;m.aggro=1;m.acd=Math.max(m.acd||0,.35);
    }
    if(!mobs.includes(m))mobs.push(m);
   }
   const chasing=slOutMobs.filter(m=>!m.dead&&m.aggro).length;
   if(chasing)msg(chasing+' zombie'+(chasing>1?'s':'')+' väntar utanför huset!');
   slOutMobs=null;slOutHouse=-1;
  }
 }catch(e){}
 return r;
}}catch(e){}
try{const _nh=newHero;newHero=function(){const h=_nh.apply(this,arguments);
 h.cls='krigare';h.slSurvivor=1;h.loc={z:'lindbyn',x:START.x*T,y:START.y*T};h.lstart=0;SL2.pos=null;saveSL();return h}}catch(e){}
/* v13 positionssparning (Robin bugg: hamnade på startplatsen efter varje uppdatering):
   egen positionslagring i SL2.pos, sparas löpande + vid utloggning/visibility/beforeunload,
   läses FÖRE spawn och skrivs aldrig över av startplats vid versionbyte/migrering.
   Startplats bara för ny hjälte eller efter död enligt reglerna. */
function slSavePos(){
 try{if(!hero||!P||P.dead>0||!Z||!document.body.classList.contains('playing'))return;
  if(!slOutdoor()&&inHouse()<0)return;
  SL2.pos={z:Z.z,x:Math.round(P.x),y:Math.round(P.y),t:Date.now(),
   jeep:(typeof slInJeep!=='undefined'?slInJeep:-1),
   seat:(typeof sl51Seat!=='undefined'?sl51Seat:-1)};
  hero.loc={z:Z.z,x:Math.round(P.x),y:Math.round(P.y)};dirty=1;saveSL();
 }catch(e){}}
window.SLsavePos=slSavePos;
setInterval(slSavePos,2000);
try{addEventListener('beforeunload',slSavePos);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)slSavePos()});
 addEventListener('pagehide',slSavePos)}catch(e){}
try{const _bg=begin;begin=function(h){
 const saved=(SL2.pos&&SL2.pos.z)?{...SL2.pos}:(h&&h.loc?{z:h.loc.z,x:h.loc.x,y:h.loc.y}:null);
 const fresh=!!(h&&h.lstart&&!SL2.pos);
 try{if(h){h.cls='krigare';h.slSurvivor=1;if(h.tal)h.tal.spec=''}}catch(e){}
 const r=_bg.apply(this,arguments);
 try{if(h)h.tut=99;
  if(saved&&(['lindbyn','vagen','norrhamn'].includes(saved.z)||String(saved.z).startsWith('lindhus:'))){
   travel(saved.z,{x:saved.x,y:saved.y});
   if(saved.jeep>=0&&SL2.jeeps&&SL2.jeeps[saved.jeep]&&
      Math.hypot(SL2.jeeps[saved.jeep].x-P.x,SL2.jeeps[saved.jeep].y-P.y)<160)
    slInJeep=saved.jeep;
   if(typeof sl51Seat!=='undefined')sl51Seat=(saved.seat>=0?saved.seat:0);
   h.loc={z:saved.z,x:saved.x,y:saved.y};
   msg('Välkommen tillbaka, '+h.name+' — du vaknar där du loggade ut.');
  }else if(fresh||(h&&Z&&Z.z==='lindbyn'&&Math.hypot(P.x/T-105.5,P.y/T-109.5)<3)){
   P.x=START.x*T;P.y=START.y*T;h.loc={z:'lindbyn',x:P.x,y:P.y};
   SL2.pos={z:'lindbyn',x:P.x,y:P.y,t:Date.now(),jeep:-1};saveSL();
   msg('Du vaknar i skogsbrynet utanför Älvudden. Ingen säker zon — PvP överallt.');
  }}catch(e){}
 return r}}catch(e){}
function raidOpen(){try{
 const p=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Stockholm',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
 const h=+p.find(x=>x.type==='hour').value,m=+p.find(x=>x.type==='minute').value;
 const t=h*60+m;return t>=1200&&t<1350}catch(e){return false}}
window.SLraidOpen=raidOpen;
const inHouse=()=>{try{ /* v44: fysisk i huset i världen, ingen egen zon */
 if(Z&&String(Z.z).startsWith('lindhus:'))return +String(Z.z).slice(8);
 if(!Z||!P||!['lindbyn','vagen','norrhamn'].includes(Z.z))return -1;
 const tx=Math.floor(P.x/T),ty=Math.floor(P.y/T);
 const rg=Z.z==='lindbyn'?[0,30]:Z.z==='vagen'?[30,40]:[40,HOUSES.length];
 for(let i=rg[0];i<rg[1];i++){const h=HOUSES[i];
  if(tx>=h[0]&&tx<h[0]+h[2]&&ty>=h[1]&&ty<h[1]+h[3])return i}
 return -1}catch(e){return -1}};
function nearLoot(){if(!Z)return null;
 for(const l of LOOT){if(l.z!==Z.z||!lootReady(l))continue;
  if(Math.hypot(l.x*T-P.x,l.y*T-P.y)<70)return l}return null}
try{const _fa=findAct;findAct=function(){
 try{
  if(hero&&P.dead<=0&&Z&&(slOutdoor()||inHouse()>=0)){
   const l=nearLoot();
   if(l)return{k:'sl',l:'Sök: '+l.n.replace(/^Ta |^Plocka |^Fyll /,''),f:()=>{
     slLootOpen('loot',{},'Loot — '+l.n.replace(/^Ta |^Plocka |^Fyll /,''))}};
   if(SL2.weapon.k==='yxa'&&slOutdoor()&&Z.decor){
    const tr=Z.decor.find(d=>(d.k==='barr'||d.k==='pil')&&Math.hypot(d.x-P.x,d.y-P.y)<76);
    if(tr){const id='tree'+Math.round(tr.x)+'_'+Math.round(tr.y);
     if(!SL2.lootTaken[id]||Date.now()-SL2.lootTaken[id]>3600e3)
      return{k:'sl',l:'Hugg material med yxan',f:()=>{SL2.lootTaken[id]=Date.now();SL2.mat++;
       msg('Du högg material ('+SL2.mat+'). Yxan slits lite.');slWear(SLWEAPONS.yxa);saveSL();drawHUD()}}}}
   const hi=inHouse();
   if(hi>=0&&SL2.weapon.k==='kofot'&&Math.hypot(12*T-P.x,9*T-P.y)<110){
    const id='kofot'+hi+'_'+new Date().toDateString();
    if(!SL2.lootTaken[id])return{k:'sl',l:'Bryt upp låst skåp med kofoten',f:()=>{
     SL2.lootTaken[id]=Date.now();SL2.mat+=2;
     msg('Kofoten bröt upp skåpet: +2 material ('+SL2.mat+').');slWear(SLWEAPONS.kofot);saveSL();drawHUD()}}}
   if(hi>=0){
    const hn=HOUSES[hi][4];
    if(SL2.baseHouse!==hi&&Math.hypot(10*T-P.x,8*T-P.y)<130)
     return{k:'sl',l:'Ta över '+hn+' som bas (lagets enda bas)',f:()=>{
      SL2.baseHouse=hi;SL2.baseLocked=0;SL2.gen=0;
      msg(hn+' är lagets bas. Starta generatorn, bygg barrikader — plundring 20:00–22:30.');
      try{snd('coin')}catch(e){}saveSL();drawHUD()}};
    if(SL2.baseHouse===hi){
     if(SL2.baseLocked||!SL2.gen){
      if(Math.hypot(14*T-P.x,6*T-P.y)<110)
       return{k:'sl',l:SL2.baseLocked?'Starta generatorn · ta tillbaka basen':'Starta generatorn',f:()=>{
        const zomb=(typeof mobs!=='undefined')?mobs.some(m=>!m.dead&&m.t===1):false;
        if(zomb){msg('Rensa huset på zombies först — sedan generatorn.');return}
        SL2.gen=1;SL2.baseLocked=0;
        msg('Generatorn går. Basen är er igen — förrådet är öppet.');
        try{snd('coin')}catch(e){}saveSL();drawHUD()}};
     }else{
      if(Math.hypot(14*T-P.x,6*T-P.y)<110)
       return{k:'sl',l:'Verkstad: bygg barrikad (2 material)',f:()=>{
        if(SL2.mat>=2){SL2.mat-=2;SL2.barr++;msg('Barrikad byggd ('+SL2.barr+' st).')}
        else msg('Verkstaden behöver 2 material. Leta i verkstad/industri/lager.');
        saveSL();drawHUD()}};
      if(Math.hypot(6*T-P.x,9*T-P.y)<110)
       return{k:'sl',l:'Öppna förrådet',f:()=>{slLootOpen('store',{},'Basens förråd');return;
        for(const k of['food','water','med','mat']){SL2.store[k]+=SL2[k]||0;SL2[k]=0}
        msg('Förråd: mat '+SL2.store.food+' · vatten '+SL2.store.water
          +' · medicin '+SL2.store.med+' · material '+SL2.store.mat);
        saveSL();drawHUD()}};
     }
    }
   }
  }
 }catch(e){}
 return _fa.apply(this,arguments);
}}catch(e){}
try{const _da=doAct;doAct=function(){if(typeof ACT!=='undefined'&&ACT&&ACT.k==='sl'){ACT.f();return}return _da.apply(this,arguments)}}catch(e){}
try{const _hp=hurtP;hurtP=function(d,pvp,src,dot){
 const before=P?P.hp:0;
 if(!dot&&window.SLblocking&&window.SLblocking()&&(SL2.stam??100)>0)d*=.35;
 if(!pvp&&!dot&&SL2.cloth>0&&SL2.clothOn!==0&&typeof mobs!=='undefined'&&mobs.some(m=>!m.dead&&m.t<=1&&Math.hypot(m.x-P.x,m.y-P.y)<95))d=d*(1-.12*SL2.cloth);
 const r=_hp.call(this,d,pvp,src,dot);
 try{if(!dot&&!slBiting&&typeof mobs!=='undefined'&&mobs.some(m=>!m.dead&&m.t===1&&Math.hypot(m.x-P.x,m.y-P.y)<95)&&P.hp<before){
   const now=Date.now();if(now-slClawMsg>9000){slClawMsg=now;msg('Klösning! Skada men ingen infektion — bett sker bara om zombien får grepp om dig.')}}}catch(e){}
 return r}}catch(e){}
try{const _hm=hitMob;hitMob=function(m,d,o){
 const hp0=m&&m.hp;const r=_hm.apply(this,arguments);
 try{if(m&&m.t===1&&hp0>m.hp){SL2.skill=Math.min(10,SL2.skill+(SL2.book>0?.16:.08));saveSL()}}catch(e){}
 return r}}catch(e){}
try{const _die=die;die=function(pvp){
 let deathMsg='Du dog. Din kropp och bag ligger kvar där du föll — följ pilen tillbaka inom 20 minuter. Andra kan plundra den!';
 try{
  /* v8: kropp + bag lämnas exakt där man dog, pil tillbaka efter respawn.
     v80 (Robin): 25% av det man har på sig förloras för gott vid död,
     75% ligger kvar i kroppen/bagen att återfå inom 20 min.
     Räknas per sak/enhet: varje stapel-enhet (mat x8 = 8), varje
     vapen/sak i väskan och equipat vapen = 1. Antal förlorade =
     avrundat 25% av totalen, vilka som försvinner slumpas bland
     enheterna. Stapelspeglar (slItem i väskan) räknas INTE dubbelt —
     räknaren representerar dem. */
  if(!Array.isArray(SL2.corpses))SL2.corpses=[];
  const KEYS=['food','water','med','mat','book','ammo','arrows','arrowsWood',
   'cloth','bandage','stick','stone','fuelCan','torch','battery',
   'rawWater','safeWater','rawFood','cooked','berry','mushroom','fish',
   'sheet','backpack'];
  const NAMES={food:'mat',water:'vattenflaska',med:'medicinburk',mat:'material',
   book:'bok',ammo:'ammo',arrows:'stenpilar',arrowsWood:'träpilar',
   cloth:'tjocka kläder',bandage:'bandage',stick:'pinnar',stone:'sten',
   fuelCan:'bensindunk',torch:'ficklampa',battery:'batterier',
   rawWater:'okokt vatten',safeWater:'kokt vatten',rawFood:'rå mat',
   cooked:'lagad mat',berry:'bär',mushroom:'svamp',fish:'fisk',
   sheet:'lakan/gardin',backpack:'ryggsäck'};
  const items={};for(const k of KEYS)items[k]=Math.max(0,Math.floor(SL2[k]||0));
  const corpse={z:Z?Z.z:'lindbyn',x:P.x,y:P.y,t:Date.now(),own:1,items,
   weapon:null,
   bag:(hero&&hero.bag)?hero.bag.splice(0).filter(it=>it&&!it.slItem):[]};
  if(hero&&hero.eq&&hero.eq.vapen&&hero.eq.vapen.slW){
   corpse.bag.push(hero.eq.vapen);
   SL2.weapons=(SL2.weapons||[]).filter(x=>x.id!==hero.eq.vapen.id);
   hero.eq.vapen=null;SL2.eqW=null;
  }else if(SL2.weapon&&SL2.weapon.k&&SL2.weapon.k!=='hander'){
   corpse.weapon={k:SL2.weapon.k,dur:SL2.weapon.dur};
  }
  const pool=[];
  for(const k of KEYS)for(let i=0;i<items[k];i++)pool.push({t:'item',k,n:NAMES[k]||k});
  for(const it of corpse.bag)pool.push({t:'bag',it,n:it.n||it.slW||'sak'});
  if(corpse.weapon)pool.push({t:'weapon',n:(typeof SLWEAPONS!=='undefined'&&SLWEAPONS[corpse.weapon.k])?SLWEAPONS[corpse.weapon.k].n:corpse.weapon.k});
  const total=pool.length,loseN=Math.round(total*.25);
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));
   const tmp=pool[i];pool[i]=pool[j];pool[j]=tmp}
  const lostMap={};
  for(const e of pool.slice(0,loseN)){
   if(e.t==='item')corpse.items[e.k]=Math.max(0,corpse.items[e.k]-1);
   else if(e.t==='bag')corpse.bag=corpse.bag.filter(x=>x!==e.it);
   else if(e.t==='weapon')corpse.weapon=null;
   lostMap[e.n]=(lostMap[e.n]||0)+1;
  }
  corpse.lost=Object.keys(lostMap).map(n=>({n,c:lostMap[n]}));
  corpse.lostCount=loseN;corpse.totalN=total;corpse.keepN=total-loseN;
  window.SLlastDeathLoss={total,loseN,keepN:total-loseN,lost:corpse.lost};
  SL2.corpses.push(corpse);if(SL2.corpses.length>3)SL2.corpses.shift();
  for(const k of KEYS)SL2[k]=0;
  SL2.torchOn=0;SL2.backpackOn=0;SL2.wounds=0;SL2.weapon={k:'hander',dur:100};
  SL2.skill=1;SL2.inf=0; /* v19: död = inte infekterad */
  const partyAlive=!!(P.party&&P.party.mem&&P.party.mem.length>1);
  if(SL2.baseHouse>=0&&!partyAlive){SL2.baseLocked=1;SL2.gen=0}
  saveSL();
  if(total>0){
   const lostTxt=corpse.lost.length
    ?corpse.lost.map(x=>x.c+' '+x.n).join(', '):'inget den här gången';
   deathMsg='Du dog. 25% förlorat för gott: '+lostTxt+'. Resten ('+
    corpse.keepN+' av '+total+' saker, 75%) ligger i kroppen/bagen — '+
    'följ pilen tillbaka inom 20 minuter. Andra kan plundra den! Kunskaperna lärs om.';
  }else deathMsg='Du dog. Du hade inget på dig att förlora.';
 }catch(e){}
 const r=_die.apply(this,arguments);
 try{msg(deathMsg);
  /* v80: förlustlistan i egen ruta — msg-kön kortar till 96 tecken och
     lägger den bakom "Du har fallit", listan måste synas hel. */
  let el=document.getElementById('slDeathLoss');
  if(!el){el=document.createElement('div');el.id='slDeathLoss';
   el.style.cssText='position:fixed;left:50%;top:calc(max(8px,env(safe-area-inset-top)) + 52px);'
    +'transform:translateX(-50%);z-index:47;pointer-events:none;'
    +'max-width:min(92vw,520px);background:rgba(24,10,8,.88);'
    +'border:1px solid #c96a5a;border-radius:12px;padding:9px 13px;'
    +'color:#ffe3d6;font:700 13px/1.45 system-ui;text-align:center;'
    +'text-shadow:0 1px 2px #000;box-shadow:0 6px 24px rgba(0,0,0,.55)';
   document.body.append(el)}
  el.textContent='💀 '+deathMsg;el.style.display='block';
  clearTimeout(el._t);el._t=setTimeout(()=>{el.style.display='none'},14000);
 }catch(e){}
 return r}}catch(e){}
try{const _rs=respawn;respawn=function(){
 try{slInJeep=-1;slJeepV=0}catch(e){}
 const r=_rs.apply(this,arguments);
 try{
  if(SL2.baseHouse>=0&&!SL2.baseLocked){
   travel('lindhus:'+SL2.baseHouse,{x:10*T,y:10.2*T});
   msg('Du vaknar i basen — en lagkamrat håller den.');
  }else{
   travel('lindbyn',{x:START.x*T,y:START.y*T});
   msg(SL2.baseLocked?'Du vaknar i skogsbrynet. Basen är låst: rensa huset och starta generatorn.'
     :'Du vaknar i skogsbrynet utanför Älvudden.');
  }
  SL2.inf=0;SL2.hunger=Math.max(SL2.hunger,45);SL2.thirst=Math.max(SL2.thirst,45);SL2.pos={z:Z.z,x:Math.round(P.x),y:Math.round(P.y),t:Date.now(),jeep:-1};saveSL();drawHUD();
 }catch(e){}
 return r}}catch(e){}
let hudEl=null,slBars={},slClock=null,slClawMsg=0,slBiting=0,slGrabT=0,slGrabCd=0,slLastPos=null,slGrabWarn=0;
function slUse(k){
 const info={food:['Hunger',SL2.hunger,'mat'],water:['Törst',SL2.thirst,'vatten'],med:['Infektion',SL2.inf,'medicin']}[k];
 if(k==='food'&&SL2.food>0){SL2.food--;SL2.hunger=Math.min(100,SL2.hunger+38);msg('Du äter. Hunger '+Math.round(SL2.hunger)+'% · mat kvar '+SL2.food)}
 else if(k==='water'&&SL2.water>0){SL2.water--;SL2.thirst=Math.min(100,SL2.thirst+42);msg('Du dricker. Törst '+Math.round(SL2.thirst)+'% · vatten kvar '+SL2.water)}
 else if(k==='med'&&SL2.med>0){if(SL2.inf<=0){msg('Du är inte infekterad — spara medicinen. Den botar inte, den bromsar bara.')}else{SL2.med--;SL2.infSlowUntil=Date.now()+180000;msg('💊 Medicin tagen — infektionen bromsas i 3 min men botas aldrig. '+Math.round(SL2.inf)+'% · medicin kvar '+SL2.med)}}
 else msg(info[0]+' '+Math.round(info[1])+'% · ingen '+info[2]+' i väskan — loota mataffären, apoteket och älven.');
 saveSL();drawHUD();
}
function drawHUD(){
 if(!hudEl){
  hudEl=document.createElement('div');hudEl.id='slHud';
  hudEl.innerHTML=
   '<style>@keyframes slPulse{0%,100%{opacity:1}50%{opacity:.35}}'
   +'#slBars{display:grid;gap:2px;margin-top:1px}'
   +'.slBar{display:flex;width:100%;align-items:center;gap:4px;border:0;background:none;padding:1px 0;cursor:pointer;pointer-events:auto;text-align:left}'
   +'.slBar .ic{font-size:13px;line-height:1;width:15px;text-align:center;flex:none}'
   +'.slBar .slTr{flex:1;min-width:90px;height:5px;border-radius:99px;background:rgba(0,0,0,.55);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);overflow:hidden}'
   +'.slBar .slFl{display:block;height:100%;border-radius:99px;transition:width .4s}'
   +'.slBar.warn .slFl{animation:slPulse .8s ease-in-out infinite}'
   +'#slClock{position:fixed;top:max(6px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:5;pointer-events:auto;cursor:pointer;border:1px solid rgba(255,210,120,.4);background:rgba(10,14,10,.55);color:#ffe9c4;border-radius:999px;padding:2px 9px;font:600 11px system-ui;white-space:nowrap}'
   +'#slGrab{position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:6;pointer-events:none;background:rgba(60,8,8,.78);border:1px solid #ff5a4d;color:#ffd9d2;border-radius:10px;padding:5px 12px;font:700 13px system-ui;white-space:nowrap}'
   +'#slWep{position:fixed;right:112px;bottom:14px;z-index:5;pointer-events:none;background:rgba(10,14,10,.55);border:1px solid rgba(255,210,120,.35);color:#ffe9c4;border-radius:999px;padding:2px 9px;font:600 11px system-ui;white-space:nowrap}</style>'
   +'<div id="slBars">'
   +'<button class="slBar" data-sl="food" aria-label="Hunger, ät"><span class="ic">🍗</span><span class="slTr"><span class="slFl"></span></span></button>'
   +'<button class="slBar" data-sl="water" aria-label="Törst, drick"><span class="ic">💧</span><span class="slTr"><span class="slFl"></span></span></button>'
   +'<button class="slBar" data-sl="med" aria-label="Infektion, ta medicin"><span class="ic">☣</span><span class="slTr"><span class="slFl"></span></span></button>'
   +'</div>'
   +'<button id="slClock" aria-label="Plundringstid och bas"></button>'
   +'<button class="slBar" data-sl="stam" aria-label="Ork, block"><span class="ic">⚡</span><span class="slTr"><span class="slFl"></span></span></button>'
   +'<div id="slGrab" hidden>⚠️ Zombien greppar dig — Tryck BLOCK! (eller spring loss)</div>'
;
  const bars=document.querySelector('.bars');
  const xp=bars?bars.querySelector('.xp'):null;
  if(bars&&xp)bars.insertBefore(hudEl.querySelector('#slBars'),xp.nextSibling);
  else document.body.appendChild(hudEl.querySelector('#slBars'));
  document.body.appendChild(hudEl);
  hudEl.querySelectorAll('.slBar').forEach(b=>{slBars[b.dataset.sl]=b;
   b.onclick=e=>{e.stopPropagation();slUse(b.dataset.sl)}});
  /* staplarna flyttades in i .bars — hämta dem därifrån */
  document.querySelectorAll('#slBars .slBar').forEach(b=>{slBars[b.dataset.sl]=b;
   b.onclick=e=>{e.stopPropagation();slUse(b.dataset.sl)}});
  slClock=hudEl.querySelector('#slClock');
  slClock.onclick=e=>{e.stopPropagation();
   const baseTxt=SL2.baseHouse<0?'ingen bas ännu (gå in i ett hus, ta över)'
    :'bas: '+HOUSES[SL2.baseHouse][4]+(SL2.baseLocked?' · LÅST — rensa + generator':SL2.gen?' · generator på':' · starta generatorn')+' · barrikader '+SL2.barr;
   msg('Plundring 20:00–22:30 svensk tid'+(raidOpen()?' — PLUNDRINGSTID NU!':' · basen skyddad nu')
    +' · '+baseTxt+' · mat '+SL2.food+' vatten '+SL2.water+' medicin '+SL2.med
    +' dunkar '+SL2.fuelCan+' material '+SL2.mat+' bok '+SL2.book+' ammo '+SL2.ammo+' · närstrid '+SL2.skill.toFixed(1))};
 }
 const bar=(k,v,col,warn)=>{const b=slBars[k];if(!b)return;
  const pct=Math.max(0,Math.min(100,v)),fl=b.querySelector('.slFl');
  if(fl){fl.style.width=pct+'%';fl.style.background=col}
  b.classList.toggle('warn',!!warn);
  b.title={food:'Hunger ',water:'Törst ',med:'Infektion ',stam:'Ork '}[k]+Math.round(v)+'%';};
 bar('food',SL2.hunger,SL2.hunger<15?'#ff5a4d':SL2.hunger<30?'#ffd23d':'#e8a33d',SL2.hunger<15);
 bar('water',SL2.thirst,SL2.thirst<15?'#ff5a4d':SL2.thirst<30?'#ffd23d':'#4db6e8',SL2.thirst<15);
 bar('stam',SL2.stam??100,(SL2.stam??100)<25?'#ff5a4d':'#7ad06a',(SL2.stam??100)<25);
 bar('med',SL2.inf,SL2.inf>=75?'#ff5a4d':SL2.inf>=40?'#ffd23d':'#8fd14a',SL2.inf>=75);
 if(slBars.med)slBars.med.style.display=SL2.inf>0?'':'none';
 const wepEl=hudEl.querySelector('#slWep');if(wepEl)wepEl.remove();
 if(slClock){const _n78=new Date(),_t78=String(_n78.getHours()).padStart(2,'0')+':'+String(_n78.getMinutes()).padStart(2,'0');
  slClock.textContent='🕗 '+_t78+(raidOpen()?' · ⚠️ PLUNDRING 20:00–22:30':' · plundring 20:00–22:30');
  slClock.style.borderColor=raidOpen()?'#ff5a4d':'rgba(255,210,120,.4)';
  slClock.style.color=raidOpen()?'#ffb1a1':'#ffe9c4';}
 slPlace();
}
function slPlace(){
 if(!hudEl)return;
 try{
  const panelOpen=[...document.querySelectorAll('.panel,#askBox,#helpModal,#delModal,#start,#updBox')]
   .some(e=>{if(!e||e.hidden)return false;const cs=getComputedStyle(e);const r=e.getBoundingClientRect();
    return cs.display!=='none'&&cs.visibility!=='hidden'&&r.width>0&&r.height>0});
  const show=document.body.classList.contains('playing')&&!panelOpen&&typeof P!=='undefined'&&P&&P.dead<=0;
  hudEl.style.display=show?'':'none';
  const sb=document.querySelector('#slBars');if(sb)sb.style.display=show?'':'none';
 }catch(e){}
}
(function slLoop(){requestAnimationFrame(slLoop);slPlace()})();
window.SLdrawHUD=drawHUD;window.SLuse=slUse;
let tick=0;
setInterval(()=>{
 tick++;
 try{
  document.title='Sista Ljuset';
  const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let n;while(n=walk.nextNode()){
   if(n.nodeValue&&/Mörkervalv|Lindbyn|Kronstad|Demoninvasion|Molntopparna/.test(n.nodeValue))
    n.nodeValue=n.nodeValue.replace(/MÖRKERVALV/g,'SISTA LJUSET').replace(/Mörkervalv/g,'Sista Ljuset')
     .replace(/Lindbyn/g,'Älvudden').replace(/Kronstad/g,'Älvudden')
     /* v87: kolonin är riktig plats nu, ersätts inte */
     .replace(/Demoninvasion[^.]*/g,'').replace(/Molntopparna/g,'Älvudden');
  }
  const lt=document.querySelector('.lgTitle');
  if(lt&&!lt.dataset.sl){lt.dataset.sl=1;lt.setAttribute('aria-label','Sista Ljuset');
   lt.innerHTML='SISTA LJUSET'.split('').map((c,i)=>'<span class="lt'+(i%4===3?' red':'')+'" style="--r:'+((i%3)-1)+'deg;--y:'+(-(i%3))+'px">'+(c===' '?'&nbsp;':c)+'</span>').join('')}
  document.querySelectorAll('p,div,span').forEach(e=>{if(e.children.length===0&&/lilla byn|lär känna folket/.test(e.textContent))
   e.textContent='Välkommen till Sista Ljuset. Du vaknar i skogsbrynet utanför Älvudden — ingen säker zon, PvP överallt. Hitta mat, ta över ett hus, håll basen vid liv.'});
  const sub=document.querySelector('.sub');
  if(sub&&/hjälte|Kronstad|klan/i.test(sub.textContent))
   sub.textContent='Överlev i Älvudden. Ingen säker zon — zombies, hunger och andra spelare. Håll basen vid liv.';
 }catch(e){}
 try{
  if(hero&&P&&P.dead<=0&&document.body.classList.contains('playing')){
   if(!hudEl)drawHUD();
   if(inHouse()>=0&&inHouse()===SL2.baseHouse&&!SL2.baseLocked&&Z.camps)Z.camps.length=0;
   SL2.hunger=Math.max(0,SL2.hunger-.04);SL2.thirst=Math.max(0,SL2.thirst-.07); /* törst fortare än hunger */
   if(SL2.inf>0)SL2.inf=Math.min(100,SL2.inf+.05*((SL2.infSlowUntil||0)>Date.now()?.15:1)); /* v87: ~3%/min, medicin bromsar till ~0,45%/min i 3 min, botar aldrig */
   if(SL2.inf>=100){P.hp=0;msg('☣ Infektionen nådde 100% — du förvandlas. Det finns inget botemedel.');die(false)}
   else if((SL2.hunger<=0||SL2.thirst<=0)&&tick%4===0){
     P.hp-=1.2;if(P.hp<=0){P.hp=0;die(false)}
     if(tick%20===0)msg(SL2.inf>=100?'Infektionen tar dig — medicin nu!':'Du svälter/törstar — ät och drick!');
   }
   if(tick%2===0)drawHUD();
   if(tick%10===0)saveSL();
  }else if(hudEl&&!document.body.classList.contains('playing')){hudEl.remove();hudEl=null}
 }catch(e){}
},1000);
try{lindIntroShow=function(){}}catch(e){}
try{loreShow=function(){}}catch(e){}
setInterval(()=>{const e=document.querySelector('#lindIntro,#loreOv,#lqTrack,#lqBox');if(e)e.remove()},400);
try{lindRoads=function(){}}catch(e){}
try{lindWell=function(){}}catch(e){}


/* v6 vapen/försvar (Robin): händer/knuff, närstrid, tysta bågar, högljudda skjutvapen.
   Inga zombie ranged, inga spells/klasser. Vapen slits, ljud lockar zombies. */
const SLWEAPONS={
 hander:{n:'Attack',icon:'✊',dmg:.45,cd:.38,rng:52,knock:110,noise:0,wear:0,d:'knuffar zombies bakåt, svag skada'},
 kniv:{n:'Kniv',icon:'🔪',dmg:.85,cd:.3,rng:54,knock:30,noise:0,wear:1.2,d:'snabb, tyst, kort räckvidd'},
 kofot:{n:'Kofot',icon:'🪝',dmg:.95,cd:.45,rng:60,knock:70,noise:60,wear:.7,d:'öppnar låsta skåp/förråd för extra material'},
 tra:{n:'Baseballträ',icon:'🏏',dmg:1.15,cd:.55,rng:66,knock:190,noise:40,wear:1,d:'knuffar hårt, skapar avstånd'},
 hammare:{n:'Hammare',icon:'🔨',dmg:1.3,cd:.65,rng:60,knock:150,noise:80,wear:.8,d:'tung, knuffar och krossar'},
 yxa:{n:'Yxa',icon:'🪓',dmg:1.7,cd:.85,rng:64,knock:60,noise:90,wear:.9,d:'stark, långsam, hugger material ur träd'},
 machete:{n:'Machete',icon:'🗡️',dmg:1.55,cd:.5,rng:66,knock:50,noise:0,wear:.8,d:'sällsynt, snabb och stark, tyst'},
 bage:{n:'Pilbåge',icon:'🏹',dmg:1.5,cd:.8,rng:430,knock:20,noise:0,wear:.6,ammo:'arrows',shot:'pil',d:'tyst, pilar återanvänds ibland'},
 armborst:{n:'Armborst',icon:'🏹',dmg:2.1,cd:1.3,rng:460,knock:40,noise:30,wear:.6,ammo:'arrows',shot:'pil',d:'tyst, stark, långsam omladdning'},
 pistol:{n:'Pistol',icon:'🔫',dmg:2.4,cd:.45,rng:460,knock:60,noise:750,wear:.5,ammo:'ammo',shot:'big',d:'sällsynt, högljudd — lockar zombies och spelare'},
 hagel:{n:'Hagelgevär',icon:'🔫',dmg:1.1,cd:1.1,rng:300,knock:220,noise:950,wear:.7,ammo:'ammo',shot:'big',pellets:5,d:'sällsynt, sprider hagel, mycket högljudd'},
 gevar:{n:'Gevär',icon:'🔫',dmg:3.6,cd:1.4,rng:620,knock:90,noise:900,wear:.5,ammo:'ammo',shot:'big',d:'sällsynt, lång räckvidd, högljudd'}};
window.SLWEAPONS=SLWEAPONS;
function slNoise(rad){
 if(!rad||typeof mobs==='undefined')return;
 for(const m of mobs)if(!m.dead&&m.t<=1&&Math.hypot(m.x-P.x,m.y-P.y)<rad){m.aggro=1;m.hx=P.x;m.hy=P.y}
}
function slWear(w){
 if(!w.wear)return;
 SL2.weapon.dur-=w.wear*(SL2.book>0?.7:1);
 try{const it=hero&&hero.eq&&hero.eq.vapen;
  if(it&&it.slW){it.dur=SL2.weapon.dur;
   const rec=SL2.weapons&&SL2.weapons.find(x=>x.id===it.id);
   if(rec)rec.dur=it.dur}}catch(e){}
 if(SL2.weapon.dur<=0){msg(w.n+' gick sönder! Attackknappen knuffar/slår tills du hittar ett nytt vapen.');
  try{if(hero&&hero.eq&&hero.eq.vapen&&hero.eq.vapen.slW){
   SL2.weapons=SL2.weapons.filter(x=>x.id!==hero.eq.vapen.id);
   hero.eq.vapen=null;SL2.eqW=null;dirty=1}}catch(e){}
  SL2.weapon={k:'hander',dur:100}}
 saveSL();
}
try{const _atk=attack;attack=function(tg){
 try{
  if(!hero||!Z||(!slOutdoor()&&inHouse()<0))return _atk.apply(this,arguments);
  if(P.cd>0||P.dead>0||P.db.freeze||P.db.stun||P.db.fear)return;
  const w=SLWEAPONS[SL2.weapon.k]||SLWEAPONS.hander;
  const know=1+Math.min(.4,(SL2.skill-1)*.04);
  if(w.ammo){
   const have=w.ammo==='arrows'?((SL2.arrows||0)+(SL2.arrowsWood||0)):SL2.ammo;
   if(have<=0){msg('Ingen '+(w.ammo==='arrows'?'pil':'ammunition')+' kvar — '+w.n+' är tyst nu. Ammo kommer nästan aldrig tillbaka i Älvudden.');
    P.cd=.4;return}
   let slKind58='sten';
   if(w.ammo==='arrows'){if((SL2.arrowsWood||0)>0){SL2.arrowsWood--;slKind58='tra'}else SL2.arrows--}else SL2.ammo--;
   /* v21: skott går åt aim-linjens håll, aldrig auto-träff närmaste */
   const ang21=(window.SLAim&&window.SLAim.on)?window.SLAim.ang:(aim(w.rng),P.face);
   P.face=ang21;P.lock=.35;
   P.cd=w.cd;P.swing=.25;P.swc++;actBreak();
   const D=dmgNow()*w.dmg*know*(window.SLweakMul||1)*(slKind58==='tra'?.55:1); /* v58 träpil 55%, stenpil 100% */
   const n=w.pellets||1;
   for(let i=0;i<n;i++){shoot(ang21+(n>1?(i-(n-1)/2)*.09:0),w.shot,D,'#ffd97a','#ff8a2e');
    const s21=shots[shots.length-1];
    if(s21){s21.l=w.rng/(w.shot==='pil'?640:560);s21.slWep=SL2.weapon.k;
     if(w.ammo==='arrows'){s21.slArrow=1;s21.slArrowKind=slKind58}}}
   try{if(w.ammo==='arrows'&&window.SLbowSound)window.SLbowSound()}catch(e){}
   slNoise(w.noise);slWear(w);drawHUD();return;
  }
  aim(w.rng+40);P.cd=w.cd;P.swing=.25;P.swc++;actBreak();
  try{snd('swing')}catch(e){}
  fxAdd({k:'arc',x:P.x,y:P.y,a:P.face,r:w.rng+10,t:.2,m:.2});
  const D=dmgNow()*w.dmg*know*(window.SLweakMul||1);let hit=0;
  for(const m of sphMobs(P.x,P.y,w.rng))if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<w.rng+m.r
    &&Math.abs(angDiff(Math.atan2(m.y-P.y,m.x-P.x),P.face))<1.2&&losClear(P.x,P.y,m.x,m.y)){
   hitMob(m,D);hit++;
   if(!m.dead&&w.knock){const a=Math.atan2(m.y-P.y,m.x-P.x);
    slStagger(m,a,w.knock*1.55);m.hit=.2}}
  for(const q of sphPeers(P.x,P.y,w.rng))if(enemyPeer(q)&&Math.hypot(q.x-P.x,q.y-P.y)<w.rng+14
    &&Math.abs(angDiff(Math.atan2(q.y-P.y,q.x-P.x),P.face))<1.2&&losClear(P.x,P.y,q.x,q.y)){
   pvpHit(q,D*(.85+Math.random()*.3));hit++}
  if(hit){slWear(w);slNoise(w.noise)}
  drawHUD();return;
 }catch(e){return _atk.apply(this,arguments)}
}}catch(e){}
/* v5 tillägg (Robin): Poison-silhuett, zombies bara närstrid, inga spells, ingen klass. */
try{
 CL.krigare.n='Överlevare';CL.krigare.d='Ingen klass, ingen bakgrund — fria kunskaper. Närstrid och vapen.';
 CL.krigare.sk='';CL.krigare.rng=64;CL.krigare.st='m';
 for(const k in CL)if(k!=='krigare')CL[k].hidden=1;
 MT[0].n='Zombie';MT[1].n='Zombie';MT[0].deb=null;MT[1].deb=null;
}catch(e){}
try{const _sk=skill;skill=function(){return false}}catch(e){}
try{const _ua=useAb;useAb=function(){return false}}catch(e){}
try{const _uu=ultUse;ultUse=function(){return false}}catch(e){}
try{const _op=openPnl;openPnl=function(k){
 if(k==='spb'||k==='tal'||k==='trad'){msg('Inga spells eller klasser i Sista Ljuset — närstrid, vapen och kunskaper.');return}
 return _op.apply(this,arguments)}}catch(e){}
try{PANELS.spb=function(T2){T2.textContent='Kunskaper';pnlB.append(el('p',{textContent:'Inga spells. Du lär dig genom att göra — böcker snabbar upp.'}))}}catch(e){}
try{const _lk=lkFull;lkFull=function(){const o=_lk.apply(this,arguments);
 try{if(o&&SL2.inf>0)o.slInf=Math.round(SL2.inf)}catch(e){}return o}}catch(e){}
let slPoisonCv=null,slPoisonBusy=0;
try{const _dh=drawHero;drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 if(ref===P&&typeof slInJeep!=='undefined'&&slInJeep>=0)return;
 const inf=ref===P?SL2.inf:(lk&&lk.slInf)||0;
 if(dead||!(inf>0)||slPoisonBusy)return _dh.apply(this,arguments);
 try{
  /* v16 rotorsak fixad: gamla offset-kopior var normalfärgade med låg alpha
     och täcktes av slutritningen — osynliga på ljust golv. Nu: figuren
     renderas till offscreen, tintas helt grön (source-in) och läggs som
     tydlig kontur runt hela figuren i alla 18 vinklar, starkare med
     infektionen, lätt pulserande. Försvinner vid 0. */
  const str=Math.min(1,.3+inf/100*.85);
  const pu=.82+.18*Math.sin(tm*4.2);
  if(!slPoisonCv){slPoisonCv=document.createElement('canvas');
   slPoisonCv.width=180;slPoisonCv.height=220}
  const q=slPoisonCv.getContext('2d');
  q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,180,220);
  const mainG=g;g=q;slPoisonBusy=1;
  const a=[...arguments];a[0]=90;a[1]=168;
  try{_dh.apply(this,a)}finally{slPoisonBusy=0;g=mainG}
  q.globalCompositeOperation='source-in';
  q.fillStyle='#2bff3e';q.fillRect(0,0,180,220);
  q.globalCompositeOperation='source-over';
  const rad=2.5+str*3.5;
  g.save();
  g.globalAlpha=Math.min(1,str*pu);
  g.shadowColor='rgba(43,255,62,.95)';g.shadowBlur=10+str*14;
  for(let i=0;i<8;i++){
   const ang=i*Math.PI/4;
   g.drawImage(slPoisonCv,x-90+Math.cos(ang)*rad,y-168+Math.sin(ang)*rad);
  }
  g.globalAlpha=Math.min(1,str*.55*pu);
  g.drawImage(slPoisonCv,x-90,y-168);
  g.restore();
  const r=_dh.apply(this,arguments);
  if(inf>45){g.save();g.fillStyle='rgba(80,255,110,'+(.5*pu)+')';
   for(let i=0;i<5;i++){
    const px=x+Math.sin(tm*2.1+i*2.4)*20;
    const py=y-58+((tm*26+i*17)%52);
    g.beginPath();g.arc(px,py,2.2,0,7);g.fill()}
   g.restore()}
  return r;
 }catch(e){slPoisonBusy=0;return _dh.apply(this,arguments)}
}}catch(e){}
setInterval(()=>{
 try{cls='krigare'}catch(e){}
 try{
  if(typeof roster!=='undefined'&&Array.isArray(roster)){
   let changed=false;
   for(const h of roster)if(h&&h.cls!=='krigare'){h.cls='krigare';h.slSurvivor=1;changed=true}
   if(changed&&typeof renderRoster==='function'&&!document.body.classList.contains('playing'))renderRoster();
  }
  document.querySelectorAll('#start *').forEach(e=>{if(e.children.length===0&&/Namn & klass/.test(e.textContent))e.textContent=e.textContent.replace('Namn & klass','Namn')});
  document.querySelectorAll('.cat').forEach(e=>{if(/Klass/.test(e.textContent))e.style.display='none'});
  document.querySelectorAll('button').forEach(e=>{
   if(/Spellbok|Talanger|Förmågeträd/.test(e.textContent))e.style.display='none'});
 }catch(e){}
},600);
const st=document.createElement('style');
st.textContent='#bChat,#rlbBtn,#qtrack,#bA0,#bA1,#bA2,#bA3,#bA4,#bUlt,.mpb,#bGift,#bQk,#bPot,#bMount,#bSea,#bForm,#bEmo,#bVmon,#banner,#evTimer,#goldT{display:none!important}#bAtk::after{display:none!important}';
document.head.appendChild(st);
const st2=document.createElement('style');
st2.textContent='.evt{top:calc(max(8px,env(safe-area-inset-top)) + 118px)!important;width:min(34vw,150px)!important;background:rgba(22,13,9,.5)!important;padding:4px 7px!important;font-size:10.5px!important}.chw{max-height:64px!important;opacity:.85}#msg{font-size:13px!important;width:min(72vw,340px)!important;top:15%!important;background:rgba(20,16,10,.45);border:1px solid rgba(255,210,120,.3);border-radius:10px;padding:5px 10px;box-sizing:border-box}';
document.head.appendChild(st2);
/* v7 städning: inga Mörkervalv-rester i HUD/chatt/menyer/systemmeddelanden */
const SL_BAD=/jättedraken|nilriket|demoninvasion|mal'?zareth|molntopparna|kronstad|lindbyn|valvmonster|demoner invaderar|ärkedemon|valvets|arena|raid|dungeon|topplista/i;
try{const _ac=addChat;addChat=function(ch,n,t){
 if(SL_BAD.test(String(t||''))||SL_BAD.test(String(n||'')))return;
 return _ac.apply(this,arguments)}}catch(e){}
try{const _msg=msg;msg=function(s){
 if(SL_BAD.test(String(s||'')))return;
 return _msg.apply(this,arguments)}}catch(e){}
setInterval(()=>{
 try{
  document.querySelectorAll('#clog>div').forEach(e=>{if(SL_BAD.test(e.textContent))e.remove()});
  document.querySelectorAll('button').forEach(e=>{
   const t=(e.textContent||'').trim();
   if(t==='🎁'||t==='🏆'||t==='🔮')e.style.display='none';
   else if(/^(🎁|🏆|🔮|👹|🐉|💀|🗼|❄️|🌀|📅|🎟️)/.test(t)&&/belöning|topplista|endgame|boss|raid|arena|dungeon|mästar|rift|dagliga|säsong/i.test(t))e.style.display='none';
   else if(/spellbok|talanger|förmågeträd|inloggningsbelöning|världsboss|dungeon journal|raid:|arena|mästarprovet|riftsäsong|dagliga utmaningar|säsongsbana/i.test(t))e.style.display='none';
  });
 }catch(e){}
},700);

/* v10 BLOCK (Robin): tryck BLOCK i greppfönstret bryter greppet utan infektion.
   Block minskar klösskada men kostar ork/stamina — går inte att hålla för evigt. */
SL2.stam=SL2.stam??100;
let slBlocking=false,slBlockHeld=false;
window.SLblocking=()=>slBlocking&&(SL2.stam??100)>0;
window.SLstam=()=>SL2.stam;
function slBreakGrab(){
 const now=Date.now();
 if(slGrabT<=.25||now<slGrabCd)return false;
 if((SL2.stam??100)<10){msg('Orken är slut — BLOCK orkar inte bryta greppet! Spring!');return false}
 SL2.stam=Math.max(0,SL2.stam-25);slGrabT=0;slGrabCd=now+3500;
 const grabEl=hudEl?hudEl.querySelector('#slGrab'):null;if(grabEl)grabEl.hidden=true;
 slKnockT0=Date.now();
 if(typeof mobs!=='undefined')for(const m of mobs){
  if(m.dead||m.t>1||Math.hypot(m.x-P.x,m.y-P.y)>=130)continue;
  const a=Math.atan2(m.y-P.y,m.x-P.x);slKnockDir=a;
  slStagger(m,a,300); /* mjuk stappling bakåt, aldrig teleport */
  try{slKnockZombie(m,a)}catch(e){}}
 try{snd('hit')}catch(e){}
 msg('BLOCK! Du knuffade zombien tillbaka och bröt greppet — ingen infektion. Ork '+Math.round(SL2.stam)+'%');
 try{snd('ready')}catch(e){}saveSL();drawHUD();return true;
}
window.SLblockPress=function(){slBlockHeld=true;slBlocking=true;slBreakGrab()};
window.SLblockRelease=function(){slBlockHeld=false;slBlocking=false};
try{const _par=parry;parry=function(){window.SLblockPress();
 setTimeout(()=>{if(!slBlockHeld)slBlocking=false},350)}}catch(e){}
(function slBlockInit(){
 const b=document.querySelector('#bPar');if(!b){setTimeout(slBlockInit,500);return}
 b.setAttribute('aria-label','BLOCK');b.title='BLOCK (R / handkontroll LB/L1)';
 b.style.display=''; /* befintliga block-knappen, vanlig plats, flyttas inte */
 const on=e=>{e.preventDefault();e.stopPropagation();window.SLblockPress()};
 const off=e=>{e.preventDefault();window.SLblockRelease()};
 b.addEventListener('pointerdown',on,true);b.addEventListener('touchstart',on,{capture:true,passive:false});
 b.addEventListener('pointerup',off,true);b.addEventListener('pointercancel',off,true);
 b.addEventListener('touchend',off,{capture:true,passive:false});
 addEventListener('keydown',e=>{if(e.repeat)return;
  if(e.key.toLowerCase()==='r'||e.key==='Shift')window.SLblockPress()});
 addEventListener('keyup',e=>{if(e.key.toLowerCase()==='r'||e.key==='Shift')window.SLblockRelease()});
})();
setInterval(()=>{
 try{
  if(!hero||!P||P.dead>0)return;
  /* handkontroll LB (knapp 10) hållen = block */
  try{const gp=navigator.getGamepads&&[...navigator.getGamepads()].find(g=>g&&g.connected);
   if(gp&&gp.buttons[10]){const bp=!!(gp.buttons[3]&&gp.buttons[3].pressed); /* v19: LB/L1 block, X/Fyrkant attack */
    if(bp&&!slBlockHeld)window.SLblockPress();
    else if(!bp&&slBlockHeld&&!document.querySelector('#bPar:active'))window.SLblockRelease()}}catch(e){}
  const near=(typeof mobs!=='undefined')?mobs.filter(m=>!m.dead&&m.t<=1&&Math.hypot(m.x-P.x,m.y-P.y)<130).length:0;
  if(slBlocking){
   if(slGrabT>.25)slBreakGrab();
   SL2.stam=Math.max(0,(SL2.stam??100)-(near>=2?4.2:2.8)); /* ~28-42 ork/s hållen */
   if(SL2.stam<=0){slBlocking=false;msg('Orken är slut — BLOCK faller!')}
  }else{const _c28=typeof sl28LastSwing!=='undefined'&&(Date.now()-sl28LastSwing<3000||mobs.some(m=>!m.dead&&m.t<=1&&m.aggro&&Math.hypot(m.x-P.x,m.y-P.y)<300));const _r28=(typeof sl28LastSwing!=='undefined'&&Date.now()-sl28LastSwing<800)?0:(_c28?.55:1.8);SL2.stam=Math.min(100,(SL2.stam??100)+_r28*(window.SLstamMul||1))} /* v28 ork-regen långsammare i strid */
  const b=document.querySelector('#bPar');
  if(b){b.style.boxShadow=slBlocking?'0 0 0 3px #7ad06a,0 0 22px #7ad06a':'';
   b.style.opacity=(SL2.stam??100)<10?.55:1}
  if(hudEl)drawHUD();
 }catch(e){}
},100);

/* v7 bettregel 1 (Robin): klösning skadar utan infektion; bett bara vid grepp */
setInterval(()=>{
 try{
  if(!hero||!P||P.dead>0||!document.body.classList.contains('playing')
   ||typeof mobs==='undefined'||!Z||(!slOutdoor()&&inHouse()<0)
   ||(typeof slInJeep!=='undefined'&&slInJeep>=0)){slGrabT=0;return} /* v33 aldrig grepp i jeep */
  const now=Date.now();
  let speed=999;
  if(slLastPos)speed=Math.hypot(P.x-slLastPos.x,P.y-slLastPos.y)/Math.max(.05,(now-slLastPos.t)/1000);
  slLastPos={x:P.x,y:P.y,t:now};
  const near=mobs.filter(m=>!m.dead&&m.t<=1&&Math.hypot(m.x-P.x,m.y-P.y)<105&&(typeof losClear!=='function'||losClear(m.x,m.y,P.x,P.y))); /* v44 ingen grepp genom vägg */
  const grabEl=hudEl?hudEl.querySelector('#slGrab'):null;
  if(now<slGrabCd||!near.length){slGrabT=Math.max(0,slGrabT-.3);
   if(grabEl&&slGrabT<=.2)grabEl.hidden=true;return}
  const surrounded=near.length>=2, still=speed<35, weak=P.hp<(typeof S!=='undefined'&&S.mhp?S.mhp*.3:40);
  if(surrounded||still||weak){
   const rate=(near.length>=3?1.7:near.length===2?1.25:.75)*(weak?1.3:1)/(1+.3*(SL2.clothOn===0?0:SL2.cloth));
   slGrabT+=.2*rate;
  }else slGrabT=Math.max(0,slGrabT-.2); /* rör du dig/knuffar dig loss bryts greppet */
  if(grabEl)grabEl.hidden=slGrabT<=.25;
  if(slGrabT>.25&&now-slGrabWarn>3500){slGrabWarn=now;
   msg('Zombien greppar dig — Tryck BLOCK innan den biter!')}
  if(slGrabT>=3.0){
   slGrabT=0;slGrabCd=now+4500;if(grabEl)grabEl.hidden=true;
   SL2.inf=Math.min(100,SL2.inf+18);
   slBiting=1;window.SLbiting=1;try{hurtP(6,false)}catch(e){}slBiting=0;
   msg('☣ Zombie-bett! Infektion '+Math.round(SL2.inf)+'% — inget botemedel, medicin bromsar bara. Vid 100% förvandlas du.');
   try{snd('hurt')}catch(e){}
   for(const m of near){const a=Math.atan2(m.y-P.y,m.x-P.x);
    slStagger(m,a,190)} /* v32: knuff = hastighet, inte snap */
   saveSL();drawHUD();
  }
 }catch(e){}
},200);
/* v7 jeep (Robin): sällsynta jeepar i olika färger, bensin + dunkar + mack. */
SL2.fuelCan=SL2.fuelCan||0;
const SLJEEP_COLS=[['vit','#e9e6dd'],['silver','#9aa0a6'],['blå','#3a5a8a'],['röd','#a83a32'],['svart','#2e2e34'],['sand','#c2a878']];
if(!Array.isArray(SL2.jeeps)||!SL2.jeeps.length){
 SL2.jeeps=[[154,102,0],[172,102,1],[40,44,2],[172,122,3],[92,124,4],[39,174,0]].map(([x,y,c],i)=>
  ({x:x*T,y:y*T,a:i%2?Math.PI/2:0,col:c,fuel:35+((i*17)%45),hp:100}));
}
/* v12: jeep bredvid startplatsen (Robin) — läggs även till i befintliga sparningar */
if(!SL2.jeeps.some(j=>Math.hypot(j.x-START.x*T,j.y-START.y*T)<12*T))
 SL2.jeeps.push({x:39*T,y:174*T,a:0,col:0,fuel:65,hp:100});
let slInJeep=-1,slJeepV=0,slJeepLat=0,slHandHeld=false; /* v52 sladd: sidofart px/s */
let slDrift=false,slDriftDir=0,slDriftK=0,slNoGasT=0,slHardT55=0,slGasAmt55=0,slBrakeAmt55=0; /* v54 drift bara pa handbromsryck/för hard sväng, K=mjuk inbrytning */
window.SL53={drift:()=>slDrift,dir:()=>slDriftDir,k:()=>Math.round(slDriftK*100)/100,slip:()=>Math.round(Math.atan2(slJeepLat,Math.max(1,slJeepV))*57.3),speed:()=>Math.round(Math.hypot(slJeepV,slJeepLat)),lat:()=>Math.round(slJeepLat)};window.SL54=window.SL53;window.SL55={gas:()=>Math.round(slGasAmt55*100)/100,brake:()=>Math.round(slBrakeAmt55*100)/100,hard:()=>Math.round(slHardT55*100)/100,drift:()=>slDrift,slip:()=>window.SL53.slip(),speed:()=>window.SL53.speed()};
window.SLjeepLat=()=>Math.round(slJeepLat);window.SLhandHeld=()=>slHandHeld;window.SLjeepV=()=>slJeepV;
window.SLskidSnd=spd=>{try{slNoiseBurst(.38,1700+Math.min(900,spd*2),'bandpass',.11,1100);slCarLog('handbroms-sladd')}catch(e){}};
window.SLskidNoise=()=>{try{slNoise(520)}catch(e){}};
window.SLjeeps=()=>SL2.jeeps;window.SLinJeep=()=>slInJeep;
LOOT.push({id:'fuel_verkstad',z:'lindhus:18',x:6,y:9,k:'fuel',n:'Ta bensindunk · Verkstaden'});
LOOT.push({id:'fuel_industri',z:'lindhus:19',x:9,y:9,k:'fuel',n:'Ta bensindunk · Industrihallen'});
LOOT.push({id:'fuel_hamn',z:'lindhus:21',x:6,y:9,k:'fuel',n:'Ta bensindunk · Hamnhuset'});
LOOT.push({id:'fuel_gard',z:'lindhus:24',x:12,y:9,k:'fuel',n:'Ta bensindunk · Bondgården'});
LOOT.push({id:'fuel_mack',z:'lindbyn',x:158,y:108,k:'fuel',n:'Fyll bensindunk · Bensinmacken'});
RESPAWN_H.fuel=24;
try{const _gen=GEN11.lindbyn;GEN11.lindbyn=function(Z,R,carve,P2){_gen.apply(this,arguments);
 Z.labels.push({x:158*T,y:106.4*T,t:'⛽ Bensinmack'});}}catch(e){}
/* v14 jeep som figur: 18 vinklar var 20:e grad, snett uppifrån med höjd/sidor,
   för-renderad sprite-cache per färg+vinkel. Rotorsak lagg/flimmer: platt toppvy
   ritades om med gradient varje frame + fysik på 50 ms-intervall (20 fps mot
   60 fps rendering = jitter) + saveSL() till localStorage varje fysik-tick. */
const slJeepCache={};
function slJeepDmg(j){
 if(!j.dmg||typeof j.dmg!=='object'){
  const hurt=Math.max(0,100-(j.hp==null?100:j.hp));
  j.dmg={front:hurt*.7,rear:hurt*.4,left:hurt*.5,right:hurt*.5,
   glass:hurt*.6,door:hurt*.45,hood:hurt*.55,trunk:hurt*.35};
 }
 for(const k of['front','rear','left','right','glass','door','hood','trunk'])
  j.dmg[k]=Math.max(0,Math.min(100,j.dmg[k]||0));
 return j.dmg;
}
window.SLjeepDmg=slJeepDmg;
function slJeepHpSync(j){
 const d=slJeepDmg(j);
 j.hp=Math.max(0,Math.round(100-(d.front+d.rear+d.left+d.right+d.glass+d.door+d.hood)/7));
 return j.hp;
}
function slJeepBody(q,colIdx,a,j){
 /* v75 Transporter-stil (Robin: jeepen blir transporter/skåpbil, 32
    vinklar, viktigt att den blir bra, ingen låda): egen design utan
    märken. Kort sluttande nos, stor lutande vindruta, hög rak
    minibusskaross med fönsterband, skjutdörr höger, delade bakdörrar,
    rundade hörn via avfasad profil, takräfflor, speglar, hjulvalv.
    Bara kameravända ytor ritas. 32 vinklar var 11,25 grad. */
 const d=j?slJeepDmg(j):{front:0,rear:0,left:0,right:0,glass:0,door:0,hood:0,trunk:0};
 const off=(j&&j.partOff)||{};
 const col=SLJEEP_COLS[colIdx%SLJEEP_COLS.length][1];
 const fx=Math.cos(a),fy=Math.sin(a),sx=-fy,sy=fx;
 const pt=(fwd,side,up)=>[fx*fwd+sx*side,fy*fwd*.82+sy*side*.82-(up||0)];
 const poly=(pts,fill,stroke,lw)=>{q.beginPath();pts.forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));
  q.closePath();if(fill){q.fillStyle=fill;q.fill()}
  if(stroke){q.strokeStyle=stroke;q.lineWidth=lw||1.6;q.lineJoin='round';q.stroke()}};
 const face=(pts,fill,stroke,lw)=>poly(pts.map(p=>pt(p[0],p[1],p[2])),fill,stroke,lw);
 const line=(p1,p2,stroke,lw)=>{const A=pt(p1[0],p1[1],p1[2]),B=pt(p2[0],p2[1],p2[2]);
  q.beginPath();q.moveTo(A[0],A[1]);q.lineTo(B[0],B[1]);
  q.strokeStyle=stroke;q.lineWidth=lw||1.6;q.lineCap='round';q.stroke()};
 const shade=(hex,f)=>{const n=parseInt(hex.slice(1),16);
  return 'rgb('+Math.min(255,Math.round((n>>16&255)*f))+','+Math.min(255,Math.round((n>>8&255)*f))+','+Math.min(255,Math.round((n&255)*f))+')'};
 const lit=(nx,ny)=>Math.max(.48,Math.min(1.14,.83+.34*(nx*-.35+ny*.55)));
 const OUT='rgba(12,12,14,.55)';
 const visF=fy>.03,visR=fy<-.03,visRr=fx>.03,visL=fx<-.03;
 const glassFill=dark=>{
  if(d.glass>62||dark)return 'rgba(24,32,38,.97)';
  const gr=q.createLinearGradient(-50,-70,50,0);
  gr.addColorStop(0,'rgba(205,232,248,.96)');gr.addColorStop(.45,'rgba(118,166,198,.93)');
  gr.addColorStop(1,'rgba(54,88,116,.96)');return gr};
 const dent=(fwd,side,up,r,amt)=>{
  if(amt<8)return;const p=pt(fwd,side,up);
  q.save();q.translate(p[0],p[1]);q.rotate(a*.6);
  q.fillStyle='rgba(18,16,14,'+Math.min(.68,.2+amt/145)+')';
  q.beginPath();q.ellipse(0,0,r,r*.55,0,0,6.29);q.fill();
  q.strokeStyle='rgba(235,230,215,.5)';q.lineWidth=1.4;
  for(let i=0;i<4;i++){q.beginPath();q.moveTo(-r*.7,(i-1.5)*r*.3);
   q.lineTo(r*.6,(i-1.2)*r*.32);q.stroke()}
  q.restore()};
 const cracks=(fwd,side,up,r,amt)=>{
  if(amt<18)return;const p=pt(fwd,side,up);
  q.save();q.translate(p[0],p[1]);q.strokeStyle='rgba(240,250,255,.9)';q.lineWidth=1.2;
  const n=amt>60?9:6;
  for(let i=0;i<n;i++){const an=i/n*6.28+.4;q.beginPath();q.moveTo(0,0);
   q.lineTo(Math.cos(an)*r,Math.sin(an)*r*.7);q.stroke()}
  q.beginPath();q.arc(0,0,r*.45,0,6.29);q.stroke();
  if(amt>62){q.fillStyle='rgba(8,10,12,.92)';q.beginPath();
   q.ellipse(0,0,r*.5,r*.36,.4,0,6.29);q.fill()}
  q.restore()};
 const disc=(cen,A,B,r,fill,stroke)=>{
  const pts=[];for(let i=0;i<20;i++){const t=i/20*6.283;
   pts.push(pt(cen[0]+(A[0]*Math.cos(t)+B[0]*Math.sin(t))*r,
               cen[1]+(A[1]*Math.cos(t)+B[1]*Math.sin(t))*r,
               cen[2]+(A[2]*Math.cos(t)+B[2]*Math.sin(t))*r))}
  poly(pts,fill,stroke,1.3)};
 const SIDE=[0,1,0],UP=[0,0,1];
 const mirror=(sd,near)=>{
  const base=[34,sd*22,40],tip=[36,sd*28,42];
  line(base,tip,'rgba(20,20,22,.92)',2.4);
  const p=pt(tip[0],tip[1],tip[2]);
  q.fillStyle=near?shade(col,.92):shade(col,.62);q.strokeStyle=OUT;q.lineWidth=1.4;
  q.beginPath();q.roundRect(p[0]-3.2,p[1]-5.4,6.4,10.8,2.4);q.fill();q.stroke();
  if(near){q.fillStyle='rgba(185,218,242,.88)';
   q.beginPath();q.roundRect(p[0]-2,p[1]-4.2,4,8.4,1.7);q.fill()}};
 if(visRr)mirror(-1,false);else if(visL)mirror(1,false);
 /* sidoprofil: kort nos, lutande vindruta, hög rak kaross, avfasad bak */
 const sideFace=sd=>{
  const f=lit(sx*sd,sy*sd),S=sd*24;
  face([[-54,S,10],[52,S,10],[56,S,15],[56,S,26],[42,S,31],[30,S,52],[24,S,54],[-48,S,54],[-54,S,50],[-56,S,44],[-56,S,16]],
       shade(col,f),OUT,1.8);
  /* nedre band, sidolist, skjutdörrskena */
  face([[-55,S*1.005,10],[54,S*1.005,10],[55,S*1.005,15],[-55,S*1.005,15]],shade(col,f*.68));
  line([-52,S*1.01,27],[48,S*1.01,27],shade(col,f*1.16),2.2);
  if(sd>0)line([-36,S*1.012,33],[15,S*1.012,33],'rgba(15,15,17,.55)',1.8);
  /* hjulvalv */
  for(const wf of[38,-38]){
   const pts=[];for(let i=0;i<=16;i++){const t=i/16*Math.PI;
    pts.push(pt(wf+Math.cos(t)*16.5,S*1.01,11+Math.sin(t)*15))}
   poly(pts,'#0f1013',shade(col,f*.5),2.6)}
  /* fönsterband: förarhytt + minibussfönster med stolpar */
  const win=(pts,amt)=>{face(pts.map(p=>[p[0],S*1.012,p[1]]),glassFill(false),'rgba(10,12,14,.7)',2);
   const cx=pts.reduce((t,p)=>t+p[0],0)/pts.length;cracks(cx,S*1.03,43,7.5,amt);
   line([pts[0][0]-2,S*1.02,50],[pts[0][0]-8,S*1.02,37],'rgba(255,255,255,.32)',3)};
  win([[39,35],[32,50],[19,50],[19,35]],d.glass*.85);
  win([[15,36],[15,50],[-5,50],[-5,36]],d.glass*.8);
  win([[-9,36],[-9,50],[-27,50],[-27,36]],d.glass*.72);
  win([[-31,36],[-31,50],[-47,50],[-47,36]],d.glass*.65);
  /* dörrar: framdörr + skjutdörr höger / panel vänster */
  const doorOut=(f1,f2)=>face([[f1,S*1.008,12],[f2,S*1.008,12],[f2,S*1.008,52],[f1,S*1.008,52]],
    null,'rgba(10,10,12,.42)',1.5);
  doorOut(17,41);line([20,S*1.02,31],[25,S*1.02,31],'rgba(15,15,17,.85)',2.6);
  if(sd>0){
   if(off.door){
    face([[-7,S*1.02,12],[16,S*1.02,12],[16,S*1.02,52],[-7,S*1.02,52]],'rgba(7,8,9,.97)','rgba(0,0,0,.8)',2.2);
    face([[-4,S*1.03,17],[12,S*1.03,17],[12,S*1.03,25],[-4,S*1.03,25]],'rgba(92,72,52,.95)');
    face([[8,S*1.03,25],[13,S*1.03,25],[13,S*1.03,38],[8,S*1.03,38]],'rgba(70,58,48,.95)');
   }else{
    doorOut(-7,16);line([11,S*1.02,31],[15,S*1.02,31],'rgba(15,15,17,.85)',2.6);
    if(d.door>30)face([[-7,S*1.015,12],[16,S*1.015,12],[16,S*1.015,52],[-7,S*1.015,52]],
      null,'rgba(0,0,0,.78)',2.8);
   }
  }else doorOut(-7,16);
  /* blinkers/reflex/tanklock */
  face([[49,S*1.01,21],[54,S*1.01,21],[54,S*1.01,24],[49,S*1.01,24]],'#e8912d');
  face([[-55,S*1.01,20],[-51,S*1.01,20],[-51,S*1.01,25],[-55,S*1.01,25]],'#b03028');
  if(sd<0)disc([-42,S*1.01,24],[1,0,0],UP,2.7,shade(col,f*.68),'rgba(10,10,12,.5)');
  dent(2,S*1.03,21,12,sd>0?d.right:d.left);
  dent(44,S*1.03,22,8,(sd>0?d.right:d.left)*.7);
  dent(-44,S*1.03,22,9,(sd>0?d.right:d.left)*.6);
 };
 if(visL)sideFace(-1);
 if(visRr)sideFace(1);
 /* front: låg nos, bred grill, vinklade strålkastare */
 if(visF){
  const f=lit(fx,fy);
  face([[56,-24,10],[56,24,10],[56,24,26],[42,24,31],[42,-24,31],[56,-24,26]],shade(col,f),OUT,1.8);
  face([[56.5,-10,15],[56.5,10,15],[56.5,10,23],[56.5,-10,23]],'#1c1e22',OUT,1.4);
  for(let i=-2;i<=2;i++)line([56.8,i*3.6,15.8],[56.8,i*3.6,22.2],'rgba(155,160,165,.8)',1.7);
  for(const sd of[-1,1]){
   const broken=(sd<0?d.left:d.right)>55||d.front>78;
   face([[56.5,sd*12,19],[56.5,sd*22,20.5],[56.5,sd*22,25],[56.5,sd*12,25.5]],
        broken?'#4a4238':'#ffedb0','rgba(20,18,10,.8)',1.4);
   if(!broken)face([[56.8,sd*14,20.4],[56.8,sd*20,21.2],[56.8,sd*20,24],[56.8,sd*14,24.2]],'#fff8dc');
   face([[56.5,sd*12,15.5],[56.5,sd*20,15.5],[56.5,sd*20,18],[56.5,sd*12,18]],'#e8912d');}
  face([[58,-25,7],[58,25,7],[58,25,11.5],[58,-25,11.5]],'#2b2d31',OUT,1.6);
  face([[58.3,-6,8],[58.3,6,8],[58.3,6,11],[58.3,-6,11]],'#e8e6da','rgba(0,0,0,.5)',1);
  dent(56.6,-8,20,9,d.front);dent(56.6,10,16,7,d.front*.75);
 }
 /* bak: delade bakdörrar med rutor, vertikala bakljus, inget reservhjul */
 if(visR){
  const f=lit(-fx,-fy);
  face([[-56,24,10],[-56,-24,10],[-56,-24,50],[-50,-24,54],[-50,24,54],[-56,24,50]],shade(col,f),OUT,1.8);
  for(const sd of[-1,1]){
   face([[-56.5,sd*3,36],[-56.5,sd*20,36],[-56.5,sd*20,50],[-56.5,sd*3,50]],
        glassFill(true),'rgba(10,12,14,.7)',2);
   face([[-56.5,sd*20.5,16],[-56.5,sd*23.5,16],[-56.5,sd*23.5,30],[-56.5,sd*20.5,30]],
        d.rear>70?'#5a2a24':'#c22e24','rgba(30,5,5,.7)',1.2);
   line([-56.6,sd*3,31],[-56.6,sd*8,31],'rgba(15,15,17,.85)',2.6);}
  line([-56.6,0,12],[-56.6,0,52],'rgba(10,10,12,.55)',2);
  face([[-58,25,7],[-58,-25,7],[-58,-25,11.5],[-58,25,11.5]],'#2b2d31',OUT,1.6);
  face([[-58.3,6,8],[-58.3,-6,8],[-58.3,-6,11],[-58.3,6,11]],'#e8e6da','rgba(0,0,0,.5)',1);
  line([-56,-14,7],[-59,-14,5.5],'#3a3c40',3.4);
  cracks(-56.8,10,43,8,d.glass*.7);dent(-56.6,-10,22,9,d.rear);
 }
 /* ovansidor: kort motorhuv (eller öppet motorrum), vindruta, tak */
 if(off.hood){
  face([[42,-16,30],[56,-15,26],[56,15,26],[42,16,30]],'rgba(16,15,14,.97)',OUT,1.6);
  face([[46,-12,29],[52,-12,27.6],[52,12,27.6],[46,12,29]],'#34373c','rgba(0,0,0,.7)',1.4);
  line([48,-8,29.4],[48,8,28.4],'#151619',3);line([51,-8,28.6],[51,8,27.8],'#555a60',2);
 }else{
  face([[42,-17,31],[56,-16,26.5],[56,16,26.5],[42,17,31]],shade(col,1.08),OUT,1.5);
  line([44,0,30.8],[54,0,27],shade(col,.86),2);
  const lift=d.hood>38?Math.min(7,(d.hood-38)/8):0;
  if(lift>1)face([[42,-20,31],[42,20,31],[42,20,31+lift],[42,-20,31+lift]],'rgba(10,10,10,.88)');
  dent(49,-8,29,9,d.hood);dent(49,9,28.6,8,d.hood*.8);
 }
 if(visF||Math.abs(fy)>.25){
  face([[42,-17,31],[42,17,31],[30,14,53],[30,-14,53]],shade(col,lit(fx,fy)*.9),OUT,1.5);
  face([[41,-15,34],[41,15,34],[31.5,12.5,50.5],[31.5,-12.5,50.5]],glassFill(false),'rgba(10,12,14,.72)',2.2);
  line([41.5,-12,35],[37,-5,44],'rgba(18,20,22,.85)',2.2);
  line([41.5,12,35],[37,5,44],'rgba(18,20,22,.85)',2.2);
  line([34,-13,49],[41,-4,36],'rgba(255,255,255,.38)',4);
  cracks(37,0,42,11,d.glass);cracks(39,-10,38,6.5,d.glass*.8);
 }
 face([[30,-13,54],[-50,-13,54],[-50,13,54],[30,13,54]],shade(col,1.05),OUT,1.8);
 line([30,-16,52.5],[-50,-16,52.5],shade(col,.8),2);line([30,16,52.5],[-50,16,52.5],shade(col,.8),2);
 for(const sd of[-7,0,7])line([27,sd,54.4],[-47,sd,54.4],shade(col,.9),1.4);
 line([-46,-18,54],[-47,-18.6,63],'rgba(25,25,28,.9)',1.6);
 {const p=pt(-47,-18.6,63);q.fillStyle='#222';q.beginPath();q.arc(p[0],p[1],1.8,0,6.29);q.fill()}
 if(visRr)mirror(1,true);else if(visL)mirror(-1,true);
 else{mirror(1,true);mirror(-1,true)}
}
/* kompatibilitet: sprite i fast vinkel (tester/förhandsvisning) */
function slJeepSprite(colIdx,angIdx,j){
 const c=document.createElement('canvas');c.width=240;c.height=240;
 const q=c.getContext('2d');q.translate(120,128);
 slJeepBody(q,colIdx,angIdx*Math.PI/16,j);return c;
}
const slSparks=[];
function slJeepCrashFx(j,localX,localY,sev){
 const now=Date.now();
 for(let i=0;i<Math.round(6+sev*22);i++)
  slSparks.push({x:j.x+Math.cos(j.a)*localX-Math.sin(j.a)*localY,
   y:j.y+Math.sin(j.a)*localX+Math.cos(j.a)*localY,
   vx:(Math.random()-.5)*260,vy:-40-Math.random()*160,t0:now,
   life:260+Math.random()*420});
 if(slSparks.length>90)slSparks.splice(0,slSparks.length-90);
}
window.SLjeepCrashFx=slJeepCrashFx;
function drawJeep(j){
 const d=slJeepDmg(j);slJeepHpSync(j);
 /* v71 (Robin: jeepen hackar mellan vinklarna): crossfade mellan de
    tva narmaste 18-vinkel-sprites i stallet for hardt byte var 20:e
    grad (geometrin poppade + residualrotationen nollstalldes). */
 /* v76 cirkelkörning (Robin): crossfade gav spöken/dubbla konturer och
    skärmrotation mot den .82-projicerade geometrin fick nos/bak att
    vobbla. Karossen ritas nu vektoriellt i EXAKT vinkel varje frame —
    kontinuerlig rotation, inga vinkelbyten alls. */
 const sh33=j.slShake33?Math.max(0,1-(Date.now()-j.slShake33)/420):0;
 const x=Math.round(j.x+Math.sin(Date.now()/26)*3.2*sh33),
       y=Math.round(j.y+Math.cos(Date.now()/31)*1.8*sh33); /* v33 vaggar när zombies slår på den */
 const tm=performance.now()/1000;
 g.save();g.translate(x,y);
 const fx=Math.cos(j.a),fy=Math.sin(j.a),sx=-fy,sy=fx;
 const pt=(fwd,side,up)=>[fx*fwd+sx*side,fy*fwd*.82+sy*side*.82-(up||0)];
 /* markskugga under hela jeepen */
 for(const [rf,rs,al] of [[64,32,.20],[58,28,.22]]){
  g.beginPath();
  for(let i=0;i<=24;i++){const t=i/24*6.283,p=pt(Math.cos(t)*rf,Math.sin(t)*rs,0);
   i?g.lineTo(p[0],p[1]+5):g.moveTo(p[0],p[1]+5)}
  g.closePath();g.fillStyle='rgba(8,10,6,'+al+')';g.fill()}
 /* hjul: skiva i färdriktning/höjd-planet, snurrar med körd sträcka (odo).
    Bortre hjul bakom karossen, närliggande framför med hjulvalv-ring. */
 const wa=-(j.odo||0)/13.5;
 const wheel=(fwd,sd,near)=>{
  /* v53 bakhjulsdrift: framhjulen styr synligt, bakhjulen spinner */
  const _sv=fwd>0?(j.steerVis||0)*.42:0;
  const _fx=fx*Math.cos(_sv)-fy*Math.sin(_sv),_fy=fx*Math.sin(_sv)+fy*Math.cos(_sv);
  const _wa=fwd<0?wa-(j.spin||0):wa;
  const R=near?13.5:12.2,side=sd*(near?23.5:21);
  const cen=pt(fwd,side,13.5);
  const draw=(off,r,fill,stroke,lw,dash)=>{
   const cc=pt(fwd,side+off,13.5);
   const rr=R*r;g.save();g.transform(_fx*rr,_fy*.82*rr,0,-rr,cc[0],cc[1]);
   g.beginPath();g.arc(0,0,1,0,6.29);
   if(fill){g.fillStyle=fill;g.fill()}
   if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||.08;
    if(dash)g.setLineDash(dash);g.stroke();g.setLineDash([])}
   g.restore()};
  if(near)draw(-sd*2.5,1.22,'#0e0f11'); /* hjulvalvets mörker bakom hjulet */
  draw(-sd*3.2,1,'#101114');            /* däckets innersida */
  draw(0,1,null,'#191a1e',.62);         /* slitbana (tjock ring) */
  draw(sd*4.6,1,near?'#1b1c20':'#141518','rgba(0,0,0,.8)',.07); /* yttervägg */
  draw(sd*4.8,.93,null,'rgba(90,94,100,.5)',.05,[.16,.13]);     /* mönster */
  g.save(); /* slitbanemönstret roterar med hjulet */
  const cc=pt(fwd,side+sd*4.85,13.5);
  g.transform(_fx*12.4,_fy*.82*12.4,0,-12.4,cc[0],cc[1]);
  g.strokeStyle='rgba(120,125,132,.55)';g.lineWidth=.09;g.setLineDash([.14,.12]);
  g.lineDashOffset=_wa;g.beginPath();g.arc(0,0,1,0,6.29);g.stroke();g.setLineDash([]);
  g.restore();
  draw(sd*5,.56,near?'#8f959d':'#5c6066','rgba(10,10,12,.7)',.09); /* fälg */
  if(near){ /* ekrar + navmuttrar snurrar synligt */
   const hc=pt(fwd,side+sd*5.3,13.5);
   g.save();g.transform(_fx*7.4,_fy*.82*7.4,0,-7.4,hc[0],hc[1]);
   g.strokeStyle='#4c5057';g.lineWidth=.17;g.lineCap='round';
   for(let i=0;i<5;i++){const t=_wa+i/5*6.283;
    g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(t)*.92,Math.sin(t)*.92);g.stroke()}
   g.fillStyle='#33363c';g.beginPath();g.arc(0,0,.3,0,6.29);g.fill();
   g.fillStyle='#c8ccd2';g.beginPath();g.arc(0,0,.13,0,6.29);g.fill();
   g.restore();
  }
 };
 const nearSd=fx>=0?1:-1;
 wheel(38,-nearSd,false);wheel(-38,-nearSd,false); /* bortre sidan */
 slJeepBody(g,j.col,j.a,j);
 /* v20: ingen synlig förare/person i transportern (Robin) */
 wheel(38,nearSd,true);wheel(-38,nearSd,true); /* närliggande sidan */
 /* fladdrande dörr (halvöppen, slår i fartvind) — bara när höger sida syns */
 const spd=(slInJeep>=0&&SL2.jeeps[slInJeep]===j)?Math.abs(slJeepV):0;
 if(d.door>32&&d.door<=88&&!(j.partOff&&j.partOff.door)&&fx>.05){
  const flap=.35+Math.min(.8,spd/420)*(.55+.45*Math.sin(tm*11))+(d.door>62?.25:0);
  const hinge=pt(16,24.5,11),tip=pt(16-Math.sin(flap)*23,24.5+Math.cos(flap)*10,11);
  const tipT=pt(16-Math.sin(flap)*23,24.5+Math.cos(flap)*10,52),hingeT=pt(16,24.5,52);
  g.beginPath();g.moveTo(hinge[0],hinge[1]);g.lineTo(tip[0],tip[1]);
  g.lineTo(tipT[0],tipT[1]);g.lineTo(hingeT[0],hingeT[1]);g.closePath();
  g.fillStyle=SLJEEP_COLS[j.col%SLJEEP_COLS.length][1];g.fill();
  g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=2;g.stroke();
  const wp=pt(16-Math.sin(flap)*11,24.5+Math.cos(flap)*5,43);
  g.fillStyle='rgba(140,185,215,.9)';g.beginPath();g.arc(wp[0],wp[1],4.6,0,6.29);g.fill();
 }
 /* v71: dörren borta = mörk dörröppning synlig, ingen dörr */
 if(j.partOff&&j.partOff.door&&fx>.05){
  const p1=pt(16,24.5,11),p2=pt(-7,24.5,11),p3=pt(-7,24.5,52),p4=pt(16,24.5,52);
  g.beginPath();g.moveTo(p1[0],p1[1]);g.lineTo(p2[0],p2[1]);
  g.lineTo(p3[0],p3[1]);g.lineTo(p4[0],p4[1]);g.closePath();
  g.fillStyle='rgba(12,10,8,.94)';g.fill();
  g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=2.4;g.stroke();
  const s1=pt(-4,24.5,20),s2=pt(12,24.5,20);
  g.strokeStyle='rgba(90,70,50,.9)';g.lineWidth=5;
  g.beginPath();g.moveTo(s1[0],s1[1]);g.lineTo(s2[0],s2[1]);g.stroke();
 }
 /* motorhuv/baklucka fladdrar halvöppna */
 if(d.hood>38&&!(j.partOff&&j.partOff.hood)){
  const lift=3+Math.min(7,(d.hood-38)/8)+(spd>60?Math.sin(tm*13)*2.2*Math.min(1,spd/300):0);
  const p1=pt(42,-20,31+lift),p2=pt(56,-20,26.5),p3=pt(56,20,26.5),p4=pt(42,20,31+lift);
  g.beginPath();g.moveTo(p1[0],p1[1]);g.lineTo(p2[0],p2[1]);g.lineTo(p3[0],p3[1]);g.lineTo(p4[0],p4[1]);g.closePath();
  g.fillStyle='rgba(30,28,26,.92)';g.fill();
  g.strokeStyle=SLJEEP_COLS[j.col%SLJEEP_COLS.length][1];g.lineWidth=3;g.stroke();
 }
 if(d.trunk>38&&fy<.3){
  const lift=3+Math.min(7,(d.trunk-38)/9)+(spd>60?Math.sin(tm*10+2)*2*Math.min(1,spd/300):0);
  const p1=pt(-56,-20,12),p2=pt(-58,-20,12+lift),p3=pt(-58,20,12+lift),p4=pt(-56,20,12);
  g.beginPath();g.moveTo(p1[0],p1[1]);g.lineTo(p2[0],p2[1]);g.lineTo(p3[0],p3[1]);g.lineTo(p4[0],p4[1]);g.closePath();
  g.fillStyle='rgba(30,28,26,.88)';g.fill();
  g.strokeStyle=SLJEEP_COLS[j.col%SLJEEP_COLS.length][1];g.lineWidth=3;g.stroke();
 }
 /* rök från motorn vid stor skada */
 if(d.front>48||j.hp<42){
  const base=pt(48,0,30),amt=Math.min(1,(d.front-40)/55+(42-j.hp)/60);
  for(let i=0;i<7;i++){
   const ph=(tm*.55+i/7)%1;
   const px=base[0]+Math.sin(tm*2+i*2.1)*7*ph+ph*16;
   const py=base[1]-ph*(44+amt*36);
   g.globalAlpha=.34*(1-ph)*(.4+amt);
   g.fillStyle=ph<.3?'#3c3c40':'#8a8d90';
   g.beginPath();g.arc(px,py,5+ph*(13+amt*10),0,6.29);g.fill();
  }
  g.globalAlpha=1;
 }
 g.restore();
 /* gnistor/damm vid krock */
 const now=Date.now();
 for(let i=slSparks.length-1;i>=0;i--){const s=slSparks[i];
  const p=(now-s.t0)/s.life;if(p>=1){slSparks.splice(i,1);continue}
  g.save();g.globalAlpha=1-p;g.fillStyle=p<.4?'#ffd66a':'#c9b18a';
  g.beginPath();g.arc(s.x+s.vx*p,s.y+s.vy*p+130*p*p,2.4,0,6.29);g.fill();g.restore()}
 if(slInJeep>=0&&SL2.jeeps[slInJeep]===j){
  g.save();g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.roundRect(x-40,y-104,80,36,6);g.fill();
  g.fillStyle=j.fuel<15?'#ff5a4d':'#ffb03a';
  g.beginPath();g.roundRect(x-37,y-101,74*Math.max(0,Math.min(100,j.fuel))/100,7,4);g.fill();
  g.fillStyle='#fff';g.font='700 9px system-ui';g.textAlign='center';
  g.fillText('⛽ '+Math.round(j.fuel)+'% · skick '+Math.round(j.hp)+'%',x,y-85);
  /* v49: räckvidd i km (1 ruta = 4 m, 1,5%/100 rutor vid gas) */
  g.fillStyle='#ffd9a0';
  g.fillText('räckvidd ~'+(Math.max(0,j.fuel)/.015*4/1000).toFixed(1).replace('.',',')+' km',x,y-74);g.restore();
 }
}
window.SLjeepSprite=slJeepSprite;window.SLdrawJeep=drawJeep;window.SL75={angles:32,stepDeg:11.25,cache:()=>0,cols:SLJEEP_COLS.map(c=>c[0])};window.SL76={exactAngle:true,crossfade:false};
try{const _ve=v5Ents;v5Ents=function(ents,vis,tm){_ve.apply(this,arguments);
 try{if(Z&&slOutdoor())for(const j of SL2.jeeps)
  if((j.z||'lindbyn')===Z.z&&vis({x:j.x,y:j.y},140))ents.push({y:j.y+22,d:()=>drawJeep(j)})}catch(e){}}}catch(e){}
try{const _fa2=findAct;findAct=function(){
 try{
  if(hero&&P.dead<=0&&Z&&slOutdoor()){
   if(slInJeep>=0){const j=SL2.jeeps[slInJeep];
    return{k:'sl',l:'Gå ur transportern ('+SLJEEP_COLS[j.col][0]+') · ⛽ '+Math.round(j.fuel)+'%',f:()=>{
     slInJeep=-1;slJeepV=0;P.x=j.x+Math.cos(j.a+Math.PI/2)*52;P.y=j.y+Math.sin(j.a+Math.PI/2)*52;
     msg('Du gick ur transportern. Den står kvar här med '+Math.round(j.fuel)+'% bensin.');saveSL();drawHUD()}}}
   let best=-1,bd=1e9;
   SL2.jeeps.forEach((j,i)=>{if((j.z||'lindbyn')!==Z.z)return;const d=Math.hypot(j.x-P.x,j.y-P.y);if(d<bd){bd=d;best=i}});
   if(best>=0&&bd<95){const j=SL2.jeeps[best];
    if(SL2.fuelCan>0&&j.fuel<85)
     return{k:'sl',l:'Fyll bensin från dunk ('+SL2.fuelCan+' dunkar) · tank '+Math.round(j.fuel)+'%',f:()=>{
      SL2.fuelCan--;j.fuel=Math.min(100,j.fuel+30);
      msg('Tankat! Bensin '+Math.round(j.fuel)+'% · dunkar kvar '+SL2.fuelCan);
      try{snd('coin')}catch(e){}saveSL();drawHUD()}};
    return{k:'sl',l:'Sätt dig i transportern ('+SLJEEP_COLS[j.col][0]+') · ⛽ '+Math.round(j.fuel)+'%',f:()=>{
     slInJeep=best;slJeepV=0;P.x=j.x;P.y=j.y;
     msg(j.fuel>0?'Transportern igång — vänster spak styr, R2 gasar analogt, L2 bromsar analogt, Kryss/Cirkel reserv (touch: GAS/BROMS). Den låter mycket, zombies hör den!'
      :'Tanken är tom! Hämta en bensindunk i verkstad/industri/hamn/bondgård eller vid macken.');
     saveSL();drawHUD()}}}
  }
 }catch(e){}
 return _fa2.apply(this,arguments);
}}catch(e){}
let slJeepLastT=0,slJeepSaveT=0,slScrapeT=0;
(function slJeepLoop(ts){requestAnimationFrame(slJeepLoop);
 const dt=Math.min(.05,Math.max(.001,((ts||0)-slJeepLastT)/1000||.016));slJeepLastT=ts||0;
 try{
  if(slInJeep<0||!hero||!P||P.dead>0||!Z||!slOutdoor())return;
  if(typeof sl51Seat!=='undefined'&&sl51Seat>0)return; /* v51 passagerare kör inte */
  const j=SL2.jeeps[slInJeep];if(!j){slInJeep=-1;return}
  slJeepDmg(j);
  /* v19 körning (Robin): vänster joystick styr (sväng), X/A gasar,
     Cirkel/B bromsar/backar. Touch: joystick + GAS/BROMS-knappar.
     Tangentbord: A/D/pilar styr, W gas, S broms/back. */
  let steer=0,gas=false,brake=false,hand=false,gasAmt=0,brakeAmt=0;
  try{const gp=navigator.getGamepads?[...navigator.getGamepads()].find(g=>g&&g.connected):null;
   if(gp){
    const ax=(gp.axes&&gp.axes[0])||0;
    if(Math.abs(ax)>.14)steer=Math.max(-1,Math.min(1,ax));
    const BT=gp.buttons||[];
    /* v55 Robin: R2/RT analog gas (intern 5, value 0-1), L2/LT analog
       broms (intern 2). Kryss/A (intern 10) full gas som reserv,
       Cirkel/B (intern 1) full broms som reserv. */
    const _r2v=BT[5]?Math.max(BT[5].value||0,BT[5].pressed?.12:0):0;
    const _l2v=BT[2]?Math.max(BT[2].value||0,BT[2].pressed?.12:0):0;
    gasAmt=Math.max(_r2v,(BT[10]&&BT[10].pressed)?1:0);
    brakeAmt=Math.max(_l2v,(BT[1]&&BT[1].pressed)?1:0);
    hand=!!(BT[0]&&BT[0].pressed);    /* v52 Fyrkant(PS)/X(Xbox) intern 0 = handbroms */
   }}catch(e){}
  if(typeof joy!=='undefined'&&joy&&joy.id!=='pad'){
   const sx=joy.dx/56;if(Math.abs(sx)>.14)steer=Math.max(-1,Math.min(1,sx));
  }
  if(slGasTouch)gasAmt=1;
  if(slBrakeTouch)brakeAmt=1;
  if(typeof slHandTouch!=='undefined'&&slHandTouch)hand=true;
  if(window.__slHandKey)hand=true;
  if(typeof keys!=='undefined'){
   if(keys.has('a')||keys.has('arrowleft'))steer=-1;
   if(keys.has('d')||keys.has('arrowright'))steer=1;
   if(keys.has('w')||keys.has('arrowup'))gasAmt=1;
   if(keys.has('s')||keys.has('arrowdown'))brakeAmt=1;
  }
  gas=gasAmt>.08;brake=brakeAmt>.08;
  slGasAmt55=gasAmt;slBrakeAmt55=brakeAmt;
  const dmgMul=j.hp<25?.55:j.hp<45?.78:1; /* skadad motor orkar mindre */
  /* v53 BAKHJULSDRIFT (Robin): gas+styrning i fart eller handbroms
     initierar drift, gas trycker ut baken (bakhjulen driver/spinner),
     motstyrning håller vinkeln, greppet kommer mjukt tillbaka.
     Handbromsen sladdar mer än v52: mer nosvridning, längre glid. */
  slHandHeld=hand;
  j.steerVis=steer;
  const _spd0=Math.hypot(slJeepV,slJeepLat);
  const _slip0=Math.atan2(slJeepLat,Math.max(1,slJeepV));
  /* v54 (Robin: driftar 100%): vanlig gas+styrning driftar ALDRIG.
     Drift startas bara av handbromsryck i fart med styrning, eller
     för hård sväng: nästan fullt rattutslag nära toppfart med gas.
     K rampas mjukt in (~0,35 s) så inbrytningen inte rycker. */
  /* v55 Robin: driftar direkt -> hård sväng ~50% svårare: kräver
     nära toppfart (>405 mot 345), nästan fullt utslag (>.95 mot .9),
     nästan full gas (>.85) HÅLLET ~0,45 s. Vanlig körning aldrig.
     Handbromsryck = drift direkt, oförändrat. */
  const _hard55=!slDrift&&gasAmt>.85&&slJeepV>405&&Math.abs(steer)>.95;
  slHardT55=_hard55?slHardT55+dt:0;
  if(!slDrift&&j.fuel>0&&((hand&&slJeepV>150&&Math.abs(steer)>.32)
     ||slHardT55>.45)){
   slDrift=true;slDriftDir=Math.sign(steer);slNoGasT=0;slHardT55=0;
  }
  if(slDrift){
   slNoGasT=(gas||hand)?0:slNoGasT+dt;
   const _counter0=steer*slDriftDir<-.15;
   /* fäste tillbaka pålitligt: släpp gas/handbroms eller motstyr
      tills vinkeln är liten — ingen evighetsdrift */
   if(_spd0<115||slJeepV<65
     ||(Math.abs(_slip0)<.12&&(_counter0||slNoGasT>.12))
     ||(slNoGasT>.55&&Math.abs(_slip0)<.2)
     ||(brake&&!gas&&_spd0<200)){slDrift=false;slDriftDir=0}
  }
  slDriftK=Math.max(0,Math.min(1,slDriftK+(slDrift?2.8:-2.6)*dt));
  if(hand&&gas&&slDrift&&j.fuel>0){
   /* handbroms initierar, gasen håller driften igång */
   slJeepV+= (slJeepV<355?150*dmgMul:-70)*dt;
  }else if(hand&&Math.abs(slJeepV)>2){
   /* sladda mer: svängande handbroms bromsar mindre (150 mot 255)
      så glidet blir längre; rakt stopp som förut */
   const dec=(Math.abs(steer)>.3?128:255)*dt;
   slJeepV=Math.abs(slJeepV)<=dec?0:slJeepV-Math.sign(slJeepV)*dec;
  }else if(gas&&j.fuel>0){
   if(slDrift)slJeepV=slJeepV<335?Math.min(360,slJeepV+170*dmgMul*gasAmt*dt):slJeepV-26*dt; /* fart behålls lagom i drift */
   else{ /* analog R2: halvgas = halva toppfarten, mjuk acceleration */
    const _cap=430*Math.max(.16,gasAmt);
    if(slJeepV<_cap)slJeepV=Math.min(_cap,slJeepV+(slJeepV<0?620:315*dmgMul*(.3+.7*gasAmt))*dt);
    else slJeepV=Math.max(_cap,slJeepV-180*dt);
   }
  }else if(brake){
   if(slJeepV>8)slJeepV=Math.max(0,slJeepV-680*(.35+.65*brakeAmt)*dt); /* analog L2-broms */
   else if(j.fuel>0)slJeepV=Math.max(-150*Math.max(.25,brakeAmt),slJeepV-235*dmgMul*brakeAmt*dt); /* back */
   else slJeepV=Math.min(0,slJeepV+300*dt);
  }else{
   /* rullar ut mjukt */
   const drag=(slJeepV>0?150:120)*dt;
   slJeepV=Math.abs(slJeepV)<=drag?0:slJeepV-Math.sign(slJeepV)*drag;
  }
  if(j.fuel<=0&&gas){
   slJeepV=Math.max(0,slJeepV-420*dt);
   if(Math.random()<dt*2)msg('Tanken är tom — transportern rullar ut. Fyll en bensindunk!');
  }
  /* styrning: svänger bara i rörelse, backning vänder svängen */
  if(Math.abs(slJeepV)>4&&steer){
   let rate=(1.95-.68*Math.min(1,Math.abs(slJeepV)/430))*Math.min(1,Math.abs(slJeepV)/190+.18)*(hand&&slDrift?1.55:hand?1.3:1);
   if(slDrift){
    const _into=steer*slDriftDir>0;
    const _slipAbs=Math.abs(Math.atan2(slJeepLat,Math.max(1,slJeepV)));
    /* nosen vrider sig mindre ju större driftvinkeln redan är
       (inget snurr), motstyrning biter fullt och håller kurvan */
    rate*= _into?Math.max(hand&&!gas?.5:.16,1.02-_slipAbs/(hand&&!gas?.95:.62)):.78; /* motstyrning förutsägbar, inget snäpp */
   }
   const da=steer*rate*dt*Math.sign(slJeepV);
   j.a+=da;
   /* v52: färdvektorn behålls i världen medan nosen vrider sig —
      mellanskillnaden blir sidofart (sladd). Normalt grepp äter
      sidofarten snabbt, handbroms låter den leva. */
   const cd=Math.cos(da),sd=Math.sin(da);
   const nv=slJeepV*cd+slJeepLat*sd;
   slJeepLat=-slJeepV*sd+slJeepLat*cd;
   slJeepV=nv;
  }
  /* bakhjulsdrift: gas i kurva trycker ut baken — sidofarten
     växer åt driftens håll, bakhjulen spinner (extra hjulsnurr) */
  if(slDrift&&gas&&j.fuel>0&&slJeepV>80){
   const _push=(steer*slDriftDir>.15?195:steer*slDriftDir<-.15?0:35)*dmgMul*slDriftK*gasAmt;
   slJeepLat-=slDriftDir*_push*dt;
   j.spin=(j.spin||0)+dt*14;
  }
  /* grepp: normalt dör sidofarten snabbt; handbroms låter den leva
     längre (0,75 mot 1,7 i v52); i drift styr motstyrning greppet */
  let _grip=hand&&!slDrift?.75:11; /* vanligt grepp: färden följer nosen, ingen sladdkänsla */
  if(slDrift||slDriftK>0){
   const _counter=steer*slDriftDir<-.15,_into=steer*slDriftDir>.15;
   const _dg=hand?.55:(!gas?(_counter?3.0:2.7):_counter?1.9:_into?.55:1.15);
   _grip=_dg*slDriftK+11*(1-slDriftK);
  }
  slJeepLat*=Math.exp(-_grip*dt);
  /* driftvinkel-tak ~39 grader: över det skrubbas farten mjukt
     i stället för att bilen snurrar */
  if(slJeepV>0){
   const _maxLat=Math.tan(hand&&!gas?.9:.68)*slJeepV;
   if(Math.abs(slJeepLat)>_maxLat){
    const _ex=Math.abs(slJeepLat)-_maxLat;
    slJeepLat=Math.sign(slJeepLat)*(_maxLat+_ex*Math.exp(-3.2*dt));
    slJeepV*=Math.exp(-.3*dt);
   }
  }
  if(Math.abs(slJeepLat)<1.5&&!slDrift)slJeepLat=0;
  if((hand||slDrift)&&Math.hypot(slJeepV,slJeepLat)>60
     &&typeof sl52SkidFx==='function')
   sl52SkidFx(j,steer,dt);
  if(slDrift&&Math.random()<dt*7)slNoise(950); /* driften hörs långt */
  try{slEngineUpdate(j,slJeepV,gas,brake,steer)}catch(e){}
  if(Math.abs(slJeepV)>2||Math.abs(slJeepLat)>2){
   const nx=j.x+(Math.cos(j.a)*slJeepV-Math.sin(j.a)*slJeepLat)*dt,ny=j.y+(Math.sin(j.a)*slJeepV+Math.cos(j.a)*slJeepLat)*dt;
   const ca=Math.cos(j.a),sa=Math.sin(j.a);
   const corners=[[42,15],[42,-15],[-42,15],[-42,-15]].map(([cx,cy])=>({
    lx:cx,ly:cy,x:nx+cx*ca-cy*sa,y:ny+cx*sa+cy*ca}));
   const hit=corners.find(c=>blocked(c.x,c.y,10)||inWater(c.x,c.y));
   const curBlocked=[[42,15],[42,-15],[-42,15],[-42,-15]]
    .filter(([cx,cy])=>blocked(j.x+cx*ca-cy*sa,j.y+cx*sa+cy*ca,10)
     ||inWater(j.x+cx*ca-cy*sa,j.y+cx*sa+cy*ca)).length;
   const newBlocked=corners.filter(c=>blocked(c.x,c.y,10)||inWater(c.x,c.y)).length;
   if(hit&&newBlocked>curBlocked){
    const impact=Math.abs(slJeepV);
    if(impact>55){
     const r=slJeepDamage(j,impact,hit.lx,hit.ly);
     msg('Krock! Transporterns skick '+Math.round(j.hp)+'%'
      +(r.glassBroke?' · rutan krossades!':'')
      +(j.dmg.door>88?' · dörren lossnade!':j.dmg.door>62?' · dörren hänger och fladdrar!':'')
      +(j.dmg.hood>38?' · motorhuven står halvöppen!':''));
    }else if(impact>14&&Date.now()-slScrapeT>650){
     slScrapeT=Date.now();
     const d=slJeepDmg(j);
     if(hit.ly>0)d.right=Math.min(100,d.right+2.5);else d.left=Math.min(100,d.left+2.5);
     if(hit.lx>0)d.front=Math.min(100,d.front+1.5);else d.rear=Math.min(100,d.rear+1.5);
     slJeepHpSync(j);slJeepCrashFx(j,hit.lx,hit.ly,.12);slCarScrapeSound();saveSL();
     msg('Skrap! Transporterns skick '+Math.round(j.hp)+'%');
    }
    slJeepV=impact>55?-slJeepV*.16:0;slJeepLat*=.2;
   }else{
    j.x=nx;j.y=ny;const _dist=Math.hypot(slJeepV,slJeepLat)*dt;j.odo=(j.odo||0)+_dist;
    /* v49 bensinräckvidd (Robin: orimligt låg): förbrukning per körd
       sträcka, inte per sekund. 1,5% per 100 rutor vid gas/back =
       full tank ~6 667 rutor (~26,7 km, ~4,6 tur/retur spawn->
       Norrhamns centrum). Rullning/broms drar 35% av det. Förut
       0,62%/s vid gas: full tank 161 s, ~1 439 rutor, en tur/retur
       till Norrhamn tömde hela tanken. Exakt bensinminne som förut. */
    const _thr=gas||(brake&&slJeepV<8);
    j.fuel=Math.max(0,j.fuel-_dist/T*.015*(_thr?1:.35));
    if(Math.random()<dt*5)slNoise(700);
    if(typeof mobs!=='undefined')for(const m of mobs){
     if(m.dead||m.t>1)continue;
     /* v31 jeepbuggfix: EN träff per passage (förut varje frame
        inom 72 px = snap/fastna), impuls efter fart i bilens
        riktning, zombie väjer aldrig — den går mot ljudet */
     const _dx=m.x-j.x,_dy=m.y-j.y,_dd=Math.hypot(_dx,_dy);
     const _vx=Math.cos(j.a)*slJeepV-Math.sin(j.a)*slJeepLat,_vy=Math.sin(j.a)*slJeepV+Math.cos(j.a)*slJeepLat;
     const _front=_dd>1?(_dx*_vx+_dy*_vy)/(_dd*Math.max(1,Math.hypot(slJeepV,slJeepLat))):1;
     if(_dd<80&&Math.hypot(slJeepV,slJeepLat)>28&&_front>-.25
      &&Date.now()-(m.slJeepHitT||0)>1700){
      m.slJeepHitT=Date.now();
      const _sp=Math.abs(slJeepV);
      /* v57 Robin: full fart (>300) + träffpunkt avgör: mitt på
         fronten/huven (|ly|<=11) = zombien rullar över bilen och
         överlever oftast knockad; hjullinjen (|ly|>=12) = mosad
         under hjulen och dör. Lägre fart = kastas omkull som förut. */
      const _lx57=_dx*ca+_dy*sa,_ly57=-_dx*sa+_dy*ca;
      const _full57=slJeepV>300&&_lx57>0;
      window._slHitKind='jeep';
      if(_full57&&Math.abs(_ly57)<=11){
       const _dmg57=m.slCluster?Math.round(m.mhp/8*.6)
        :Math.round(m.mhp*(.35+Math.random()*.25));
       hitMob(m,_dmg57,{nocrit:1});
       if(!m.dead&&typeof sl57RollOver==='function')sl57RollOver(m,j,_ly57);
       const d=slJeepDmg(j);d.front=Math.min(100,d.front+5);
       d.hood=Math.min(100,(d.hood||0)+7);d.glass=Math.min(100,d.glass+4);
       slJeepHpSync(j);slJeepCrashFx(j,42,_ly57,.5);
       try{slCarCrashSound(.5,false,false)}catch(e){}
       slNoiseBurst(.2,260,'lowpass',.4,80);slCarLog('zombie-over-bilen');
       slJeepV*=.92;
       msg(m.dead?'Zombien rullade över jeepen och dog av smällen!'
        :'Zombien rullade över jeepen! Den ligger knockad bakom bilen. Skick '
        +Math.round(j.hp)+'%');
       saveSL();window._slHitKind=null;continue;
      }
      if(_full57&&Math.abs(_ly57)>=12){
       if(m.slCluster){
        const _cnt57=(typeof slzCount==='function')?slzCount(m):8;
        if(_cnt57<=1)hitMob(m,m.hp+999,{nocrit:1});
        else{const _t57=(_cnt57-1)/8*m.mhp-1;
         hitMob(m,Math.max(1,m.hp-_t57),{nocrit:1});
         if(!m.dead)m.hp=_t57}
       }else hitMob(m,m.hp+999,{nocrit:1});
       if(typeof sl57Crushed==='function')sl57Crushed(m,j,_ly57);
       const d=slJeepDmg(j);d.front=Math.min(100,d.front+3);
       if(_ly57>0)d.right=Math.min(100,(d.right||0)+5);
       else d.left=Math.min(100,(d.left||0)+5);
       slJeepHpSync(j);slJeepCrashFx(j,42,_ly57,.35);
       try{slCarCrashSound(.35,false,true)}catch(e){}
       slNoiseBurst(.25,180,'lowpass',.5,60);slCarLog('zombie-mosad');
       slJeepV*=.88;
       msg(m.slCluster&&!m.dead
        ?'En zombie mosades under hjulen! Klustret är en mindre. Skick '+Math.round(j.hp)+'%'
        :'Zombien mosades under hjulen! Skick '+Math.round(j.hp)+'%');
       saveSL();window._slHitKind=null;continue;
      }
      hitMob(m,Math.round(10+_sp*.045));window._slHitKind=null;
      const d=slJeepDmg(j);d.front=Math.min(100,d.front+2+_sp/130);
      d.glass=Math.min(100,d.glass+1.2);slJeepHpSync(j);
      slNoiseBurst(.16,300,'lowpass',.35,90);slCarLog('zombie-pakorning');
      if(!m.dead&&typeof sl31Impulse==='function'){
       /* kastas mjukt åt bilens riktning + lite åt sidan */
       const _lat=(_dx*Math.sin(j.a)-_dy*Math.cos(j.a))>=0?1:-1;
       const _iv=Math.max(215,Math.abs(slJeepV)*1.12)
        *Math.sign(slJeepV);
       sl31Impulse(m,Math.cos(j.a)*_iv-Math.sin(j.a)*_lat*55,
        Math.sin(j.a)*_iv+Math.cos(j.a)*_lat*55,true);
       m.aggro=1;m.slMem={x:j.x,y:j.y,t:Date.now(),k:'jeep'};
      }
      slJeepV*=.84; /* dunsen bromsar bilen lite */
      msg('Du körde på en zombie! Den kastades omkull. Transporterns skick '
       +Math.round(j.hp)+'%');
      saveSL();
     }}
    if(Date.now()-slJeepSaveT>1000){slJeepSaveT=Date.now();saveSL()}
   }
  }
  P.x=j.x;P.y=j.y;P.face=j.a;P.px=P.x;P.py=P.y;
 }catch(e){}
})();
/* jeep-bensin sparas exakt: utgång, utloggning, omladdning */
try{addEventListener('beforeunload',()=>saveSL());
 document.addEventListener('visibilitychange',()=>{if(document.hidden)saveSL()});
 setInterval(()=>{if(slInJeep>=0)saveSL()},1000);}catch(e){}



/* v11 jeep-markörer på minimapen (Robin frågade vart jeeparna är):
   🚙 i transporterns färg, klämd till minimap-kanten om den är utanför vyn */
try{const _mini=mini;mini=function(){_mini.apply(this,arguments);
 try{if(!Z||!slOutdoor()||typeof mc==='undefined')return;
  const s=208,tx=P.x/T,ty=P.y/T,span=40,k=s/span;
  for(const j of SL2.jeeps){if((j.z||'lindbyn')!==Z.z)continue;
   const bx=Math.max(13,Math.min(s-13,(j.x/T-tx)*k+s/2));
   const by=Math.max(76,Math.min(s-34,(j.y/T-ty)*k+s/2));
   mc.beginPath();mc.arc(bx,by,12,0,7);
   mc.fillStyle='rgba(253,246,224,.94)';mc.fill();
   mc.strokeStyle=SLJEEP_COLS[j.col%SLJEEP_COLS.length][1];mc.lineWidth=3;mc.stroke();
   mc.font='13px sans-serif';mc.textAlign='center';mc.textBaseline='middle';
   mc.fillText('🚙',bx,by+1);mc.textBaseline='alphabetic'}
 }catch(e){}}}catch(e){}

/* v8 kropp/bag + pil (Robin): vid död lämnas allt där man dog, pil med meter tillbaka */
if(!Array.isArray(SL2.corpses))SL2.corpses=[];
window.SLcorpses=()=>SL2.corpses;
/* v9: loot/kropp/bag ligger kvar exakt 20 min från döden (Robin), även vid omladdning */
const slCorpseMs=()=>window.SL_CORPSE_MS||20*60e3;
const slCorpseLeft=c=>Math.max(0,(c.t||0)+slCorpseMs()-Date.now());
function slPruneCorpses(){
 const before=SL2.corpses.length;
 SL2.corpses=SL2.corpses.filter(c=>slCorpseLeft(c)>0);
 if(SL2.corpses.length<before){saveSL();
  try{msg('Din kropp och bag har försvunnit — 20 minuter har gått.')}catch(e){}}
}
window.SLcorpseLeft=slCorpseLeft;window.SLpruneCorpses=slPruneCorpses;
const slCorpseEmpty=c=>!c||(!c.weapon&&!(c.bag&&c.bag.length)&&
 !Object.values(c.items||{}).some(v=>v>0));
function drawCorpse(c){
 g.save();g.translate(c.x,c.y);
 g.fillStyle='rgba(90,10,10,.35)';g.beginPath();g.ellipse(0,8,44,16,0,0,6.29);g.fill();
 /* liggande kropp */
 g.fillStyle='#3a3f4a';g.beginPath();g.roundRect(-34,-9,58,18,9);g.fill();
 g.fillStyle='#c9a07a';g.beginPath();g.arc(32,0,10,0,6.29);g.fill();
 g.fillStyle='#2a2e36';g.beginPath();g.roundRect(-46,-7,20,6,3);g.roundRect(-46,3,20,6,3);g.fill();
 /* ryggsäck/bag bredvid */
 g.fillStyle='#6e5636';g.beginPath();g.roundRect(-8,12,30,24,7);g.fill();
 g.strokeStyle='#3d2c17';g.lineWidth=2;g.beginPath();g.roundRect(-8,12,30,24,7);g.stroke();
 g.fillStyle='#8a6f45';g.beginPath();g.roundRect(-3,17,20,10,4);g.fill();
 g.font='16px system-ui';g.textAlign='center';g.fillText('🎒',7,34);
 /* v33: ingen metatext i världen — kroppen/bagen syns, pilen i HUD bär tid/meter */
 g.restore();
}
try{const _ve2=v5Ents;v5Ents=function(ents,vis,tm){_ve2.apply(this,arguments);
 try{slPruneCorpses();if(Z)for(const c of SL2.corpses)if(c.z===Z.z&&!slCorpseEmpty(c)&&vis({x:c.x,y:c.y},160))
  ents.push({y:c.y+20,d:()=>drawCorpse(c)})}catch(e){}}}catch(e){}
try{const _fa3=findAct;findAct=function(){
 try{
  if(hero&&P.dead<=0&&Z){
   slPruneCorpses();const c=SL2.corpses.find(c=>c.z===Z.z&&!slCorpseEmpty(c)&&Math.hypot(c.x-P.x,c.y-P.y)<85);
   if(c)return{k:'sl',l:'Sök kroppen / bagen',f:()=>{slLootOpen('corpse',{c},'Din kropp / bag');return;
    const got=[];
    for(const k of['food','water','med','mat','book','ammo','arrows','fuelCan']){
     if(c.items[k]>0){SL2[k]=(SL2[k]||0)+c.items[k];got.push(c.items[k]+' '+k);c.items[k]=0}}
    if(c.items.cloth>0){const take=Math.min(3-(SL2.cloth||0),c.items.cloth);
     if(take>0){SL2.cloth+=take;c.items.cloth-=take;got.push(take+' kläder')}}
    if(c.weapon){const it=slWepItem(c.weapon.k,c.weapon.dur);
     if(it&&hero.bag.length<(typeof BAG!=='undefined'?BAG:20)){
      hero.bag.push(it);SL2.weapons.push({id:it.id,k:it.slW,dur:it.dur});
      got.push(it.n+' (i väskan, equipa den)');c.weapon=null}}
    if(c.bag&&c.bag.length&&hero.bag){
     while(c.bag.length&&hero.bag.length<(typeof BAG!=='undefined'?BAG:20))
      {hero.bag.push(c.bag.shift());got.push('sak')}}
    if(slCorpseEmpty(c)){SL2.corpses=SL2.corpses.filter(x=>x!==c);
     msg('Du återfick: '+(got.join(', ')||'inget')+'. Bagen är tom — pilen är borta.')}
    else msg('Du återfick en del: '+(got.join(', ')||'inget')+'. Resten ligger kvar (vapen/kläder/väska full) — pilen visar vägen.');
    try{snd('coin')}catch(e){}saveSL();drawHUD()}};
  }
 }catch(e){}
 return _fa3.apply(this,arguments);
}}catch(e){}
/* pil i skärmkant mot närmaste egna kropp, bara för den döde, med meter */
let slArrowEl=null;
setInterval(()=>{
 try{
  slPruneCorpses();
  const c=(typeof hero!=='undefined'&&hero&&typeof P!=='undefined'&&P&&P.dead<=0&&
   document.body.classList.contains('playing')&&Z)?
   SL2.corpses.filter(x=>x.own&&!x.visited&&!slCorpseEmpty(x)) /* v55 besökt kropp: pil/text borta */
    .sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0]:null;
  if(!c){if(slArrowEl)slArrowEl.style.display='none';return}
  if(!slArrowEl){slArrowEl=document.createElement('div');slArrowEl.id='slCorpseArrow';
   slArrowEl.style.cssText='position:fixed;z-index:45;pointer-events:none;background:rgba(20,12,8,.82);border:1px solid #c9a26a;border-radius:999px;padding:5px 11px;color:#ffd97a;font:800 14px system-ui;transform:translate(-50%,-50%);white-space:nowrap;text-shadow:0 1px 2px #000';
   document.body.append(slArrowEl)}
  const sameZone=c.z===Z.z;
  const dx=sameZone?c.x-P.x:0,dy=sameZone?c.y-P.y:-1;
  /* v55 Robin: har man besökt sin döda kropp försvinner rutan/
     texten om var den är — pil+meter+nedräkning bara tills dess */
  if(sameZone&&Math.hypot(dx,dy)<85){c.visited=1;try{localStorage.setItem('sl_state_v4',JSON.stringify(SL2))}catch(e){}
   if(slArrowEl)slArrowEl.style.display='none';return}
  const d=Math.hypot(dx,dy),a=Math.atan2(dy,dx);
  const cx=innerWidth/2,cy=innerHeight/2;
  const rx=Math.min(innerWidth/2-86,330),ry=Math.min(innerHeight/2-64,190);
  const onScreen=sameZone&&d<Math.min(innerWidth,innerHeight)*.42;
  slArrowEl.style.display='';
  slArrowEl.style.left=(onScreen?cx:cx+Math.cos(a)*rx)+'px';
  slArrowEl.style.top=(onScreen?64:cy+Math.sin(a)*ry)+'px';
  const left=slCorpseLeft(c),mm=Math.floor(left/60000),ss=Math.floor(left%60000/1000);
  const warn=left<60000;
  slArrowEl.style.background=warn?'rgba(120,16,16,.92)':'rgba(20,12,8,.82)';
  slArrowEl.style.color=warn?'#fff':'#ffd97a';
  slArrowEl.style.animation=warn?'slPulse .6s infinite':'';
  slArrowEl.innerHTML='🎒 <span style="display:inline-block;transform:rotate('+a.toFixed(2)+'rad)">➜</span> '+
   (sameZone?Math.max(1,Math.round(d/T))+' m till din kropp':'din kropp är i ett hus/annan plats')+
   ' · ⏳ '+mm+':'+String(ss).padStart(2,'0')+(warn?' — sista minuten!':'');
 }catch(e){}
},200);

/* v8 uppdateringsruta — ROTORSAK v7: index.html #updBox{pointer-events:none} och
   v7-inner saknade .updIn, så alla tryck gick rakt igenom knapparna (Robins iPhone).
   Fix: pointer-events:auto överallt, stora touchytor, pointerup+click med dedupe,
   tryck utanför stänger, auto-stäng efter 12 s så rutan aldrig blockerar spelet. */
try{
 const slUpdBox=(title,body,btnTxt,onBtn,onClose)=>{
  document.querySelectorAll('#updBox').forEach(e=>e.remove());
  const box=document.createElement('div');box.id='updBox';
  box.setAttribute('role','dialog');box.setAttribute('aria-label',title);
  box.style.cssText='position:fixed;inset:0;z-index:100000;display:grid;place-items:center;background:rgba(5,8,5,.55);padding:max(16px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left));box-sizing:border-box;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent';
  const inner=document.createElement('div');inner.className='updIn';
  inner.style.cssText='position:relative;max-width:min(440px,92vw);max-height:86dvh;overflow:auto;background:linear-gradient(#241a12,#140d09);border:1px solid #8a6a3a;border-radius:14px;padding:18px 18px 14px;color:#f3e6cf;font-family:system-ui;box-shadow:0 12px 40px rgba(0,0,0,.7);pointer-events:auto;touch-action:manipulation;text-align:left;width:auto';
  const x=document.createElement('button');x.type='button';x.textContent='✕';
  x.setAttribute('aria-label','Stäng');
  x.style.cssText='position:absolute;top:6px;right:6px;width:52px;height:52px;min-width:52px;min-height:52px;border:0;border-radius:12px;background:rgba(255,255,255,.12);color:#ffe9c4;font-size:22px;font-weight:800;cursor:pointer;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent';
  const h=document.createElement('h2');h.textContent=title;h.style.cssText='margin:0 58px 8px 0;font-size:19px;text-align:left';
  const p=document.createElement('p');p.textContent=body;p.style.cssText='margin:0 0 14px;line-height:1.45;font-size:14px;text-align:left';
  const row=document.createElement('div');row.style.cssText='display:flex;gap:8px;flex-wrap:wrap;pointer-events:auto';
  const main=document.createElement('button');main.type='button';main.textContent=btnTxt;
  main.style.cssText='flex:1;min-height:54px;border:0;border-radius:12px;background:linear-gradient(#e8b34a,#b97f22);color:#241505;font-weight:800;font-size:16px;cursor:pointer;padding:0 14px;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent';
  const closeBtn=document.createElement('button');closeBtn.type='button';closeBtn.textContent='Stäng';
  closeBtn.style.cssText='flex:1;min-height:54px;border:1px solid #8a6a3a;border-radius:12px;background:rgba(255,255,255,.10);color:#ffe9c4;font-weight:800;font-size:16px;cursor:pointer;padding:0 14px;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent';
  let done=false,timer=0;
  const finish=(fn)=>{if(done)return;done=true;clearTimeout(timer);box.remove();if(fn)try{fn()}catch(e){}};
  const close=()=>finish(onClose);
  const tap=(el,fn)=>{let last=0;const go=e=>{e.preventDefault();e.stopPropagation();
    const now=Date.now();if(now-last<700)return;last=now;fn()};
   el.addEventListener('pointerup',go);el.addEventListener('touchend',go,{passive:false});
   el.addEventListener('click',go)};
  tap(x,close);tap(closeBtn,close);tap(main,()=>finish(onBtn));
  let lastOut=0;const out=e=>{if(e.target!==box)return;e.preventDefault();e.stopPropagation();
   const now=Date.now();if(now-lastOut<700)return;lastOut=now;close()};
  box.addEventListener('pointerup',out);box.addEventListener('touchend',out,{passive:false});
  box.addEventListener('click',out);
  timer=setTimeout(close,12000);
  inner.append(x,h,p,row);row.append(main,closeBtn);box.append(inner);
  document.body.append(box);return box;
 };
 showUpd=function(v,note){
  try{if(Number(localStorage.getItem('sl_upd_dismissed'))>=v)return}catch(e){}
  const dismiss=()=>{try{localStorage.setItem('sl_upd_dismissed',String(v))}catch(e){}};
  slUpdBox('Ny version v'+v+' av Sista Ljuset',
   (note||'Spelet har fått nya saker och fixar.')+' Du har version v'+BUILD+'. Din hjälte sparas innan spelet laddas om. Rutan stänger sig själv om 12 sekunder.',
   'Uppdatera nu',()=>{
    dismiss();try{sessionStorage.setItem('mv_upd',String(v))}catch(e){}
    if(typeof hero!=='undefined'&&hero){try{dirty=1}catch(e){}
     Promise.resolve(save()).catch(()=>{}).then(()=>updReload(v))}
    else updReload(v);
   },dismiss);
 };
 showPatchNotes=function(h,v,note){
  try{if(Number(localStorage.getItem('sl_patch_seen'))>=v)return}catch(e){}
  const done=()=>{try{localStorage.setItem('sl_patch_seen',String(v));localStorage.setItem('mv_patch_seen',String(v))}catch(e){}};
  slUpdBox('Nyheter i Sista Ljuset v'+v,(note||'')+' Rutan stänger sig själv om 12 sekunder.','Fortsätt spela',done,done);
 };
}catch(e){}


/* v15 BLOCK-animation + knuff-animation + realistiskt zombieljud (Robin):
   - Tryck/håll BLOCK: karaktären hukar med armar/sköld upp i alla 18 vinklar,
     gnist/skak när klösning träffar blocken. Syns för andra via lk.slBlk.
   - Lyckad block mot grepp: knuff-animation, zombien stapplar bakåt med
     flaxande armar, damm, stun/andrum. För sen block = bett som förut.
   - Zombieljud: proceduralt WebAudio (inga filer): lågt stön/gurgel/andning/
     käkklick med formanter + distortion, positionsljud (pan/avstånd), varje
     zombie egen röst/timing. Fler zombies = fler röster i lager, mörkare kör,
     hjärtslag när många är nära. Tak mot klippning, SETG.sfx respekteras,
     startar först när AC finns (efter användartryck, iOS). */
let slBlockHitT=0,slKnockT0=0,slKnockDir=0;const slDust=[];
window.SLblockAnim=()=>({blocking:!!window.SLblocking&&window.SLblocking(),
 hitAge:Date.now()-slBlockHitT,knockAge:Date.now()-slKnockT0});
function slDrawBlockPose(q,x,y,f,tm,knockP){
 const fx=Math.cos(f),fy=Math.sin(f),sx=-fy,sy=fx;
 const lunge=knockP>0?Math.sin(Math.min(1,knockP)*Math.PI)*16:0;
 const bx=x+fx*(24+lunge),by=y-34+fy*10;
 q.save();
 /* armar upp mot skölden */
 q.strokeStyle='#e8b98a';q.lineWidth=7;q.lineCap='round';
 for(const s of[-1,1]){q.beginPath();q.moveTo(x+sx*13*s,y-42);
  q.lineTo(bx+sx*15*s,by+8);q.stroke()}
 /* sköld: välvd platta i ansiktsriktningen, vinkeln följer f (18 vinklar) */
 /* sköldplanet vinkelrätt mot ansiktsriktningen: bred framifrån/bakifrån,
    smal kant i profil — följer alla 18 vinklar utan surfbräda */
 const sw2=7+17*Math.abs(Math.sin(f));
 q.translate(bx,by);q.rotate(Math.cos(f)*.22);
 const grd=q.createLinearGradient(-sw2,-30,sw2,30);
 grd.addColorStop(0,'#aeb8c2');grd.addColorStop(.5,'#6e7884');grd.addColorStop(1,'#454e59');
 q.fillStyle=grd;q.strokeStyle='#2c333c';q.lineWidth=3;
 q.beginPath();q.moveTo(0,-31);q.quadraticCurveTo(sw2,-27,sw2,-4);
 q.quadraticCurveTo(sw2,20,0,31);q.quadraticCurveTo(-sw2,20,-sw2,-4);
 q.quadraticCurveTo(-sw2,-27,0,-31);q.closePath();
 q.fill();q.stroke();
 q.strokeStyle='rgba(255,233,168,.85)';q.lineWidth=2.5;
 q.beginPath();q.moveTo(0,-24);q.lineTo(0,24);q.stroke();
 q.fillStyle='#d8b45a';q.beginPath();q.arc(0,0,5,0,6.29);q.fill();
 q.restore();
 /* gnist/skak vid träff mot blocken */
 const age=Date.now()-slBlockHitT;
 if(age<260){const p=age/260;q.save();q.strokeStyle='rgba(255,220,120,'+(1-p)+')';
  q.lineWidth=3;q.lineCap='round';
  for(let i=0;i<7;i++){const a=f+(i-3)*.42,r1=18+p*22,r2=r1+12;
   q.beginPath();q.moveTo(bx+Math.cos(a)*r1,by+Math.sin(a)*r1*.8);
   q.lineTo(bx+Math.cos(a)*r2,by+Math.sin(a)*r2*.8);q.stroke()}
  q.restore()}
}
window.SLdrawBlockPose=slDrawBlockPose;
try{const _dh15=drawHero;drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 const mine=ref===P,knockAge=Date.now()-slKnockT0;
 const knockP=mine&&knockAge<520?knockAge/520:0;
 const blocking=!dead&&(mine?(window.SLblocking&&window.SLblocking()):(lk&&lk.slBlk));
 if(!blocking&&!knockP)return _dh15.apply(this,arguments);
 const a=[...arguments];
 if(blocking||knockP){a[1]=y+6;a[6]=0;
  /* v19 rotorsak: v18 ritade extra blockarmar ovanpå figurens egna
     armar. Nu poserar riggen figurens EGNA armar korsade framför
     ansiktet (lk.slBlk i drawHero2) — inga extra armar, ingen sköld. */
  a[4]=Object.assign({},lk||{},{slBlk:1});delete a[4].sh;delete a[4].pb}
 if(knockP){a[0]=x+Math.cos(slKnockDir)*Math.sin(knockP*Math.PI)*13;
  a[1]=y+Math.sin(slKnockDir)*Math.sin(knockP*Math.PI)*8}
 return _dh15.apply(this,a)}}catch(e){}
try{const _lk15=lkFull;lkFull=function(){const o=_lk15.apply(this,arguments);
 try{if(o){if(window.SLblocking&&window.SLblocking())o.slBlk=1;
  if(Date.now()-slKnockT0<600)o.slKnock=1}}catch(e){}return o}}catch(e){}
try{const _hp15=hurtP;hurtP=function(d,pvp,src,dot){
 const before=P?P.hp:0,r=_hp15.apply(this,arguments);
 try{if(!dot&&window.SLblocking&&window.SLblocking()&&P.hp<before){
  slBlockHitT=Date.now();try{slBlockThud()}catch(e){}}}catch(e){}
 return r}}catch(e){}
/* knuff: zombie stapplar bakåt, flaxar, damm, stun = andrum */
function slKnockZombie(m,ang){
 const now=Date.now();m.slKnock={t0:now,ang};
 m.db=m.db||{};m.db.stun={t:1.1,dps:0,tk:.5};
 for(let i=0;i<10;i++)slDust.push({x:m.x+(Math.random()-.5)*36,
  y:m.y+8+Math.random()*10,vx:Math.cos(ang)*(30+Math.random()*70),
  vy:-14-Math.random()*30,t0:now,life:520+Math.random()*380,r:5+Math.random()*9});
 if(slDust.length>60)slDust.splice(0,slDust.length-60);
}
window.SLknockZombie=slKnockZombie;
try{const _dm15=drawMob;drawMob=function(m,tm){
 const k=m&&m.slKnock,age=k?Date.now()-k.t0:1e9;
 if(!k||age>760){const r=_dm15.apply(this,arguments);
  try{const now=Date.now();for(let i=slDust.length-1;i>=0;i--){const d=slDust[i];
   const p=(now-d.t0)/d.life;if(p>=1){slDust.splice(i,1);continue}
   g.save();g.globalAlpha=.34*(1-p);g.fillStyle='#c9b18a';g.beginPath();
   g.arc(d.x+d.vx*p*.6,d.y+d.vy*p*.6,d.r*(1+p*1.6),0,6.29);g.fill();g.restore()}}catch(e){}
  return r}
 const p=age/760,tilt=Math.sin(Math.min(1,p*1.15)*Math.PI)*.5;
 const back=Math.sin(Math.min(1,p)*Math.PI)*26;
 g.save();g.translate(m.x+Math.cos(k.ang)*back,m.y+Math.sin(k.ang)*back*.7);
 g.rotate(tilt*(Math.cos(k.ang)>=0?1:-1));g.translate(-m.x,-m.y);
 const r=_dm15.apply(this,arguments);g.restore();
 /* flaxande armar + stjärnor */
 try{g.save();g.strokeStyle='#7a8a52';g.lineWidth=8;g.lineCap='round';
  const fl=Math.sin(age/55)*22;
  for(const s of[-1,1]){g.beginPath();
   g.moveTo(m.x+Math.cos(k.ang)*back,m.y-38);
   g.lineTo(m.x+Math.cos(k.ang)*back+s*34,m.y-58+fl*s);g.stroke()}
  g.fillStyle='#ffe38a';g.font='900 15px system-ui';g.textAlign='center';
  g.fillText('✦ ✦',m.x+Math.cos(k.ang)*back,m.y-86-Math.sin(p*Math.PI)*8);
  g.restore()}catch(e){}
 return r}}catch(e){}
/* --- realistiskt zombieljud, lager på lager --- */
const slZom={bus:null,comp:null,voices:0,near:0,gain:0,heart:0,heartT:0,
 made:0,lastTick:0};
window.SLzomAudio=slZom;
function slZomInit(){
 if(slZom.bus||typeof AC==='undefined'||!AC)return !!slZom.bus;
 try{if(typeof auInit==='function')auInit();
  slZom.comp=AC.createDynamicsCompressor();
  slZom.comp.threshold.value=-16;slZom.comp.ratio.value=12;
  slZom.comp.attack.value=.004;slZom.comp.release.value=.24;
  slZom.bus=AC.createGain();slZom.bus.gain.value=0;
  slZom.bus.connect(slZom.comp);
  slZom.comp.connect(typeof AUD!=='undefined'&&AUD.sfx?AUD.sfx:AC.destination);
  if(typeof AUD!=='undefined'&&AUD.rev){const rv=AC.createGain();
   rv.gain.value=.16;slZom.comp.connect(rv);rv.connect(AUD.rev)}
 }catch(e){slZom.bus=null}
 return !!slZom.bus;
}
function slZomVoice(m,dist,pan,dark){
 if(!slZomInit()||typeof SETG!=='undefined'&&!SETG.sfx)return 0;
 const t=AC.currentTime+.02,seed=m.slSeed||(m.slSeed=Math.random());
 const base=(38+seed*20)*(dark?.85:1),dur=2.3+Math.random()*1.7; /* v70 djupare guttural, längre stön */
 const vol=Math.max(.015,Math.min(.5,(1-dist/950)*.42));
 const out=AC.createGain();out.gain.value=0;
 let dest=out;
 if(AC.createStereoPanner){const pn=AC.createStereoPanner();
  pn.pan.value=Math.max(-.85,Math.min(.85,pan));out.connect(pn);dest=pn}
 dest.connect(slZom.bus);
 /* formantfilter: stönets mun/hals */
 const bp1=AC.createBiquadFilter();bp1.type='bandpass';
 bp1.frequency.setValueAtTime(185+seed*80,t);
 bp1.frequency.linearRampToValueAtTime(135+seed*55,t+dur);bp1.Q.value=3.2;
 const bp2=AC.createBiquadFilter();bp2.type='bandpass';
 bp2.frequency.setValueAtTime(430+seed*170,t);
 bp2.frequency.linearRampToValueAtTime(285+seed*110,t+dur);bp2.Q.value=4.2;
 const lp=AC.createBiquadFilter();lp.type='lowpass';
 lp.frequency.value=dark?430:560; /* v70 ingen ljus synthton */
 const shaper=AC.createWaveShaper();
 const curve=new Float32Array(256);
 for(let i=0;i<256;i++){const v=i/128-1;curve[i]=Math.tanh(v*4.2)}
 shaper.curve=curve;
 bp1.connect(shaper);bp2.connect(shaper);shaper.connect(lp);lp.connect(out);
 /* röst: två detunade sågtänder med pitchfall + vibrato/gurgel-AM */
 for(const det of[-7,5]){
  const o=AC.createOscillator();o.type='sawtooth';o.detune.value=det;
  o.frequency.setValueAtTime(base*(1.25+Math.random()*.12),t);
  o.frequency.exponentialRampToValueAtTime(base*.88,t+dur*.45);
  o.frequency.exponentialRampToValueAtTime(base*.66,t+dur*.85);
  o.frequency.linearRampToValueAtTime(base*.6,t+dur);
  const og=AC.createGain();og.gain.value=.5;
  const am=AC.createOscillator();am.type='square';am.frequency.value=11+seed*7; /* v70 våt gurgling-AM */
  const amg=AC.createGain();amg.gain.value=.42;
  am.connect(amg);amg.connect(og.gain);
  o.connect(og);og.connect(bp1);og.connect(bp2);
  o.start(t);o.stop(t+dur+.08);am.start(t);am.stop(t+dur+.08)}
 /* andning: filtrerat brus som sväller */
 try{const src=AC.createBufferSource();
  src.buffer=(typeof AUD!=='undefined'&&AUD.nz)?AUD.nz:(()=>{const b=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);
   const d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b})();
  src.loop=true;const nf=AC.createBiquadFilter();nf.type='bandpass';
  nf.frequency.setValueAtTime(340,t);
  nf.frequency.linearRampToValueAtTime(190,t+dur);nf.Q.value=1.4;
  const ng=AC.createGain();ng.gain.setValueAtTime(0,t);
  ng.gain.linearRampToValueAtTime(.62,t+dur*.4); /* v70 hes andning tydligare */
  ng.gain.linearRampToValueAtTime(0,t+dur);
  src.connect(nf);nf.connect(ng);ng.connect(out);
  src.start(t,Math.random());src.stop(t+dur+.05)}catch(e){}
 /* käkklick: korta torra knäpp */
 const clicks=2+Math.floor(Math.random()*3);
 for(let i=0;i<clicks;i++){try{const ct=t+.18+Math.random()*(dur-.4);
  const co=AC.createOscillator();co.type='square';
  co.frequency.setValueAtTime(650+Math.random()*350,ct); /* v70 dovt käkklick */
  co.frequency.exponentialRampToValueAtTime(240,ct+.035);
  const cg=AC.createGain();cg.gain.setValueAtTime(.10,ct);
  cg.gain.exponentialRampToValueAtTime(.001,ct+.045);
  const cf=AC.createBiquadFilter();cf.type='bandpass';
  cf.frequency.value=820;cf.Q.value=2.4;
  co.connect(cf);cf.connect(cg);cg.connect(out);
  co.start(ct);co.stop(ct+.06)}catch(e){}}
 out.gain.setValueAtTime(0,t);
 out.gain.linearRampToValueAtTime(vol,t+dur*.28);
 out.gain.setValueAtTime(vol,t+dur*.62);
 out.gain.exponentialRampToValueAtTime(.001,t+dur);
 slZom.voices++;slZom.made++;
 setTimeout(()=>{slZom.voices=Math.max(0,slZom.voices-1)},dur*1000+120);
 return 1;
}
window.SLzomVoice=slZomVoice;
function slHeart(vol,pan){
 if(!slZomInit())return;const t=AC.currentTime+.01;
 for(const [dt,v] of[[0,1],[.17,.62]]){
  const o=AC.createOscillator();o.type='sine';
  o.frequency.setValueAtTime(58,t+dt);
  o.frequency.exponentialRampToValueAtTime(38,t+dt+.16);
  const gn=AC.createGain();gn.gain.setValueAtTime(0,t+dt);
  gn.gain.linearRampToValueAtTime(vol*v,t+dt+.018);
  gn.gain.exponentialRampToValueAtTime(.001,t+dt+.19);
  o.connect(gn);gn.connect(slZom.bus);o.start(t+dt);o.stop(t+dt+.24)}
}
setInterval(()=>{
 try{
  const playing=typeof hero!=='undefined'&&hero&&typeof P!=='undefined'&&P&&
   P.dead<=0&&document.body.classList.contains('playing')&&
   typeof mobs!=='undefined'&&typeof AC!=='undefined'&&AC&&
   (typeof SETG==='undefined'||SETG.sfx);
  if(!playing){slZom.near=0;slZom.heart=0;
   if(slZom.bus)slZom.bus.gain.setTargetAtTime(0,AC.currentTime,.2);
   slZom.gain=0;return}
  if(AC.state==='suspended')return; /* väntar på användartryck (iOS) */
  if(!slZomInit())return;
  const near=mobs.filter(m=>!m.dead&&m.t<=1)
   .map(m=>({m,d:Math.hypot(m.x-P.x,m.y-P.y)}))
   .filter(o=>o.d<950).sort((a,b)=>a.d-b.d);
  slZom.near=near.length;
  const close=near.filter(o=>o.d<300).length;
  const dark=near.length>=5;
  /* mastervolym: fler+närmare = högre, med tak mot klippning */
  const target=near.length?Math.min(.92,.24+Math.min(.5,near.length*.055)+
   Math.max(0,(420-near[0].d))/900):0;
  slZom.gain=target;
  slZom.bus.gain.setTargetAtTime(target,AC.currentTime,.35);
  /* röster: varje zombie egen timing, fler zombies = tätare kör (tak 8) */
  const cap=Math.min(8,near.length),now=Date.now();
  for(const o of near.slice(0,14)){
   if(slZom.voices>=cap)break;
   if(!o.m.slNextGroan)o.m.slNextGroan=now+Math.random()*2600;
   if(now>=o.m.slNextGroan){
    const pan=Math.max(-.85,Math.min(.85,(o.m.x-P.x)/520));
    if(slZomVoice(o.m,o.d,pan,dark))
     o.m.slNextGroan=now+(near.length>=8?900:near.length>=4?1500:2400)+
      Math.random()*2600;
   }
  }
  /* hjärtslag när många nära/omringad */
  slZom.heart=close>=3||near.length>=8?1:0;
  if(slZom.heart&&now>=slZom.heartT){
   const rate=close>=6?.55:close>=4?.72:.92;
   slZom.heartT=now+rate*1000;
   slHeart(Math.min(.5,.2+close*.045),0);
  }
 }catch(e){}
},240);


/* v15 vapen som riktiga items (Robin: baseballträ ska vara ett item att equipa):
   alla vapen plockas upp som item i väskan (ikon/namn/skick), equip/av-equip
   med tydlig knapp i väskan, syns i handen i 18 vinklar + för andra via
   lk.slWep, attackknappen visar vapnets ikon + skick-%, ingen separat pill. */
const SLW_BASE={kniv:'Dolk',kofot:'Klubba',tra:'Klubba',hammare:'Klubba',
 yxa:'Yxa',machete:'Dolk',bage:'Båge',armborst:'Båge',pistol:'Stav',
 hagel:'Stav',gevar:'Stav'};
if(!Array.isArray(SL2.weapons))SL2.weapons=[];
function slWepItem(k,dur){
 const w=SLWEAPONS[k];if(!w||k==='hander')return null;
 /* v17: riktigt Mörkervalv-item — b är basformen figuren/ikonen ritar
    (Klubba/Yxa/Dolk/Svärd/Båge/Stav), s är utrustningsplatsen. Förut var
    b='Hammare' o.s.v. som motorn inte känner igen, plus ett extra
    handritat lager ovanpå = två vapen synliga samtidigt. */
 return{id:'slw'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),
  n:w.n,b:SLW_BASE[k]||'Klubba',s:'vapen',r:0,lv:1,v:10,slW:k,
  dur:dur==null?100:dur,dmg:0,def:0,hp:0,mp:0,res:0,crit:0,block:0,hit:0,dodge:0};
}
function slWepSync(){
 try{
  if(typeof hero==='undefined'||!hero||!hero.eq)return;
  hero.bag=hero.bag||[];
  /* v17 migrering: normalisera alla vapen-items till Mörkervalvs
     basform/plats, rensa dubbletter (samma id i väska + equipat),
     flytta gammalt Mörkervalv-vapen/transmog/dolk2 till väskan så
     exakt ETT vapen är equipat och synligt. Inget tappas. */
  const norm=it=>{if(it&&it.slW&&SLWEAPONS[it.slW]){
   it.b=SLW_BASE[it.slW]||'Klubba';it.s='vapen';it.n=SLWEAPONS[it.slW].n;
   if(it.dur==null)it.dur=100}return it};
  hero.bag.forEach(norm);norm(hero.eq.vapen);
  if(hero.tm){delete hero.tm.vapen;delete hero.tm.dolk2}
  if(hero.eq.dolk2){if(!hero.bag.some(x=>x.id===hero.eq.dolk2.id))
    hero.bag.push(hero.eq.dolk2);hero.eq.dolk2=null}
  if(hero.eq.vapen&&!hero.eq.vapen.slW){
   if(!hero.bag.some(x=>x.id===hero.eq.vapen.id))hero.bag.push(hero.eq.vapen);
   hero.eq.vapen=null}
  if(hero.eq.vapen)hero.bag=hero.bag.filter(x=>x.id!==hero.eq.vapen.id);
  const seen=new Set();hero.bag=hero.bag.filter(x=>{
   if(x&&x.slW){if(seen.has(x.id))return false;seen.add(x.id)}return true});
  /* äldre sparning: vapen bara i SL2.weapon (före item-systemet) */
  if(!hero.eq.vapen&&SL2.weapon&&SL2.weapon.k&&SL2.weapon.k!=='hander'
   &&SLWEAPONS[SL2.weapon.k]){
   const rec=(SL2.weapons||[]).find(w=>w.id===SL2.eqW&&w.k===SL2.weapon.k);
   const inBag=hero.bag.find(x=>x.slW===SL2.weapon.k
    &&(!rec||x.id===rec.id));
   if(inBag){hero.bag=hero.bag.filter(x=>x!==inBag);hero.eq.vapen=inBag}
   else{const it=slWepItem(SL2.weapon.k,SL2.weapon.dur);
    if(rec)it.id=rec.id;hero.eq.vapen=it}}
  const items=[];
  for(const it of[...hero.bag,hero.eq.vapen].filter(Boolean))
   if(it.slW&&SLWEAPONS[it.slW])items.push(it);
  for(const it of items)if(!SL2.weapons.some(w=>w.id===it.id))
   SL2.weapons.push({id:it.id,k:it.slW,dur:it.dur==null?100:it.dur});
  SL2.weapons=SL2.weapons.filter(w=>items.some(it=>it.id===w.id));
  const eq=hero.eq.vapen&&hero.eq.vapen.slW?hero.eq.vapen:null;
  if(eq){SL2.eqW=eq.id;SL2.weapon={k:eq.slW,dur:eq.dur==null?100:eq.dur}}
  else{SL2.eqW=null;SL2.weapon={k:'hander',dur:100}}
 }catch(e){}
}
window.SLWepSync=slWepSync;
function slEquipWeapon(id){
 try{
  slWepSync();
  const it=[...(hero.bag||[]),hero.eq&&hero.eq.vapen].filter(Boolean)
   .find(x=>x.id===id&&x.slW);
  if(!it)return false;
  const worn=hero.eq.vapen&&hero.eq.vapen.id===id;
  if(worn){ /* av-equipa */
   hero.eq.vapen=null;if(!hero.bag.some(x=>x.id===id))hero.bag.push(it);
   SL2.eqW=null;SL2.weapon={k:'hander',dur:100};
   msg(it.n+' av-equipad — attackknappen knuffar/slår.');
  }else{
   const old=hero.eq.vapen;
   hero.bag=(hero.bag||[]).filter(x=>x.id!==id);
   if(old&&!hero.bag.some(x=>x.id===old.id))hero.bag.push(old);
   hero.eq.vapen=it;SL2.eqW=id;
   SL2.weapon={k:it.slW,dur:it.dur==null?100:it.dur};
   if(!SL2.weapons.some(w=>w.id===id))
    SL2.weapons.push({id,k:it.slW,dur:SL2.weapon.dur});
   msg(it.n+' equipad · skick '+Math.round(SL2.weapon.dur)+'% — attackknappen använder den.');
   try{snd('ready')}catch(e){}
  }
  try{recalc();LK=look();LKF=lkFull()}catch(e){}
  dirty=1;try{save()}catch(e){}saveSL();drawHUD();
  if(typeof pnlK!=='undefined'&&pnlK==='inv')renderPnl();
  return true;
 }catch(e){return false}
}
window.SLEquipWeapon=slEquipWeapon;window.slWepItem=slWepItem;
window.slWepSync=slWepSync;window.slItemSync=slItemSync;
function slPickupWeapon(k){
 const it=slWepItem(k,100);if(!it)return false;
 if(typeof hero!=='undefined'&&hero&&hero.bag&&hero.bag.length>=(typeof BAG!=='undefined'?BAG:20)){
  msg('Väskan är full — '+it.n+' ligger kvar.');return false}
 if(typeof hero!=='undefined'&&hero&&hero.bag)hero.bag.push(it);
 SL2.weapons.push({id:it.id,k,dur:100});
 msg(SLWEAPONS[k].icon+' '+it.n+' i väskan · skick 100% — öppna väskan (I) och tryck Equip för att hålla den i handen.');
 dirty=1;try{save()}catch(e){}saveSL();drawHUD();return true;
}
window.SLPickupWeapon=slPickupWeapon;
/* v17: väskikonen är Mörkervalvs itemikon för basformen — samma
   form som i handen och på attackknappen. Ingen emoji-override. */
/* tydlig Equip/Av-equip-knapp i vapnets detaljvy i väskan */
try{const _iab=itemActBtns;itemActBtns=function(it,worn){
 if(it&&it.slW){
  const eq=hero.eq.vapen&&hero.eq.vapen.id===it.id;
  return[Bt(eq?'Av-equipa '+it.n:'Equip '+it.n+' i handen',
   ()=>slEquipWeapon(it.id),'gold')]}
 return _iab.apply(this,arguments)}}catch(e){}
try{const _et=equipToggle;equipToggle=function(it){
 if(it&&it.slW)return slEquipWeapon(it.id);
 return _et.apply(this,arguments)}}catch(e){}
/* vapensektion överst i väskan: ikon/namn/skick + Equip-knapp */
try{const _rp=renderPnl;renderPnl=function(){
 const r=_rp.apply(this,arguments);
 try{
  if(typeof pnlK==='undefined'||pnlK!=='inv'||typeof hero==='undefined'||!hero)return r;
  slWepSync();
  const items=[...(hero.bag||[]),hero.eq&&hero.eq.vapen].filter(Boolean)
   .filter(it=>it.slW);
  if(!items.length)return r;
  const box=document.createElement('div');box.id='slWepBag';
  box.style.cssText='margin:6px 0;padding:8px 10px;border:1px solid rgba(255,210,120,.45);border-radius:12px;background:rgba(20,14,8,.55);max-height:190px;overflow:auto;flex:none';
  const h=document.createElement('h3');h.textContent='Vapen i väskan';
  h.style.cssText='margin:0 0 8px';box.append(h);
  for(const it of items){
   const eq=hero.eq.vapen&&hero.eq.vapen.id===it.id;
   const row=document.createElement('div');
   row.style.cssText='display:flex;align-items:center;gap:10px;padding:6px 0';
   const ic=itemIconEl(it,44);
   const tx=document.createElement('div');tx.style.flex='1';
   tx.innerHTML='<b>'+it.n+'</b>'+(eq?' · <span style="color:#7ad06a">equipad i handen</span>':'')
    +'<br><small>Skick '+Math.round(it.dur==null?100:it.dur)+'% · '
    +SLWEAPONS[it.slW].d+'</small>';
   const btn=document.createElement('button');btn.type='button';
   btn.textContent=eq?'Av-equipa':'Equip';
   btn.style.cssText='min-height:48px;padding:0 18px;border:0;border-radius:10px;font-weight:800;font-size:15px;cursor:pointer;background:'
    +(eq?'rgba(255,255,255,.14);color:#ffe9c4':'linear-gradient(#e8b34a,#b97f22);color:#241505');
   btn.onclick=e=>{e.stopPropagation();slEquipWeapon(it.id)};
   row.append(ic,tx,btn);box.append(row);
  }
  const col=pnlB.querySelector('.bagR');
  if(col){const srch=col.querySelector('input');
   if(srch)srch.before(box);else col.append(box)}
  else pnlB.append(box);
 }catch(e){}
 return r}}catch(e){}
/* v17: vapnet ritas av Mörkervalvs figur själv (drawHero2/h2weapon)
   från utrustningsplatsen hero.eq.vapen i 18 vinklar — inget extra
   handlager. look() ger basformen, nw=1 när obeväpnad (annars ritar
   motorn klassens standardvapen vid höften). Skjutvapen får egen
   kodritad form via lk.slGun i stället för trollstav. */
function slGunDraw(q,k){
 const L=k==='pistol'?17:k==='hagel'?34:40;
 q.lineCap='round';q.strokeStyle='#140b06';q.lineWidth=6.4;
 q.beginPath();q.moveTo(-3,0);q.lineTo(L,0);q.stroke();
 q.strokeStyle='#3a4048';q.lineWidth=4.2;
 q.beginPath();q.moveTo(-3,0);q.lineTo(L,0);q.stroke();
 q.strokeStyle='#6a7684';q.lineWidth=1.6;
 q.beginPath();q.moveTo(0,-1.4);q.lineTo(L-2,-1.4);q.stroke();
 if(k!=='pistol'){q.strokeStyle='#6a4526';q.lineWidth=5;
  q.beginPath();q.moveTo(4,1);q.lineTo(14,1);q.stroke();
  q.strokeStyle='#140b06';q.lineWidth=5;
  q.beginPath();q.moveTo(-3,0);q.lineTo(-9,6);q.stroke();
  q.strokeStyle='#5a3a22';q.lineWidth=3.4;
  q.beginPath();q.moveTo(-3,0);q.lineTo(-9,6);q.stroke()}
 else{q.strokeStyle='#140b06';q.lineWidth=5.4;
  q.beginPath();q.moveTo(1,1);q.lineTo(-2,9);q.stroke();
  q.strokeStyle='#4a3421';q.lineWidth=3.6;
  q.beginPath();q.moveTo(1,1);q.lineTo(-2,9);q.stroke()}
 q.fillStyle='#22262c';q.fillRect(L-3,-3.4,3,2.4);
}
window.SLgunDraw=slGunDraw;
try{const _h2w=h2weapon;h2weapon=function(wb,wr,lk,tm,c,W,bowDraw){
 if(lk&&lk.slGun&&SLWEAPONS[lk.slGun]){slGunDraw(g,lk.slGun);return}
 return _h2w.apply(this,arguments)}}catch(e){}
try{const _look17=look;look=function(){
 const o=_look17.apply(this,arguments);
 try{
  const eq=typeof hero!=='undefined'&&hero&&hero.eq&&hero.eq.vapen;
  delete o.d2;delete o.d2v;delete o.d2f;
  if(eq&&eq.slW&&SLWEAPONS[eq.slW]){
   o.w=SLW_BASE[eq.slW]||'Klubba';o.wr=0;delete o.wv;delete o.wf;
   delete o.nw;o.slWep=eq.slW;
   if(['pistol','hagel','gevar'].includes(eq.slW))o.slGun=eq.slW;
   else delete o.slGun;
  }else{delete o.w;delete o.wr;delete o.wv;delete o.wf;
   delete o.slWep;delete o.slGun;o.nw=1}
 }catch(e){}
 return o}}catch(e){}
try{const _lk17=lkFull;lkFull=function(){
 const o=_lk17.apply(this,arguments);
 try{
  const eq=typeof hero!=='undefined'&&hero&&hero.eq&&hero.eq.vapen;
  delete o.d2;delete o.d2v;delete o.d2f;
  if(eq&&eq.slW&&SLWEAPONS[eq.slW]){
   o.w=SLW_BASE[eq.slW]||'Klubba';o.wr=0;delete o.wv;delete o.wf;
   delete o.nw;o.slWep=eq.slW;
   if(['pistol','hagel','gevar'].includes(eq.slW))o.slGun=eq.slW;
   else delete o.slGun;
  }else{delete o.w;delete o.wr;delete o.wv;delete o.wf;
   delete o.slWep;delete o.slGun;o.nw=1}
 }catch(e){}
 return o}}catch(e){}
try{const _fl17=fixLook;fixLook=function(l){
 const o=_fl17.apply(this,arguments);
 try{if(l){
  if(l.nw){o.nw=1;delete o.w;delete o.wr;delete o.wv;delete o.wf}
  if(l.slWep&&SLWEAPONS[l.slWep]){o.slWep=l.slWep;
   o.w=SLW_BASE[l.slWep]||'Klubba';o.wr=0;delete o.nw;
   if(['pistol','hagel','gevar'].includes(l.slWep))o.slGun=l.slWep}
 }}catch(e){}
 return o}}catch(e){}
setInterval(()=>{try{slWepSync()}catch(e){}},1500);


/* equipat vapen = ikon på själva attackknappen, liten skick-% under.
   Ingen separat vapen-pill/text i HUD. Obeväpnad = vanlig attackikon. */
function slAtkBtnSync(){
 try{
  const b=document.querySelector('#bAtk');if(!b)return;
  const k=SL2.weapon.k,w=SLWEAPONS[k];
  if(k!=='hander'&&(b.classList.contains('iact')
   ||b.classList.contains('ikick')))return;
  if(!w||k==='hander'){if(b.dataset.slWep||b.querySelector('canvas,.al')){
    delete b.dataset.slWep;
    try{b.innerHTML=atkSVG;b.setAttribute('aria-label','Attack');
     b.title='Attack'}catch(e){try{updAtkBtn()}catch(_){}}}return}
  const sig=k+'|'+Math.round(SL2.weapon.dur)
   +(w.ammo==='arrows'?'|'+((SL2.arrows||0)+(SL2.arrowsWood||0))+'|'+(SL2.arrowsWood||0):w.ammo==='ammo'?'|'+SL2.ammo:'');
  if(b.dataset.slWep===sig&&b.querySelector('canvas'))return;
  b.dataset.slWep=sig;
  const eqIt=hero&&hero.eq&&hero.eq.vapen;
  const icEl=eqIt&&eqIt.slW===k?itemIconEl(eqIt,66)
   :Object.assign(document.createElement('span'),
    {className:'ai',textContent:w.icon});
  icEl.style.cssText='width:66px;height:66px;pointer-events:none';
  b.replaceChildren(icEl,
   Object.assign(document.createElement('span'),
    {className:'al',textContent:Math.round(SL2.weapon.dur)+'%'
     +(w.ammo==='arrows'?' · '+((SL2.arrows||0)+(SL2.arrowsWood||0))+' pilar'
      :w.ammo==='ammo'?' · '+SL2.ammo+' ammo':'')}));
  b.setAttribute('aria-label','Attack med '+w.n);
  b.title=w.n+' · skick '+Math.round(SL2.weapon.dur)+'%';
 }catch(e){}
}
window.SLAtkBtnSync=slAtkBtnSync;
try{const _uab=updAtkBtn;updAtkBtn=function(){
 const r=_uab.apply(this,arguments);
 try{const b=document.querySelector('#bAtk');
  if(b&&!b.classList.contains('iact')&&!b.classList.contains('ikick'))
   delete b.dataset.slWep}catch(e){}
 slAtkBtnSync();return r}}catch(e){}
setInterval(()=>{try{slWepSync()}catch(e){}slAtkBtnSync()},400);


/* väskcellen visar vapnets namn + skick, inte basformen */
try{const _cell=cell;cell=function(it,label,onSel,off){
 const b=_cell.apply(this,arguments);
 try{if(it&&it.slW){
  const base=b.querySelector('.cellBase');
  if(base)base.textContent=it.n;
  const st=b.querySelector('.cellStat');
  if(st)st.textContent='Skick '+Math.round(it.dur==null?100:it.dur)+'%';
  b.setAttribute('aria-label',it.n+' · skick '
   +Math.round(it.dur==null?100:it.dur)+'%');
 }}catch(e){}
 return b}}catch(e){}
try{const _icb=itemCardBody;itemCardBody=function(it){
 const d=_icb.apply(this,arguments);
 try{if(it&&it.slW){
  d.querySelectorAll('p').forEach(el2=>{
   if(el2.textContent.includes('kan inte bära'))el2.remove()});
  const p2=document.createElement('p');
  p2.textContent='Skick '+Math.round(it.dur==null?100:it.dur)+'% · '
   +SLWEAPONS[it.slW].d+'. Equip den så syns den i handen och på attackknappen.';
  d.append(p2);
 }}catch(e){}
 return d}}catch(e){}


/* v15 träff/död (Robin): ingen knockback-teleport. Träff = ryck i 18 vinklar,
   armar flaxar, mjuk stappling med friktion, mörkt blodstänk + fläck som
   bleknar, träffljud per vapentyp + skadat stön. Död = faller åt slagets
   håll, ligger kvar med växande blodpöl, sista gurgel, bleknar. */
const slBlood=[],slStains=[],slCorpses=[];
window.SLhitAudio={hits:0,deaths:0,last:''};
function slStagger(m,ang,power){
 if(!m||m.dead)return;
 m.slStag={vx:Math.cos(ang)*power,vy:Math.sin(ang)*power};
}
window.SLStagger=slStagger;
let slStagT=performance.now();
(function slStagLoop(){
 requestAnimationFrame(slStagLoop);
 const now=performance.now(),dt=Math.min(.05,(now-slStagT)/1000);slStagT=now;
 try{
  if(typeof mobs==='undefined')return;
  for(const m of mobs){
   if(!m.slStag||m.dead)continue;
   const s=m.slStag,nx=m.x+s.vx*dt,ny=m.y+s.vy*dt;
   try{if(!blocked(nx,ny,m.r||14)){m.x=nx;m.y=ny}
    else if(!blocked(nx,m.y,m.r||14))m.x=nx;
    else if(!blocked(m.x,ny,m.r||14))m.y=ny;
    else{s.vx*=.4;s.vy*=.4}}
   catch(e){m.x=nx;m.y=ny}
   const f=Math.exp(-5.5*dt);s.vx*=f;s.vy*=f;
   if(Math.hypot(s.vx,s.vy)<9)m.slStag=null;
  }
  for(let i=slBlood.length-1;i>=0;i--){const b=slBlood[i];
   b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=520*dt;b.t-=dt;
   if(b.t<=0||b.y>b.gy){slStains.push({x:b.x,y:b.gy,r:2+Math.random()*4,
    t0:Date.now(),life:9000});slBlood.splice(i,1)}}
  while(slStains.length>90)slStains.shift();
  for(let i=slStains.length-1;i>=0;i--)
   if(Date.now()-slStains[i].t0>slStains[i].life)slStains.splice(i,1);
  for(let i=slCorpses.length-1;i>=0;i--)
   if(Date.now()-slCorpses[i].t0>16500)slCorpses.splice(i,1);
 }catch(e){}
})();
function slBloodSpray(m,ang,n,big){
 for(let i=0;i<n;i++){
  const a=ang+(Math.random()-.5)*1.5,sp=(big?150:95)*(0.4+Math.random());
  slBlood.push({x:m.x,y:m.y-30,vx:Math.cos(a)*sp,vy:-40-Math.random()*110,
   gy:m.y+4+Math.random()*8,t:.7});
 }
 while(slBlood.length>160)slBlood.shift();
}
function slHitSound(kind,m,death){
 try{
  if(typeof SETG!=='undefined'&&!SETG.sfx)return;
  if(typeof auInit==='function')auInit();
  if(typeof AC==='undefined'||!AC||AC.state!=='running')return;
  const t=AC.currentTime;
  const dist=Math.hypot(m.x-P.x,m.y-P.y);
  const vol=Math.max(.06,Math.min(.8,1-dist/750));
  const out=AC.createGain();out.gain.value=vol;
  let dest=(typeof AUD!=='undefined'&&AUD.sfx)?AUD.sfx:AC.destination;
  if(AC.createStereoPanner){const pan=AC.createStereoPanner();
   pan.pan.value=Math.max(-.85,Math.min(.85,(m.x-P.x)/420));
   out.connect(pan);pan.connect(dest)}else out.connect(dest);
  /* träffljud per vapentyp */
  const sharp=['kniv','machete'].includes(kind);
  const heavy=['yxa','hammare','hagel','gevar','jeep'].includes(kind);
  const shot=['pistol','hagel','gevar','bage','armborst'].includes(kind);
  if(typeof AUD!=='undefined'&&AUD.nz){
   const src=AC.createBufferSource();src.buffer=AUD.nz;
   const bp=AC.createBiquadFilter();bp.type='bandpass';bp.Q.value=1.1;
   bp.frequency.setValueAtTime(sharp?2600:shot?1500:heavy?420:650,t);
   bp.frequency.exponentialRampToValueAtTime(sharp?900:180,t+(sharp?.12:.2));
   const ng=AC.createGain();
   ng.gain.setValueAtTime(sharp?.5:heavy?.95:.7,t);
   ng.gain.exponentialRampToValueAtTime(.001,t+(sharp?.14:heavy?.3:.22));
   src.connect(bp);bp.connect(ng);ng.connect(out);
   src.start(t,Math.random()*.4);src.stop(t+.35);
  }
  const th=AC.createOscillator();th.type='sine';
  th.frequency.setValueAtTime(heavy?95:130,t);
  th.frequency.exponentialRampToValueAtTime(48,t+.18);
  const tg=AC.createGain();tg.gain.setValueAtTime(heavy?.8:.5,t);
  tg.gain.exponentialRampToValueAtTime(.001,t+.22);
  th.connect(tg);tg.connect(out);th.start(t);th.stop(t+.25);
  /* zombiens skadade/arga stön — skilt från idle: pitch upp, sedan gurgel ner */
  const dur=death?1.5:.75,seed=(m.slSeed||Math.random());
  const o=AC.createOscillator();o.type='sawtooth';
  const base=(death?62:88)+seed*26;
  o.frequency.setValueAtTime(base*1.5,t+.02);
  o.frequency.exponentialRampToValueAtTime(base*1.9,t+.13);
  o.frequency.exponentialRampToValueAtTime(base*.62,t+dur);
  const o2=AC.createOscillator();o2.type='square';
  o2.frequency.setValueAtTime(base*2.02,t+.02);
  o2.frequency.exponentialRampToValueAtTime(base*.8,t+dur);
  const fm=AC.createBiquadFilter();fm.type='bandpass';fm.Q.value=5;
  fm.frequency.setValueAtTime(death?380:720,t);
  fm.frequency.exponentialRampToValueAtTime(death?180:300,t+dur);
  const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=950;
  const vg=AC.createGain();vg.gain.setValueAtTime(0,t);
  vg.gain.linearRampToValueAtTime(death?.5:.42,t+.07);
  vg.gain.setValueAtTime(death?.5:.42,t+dur*.45);
  vg.gain.exponentialRampToValueAtTime(.001,t+dur);
  const am=AC.createOscillator();am.frequency.value=death?7:13;
  const amg=AC.createGain();amg.gain.value=.18;
  am.connect(amg);amg.connect(vg.gain);
  const g2=AC.createGain();g2.gain.value=.35;
  o.connect(fm);o2.connect(g2);g2.connect(fm);
  fm.connect(lp);lp.connect(vg);vg.connect(out);
  o.start(t+.02);o2.start(t+.02);am.start(t);
  o.stop(t+dur+.05);o2.stop(t+dur+.05);am.stop(t+dur+.05);
  window.SLhitAudio.hits++;if(death)window.SLhitAudio.deaths++;
  window.SLhitAudio.last=(death?'död:':'träff:')+kind;
 }catch(e){}
}
window.SLHitSound=slHitSound;
function slHitReact(m,kind,ang,death){
 m.slHitT=Date.now();m.slHitAng=ang;m.slHitKind=kind;
 slBloodSpray(m,ang,death?22:11,death);
 slHitSound(kind,m,death);
}
try{const _hm=hitMob;hitMob=function(m,d,o){
 const hp0=m?m.hp:0,wasDead=m?m.dead:1;
 const r=_hm.apply(this,arguments);
 try{
  if(m&&m.t<=1&&!wasDead&&(m.hp<hp0||m.dead)){
   const kind=window._slHitKind||SL2.weapon.k;
   const ang=Math.atan2(m.y-P.y,m.x-P.x);
   slHitReact(m,kind,ang,!!m.dead);
  }
 }catch(e){}
 return r}}catch(e){}
try{const _kill=kill;kill=function(m){
 const was=m&&m.dead,x=m&&m.x,y=m&&m.y,t=m&&m.t;
 const r=_kill.apply(this,arguments);
 try{
  if(m&&!was&&t<=1){
   const ang=Math.atan2(y-P.y,x-P.x);
   slCorpses.push({x,y,ang,f:Math.atan2(P.y-y,P.x-x),t0:Date.now(),
    seed:Math.random()});
   while(slCorpses.length>24)slCorpses.shift();
  }
 }catch(e){}
 return r}}catch(e){}
/* träffryck + flaxande armar ovanpå zombien, alla vinklar */
try{const _dm=drawMob;drawMob=function(m,tm){
 const age=m&&m.slHitT?Date.now()-m.slHitT:1e9;
 if(!m||m.t>1||age>420)return _dm.apply(this,arguments);
 const k=Math.sin(age/420*Math.PI);
 g.save();
 g.translate(m.x,m.y);
 g.rotate(Math.cos(m.slHitAng)*.22*k);
 g.translate(Math.cos(m.slHitAng)*7*k,-3*k);
 g.translate(-m.x,-m.y);
 const r=_dm.apply(this,arguments);
 /* flaxande armar */
 g.strokeStyle='rgba(58,72,44,.95)';g.lineCap='round';g.lineWidth=5;
 for(const sd of[-1,1]){
  const fl=Math.sin(age/38+sd*2)*16*k;
  g.beginPath();g.moveTo(m.x+sd*9,m.y-32);
  g.lineTo(m.x+sd*24+Math.cos(m.slHitAng)*10*k,m.y-44+fl);g.stroke();
 }
 g.restore();return r}}catch(e){}
/* blod på marken, blodstänk och fallna zombies */
try{const _dmi=drawMobIcons;drawMobIcons=function(){
 const r=_dmi.apply(this,arguments);
 try{
  const now=Date.now();
  for(const s of []){ /* v29: markblod under figurer */
   const a=Math.max(0,.5*(1-(now-s.t0)/s.life));
   g.fillStyle='rgba(74,8,12,'+a+')';
   g.beginPath();g.ellipse(s.x,s.y,s.r*1.7,s.r*.7,0,0,7);g.fill();
  }
  for(const c of []){ /* v29: lik/pöl under figurer */
   const age=(now-c.t0)/1000;
   const fall=Math.min(1,age/.65),fe=1-Math.pow(1-fall,3);
   const fade=age>5?Math.max(0,1-(age-5)/1.5):1;
   g.save();g.globalAlpha=fade;
   /* blodpöl växer lite */
   const pr=6+Math.min(12,age*3.4);
   g.fillStyle='rgba(64,6,10,.55)';
   g.beginPath();g.ellipse(c.x+Math.cos(c.ang)*16,c.y+6,pr,pr*.42,c.ang,0,7);g.fill();
   /* kroppen ramlar åt slagets håll och ligger kvar */
   g.translate(c.x,c.y);
   g.rotate(c.ang+Math.PI/2);
   g.scale(1,1-.72*fe);
   g.translate(0,-6*fe);
   const tw=age<1.4?Math.sin(age*22)*2.2*(1-age/1.4):0;
   g.fillStyle='#3d4a2b';
   g.beginPath();g.ellipse(tw,-24,12,20,0,0,7);g.fill();
   g.fillStyle='#4a5a36';
   g.beginPath();g.arc(tw,-50,8.5,0,7);g.fill();
   g.strokeStyle='#3d4a2b';g.lineCap='round';g.lineWidth=6;
   for(const sd of[-1,1]){
    const fl=age<.8?Math.sin(age*26+sd*2)*14*(1-age/.8):sd*4;
    g.beginPath();g.moveTo(sd*9,-34);
    g.lineTo(sd*24,-22+fl);g.stroke();
    g.beginPath();g.moveTo(sd*6,-8);
    g.lineTo(sd*11,8+fl*.4);g.stroke();
   }
   g.fillStyle='rgba(90,10,14,.8)';
   g.beginPath();g.ellipse(tw,-30,6,9,0,0,7);g.fill();
   g.restore();
  }
  g.fillStyle='rgba(96,10,16,.9)';
  for(const b of slBlood){g.beginPath();g.arc(b.x,b.y,2.1,0,7);g.fill()}
 }catch(e){}
 return r}}catch(e){}
window.SLCorpses=slCorpses;window.SLStains=slStains;window.SLBlood=slBlood;


/* v15 all loot som riktiga items (Robin): antibiotika = medicinburk i väskan.
   Mat, vattenflaska, bensindunk, ammunition, pilar, material, bok, kläder —
   allt syns i väskan med ikon/namn/antal, används/equipas därifrån, staplas,
   försvinner vid användning, sparas, tappas i kropp/bag vid död. */
const SLITEMS={
 food:{n:'Mat',icon:'🍗',use:'Ät',d:'Mättar hunger'},
 water:{n:'Vattenflaska',icon:'🧴',use:'Drick',d:'Släcker törst'},
 med:{n:'Medicinburk',icon:'💊',use:'Ta medicin',d:'Bromsar INFEKTIONEN i 3 min — botar aldrig. Hjälper inte mot blödning'},
 bandage:{n:'Bandage',icon:'🩹',use:'Bandagera',d:'Stoppar BLÖDNING från rivsår — hjälper inte mot infektion'},
 fuel:{n:'Bensindunk',icon:'⛽',use:'Fyll bensin',d:'Fyll jeepen vid bilen'},
 ammo:{n:'Ammunition',icon:'🔸',use:'',d:'Till pistol, hagelgevär och gevär'},
 arrows:{n:'Stenpilar',icon:'🏹',use:'',d:'Pilbåge/armborst · skada 100% (sten ger extra skada)'},
 arrowsWood:{n:'Träpilar',icon:'🏹',use:'',d:'Pilbåge/armborst · skada 55% · craftas av bara pinne'},
 mat:{n:'Material',icon:'🧱',use:'',d:'Barrikader och reparationer'},
 book:{n:'Bok',icon:'📖',use:'Läs',d:'Kunskap — vapen slits långsammare'},
 cloth:{n:'Tjocka kläder',icon:'🧥',use:'Ta på/av',d:'Mindre bettrisk och skada'},
 stick:{n:'Pinnar',icon:'🪵',use:'',d:'1 pinne = 2 träpilar (55% skada) · 1 pinne + 1 sten = 2 stenpilar (100%)'},
 stone:{n:'Sten',icon:'🪨',use:'',d:'1 pinne + 1 sten = 2 stenpilar (100% skada)'}};
const SLITEM_COUNTER={food:'food',water:'water',med:'med',bandage:'bandage',fuel:'fuelCan',
 ammo:'ammo',arrows:'arrows',arrowsWood:'arrowsWood',mat:'mat',book:'book',cloth:'cloth',stick:'stick',stone:'stone'};
/* v17: loot-items är riktiga Mörkervalv-items (giltig plats/bas så de
   överlever fixItem/sparning) med kodritad ikon i samma stil överallt —
   väska, loot-ruta och världen. Inga stora emoji-föremål. */
const SLITEM_SLOT={food:'ring',water:'ring',med:'ring',bandage:'ring',fuel:'ring',
 ammo:'ring',arrows:'ring',arrowsWood:'ring',mat:'ring',book:'ring',cloth:'rustning',stick:'ring',stone:'ring'};
const SLITEM_BASE={food:'Amulett',water:'Amulett',med:'Amulett',bandage:'Amulett',fuel:'Amulett',
 ammo:'Amulett',arrows:'Amulett',arrowsWood:'Amulett',mat:'Amulett',book:'Amulett',stick:'Amulett',stone:'Amulett',
 cloth:'Läderrustning'};
function slDrawThing(q,kind){
 const OL='#140b06';q.lineJoin='round';q.lineCap='round';
 const P=(pts,f,lw)=>{q.beginPath();pts.forEach((pt,i)=>
  i?q.lineTo(pt[0],pt[1]):q.moveTo(pt[0],pt[1]));q.closePath();
  if(f){q.fillStyle=f;q.fill()}q.strokeStyle=OL;q.lineWidth=lw||2.2;q.stroke()};
 const R=(x,y,w,h,f,r)=>{q.beginPath();q.roundRect(x,y,w,h,r||3);
  q.fillStyle=f;q.fill();q.strokeStyle=OL;q.lineWidth=2.2;q.stroke()};
 const L=(x1,y1,x2,y2,c,w)=>{q.strokeStyle=c;q.lineWidth=w||3;
  q.beginPath();q.moveTo(x1,y1);q.lineTo(x2,y2);q.stroke()};
 if(kind==='food'){q.save();q.rotate(-.5);
  q.beginPath();q.ellipse(-4,-6,15,11,-.4,0,7);q.fillStyle='#a85a34';
  q.fill();q.strokeStyle=OL;q.lineWidth=2.4;q.stroke();
  q.beginPath();q.ellipse(-9,-10,7,4.5,-.4,0,7);q.fillStyle='#c97a48';q.fill();
  L(6,2,16,12,'#efe3c4',5);q.beginPath();q.arc(18,14,4.6,0,7);
  q.fillStyle='#efe3c4';q.fill();q.strokeStyle=OL;q.lineWidth=1.8;q.stroke();
  q.beginPath();q.arc(13,17,4,0,7);q.fill();q.stroke();q.restore()}
 else if(kind==='water'){R(-8,-8,16,28,'rgba(110,190,235,.9)',5);
  R(-5,-16,10,9,'#2a6a9a',2);L(-8,2,8,2,'rgba(255,255,255,.65)',3);
  L(-4,-4,-4,15,'rgba(255,255,255,.55)',3)}
 else if(kind==='med'){R(-13,-10,26,30,'#eef2ee',4);R(-14,-17,28,8,'#c0392b',3);
  q.fillStyle='#c0392b';q.fillRect(-3,-4,6,18);q.fillRect(-9,2,18,6);
  L(-13,14,13,14,'#b8c4b8',2)}
 else if(kind==='fuel'){R(-15,-14,30,34,'#b83a2e',4);
  R(-15,-20,17,8,'#8a2a20',3);L(-11,-11,11,15,'#7a2018',4);
  L(11,-11,-11,15,'#7a2018',4);q.beginPath();q.arc(0,2,5,0,7);
  q.fillStyle='#e8dcc8';q.fill();q.strokeStyle=OL;q.lineWidth=1.8;q.stroke()}
 else if(kind==='ammo'){R(-19,-2,38,20,'#4a5232',3);R(-19,-8,38,8,'#39402a',3);
  for(const x of[-11,0,11]){P([[x-3.4,-8],[x,-20],[x+3.4,-8]],'#c9a86a',1.8);
   q.fillStyle='#8a6a34';q.fillRect(x-3.4,-11,6.8,4)}}
 else if(kind==='arrows'||kind==='arrowsWood'){for(const x of[-9,0,9]){
   L(x,18,x,-14,'#c9a86a',3.4);P([[x-4,-13],[x,-22],[x+4,-13]],'#c8d2dc',1.6);
   P([[x,10],[x-7,18],[x,15]],'#c22a3a',1.4);P([[x,10],[x+7,18],[x,15]],'#e8e0cc',1.4)}}
 else if(kind==='mat'){q.save();q.rotate(-.14);R(-24,-6,48,10,'#a87a48',2);
  R(-20,5,46,9,'#8a5f36',2);L(-18,-1,18,-1,'#7a4f28',1.8);q.restore();
  R(2,-18,20,12,'#7a828c',2);L(6,-12,18,-12,'#aeb8c2',2.4)}
 else if(kind==='book'){P([[-15,-18],[0,-13],[0,19],[-15,14]],'#7a2e2e');
  P([[15,-18],[0,-13],[0,19],[15,14]],'#8a3a3a');
  P([[-12,-14],[0,-10],[0,15],[-12,11]],'#efe3c4',1.6);
  P([[12,-14],[0,-10],[0,15],[12,11]],'#e2d2ae',1.6);
  L(0,-13,0,19,OL,2.4)}
 else if(kind==='cloth'){P([[-8,-17],[8,-17],[17,-8],[12,2],[12,19],
   [-12,19],[-12,2],[-17,-8]],'#5a6a7a');
  L(0,-17,0,19,'#3e4c59',3);L(-12,8,12,8,'#46545f',3);
  q.fillStyle='#c9a86a';q.fillRect(-3,5,6,6)}
 else if(kind==='bandage'){R(-20,-8,40,16,'#efe6d4',4);R(-6,-16,12,32,'#f6efe0',4);
  q.fillStyle='#c0392b';q.fillRect(-2,-8,4,16);q.fillRect(-8,-2,16,4)}
 else if(kind==='stick'){L(-18,14,14,-12,'#7a5230',7);L(-14,18,18,-8,'#96683c',6);L(2,0,12,-14,'#7a5230',4)}
 else if(kind==='stone'){P([[-18,10],[-12,-8],[2,-16],[16,-6],[18,10],[4,16]],'#8a929c');L(-12,-8,4,16,'#6a727c',2.4);L(2,-16,4,16,'#aeb8c2',2)}
 else{P([[0,-16],[5,-5],[16,-5],[7,3],[10,15],[0,8],[-10,15],[-7,3],
   [-16,-5],[-5,-5]],'#ffd34d')}
}
window.SLdrawThing=slDrawThing;
function slItemIconEl(kind,count,size){
 const cv=document.createElement('canvas');cv.width=96;cv.height=96;
 cv.className='iicon';cv.setAttribute('aria-hidden','true');
 cv.style.cssText='width:'+(size||40)+'px;height:'+(size||40)
  +'px;flex:none;pointer-events:none';
 const q=cv.getContext('2d');
 q.fillStyle='rgba(20,16,10,.55)';q.beginPath();q.roundRect(4,4,88,88,16);
 q.fill();q.strokeStyle='rgba(255,217,122,.35)';q.lineWidth=2;q.stroke();
 q.save();q.translate(48,50);q.scale(1.25,1.25);slDrawThing(q,kind);q.restore();
 if((count||0)>1){q.fillStyle='#ffe9c4';q.font='800 24px system-ui';
  q.textAlign='right';q.strokeStyle='#140b06';q.lineWidth=4;
  q.strokeText('×'+count,90,86);q.fillText('×'+count,90,86)}
 return cv}
window.SLitemIconEl=slItemIconEl;
function slItemCount(k){
 try{const it=(hero.bag||[]).find(i=>i.slItem===k);
  return it?it.count||0:0}catch(e){return 0}
}
function slItemSync(){
 try{
  if(typeof hero==='undefined'||!hero||!hero.bag)return;
  for(const k in SLITEMS){
   const want=Math.max(0,Math.floor(SL2[SLITEM_COUNTER[k]]||0));
   let it=hero.bag.find(i=>i.slItem===k);
   if(want>0&&!it){
    if(hero.bag.length>=(typeof BAG!=='undefined'?BAG:24))continue;
    it={id:'sli-'+k,n:SLITEMS[k].n,b:SLITEM_BASE[k],s:SLITEM_SLOT[k],
     r:0,lv:1,v:5,dmg:0,def:0,hp:0,mp:0,res:0,crit:0,block:0,hit:0,
     dodge:0,slItem:k,count:want};
    hero.bag.push(it);
   }
   if(it){it.count=want;it.n=SLITEMS[k].n;it.b=SLITEM_BASE[k];
    it.s=SLITEM_SLOT[k];it.r=0;
    if(want<=0)hero.bag=hero.bag.filter(i=>i!==it)}
  }
  /* tjocka kläder på = riktig rustningsplats (syns på figuren),
     av = platsen tom. Gammal rustning flyttas till väskan. */
  const worn=hero.eq&&hero.eq.rustning;
  if((SL2.cloth||0)>0&&SL2.clothOn!==0){
   if(!worn||!worn.slCloth){
    if(worn&&!hero.bag.some(x=>x.id===worn.id))hero.bag.push(worn);
    hero.eq.rustning={id:'sl-cloth',n:'Tjocka kläder',b:'Läderrustning',
     s:'rustning',r:0,lv:1,v:5,dmg:0,def:0,hp:0,mp:0,res:0,crit:0,
     block:0,hit:0,dodge:0,slCloth:1};
    try{LK=look()}catch(e){}
   }
  }else if(worn&&worn.slCloth){hero.eq.rustning=null;
   try{LK=look()}catch(e){}}
 }catch(e){}
}
window.SLItemSync=slItemSync;
function slUseItem(k){
 try{
  slItemSync();
  if(slItemCount(k)<=0){msg('Ingen '+SLITEMS[k].n.toLowerCase()+' i väskan.');return false}
  if(k==='bandage'){
   if((SL2.wounds||0)<=0){msg('Inga rivsår att bandagera. Bandage stoppar blödning — medicin tar infektion.');return false}
   SL2.bandage--;SL2.wounds=0;
   P.hp=Math.min(120,P.hp+12);
   msg('🩹 Bandagerat — blödningen stoppad, +12 liv. (Bandage hjälper inte mot infektion.)');
   try{snd('coin')}catch(e){}}
  else if(k==='food'||k==='water'||k==='med'){slUse(k)}
  else if(k==='book'){SL2.book--;SL2.skill=Math.min(3,SL2.skill+.15);
   msg('Du läser boken. Kunskap '+SL2.skill.toFixed(1)+' — vapen slits långsammare. Böcker kvar '+SL2.book)}
  else if(k==='cloth'){SL2.clothOn=SL2.clothOn===0?1:0;
   msg(SL2.clothOn?'Tjocka kläder på — bett gör mindre skada.':'Kläderna avtagna, ligger i väskan.')}
  else if(k==='fuel'){
   const j=(SL2.jeeps||[]).find(j2=>Math.hypot(j2.x-P.x,j2.y-P.y)<130);
   if(!j){msg('Bensindunk i väskan — gå till en transporter och fyll där.');return false}
   if(j.fuel>=99){msg('Transporterns tank är redan full.');return false}
   SL2.fuelCan--;j.fuel=Math.min(100,j.fuel+30);
   msg('Du fyller transportern från dunken. Tank '+Math.round(j.fuel)+'% · dunkar kvar '+SL2.fuelCan);
   try{snd('coin')}catch(e){}
  }
  else{msg(SLITEMS[k].icon+' '+SLITEMS[k].n+' ×'+slItemCount(k)+' — '+SLITEMS[k].d+'.');return false}
  slItemSync();dirty=1;try{save()}catch(e){}saveSL();drawHUD();
  if(typeof pnlK!=='undefined'&&pnlK==='inv')renderPnl();
  return true;
 }catch(e){return false}
}
window.SLUseItem=slUseItem;
/* ikon + namn + antal i väskcellen: kodritad, samma som i världen */
try{const _iie2=itemIconEl;itemIconEl=function(it,size,cls){
 if(it&&it.slItem&&SLITEMS[it.slItem])
  return slItemIconEl(it.slItem,it.count,size);
 return _iie2.apply(this,arguments)}}catch(e){}
try{const _cell2=cell;cell=function(it,label,onSel,off){
 const b=_cell2.apply(this,arguments);
 try{if(it&&it.slItem){
  const base=b.querySelector('.cellBase');if(base)base.textContent=it.n;
  const st=b.querySelector('.cellStat');
  if(st)st.textContent='×'+(it.count||0);
  b.setAttribute('aria-label',it.n+' ×'+(it.count||0));
 }}catch(e){}
 return b}}catch(e){}
try{const _iab2=itemActBtns;itemActBtns=function(it,worn){
 if(it&&it.slItem){
  const def=SLITEMS[it.slItem];
  return def.use?[Bt(def.use+' · '+it.n+' ×'+(it.count||0),
   ()=>slUseItem(it.slItem),'gold')]:[]}
 return _iab2.apply(this,arguments)}}catch(e){}
try{const _et2=equipToggle;equipToggle=function(it){
 if(it&&it.slItem)return slUseItem(it.slItem);
 return _et2.apply(this,arguments)}}catch(e){}
try{const _icb2=itemCardBody;itemCardBody=function(it){
 const d=_icb2.apply(this,arguments);
 try{if(it&&it.slItem){
  const p2=document.createElement('p');
  p2.textContent=SLITEMS[it.slItem].icon+' '+it.n+' ×'+(it.count||0)
   +' · '+SLITEMS[it.slItem].d
   +(SLITEMS[it.slItem].use?'. Tryck '+SLITEMS[it.slItem].use+' för att använda.':'');
  d.append(p2);
 }}catch(e){}
 return d}}catch(e){}
/* loot-sektion i väskan med använd-knappar */
try{const _rp2=renderPnl;renderPnl=function(){
 const r=_rp2.apply(this,arguments);
 try{
  if(typeof pnlK==='undefined'||pnlK!=='inv'||typeof hero==='undefined'||!hero)return r;
  slItemSync();
  const items=(hero.bag||[]).filter(i=>i.slItem);
  if(!items.length)return r;
  const box=document.createElement('div');box.id='slLootBag';
  box.style.cssText='margin:6px 0;padding:8px 10px;border:1px solid rgba(140,220,160,.4);border-radius:12px;background:rgba(10,20,12,.55);max-height:190px;overflow:auto;flex:none';
  const h=document.createElement('h3');h.textContent='Loot i väskan';
  h.style.cssText='margin:0 0 8px';box.append(h);
  for(const it of items){
   const def=SLITEMS[it.slItem];
   const row=document.createElement('div');
   row.style.cssText='display:flex;align-items:center;gap:10px;padding:5px 0';
   const ic=slItemIconEl(it.slItem,it.count,42);
   const tx=document.createElement('div');tx.style.flex='1';
   tx.innerHTML='<b>'+it.n+' ×'+(it.count||0)+'</b><br><small>'+def.d+'</small>';
   row.append(ic,tx);
   if(def.use){
    const btn=document.createElement('button');btn.type='button';
    btn.textContent=def.use;btn.dataset.slUse=it.slItem;
    btn.style.cssText='min-height:46px;padding:0 16px;border:0;border-radius:10px;font-weight:800;font-size:14px;cursor:pointer;background:linear-gradient(#7ad06a,#3f8f3a);color:#0d2410';
    btn.onclick=e=>{e.stopPropagation();slUseItem(it.slItem)};
    row.append(btn);
   }
   box.append(row);
  }
  const col=pnlB.querySelector('.bagR');
  const wep=pnlB.querySelector('#slWepBag');
  if(wep)wep.after(box);
  else if(col){const srch=col.querySelector('input');
   if(srch)srch.before(box);else col.append(box)}
  else pnlB.append(box);
 }catch(e){}
 return r}}catch(e){}
setInterval(()=>{try{slItemSync()}catch(e){}},1200);


/* v15 loot-ruta (Robin): sök skåp/hylla/kropp/förråd -> ruta med allt som
   finns, tryck på en sak = den hamnar i väskan. Ta allt, ✕, tryck utanför,
   Tomt när det är tomt. Ingen automatisk upplockning. */
let slLootEl=null,slLootCtx=null;
function slLootPickup(l){
 try{
  if(!lootReady(l))return false;
  if(l.k==='weapon'){
   if(!slPickupWeapon(l.w))return false;
  }else if(l.k==='arrows'){SL2.arrows+=3;msg('🏹 Pilar ×3 i väskan')}
  else if(l.k==='cloth'){
   if(SL2.cloth>=3){msg('Du har redan 3 lager tjocka kläder — de ligger kvar.');return false}
   SL2.cloth=Math.min(3,SL2.cloth+1);SL2.clothOn=1;
   msg('🧥 Tjocka kläder i väskan och på ('+SL2.cloth+'/3)')}
  else if(l.k==='fuel'){SL2.fuelCan=(SL2.fuelCan||0)+1;
   msg('⛽ Bensindunk i väskan ×'+SL2.fuelCan)}
  else{SL2[l.k]=(SL2[l.k]||0)+1;
   msg(({food:'🍗 Mat',water:'🧴 Vattenflaska',med:'💊 Medicinburk (antibiotika)',
    mat:'🧱 Material',book:'📖 Bok',ammo:'🔸 Ammunition'}[l.k]||l.k)+' i väskan')}
  SL2.lootTaken[l.id]=Date.now();
  try{snd('coin')}catch(e){}
  try{slItemSync()}catch(e){}
  dirty=1;try{save()}catch(e){}saveSL();drawHUD();
  return true;
 }catch(e){return false}
}
window.SLLootPickup=slLootPickup;
function slLootRows(){
 const rows=[];
 if(!slLootCtx)return rows;
 if(slLootCtx.kind==='loot'){
  for(const l of LOOT){
   if(l.z!==Z.z||!lootReady(l))continue;
   if(Math.hypot(l.x*T-P.x,l.y*T-P.y)>240)continue;
   if(l.k==='weapon')rows.push({weapon:l.w,
    n:SLWEAPONS[l.w].n,sub:'Skick 100% · '+SLWEAPONS[l.w].d,
    take:()=>slLootPickup(l)});
   else{
    const key=l.k==='fuel'?'fuel':l.k;
    const def=SLITEMS[key];
    rows.push({kind:key,
     n:def?def.n:l.k,sub:(l.k==='arrows'?'×3 · ':'×1 · ')+(def?def.d:''),
     take:()=>slLootPickup(l)});
   }
  }
 }else if(slLootCtx.kind==='corpse'){
  const c=slLootCtx.c;
  for(const k of['food','water','med','bandage','mat','book','ammo','arrows','arrowsWood','fuelCan','cloth','stick','stone','torch','battery','rawWater','safeWater','rawFood','cooked','berry','mushroom','fish','sheet','backpack']){
   if(c.items[k]>0){
    const key=k==='fuelCan'?'fuel':k,def=SLITEMS[key];
    rows.push({kind:key,n:def.n,sub:'×'+c.items[k]+' · '+def.d,
     take:()=>{SL2[k]=(SL2[k]||0)+c.items[k];c.items[k]=0;
      msg(def.icon+' '+def.n+' tillbaka i väskan');
      slItemSync();saveSL();drawHUD();return true}});
   }
  }
  if(c.weapon)rows.push({weapon:c.weapon.k,
   n:SLWEAPONS[c.weapon.k].n,
   sub:'Skick '+Math.round(c.weapon.dur)+'% · equipa den i väskan',
   take:()=>{const it=slWepItem(c.weapon.k,c.weapon.dur);
    if(!it||hero.bag.length>=(typeof BAG!=='undefined'?BAG:24)){
     msg('Väskan är full — vapnet ligger kvar.');return false}
    hero.bag.push(it);SL2.weapons.push({id:it.id,k:it.slW,dur:it.dur});
    c.weapon=null;msg(it.n+' i väskan — equipa den där.');
    dirty=1;saveSL();drawHUD();return true}});
  (c.bag||[]).forEach((it,i)=>{
   if(it.slItem)return; /* v80: stapelspegel — räknaren ovan representerar den, ingen dubbel loot */
   rows.push({weapon:it.slW||null,kind:it.slItem||null,
    n:it.n,sub:it.slW?'Skick '+Math.round(it.dur==null?100:it.dur)+'%'
     :it.slItem?'×'+(it.count||0):'',
    take:()=>{if(hero.bag.length>=(typeof BAG!=='undefined'?BAG:24)){
      msg('Väskan är full — saken ligger kvar.');return false}
     hero.bag.push(it);c.bag.splice(c.bag.indexOf(it),1);
     if(it.slItem)SL2[SLITEM_COUNTER[it.slItem]]=
      (SL2[SLITEM_COUNTER[it.slItem]]||0)+(it.count||0);
     msg(it.n+' tillbaka i väskan');slItemSync();dirty=1;saveSL();drawHUD();
     return true}});
  });
 }else if(slLootCtx.kind==='store'){
  for(const k of['food','water','med','mat']){
   if(SL2.store[k]>0)rows.push({kind:k,
    n:SLITEMS[k].n+' (i förrådet)',sub:'×'+SL2.store[k]+' · tryck för att ta till väskan',
    take:()=>{SL2[k]=(SL2[k]||0)+SL2.store[k];SL2.store[k]=0;
     msg(SLITEMS[k].icon+' '+SLITEMS[k].n+' till väskan');
     slItemSync();saveSL();drawHUD();return true}});
   if((SL2[k]||0)>0)rows.push({kind:k,
    n:SLITEMS[k].n+' (i väskan)',sub:'×'+SL2[k]+' · tryck för att lägga i förrådet',
    take:()=>{SL2.store[k]+=SL2[k];SL2[k]=0;
     msg(SLITEMS[k].icon+' '+SLITEMS[k].n+' lagt i förrådet');
     slItemSync();saveSL();drawHUD();return true}});
  }
 }
 return rows;
}
function slLootRender(){
 if(!slLootEl)return;
 const rows=slLootRows();
 const body=slLootEl.querySelector('#slLootBody');
 body.replaceChildren();
 if(!rows.length){
  const d=document.createElement('div');
  d.textContent='Tomt — inget kvar här.';
  d.style.cssText='padding:18px 6px;text-align:center;color:#cbbfa5';
  body.append(d);
 }
 for(const r of rows){
  const b=document.createElement('button');b.type='button';
  b.className='slLootRow';
  b.style.cssText='display:flex;align-items:center;gap:12px;width:100%;min-height:58px;padding:8px 10px;margin:4px 0;border:1px solid rgba(255,210,120,.35);border-radius:12px;background:rgba(255,240,210,.07);color:#ffe9c4;text-align:left;cursor:pointer;font:600 15px system-ui';
  const ic=r.weapon?itemIconEl(slWepItem(r.weapon,100),46)
   :slItemIconEl(r.kind||'mat',0,46);
  const tx=document.createElement('span');tx.style.flex='1';
  tx.innerHTML='<b>'+r.n+'</b><br><small style="color:#cbbfa5">'
   +r.sub+'</small>';
  const ta=document.createElement('span');
  ta.textContent='Ta';ta.style.cssText='font-weight:800;color:#7ad06a';
  b.append(ic,tx,ta);
  b.onclick=e=>{e.stopPropagation();if(r.take())slLootRender()};
  body.append(b);
 }
 const all=slLootEl.querySelector('#slLootAll');
 if(all)all.style.display=rows.length?'':'none';
}
function slLootClose(){
 if(slLootEl){slLootEl.remove();slLootEl=null;slLootCtx=null}
}
window.SLLootClose=slLootClose;
function slLootOpen(kind,ctx,title){
 slLootClose();
 slLootCtx=Object.assign({kind},ctx||{});
 const ov=document.createElement('div');ov.id='slLootOv';
 ov.style.cssText='position:fixed;inset:0;z-index:60;background:rgba(4,6,4,.45);display:flex;align-items:center;justify-content:center;pointer-events:auto';
 const box=document.createElement('div');
 box.style.cssText='width:min(430px,92vw);max-height:78vh;overflow:auto;border:1px solid rgba(255,210,120,.55);border-radius:16px;background:rgba(16,14,10,.96);color:#ffe9c4;padding:14px;box-shadow:0 18px 50px rgba(0,0,0,.6)';
 const head=document.createElement('div');
 head.style.cssText='display:flex;align-items:center;gap:10px';
 const h=document.createElement('h3');
 h.textContent=title||'Loot';h.style.cssText='flex:1;margin:0;font-size:19px';
 const x=document.createElement('button');x.type='button';x.textContent='✕';
 x.setAttribute('aria-label','Stäng loot-rutan');
 x.style.cssText='width:48px;height:48px;border:0;border-radius:12px;background:rgba(255,255,255,.12);color:#ffe9c4;font-size:20px;cursor:pointer';
 x.onclick=e=>{e.stopPropagation();slLootClose()};
 head.append(h,x);
 const sub=document.createElement('div');
 sub.textContent='Tryck på en sak för att lägga den i väskan. Zombies kan fortfarande komma.';
 sub.style.cssText='color:#cbbfa5;font-size:13px;margin:4px 0 8px';
 const body=document.createElement('div');body.id='slLootBody';
 const all=document.createElement('button');all.type='button';all.id='slLootAll';
 all.textContent='Ta allt';
 all.style.cssText='width:100%;min-height:52px;margin-top:10px;border:0;border-radius:12px;background:linear-gradient(#e8b34a,#b97f22);color:#241505;font-weight:800;font-size:16px;cursor:pointer';
 all.onclick=e=>{e.stopPropagation();
  for(let guard=0;guard<40;guard++){
   const rows=slLootRows();if(!rows.length)break;
   if(!rows[0].take())break;
  }
  slLootRender()};
 box.append(head,sub,body,all);
 ov.append(box);
 ov.addEventListener('pointerdown',e=>{if(e.target===ov)slLootClose()});
 document.body.append(ov);
 slLootEl=ov;slLootRender();
}
window.SLLootOpen=slLootOpen;
window.SL100HOUSES=HOUSES;window.SL100ITEMS=SLITEMS;
window.SLdrawHUD=drawHUD;window.SLLootCtx=()=>slLootCtx;
window.SLLootRowsWrap=fn=>{const o=slLootRows;
 slLootRows=function(){return fn(o,arguments)}};


/* väskkolumnen scrollar så vapen/loot-sektionerna aldrig kläms ihop */
try{if(!document.querySelector('#slBagCss')){
 const st=document.createElement('style');st.id='slBagCss';
 st.textContent='.bagR{overflow-y:auto!important;min-height:0}'
  +'#slWepBag,#slLootBag{flex:none!important}';
 document.head.append(st)}}catch(e){}


/* v15 synlig loot + inbrott (Robin): inget osynligt på tomt golv, och inne i
   hus syns/hörs det tydligt när zombies bryter sig in. */
/* itemfält överlever sparning/laddning */
try{const _fi=fixItem;fixItem=function(it){
 const o=_fi.apply(this,arguments);
 try{if(o&&it){
  if(it.slW&&typeof SLWEAPONS!=='undefined'&&SLWEAPONS[it.slW]){
   o.slW=it.slW;o.dur=Math.max(0,Math.min(100,+it.dur||100));
   o.n=SLWEAPONS[it.slW].n;o.b=SLW_BASE[it.slW]||'Klubba';o.s='vapen';o.r=0}
  if(it.slCloth){o.slCloth=1;o.n='Tjocka kläder';o.b='Läderrustning';
   o.s='rustning';o.r=0}
  if(it.slItem&&typeof SLITEMS!=='undefined'&&SLITEMS[it.slItem]){
   o.slItem=it.slItem;o.count=Math.max(0,Math.min(999,+it.count||0));
   o.n=SLITEMS[it.slItem].n;o.b=SLITEM_BASE[it.slItem]||'Ring';
   o.s=SLITEM_SLOT[it.slItem]||'ring';o.r=0}
 }}catch(e){}
 return o}}catch(e){}
/* ---- synlig loot i världen ---- */
function slDrawLootPoint(l,tm){
 const x=l.x*T,y=l.y*T;
 const near=Math.hypot(x-P.x,y-P.y)<150;
 const pulse=near?.55+.35*Math.sin(tm*5):.22;
 g.save();g.translate(x,y);
 g.fillStyle='rgba(0,0,0,.38)';
 g.beginPath();g.ellipse(0,13,24,7.5,0,0,7);g.fill();
 if(near){g.strokeStyle='rgba(255,217,122,'+pulse+')';g.lineWidth=2.6;
  g.beginPath();g.ellipse(0,11,31,11,0,0,7);g.stroke()}
 const shelf=(w2,h2,col)=>{
  g.fillStyle=col;g.fillRect(-w2/2,-h2,w2,h2);
  g.fillStyle='rgba(255,255,255,.14)';g.fillRect(-w2/2,-h2,w2,4);
  g.fillStyle='rgba(0,0,0,.28)';g.fillRect(-w2/2,-5,w2,5);
  g.strokeStyle='rgba(20,11,6,.7)';g.lineWidth=1.6;
  g.strokeRect(-w2/2,-h2,w2,h2)};
 const thing=(kind,dx,dy,sc)=>{g.save();g.translate(dx||0,dy||0);
  g.scale(sc||.95,sc||.95);slDrawThing(g,kind);g.restore()};
 if(l.k==='mat'){thing('mat',0,-4,1)}
 else if(l.k==='med'){thing('med',0,-8,1)}
 else if(l.k==='food'){thing('food',0,-6,1)}
 else if(l.k==='water'){thing('water',-11,-2,.9);thing('water',12,-2,.9)}
 else if(l.k==='fuel'){thing('fuel',0,-6,1.05)}
 else if(l.k==='book'){thing('book',0,-8,1)}
 else if(l.k==='ammo'){thing('ammo',0,-4,1.05)}
 else if(l.k==='arrows'){thing('arrows',0,-4,1)}
 else if(l.k==='cloth'){thing('cloth',0,-6,1)}
 else if(l.k==='torch'){thing('torch',0,-6,1)}
 else if(l.k==='battery'){thing('battery',0,-6,1)}
 else if(l.k==='weapon'){ /* lutat mot hylla, Mörkervalvs vapenform */
  shelf(44,24,'#7a5a38');
  g.save();g.translate(2,-14);g.rotate(-.55);g.scale(1.05,1.05);
  if(['pistol','hagel','gevar'].includes(l.w))slGunDraw(g,l.w);
  else if(typeof h2weapon==='function')
   h2weapon(SLW_BASE[l.w]||'Klubba',0,{},tm,null,null);
  g.restore()}
 else thing('mat',0,-4,.9);
 if(Math.hypot(x-P.x,y-P.y)<85&&LOOT.every(o=>o===l||o.z!==Z.z
   ||!lootReady(o)||Math.hypot(o.x*T-P.x,o.y*T-P.y)>=Math.hypot(x-P.x,y-P.y))){
  g.font='800 13px system-ui';g.textAlign='center';
  g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=4;
  const label=l.k==='weapon'?SLWEAPONS[l.w].n:
   (SLITEMS[l.k==='fuel'?'fuel':l.k]||{}).n||l.k;
  g.strokeText(label,0,-58);g.fillStyle='#ffe9c4';g.fillText(label,0,-58)}
 g.restore();
}
try{const _dmi2=drawMobIcons;drawMobIcons=function(){
 const r=_dmi2.apply(this,arguments);
 try{
  if(typeof Z!=='undefined'&&Z&&typeof LOOT!=='undefined'){
   const tm=performance.now()/1000;
   const hiW=inHouse();
   if(hiW>=0&&!(slBreach.active&&slBreach.house===hiW))
    for(const w of slHouseWindows(hiW))slDrawWindowPlain(w.x*T,w.y*T,w.wall);
   for(const l of LOOT){
    if(l.z!==Z.z||!lootReady(l))continue;
    if(Math.abs(l.x*T-P.x)>760||Math.abs(l.y*T-P.y)>560)continue;
    slDrawLootPoint(l,tm);
   }
  }
 }catch(e){}
 return r}}catch(e){}
/* ---- fönster på riktiga ytterväggar (Robin: fönstret satt mitt i
   medicinhyllan som en tavla). Rummet är x3-16,y4-11; norrväggen är
   raden y3. Fönster räknas ut per hus i luckor på norrväggen där inga
   möbler/hyllor (y4) eller loot står under, ritas alltid, och
   inbrottszombien slår på och klättrar in genom samma fönster. ---- */
function slHouseWindows(hi){
 const h=HOUSES[hi];if(!h)return[];
 const furn=FURN[h[5]]||FURN.villa;
 const loot=LOOT.filter(l=>l.z==='lindhus:'+hi);
 const furnAt=(x0,x1,y0,y1)=>furn.some(f=>{
  const fw=f[3]||1;return f[1]<x1&&f[1]+fw>x0&&f[2]<y1&&f[2]+1>y0});
 const lootAt=(x0,x1,y0,y1)=>loot.some(l=>
  l.x+0.5>x0&&l.x+0.5<x1&&l.y+0.5>y0&&l.y+0.5<y1);
 const wins=[];
 /* sidoväggar först: syns i rummet, inbrottsfönstret sitter här */
 for(const side of['vast','ost']){
  /* v18: sidofönstret helt inne i väggkolumnen (väst x<3, öst x>17),
     aldrig utstickande över golvet */
  const wx=side==='vast'?2.42:17.58;
  const x0=side==='vast'?2.9:15.4,x1=side==='vast'?4.6:17.1;
  let best=null;
  for(let y=5.5;y<=10.5;y+=0.5){
   if(furnAt(x0,x1,y-0.85,y+0.85)||lootAt(x0,x1,y-0.85,y+0.85))continue;
   if(best==null||Math.abs(y-7)<Math.abs(best-7))best=y;
  }
  if(best!=null)wins.push({x:wx,y:best,wall:side});
 }
 /* norrvägg i lucka mellan hyllor/möbler, om sådan finns */
 const cand=[];
 for(let x=4;x<=15;x++){
  const cx=x+0.5;
  if(!furnAt(cx-0.75,cx+0.75,3.4,4.9)&&!lootAt(cx-0.9,cx+0.9,3.4,5.6))
   cand.push(cx);
 }
 if(cand.length){
  const cx=cand.reduce((a,b)=>Math.abs(b-9.5)<Math.abs(a-9.5)?b:a);
  wins.push({x:cx,y:3.5,wall:'norr'}); /* v18: i norrväggens yta (rad 3), aldrig i golvet framför möbler */
 }
 return wins;
}
window.SLHouseWindows=slHouseWindows;
window.SLWindowCheck=()=>HOUSES.map((h,i)=>({hus:h[4],kind:h[5],
 wins:slHouseWindows(i)}));
function slDrawWindowPlain(wx,wy,wall){
 /* v18: fönster i själva ytterväggen — karm, smyg (väggtjocklekens
    insida), glas och fönsterbräda. Norr: bredare/lägre i väggytan
    ovanför golvlinjen. Sidor: smalare/högre helt inne i väggkolumnen. */
 const side=wall==='vast'||wall==='ost'||wall===true;
 const W2=side?20:28,H2=side?27:19;
 g.save();g.translate(wx,wy);
 /* smyg: mörk fördjupning i väggen runt karmen */
 g.fillStyle='rgba(0,0,0,.5)';g.fillRect(-W2-4,-H2-4,(W2+4)*2,(H2+4)*2);
 g.fillStyle='#241a10';g.fillRect(-W2-2,-H2-2,(W2+2)*2,(H2+2)*2);
 /* karm */
 g.fillStyle='#5a4028';g.fillRect(-W2,-H2,W2*2,H2*2);
 g.fillStyle='#6e4f30';g.fillRect(-W2,-H2,W2*2,4);
 if(wall==='vast')g.fillRect(W2-4,-H2,4,H2*2); /* ljus smyg mot rummet */
 if(wall==='ost')g.fillRect(-W2,-H2,4,H2*2);
 /* glas */
 const gr=g.createLinearGradient(0,-H2,0,H2);
 gr.addColorStop(0,'rgba(196,226,244,.92)');
 gr.addColorStop(1,'rgba(96,128,150,.85)');
 g.fillStyle=gr;g.fillRect(-W2+4,-H2+4,W2*2-8,H2*2-8);
 g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=3;
 g.beginPath();g.moveTo(-W2+8,H2-8);g.lineTo(-4,-H2+8);
 g.moveTo(-2,H2-8);g.lineTo(W2-10,-H2+8);g.stroke();
 /* spröjs */
 g.strokeStyle='#4a3421';g.lineWidth=3.4;
 g.beginPath();g.moveTo(0,-H2+3);g.lineTo(0,H2-3);
 g.moveTo(-W2+3,0);g.lineTo(W2-3,0);g.stroke();
 g.strokeStyle='#33220f';g.lineWidth=2.4;g.strokeRect(-W2,-H2,W2*2,H2*2);
 /* fönsterbräda i väggen, sticker inte ut över golvet */
 g.fillStyle='#7a5a38';g.fillRect(-W2-3,H2,W2*2+6,5);
 g.fillStyle='rgba(0,0,0,.35)';g.fillRect(-W2-3,H2+5,W2*2+6,3);
 g.restore();
}
/* ---- inbrott: zombies bryter sig in i huset ---- */
const slBreach={active:0,house:-1,hp:100,max:100,attackers:0,hitT:0,
 winHp:60,planks:0,started:0,breached:0};
window.SLBreach=slBreach;
let slBreachWarnEl=null;
function slBreachSound(kind){
 try{
  if(typeof SETG!=='undefined'&&!SETG.sfx)return;
  if(typeof auInit==='function')auInit();
  if(typeof AC==='undefined'||!AC||AC.state!=='running')return;
  const t=AC.currentTime;
  const out=AC.createGain();out.gain.value=.8;
  out.connect((typeof AUD!=='undefined'&&AUD.sfx)?AUD.sfx:AC.destination);
  if(kind==='glass'||kind==='crash'){
   if(typeof AUD!=='undefined'&&AUD.nz){
    const src=AC.createBufferSource();src.buffer=AUD.nz;
    const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=2400;
    const gn=AC.createGain();gn.gain.setValueAtTime(.7,t);
    gn.gain.exponentialRampToValueAtTime(.001,t+(kind==='crash'?.7:.35));
    src.connect(hp);hp.connect(gn);gn.connect(out);
    src.start(t,Math.random()*.3);src.stop(t+.8);
   }
  }
  const th=AC.createOscillator();th.type='sine';
  th.frequency.setValueAtTime(kind==='crash'?70:kind==='creak'?180:95,t);
  th.frequency.exponentialRampToValueAtTime(42,t+.22);
  const tg=AC.createGain();
  tg.gain.setValueAtTime(kind==='creak'?.25:.9,t);
  tg.gain.exponentialRampToValueAtTime(.001,t+.26);
  th.connect(tg);tg.connect(out);th.start(t);th.stop(t+.3);
  window.SLhitAudio.last='inbrott:'+kind;
 }catch(e){}
}
function slBreachStart(house,attackers){
 /* v27: dörrplankor skyddar dörren, fönsterplankor fönstret */
 let doorP=0,winP=0;
 try{if(typeof sl27House==='function'){
  const e=sl27House(house);doorP=e.barr.door|0;winP=e.barr.w0|0;
 }}catch(e){}
 if(!doorP&&!winP&&SL2.baseHouse===house)doorP=Math.min(3,SL2.barr||0);
 const barr=doorP+winP;
 slBreach.active=1;slBreach.house=house;
 slBreach.attackers=attackers||1;
 slBreach.planks=doorP;slBreach.winPlanks=winP;
 slBreach.max=slBreach.hp=70+doorP*55;
 slBreach.winMax=slBreach.winHp=55+winP*45;slBreach.breached=0;
 slBreach.started=Date.now();slBreach.hitT=Date.now()+900;
 msg('⚠️ Något slår mot dörren! '+slBreach.attackers
  +' zombie'+(slBreach.attackers>1?'s':'')+' försöker bryta sig in'
  +(barr?' — barrikaden håller ett tag.':' — ingen barrikad!'));
}
window.SLBreachStart=slBreachStart;
setInterval(()=>{
 try{
  if(typeof hero==='undefined'||!hero||typeof Z==='undefined'||!Z)return;
  const hi=inHouse();
  if(hi<0){if(slBreach.active&&!slBreach.breached)slBreach.active=0;
   if(slBreachWarnEl)slBreachWarnEl.hidden=true;return}
  /* starta inbrott när jagande zombies väntade utanför */
  if(!slBreach.active){
   const chasers=(typeof slOutMobs!=='undefined'&&slOutMobs)?
    slOutMobs.filter(m=>m&&!m.dead).length:0;
   if(chasers>0&&Date.now()-(typeof slOutAt!=='undefined'?slOutAt:0)>5000)
    slBreachStart(hi,Math.min(4,chasers));
   return;
  }
  if(slBreach.house!==hi||slBreach.breached)return;
  const now=Date.now();
  if(now>=slBreach.hitT){
   slBreach.hitT=now+1250;
   const dmg=6+slBreach.attackers*4;
   /* varannan träff mot fönstret */
   if(Math.random()<.35&&slBreach.winHp>0){
    slBreach.winHp-=dmg;slBreachSound(slBreach.winHp<=0?'glass':'creak');
    const winLeft=Math.max(0,Math.ceil((slBreach.winHp-55)/45));
    if(winLeft<(slBreach.winPlanks||0)){
     slBreach.winPlanks=winLeft;slBreachSound('creak');
     try{const e=sl27House(slBreach.house);
      e.barr.w0=winLeft;sl27Changed(slBreach.house)}catch(e){}
     msg('🪵 En fönsterplanka gick sönder! '+winLeft+' kvar på fönstret.');
    }
    if(slBreach.winHp<=0)msg('🪟 Fönstret krossades! En zombie klättrar in!');
   }else{
    slBreach.hp-=dmg;slBreachSound('thunk');
    const planksLeft=Math.max(0,Math.ceil(
     (slBreach.hp-70)/55));
    if(planksLeft<slBreach.planks){
     slBreach.planks=planksLeft;slBreachSound('creak');
     try{const e=sl27House(slBreach.house);
      e.barr.door=planksLeft;sl27Changed(slBreach.house)}catch(e){}
     msg('🪵 En dörrplanka gick sönder! '+planksLeft+' kvar på dörren.');
    }
   }
   /* desperat stön vid dörren, högre nära genombrott */
   try{const fake={x:10*T,y:13*T,slSeed:Math.random()};
    if(typeof slZomVoice==='function')
     slZomVoice(fake,slBreach.hp<35?90:260,0,slBreach.hp<50)}catch(e){}
   if(slBreach.hp<=0||slBreach.winHp<=0){
    slBreach.breached=1;slBreachSound('crash');
    msg('🚪💥 De bröt sig in! Zombien stapplar in genom '
     +(slBreach.winHp<=0?'fönstret':'dörren')+'!');
    /* zombien kommer in genom dörren/fönstret — aldrig spawn mitt i rummet */
    try{
     const src=(typeof slOutMobs!=='undefined'&&slOutMobs&&
      slOutMobs.find(m=>m&&!m.dead))||null;
     const m=src?Object.assign({},src):{t:1,lv:2,hp:60,mhp:60,r:14,ph:0,db:{},dmg:9,sp:40,acd:.4,xp:11,aggro:1};
     m.dead=0;m.aggro=1;
     if(slBreach.winHp<=0){const w=slHouseWindows(slBreach.house)[0];
      if(w&&w.wall==='vast'){m.x=3.7*T;m.y=w.y*T}
      else if(w&&w.wall==='ost'){m.x=15.3*T;m.y=w.y*T}
      else{m.x=(w?w.x:9.5)*T;m.y=4.7*T}}
     else{m.x=10*T;m.y=12.4*T}
     m.hx=P.x;m.hy=P.y;
     if(typeof mobs!=='undefined')mobs.push(m);
     if(typeof slStagger==='function')
      slStagger(m,Math.atan2(P.y-m.y,P.x-m.x),130);
     if(src)src.dead=1;
    }catch(e){}
    setTimeout(()=>{slBreach.active=0;slBreach.breached=0},4000);
   }
  }
  /* varningstext med antal + hållfasthet */
  if(!slBreachWarnEl){
   slBreachWarnEl=document.createElement('div');slBreachWarnEl.id='slBreachWarn';
   slBreachWarnEl.style.cssText='position:fixed;left:50%;top:11%;transform:translateX(-50%);z-index:7;pointer-events:none;background:rgba(60,8,8,.85);border:1px solid #ff5a4d;color:#ffd9d2;border-radius:10px;padding:6px 12px;font:700 14px system-ui;white-space:nowrap';
   document.body.append(slBreachWarnEl);
  }
  slBreachWarnEl.hidden=false;
  slBreachWarnEl.textContent='⚠️ '+slBreach.attackers
   +' zombie'+(slBreach.attackers>1?'s':'')+' vid dörren ↓ · dörr '
   +Math.max(0,Math.round(slBreach.hp/slBreach.max*100))+'%'
   +(slBreach.planks?' · plankor '+slBreach.planks:'')
   +' · fönster '+Math.max(0,Math.round(slBreach.winHp/(slBreach.winMax||55)*100))+'%';
 }catch(e){}
},350);
/* dörr/fönster ritas med skak, sprickor, händer, ansikte, skuggor */
try{const _dmi3=drawMobIcons;drawMobIcons=function(){
 const r=_dmi3.apply(this,arguments);
 try{
  if(!slBreach.active||typeof Z==='undefined'||!Z)return r;
  const tm=performance.now()/1000;
  const hitAge=Date.now()-(slBreach.hitT-1250);
  const shake=hitAge<320?Math.sin(hitAge/28)*4*(1-hitAge/320):0;
  const drawDoor=(x,y,inside)=>{
   g.save();g.translate(x+shake,y);
   /* skugga under dörren + fötter som rör sig */
   g.fillStyle='rgba(0,0,0,.55)';
   g.beginPath();g.ellipse(0,34,30,7,0,0,7);g.fill();
   for(let i=0;i<slBreach.attackers;i++){
    const fx=-18+i*16+Math.sin(tm*3+i*2)*5;
    g.fillStyle='rgba(20,26,16,.85)';
    g.beginPath();g.ellipse(fx,35,7,3.4,0,0,7);g.fill();
   }
   g.fillStyle=slBreach.breached?'#2a1c10':'#5a3d22';
   g.fillRect(-26,-34,52,68);
   g.strokeStyle='#33220f';g.lineWidth=3;g.strokeRect(-26,-34,52,68);
   g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;
   for(const dx of[-13,0,13]){g.beginPath();g.moveTo(dx,-34);
    g.lineTo(dx,34);g.stroke()}
   /* sprickor efter skada */
   const dmgP=1-Math.max(0,slBreach.hp)/slBreach.max;
   g.strokeStyle='rgba(10,6,2,.9)';g.lineWidth=2.4;
   const cracks=Math.floor(dmgP*6);
   for(let i=0;i<cracks;i++){
    g.beginPath();let cx=-18+i*7,cy=-26+i*4;g.moveTo(cx,cy);
    for(let s2=0;s2<4;s2++){cx+=(i%2?7:-5);cy+=13;g.lineTo(cx,cy)}
    g.stroke();
   }
   /* barrikadplankor, går sönder en efter en */
   for(let i=0;i<slBreach.planks;i++){
    g.save();g.rotate((i%2?.14:-.12));
    g.fillStyle='#a87a48';g.fillRect(-34,-24+i*20,68,13);
    g.fillStyle='#8a5f36';g.fillRect(-34,-13+i*20,68,3);
    g.restore();
   }
   if(slBreach.breached){
    g.fillStyle='rgba(0,0,0,.88)';g.fillRect(-20,-28,40,62);
   }
   g.restore();
  };
  const drawWindow=(x,y,wall)=>{
   const side=wall==='vast'||wall==='ost';
   const W2=side?20:28,H2=side?27:19;
   g.save();g.translate(x+shake*.6,y);
   g.fillStyle='rgba(0,0,0,.5)';g.fillRect(-W2-4,-H2-4,(W2+4)*2,(H2+4)*2);
   g.fillStyle='rgba(16,24,30,.95)';g.fillRect(-W2,-H2,W2*2,H2*2);
   /* zombieansikte + händer i fönstret */
   const bob=Math.sin(tm*2.4)*3;
   g.fillStyle='#5f7a3a';
   g.beginPath();g.arc(0,-4+bob,13,0,7);g.fill();
   g.fillStyle='#1a0a0a';g.fillRect(-7,-8+bob,4,4);g.fillRect(3,-8+bob,4,4);
   g.fillStyle='#3a0d10';g.fillRect(-5,4+bob,10,4);
   g.strokeStyle='#4a6330';g.lineCap='round';g.lineWidth=7;
   for(const sd of[-1,1]){
    const hy=8+Math.sin(tm*5+sd*2)*7;
    g.beginPath();g.moveTo(sd*26,24);g.lineTo(sd*15,hy);g.stroke();
    g.fillStyle='#5f7a3a';g.beginPath();g.arc(sd*15,hy,6,0,7);g.fill();
   }
   /* glassprickor */
   const dmgP=1-Math.max(0,slBreach.winHp)/(slBreach.winMax||55);
   g.strokeStyle='rgba(210,235,255,.85)';g.lineWidth=1.6;
   const cracks=Math.floor(dmgP*7);
   for(let i=0;i<cracks;i++){
    const a=i*2.4;g.beginPath();g.moveTo(0,0);
    g.lineTo(Math.cos(a)*(14+i*3),Math.sin(a)*(12+i*2.4));g.stroke();
   }
   g.strokeStyle='#4a3421';g.lineWidth=5;g.strokeRect(-W2,-H2,W2*2,H2*2);
   g.beginPath();g.moveTo(0,-H2);g.lineTo(0,H2);
   g.moveTo(-W2,0);g.lineTo(W2,0);g.stroke();
   g.fillStyle='#7a5a38';g.fillRect(-W2-3,H2,W2*2+6,5);
   g.restore();
  };
  if(inHouse()===slBreach.house){
   drawDoor(10*T,11.7*T,true);
   const wins=slHouseWindows(slBreach.house);
   wins.forEach((w,i)=>{if(i===0)drawWindow(w.x*T,w.y*T,w.wall);
    else slDrawWindowPlain(w.x*T,w.y*T,w.wall)});
  }else if(slOutdoor()&&Z.z===slHouseZone(slBreach.house)){
   const h=HOUSES[slBreach.house];
   if(h){drawDoor((h[0]+h[2]/2+.5)*T,(h[1]+h[3])*T+16,false);
    /* fönster på sydfasaden, bredvid dörren — inte på taket */
    drawWindow((h[0]+1.4)*T,(h[1]+h[3])*T-30,'norr')}
  }
 }catch(e){}
 return r}}catch(e){}


/* reparera itemfält efter laddning (fixItem hann före wrap) + probe-access */
window.SLLOOT=LOOT;window.SLlootReady=lootReady;
try{const _sws=slWepSync;slWepSync=function(){
 try{
  if(typeof hero!=='undefined'&&hero){
   const byName={};for(const k in SLWEAPONS)byName[SLWEAPONS[k].n]=k;
   for(const it of[...(hero.bag||[]),hero.eq&&hero.eq.vapen].filter(Boolean)){
    if(!it.slW&&byName[it.n]&&it.s==='vapen'){
     it.slW=byName[it.n];
     const rec=(SL2.weapons||[]).find(w=>w.id===it.id);
     it.dur=rec?rec.dur:(SL2.eqW===it.id?SL2.weapon.dur:100);
    }
    if(!it.slItem&&typeof SLITEMS!=='undefined'){
     for(const k in SLITEMS)if(SLITEMS[k].n===it.n&&it.s==='ring'){
      it.slItem=k;it.count=SL2[SLITEM_COUNTER[k]]||it.count||0}
    }
   }
  }
 }catch(e){}
 return _sws.apply(this,arguments)}}catch(e){}


/* ===== v18 · Läskigare zombies (8 varianter, 18 vinklar) + zombiekluster ×8 =====
   Robin godkände sprite-arket 2026-12-26 ("Ok pusha alla"). Designen är
   portad från förhandsvisningen (render.py) till canvas: blek grågrön hud,
   ådror, insjunkna mjölkiga ögon, öppen mun med tänder och mörkt blod,
   trasiga smutsiga kläder, lutande huvud, armar framåt, släpande gång.
   Sprite-cache per variant+vinkel+gångfas (och kluster per antal kvar)
   så mobilen inte ritar om figurerna varje frame. */
const SLZ_VAR={
 sjukskoterska:{namn:'Sjuksköterska',skin:'#a8b09a',skinD:'#7d8a72',cloth:'#7e8f8c',clothD:'#5a6a67',pants:'#6b7a76',hair:'#4a3826',style:'bun',extra:'nurse',build:.92,tilt:.16,wound:'neck'},
 polis:{namn:'Polis',skin:'#9aa48c',skinD:'#707a62',cloth:'#333d4d',clothD:'#232b38',pants:'#2b3342',hair:'#2a2a2a',style:'cap',extra:'police',build:1.06,tilt:-.12,wound:'arm'},
 bonde:{namn:'Bonde',skin:'#a3a184',skinD:'#7a775f',cloth:'#6e5a43',clothD:'#4f4030',pants:'#4c5a6b',hair:'#5c4a33',style:'hat',extra:'farmer',build:1.04,tilt:.10,wound:'cheek'},
 vanlig_kvinna:{namn:'Vanlig (kvinna)',skin:'#abb39b',skinD:'#828c74',cloth:'#6b5560',clothD:'#4d3d45',pants:'#4a4a52',hair:'#3a2c22',style:'long',extra:'dress',build:.90,tilt:-.18,wound:'mouth'},
 vanlig_man:{namn:'Vanlig (man)',skin:'#9da58e',skinD:'#747e66',cloth:'#5c6156',clothD:'#41463d',pants:'#3f454e',hair:'#33302b',style:'messy',extra:'hoodie',build:1,tilt:.13,wound:'arm'},
 aldre_man:{namn:'Äldre man',skin:'#a9ab97',skinD:'#7f816d',cloth:'#5e5648',clothD:'#443e33',pants:'#54504a',hair:'#8a8a82',style:'bald',extra:'cardigan',build:.94,tilt:.20,wound:'neck'},
 arbetare:{namn:'Arbetare',skin:'#98a184',skinD:'#6e775c',cloth:'#8a6f35',clothD:'#665227',pants:'#4e4a42',hair:'#2e2620',style:'messy',extra:'vest',build:1.08,tilt:-.09,wound:'cheek'},
 tonaring:{namn:'Tonåring',skin:'#aeb59e',skinD:'#858d76',cloth:'#54606e',clothD:'#3d4652',pants:'#3c4148',hair:'#241d18',style:'messy',extra:'hoodie',build:.86,tilt:.15,wound:'mouth'}};
const SLZ_KEYS=Object.keys(SLZ_VAR);
/* klustrets åtta: (variant, framåt, sida, gångfas, skala) — samma som arket */
const SLZ_CLUSTER=[
 ['polis',15,-17,0,1],['sjukskoterska',17,0,2.1,.97],['arbetare',15,17,4,1.02],
 ['vanlig_kvinna',1,-25,1.2,.96],['bonde',2,-8,3.3,1],['vanlig_man',1,9,5.1,.99],
 ['tonaring',0,25,.7,.94],['aldre_man',-13,0,2.8,.98]];
/* vilka som faller ur först när klustrets liv sjunker (bakre först) */
const SLZ_FALL=[7,6,3,5,4,2,0,1];
function slzShade(hex,f){const n=parseInt(hex.slice(1),16);
 let r=n>>16&255,g=n>>8&255,b=n&255;
 if(f<0){r*=1+f;g*=1+f;b*=1+f}else{r+=(255-r)*f;g+=(255-g)*f;b+=(255-b)*f}
 return 'rgb('+(r|0)+','+(g|0)+','+(b|0)+')'}
function slzCol(hex,a){const n=parseInt(hex.slice(1),16);
 return 'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+(a==null?1:a/255)+')'}
/* en zombie i 18 vinklar: idx 0=vänster profil, 4-5 fram, 9 höger profil, 13-14 bak.
   cy = marklinje, t = gångfas. Port av render.py draw_zombie. */
function slzFigure(q,cx,cy,S,idx,t,v,phase,scale,olon,olat){
 const th=Math.PI-idx*Math.PI/9,cf=Math.cos(th),sf=Math.sin(th),K=.45;
 S*=scale||1;const ph=t+(phase||0);
 const bob=Math.abs(Math.sin(ph))*1.1-.4+(Math.sin(ph*2.7)>.86?.5:0);
 const sway=Math.sin(ph)*1.6;
 const P=(lon,lat,h)=>{lon+=olon||0;lat+=olat||0;
  return[cx+(lon*cf-lat*sf)*S,cy+((lon*sf+lat*cf)*K-h-bob)*S]};
 const D=(lon,lat)=>(lon+(olon||0))*sf+(lat+(olat||0))*cf;
 const skin=v.skin,skinD=v.skinD,cloth=v.cloth,clothD=v.clothD,pants=v.pants,
  hair=v.hair,ink='rgba(28,26,22,.78)',b=v.build;
 const line=(a,b2,col,w)=>{q.strokeStyle=col;q.lineWidth=Math.max(1,w);
  q.lineCap='round';q.beginPath();q.moveTo(a[0],a[1]);q.lineTo(b2[0],b2[1]);q.stroke()};
 const ell=(p,rx,ry,col,ol,w)=>{q.beginPath();q.ellipse(p[0],p[1],Math.max(.4,rx),Math.max(.4,ry),0,0,6.29);
  q.fillStyle=col;q.fill();if(ol){q.strokeStyle=ol;q.lineWidth=Math.max(.6,w||1);q.stroke()}};
 const poly=(pts,col,ol,w)=>{q.beginPath();pts.forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));
  q.closePath();q.fillStyle=col;q.fill();
  if(ol){q.strokeStyle=ol;q.lineWidth=Math.max(.6,w||1);q.lineJoin='round';q.stroke()}};
 const arc=(p,rx,ry,a0,a1,col,w)=>{q.beginPath();
  q.ellipse(p[0],p[1],Math.max(.4,rx),Math.max(.4,ry),0,a0*Math.PI/180,a1*Math.PI/180);
  q.strokeStyle=col;q.lineWidth=Math.max(.6,w);q.lineCap='round';q.stroke()};
 const parts=[];const part=(d,fn)=>parts.push([d,fn]);
 /* ben: längre, realistiska proportioner (total ~64 enheter), ena benet släpar */
 for(const sd of[-1,1]){
  const sw=Math.sin(ph+(sd<0?0:Math.PI));
  const lift=Math.max(0,Math.cos(ph+(sd<0?0:Math.PI)))*2.2;
  const drag=sd>0?1.5:0;
  const hip=P(-.5,sd*3.4*b,30),knee=P(sw*4.5-drag,sd*3.8*b,16+lift*.4),
   foot=P(sw*7-drag*1.6+1.5,sd*4*b,lift),dep=D(0,sd*4);
  part(dep-.5,()=>{
   const col=dep>-2?pants:slzShade(pants,-.25);
   line(hip,knee,col,6.4*b*S);line(knee,foot,col,5.2*b*S);
   line([knee[0],knee[1]+3*S],[foot[0],foot[1]-2*S],slzShade(pants,-.3),1.1*S);
   if(sd>0)ell([foot[0]+cf*2.2*S,foot[1]+1.2*S],3.4*S,1.7*S,skinD);
   else ell([foot[0]+cf*2*S,foot[1]+S],3.8*S,1.9*S,'#3a342c')});
 }
 if(v.style==='long')part(D(-4,0)-1,()=>{
  const hw=(5.5+4.5*Math.abs(sf))*b*S,top=P(-2.5,sway*.3,58);
  poly([[top[0]-hw*.82,top[1]+2*S],[top[0]+hw*.82,top[1]+2*S],
   [top[0]+hw*.72,top[1]+20*S],[top[0]+hw*.34,top[1]+17*S],
   [top[0],top[1]+23*S],[top[0]-hw*.38,top[1]+17*S],
   [top[0]-hw*.74,top[1]+19*S]],hair,ink,.7*S);
  for(let i=-2;i<=2;i++)line([top[0]+i*hw*.32,top[1]+3*S],
   [top[0]+i*hw*.36,top[1]+21*S],slzShade(hair,.18),.8*S)});
 /* torso: lutande hållning, smuts, trasor, yrkesdetaljer */
 part(0,()=>{
  const hw=(4.6+5.6*Math.abs(sf))*b,cxp=P(.8,sway*.25,0)[0];
  const shY=P(0,0,47)[1],hipY=P(0,0,28)[1],lean=cf*2.2*S;
  poly([[cxp-hw*.72*S+lean,shY-1.5*S],[cxp-hw*S+lean,shY+3*S],
   [cxp-hw*.92*S,(shY+hipY)/2],[cxp-hw*.78*S,hipY],[cxp+hw*.78*S,hipY],
   [cxp+hw*.92*S,(shY+hipY)/2],[cxp+hw*S+lean,shY+3*S],
   [cxp+hw*.72*S+lean,shY-1.5*S]],cloth,ink,.8*S);
  poly([[cxp+hw*.35*S+lean,shY],[cxp+hw*S+lean,shY],
   [cxp+hw*.82*S,hipY],[cxp+hw*.3*S,hipY]],clothD);
  line([cxp-hw*.45*S+lean,shY+2*S],[cxp-hw*.4*S,hipY-2*S],slzShade(cloth,.16),1.6*S);
  for(const[fx,fy,r,col]of[[-.4,.35,2.2,'#4a4238'],[.45,.7,1.8,'#3f382f'],
   [.1,.55,1.5,'#5a2320'],[-.55,.8,1.3,'#4e1f1c']])
   ell([cxp+fx*hw*S,shY+(hipY-shY)*fy],r*S,r*.75*S,slzCol(col,150));
  for(let i=0;i<4;i++){const x=cxp-hw*.7*S+i*hw*.45*S;
   poly([[x,hipY-S],[x+hw*.22*S,hipY-S],[x+hw*.1*S,hipY+2.2*S]],clothD)}
  if(Math.abs(sf)>.25){const front=sf>0;
   if(v.extra==='nurse'&&front){
    line([cxp,shY+3*S],[cxp,hipY-3*S],clothD,S);
    ell([cxp+hw*.45*S,shY+6*S],1.7*S,1.7*S,slzCol('#8c2f2a',220));
    line([cxp+hw*.45*S-1.1*S,shY+6*S],[cxp+hw*.45*S+1.1*S,shY+6*S],'#d8d4c8',.9*S);
    line([cxp+hw*.45*S,shY+4.9*S],[cxp+hw*.45*S,shY+7.1*S],'#d8d4c8',.9*S)}
   if(v.extra==='police'){
    line([cxp-hw*.8*S,shY+4*S],[cxp+hw*.8*S,shY+4*S],clothD,1.4*S);
    if(front){ell([cxp-hw*.45*S,shY+7*S],1.5*S,1.8*S,'#a8894a');
     line([cxp,shY+4*S],[cxp,hipY-2*S],'#1d232e',1.6*S)}
    else for(let i=0;i<3;i++){const wd=[.62,.5,.62][i];
     line([cxp-hw*wd*S,shY+(6+i*3.4)*S],[cxp+hw*wd*S,shY+(6+i*3.4)*S],
      slzCol('#c9c4b4',190),1.5*S)}}
   if(v.extra==='farmer'&&front){
    poly([[cxp-hw*.55*S,shY+8*S],[cxp+hw*.55*S,shY+8*S],
     [cxp+hw*.7*S,hipY],[cxp-hw*.7*S,hipY]],'#46586a');
    line([cxp-hw*.5*S,shY+S],[cxp-hw*.5*S,shY+8*S],'#46586a',2.4*S);
    line([cxp+hw*.5*S,shY+S],[cxp+hw*.5*S,shY+8*S],'#46586a',2.4*S);
    line([cxp-hw*.8*S,shY+5*S],[cxp+hw*.8*S,shY+5*S],slzCol('#7a4a3a',160),1.2*S)}
   if(v.extra==='vest'){
    poly([[cxp-hw*.75*S,shY+S],[cxp+hw*.75*S,shY+S],
     [cxp+hw*.65*S,hipY-4*S],[cxp-hw*.65*S,hipY-4*S]],'#9a7a30');
    line([cxp-hw*.7*S,shY+9*S],[cxp+hw*.7*S,shY+9*S],slzCol('#b9bcc0',200),1.8*S);
    line([cxp-hw*.68*S,shY+14*S],[cxp+hw*.68*S,shY+14*S],slzCol('#b9bcc0',170),1.8*S)}
   if(v.extra==='hoodie'&&front){
    arc([cxp+lean,shY+2*S],hw*.55*S,4.5*S,20,160,clothD,2.2*S);
    line([cxp,shY+5*S],[cxp,hipY-4*S],clothD,1.1*S)}
   if(v.extra==='cardigan'&&front){
    line([cxp,shY+2*S],[cxp,hipY-2*S],slzShade(cloth,.22),2*S);
    for(let i=0;i<3;i++)ell([cxp,shY+(7+i*5)*S],.7*S,.7*S,'#2e2a24')}
   if(v.extra==='dress')
    poly([[cxp-hw*.85*S,hipY-6*S],[cxp+hw*.85*S,hipY-6*S],
     [cxp+hw*1.05*S,hipY+5*S],[cxp-hw*1.05*S,hipY+5*S]],clothD);
   if(!front){ /* riven rygg med sår */
    poly([[cxp-hw*.28*S,shY+5*S],[cxp+hw*.18*S,shY+6.5*S],
     [cxp+hw*.3*S,shY+12*S],[cxp-hw*.05*S,shY+14*S],
     [cxp-hw*.34*S,shY+10*S]],slzCol('#3d2f2a',205));
    ell([cxp,shY+9.5*S],hw*.2*S,2.6*S,slzCol('#5a2320',175));
    line([cxp+hw*.05*S,shY+12*S],[cxp+hw*.12*S,shY+16*S],slzCol('#4e1f1c',180),1.1*S)}}});
 /* armar framåt, långa fingrar, ådriga underarmar */
 for(const sd of[-1,1]){
  const asw=Math.sin(ph*.9+sd*1.7)*2.4;
  const sh=P(1.5,sd*7.6*b,45.5);let el=P(10.5,sd*8.6*b,39+asw*.5),
   ha=P(19.5,sd*8.2*b,36+asw);
  if(sf>.55){el=[el[0]+sd*2.5*S,el[1]+3*S];ha=[ha[0]-sd*2*S,ha[1]+6.5*S]}
  const dep=D(12,sd*8);
  part(dep,()=>{
   line(sh,el,dep>-3?cloth:clothD,5.6*b*S);
   line(el,ha,dep>-3?skin:skinD,4.2*b*S);
   line([el[0],el[1]-S],[ha[0],ha[1]-S],slzCol('#5c6650',170),.8*S);
   if(v.wound==='arm'&&sd>0){
    const mid=[(el[0]+ha[0])/2,(el[1]+ha[1])/2];
    ell(mid,1.8*S,1.3*S,slzCol('#5a2320',210));
    line([mid[0],mid[1]+S],[mid[0]+.6*S,mid[1]+4*S],slzCol('#4e1f1c',190),S)}
   ell(ha,(sf>.55?3.1:2.3)*S,(sf>.55?2.7:2)*S,skin);
   for(let fi=0;fi<4;fi++){const spread=(fi-1.5)*1.5;
    let tip=P(24.5+(fi===1||fi===2?1.2:0),sd*8.2*b+spread,35+asw-spread*.4);
    if(sf>.55)tip=[ha[0]+spread*1.7*S,ha[1]+(4.6+(fi===1||fi===2?1:0))*S];
    line(ha,tip,skin,1.25*S);ell(tip,.75*S,.65*S,skinD)}});
 }
 /* huvud: lutande, insjunket, mjölkiga ögon, öppen mun */
 part(D(3,0)+2,()=>{
  const tilt=v.tilt+Math.sin(ph*.7)*.05,hc=P(3.2,sway*.35,54.5);
  const hx=hc[0]+tilt*7*S,hy=hc[1]+Math.abs(tilt)*3*S;
  const rx=(4.4+2.6*Math.abs(sf))*b*S,ry=7.6*b*S;
  const neck=P(2.2,sway*.3,48);
  line(neck,[hx,hy+ry*.75],skinD,4.6*b*S);
  if(v.wound==='neck'&&sf>-.4){
   ell([neck[0]+2.4*S,neck[1]-S],1.7*S,1.3*S,slzCol('#5a2320',220));
   line([neck[0]+2.4*S,neck[1]],[neck[0]+3*S,neck[1]+4.5*S],slzCol('#4e1f1c',200),1.2*S)}
  ell([hx,hy],rx,ry,skin,ink,.8*S);
  ell([hx+rx*.42,hy+ry*.15],rx*.62,ry*.82,slzCol(skinD,110));
  ell([hx-rx*.35,hy-ry*.35],rx*.45,ry*.4,slzShade(skin,.14));
  ell([hx,hy+ry*.62],rx*.62,ry*.42,slzCol(skinD,90));
  const front=sf>.22,profile=Math.abs(sf)<=.55,back=sf<-.35,style=v.style;
  if(style==='messy'||style==='bun'||style==='long'){
   arc([hx,hy-ry*.10],rx*1.02,ry*.98,180,360,hair,5.2*b*S);
   for(let i=0;i<7;i++){const fx=-.9+.3*i;
    line([hx+fx*rx,hy-ry*.92+Math.abs(fx)*ry*.35],
     [hx+fx*rx*1.05,hy-ry*.25+((i*37)%3)*1.1*S],hair,2*S)}
   if(style==='bun')ell([hx-cf*rx*.85,hy-ry*.85],2.6*S,2.4*S,hair,ink,.6*S);
   if(back){ell([hx,hy+ry*.05],rx*.98,ry*.95,hair);
    for(let i=-2;i<=2;i++)line([hx+i*rx*.35,hy-ry*.8],
     [hx+i*rx*.4,hy+ry*.75],slzShade(hair,.16),.65*S)}}
  else if(style==='bald'){
   arc([hx,hy],rx,ry*.98,165,255,hair,2.6*b*S);
   arc([hx,hy],rx,ry*.98,285,375,hair,2.6*b*S);
   ell([hx-rx*.3,hy-ry*.55],rx*.4,ry*.28,slzShade(skin,.18))}
  else if(style==='cap'){
   ell([hx,hy-ry*.72],rx*1.06,ry*.5,'#2b3342',ink,.7*S);
   ell([hx+cf*rx*1.05,hy-ry*.45],rx*.62,1.5*S,'#1d232e');
   if(front)ell([hx,hy-ry*.78],1.3*S,1.3*S,'#a8894a');
   if(back)ell([hx,hy+ry*.1],rx*.95,ry*.8,slzCol(skinD,60))}
  else if(style==='hat'){
   ell([hx,hy-ry*.62],rx*1.65,2.1*S,'#9a8552',ink,.7*S);
   ell([hx,hy-ry*.88],rx*.95,ry*.48,'#8a7648',ink,.7*S);
   line([hx-rx*1.5,hy-ry*.55],[hx+rx*1.5,hy-ry*.68],'#6e5a38',S)}
  if(style==='bun'&&v.extra==='nurse'&&!back){
   poly([[hx-rx*.75,hy-ry*.95],[hx+rx*.75,hy-ry*.95],
    [hx+rx*.55,hy-ry*1.3],[hx-rx*.55,hy-ry*1.3]],'#c9ccc2',ink,.6*S);
   line([hx-1.2*S,hy-ry*1.12],[hx+1.2*S,hy-ry*1.12],'#8c2f2a',S);
   line([hx,hy-ry*1.12-1.2*S],[hx,hy-ry*1.12+1.2*S],'#8c2f2a',S)}
  if(back){ell([hx+rx*.9,hy+ry*.05],1.3*S,1.9*S,skinD);return}
  const eyeY=hy-ry*.12;
  const eye=(ex,ey,r)=>{r=r||1.35;
   ell([ex,ey],r*1.25*S,r*1.05*S,'#3d4038');
   ell([ex,ey+.2*S],r*.66*S,r*.58*S,'#b9bda6');
   ell([ex,ey],r*.34*S,r*.34*S,'#22241f');
   arc([ex,ey-.4*S],r*1.3*S,r*1.1*S,200,340,'#4c5244',.9*S)};
  if(front){
   const sep=rx*.42;
   eye(hx-sep,eyeY+tilt*4*S);eye(hx+sep,eyeY-tilt*4*S);
   line([hx,eyeY+1.6*S],[hx-.8*S,eyeY+4.2*S],skinD,1.1*S);
   for(const[x0,y0,x1,y1]of[[-.75,-.5,-.45,.05],[.7,-.62,.42,-.1],
    [-.6,.35,-.3,.62],[.62,.3,.35,.55]])
    line([hx+x0*rx,hy+y0*ry],[hx+x1*rx,hy+y1*ry],slzCol('#5c6650',165),.75*S);
   const my=hy+ry*.58,mw=rx*.46;
   ell([hx,my],mw,ry*.26,'#38120f');
   ell([hx,my+ry*.1],mw*.7,ry*.15,'#5a1f1a');
   for(let i=0;i<4;i++){const tx=hx-mw*.75+i*mw*.5;
    poly([[tx,my-ry*.2],[tx+mw*.34,my-ry*.2],[tx+mw*.17,my-ry*.02]],'#b8b096')}
   for(let i=0;i<3;i++){const tx=hx-mw*.55+i*mw*.55;
    poly([[tx,my+ry*.22],[tx+mw*.32,my+ry*.22],[tx+mw*.16,my+ry*.06]],'#a89f83')}
   arc([hx,my],mw*1.25,ry*.34,15,165,slzCol('#4e1f1c',215),1.7*S);
   line([hx-mw*.5,my+ry*.3],[hx-mw*.42,my+ry*.78],slzCol('#4e1f1c',205),1.5*S);
   line([hx+mw*.35,my+ry*.3],[hx+mw*.45,my+ry*.66],slzCol('#5a2320',190),1.2*S);
   if(v.wound==='cheek'){
    line([hx+rx*.55,eyeY+3*S],[hx+rx*.78,eyeY+6.5*S],slzCol('#5a2320',220),1.4*S);
    line([hx+rx*.72,eyeY+3.4*S],[hx+rx*.9,eyeY+6*S],slzCol('#4e1f1c',190),1.1*S)}}
  else if(profile){
   eye(hx+cf*rx*.55,eyeY,1.45);
   line([hx+cf*rx*.75,eyeY+1.8*S],[hx+cf*rx*1.05,eyeY+4.4*S],skinD,1.6*S);
   const my=hy+ry*.58;
   ell([hx+cf*rx*.72,my],rx*.34,ry*.24,'#38120f');
   for(let i=0;i<2;i++){const tx=hx+cf*rx*(.5+i*.3);
    poly([[tx,my-ry*.18],[tx+cf*1.4*S,my-ry*.18],[tx+cf*.7*S,my-ry*.02]],'#b8b096')}
   line([hx+cf*rx*.8,my+ry*.28],[hx+cf*rx*.85,my+ry*.8],slzCol('#4e1f1c',205),1.5*S);
   line([hx-cf*rx*.4,hy-ry*.6],[hx-cf*rx*.1,hy-ry*.05],slzCol('#5c6650',160),.8*S);
   ell([hx-cf*rx*.55,hy+ry*.05],1.3*S,1.9*S,skinD)}
  else{eye(hx+cf*rx*.7,eyeY,1.25);
   ell([hx+cf*rx*.8,hy+ry*.58],rx*.26,ry*.2,'#38120f')}});
 parts.sort((a,b2)=>a[0]-b2[0]);
 for(const[,fn]of parts)fn();
}
/* sprite-cache: variant/kluster + vinkel + gångfas-bucket (+ vit träffblixt) */
const slzCache=new Map();
function slzSprite(key,w,h,drawFn){
 let c=slzCache.get(key);
 if(c){slzCache.delete(key);slzCache.set(key,c);return c}
 c=document.createElement('canvas');c.width=w;c.height=h;
 drawFn(c.getContext('2d'));
 slzCache.set(key,c);
 while(slzCache.size>260)slzCache.delete(slzCache.keys().next().value);
 return c}
const SLZ_S=1.42; /* spelstorlek: zombie ~91 px hög, som spelaren */
function slzZombieSprite(varKey,idx,phaseB,flash){
 const base=slzSprite('z|'+varKey+'|'+idx+'|'+phaseB,144,134,q=>{
  slzFigure(q,72,122,SLZ_S,idx,phaseB/10*Math.PI*2,SLZ_VAR[varKey],0,1,0,0)});
 if(!flash)return base;
 return slzSprite('zf|'+varKey+'|'+idx+'|'+phaseB,144,134,q=>{
  q.drawImage(base,0,0);q.globalCompositeOperation='source-in';
  q.fillStyle='rgba(255,246,230,.92)';q.fillRect(0,0,144,134)})}
function slzAliveMembers(count){
 const gone=new Set(SLZ_FALL.slice(0,8-count));
 return SLZ_CLUSTER.map((m,i)=>[m,i]).filter(([,i])=>!gone.has(i))}
function slzClusterSprite(count,idx,phaseB,flash){
 const base=slzSprite('k|'+count+'|'+idx+'|'+phaseB,244,150,q=>{
  const th=Math.PI-idx*Math.PI/9,cf=Math.cos(th),sf=Math.sin(th);
  const t=phaseB/10*Math.PI*2;
  const squeeze=1-.05*(.5+.5*Math.sin(t*.8));
  const order=slzAliveMembers(count).slice()
   .sort((a,b2)=>(a[0][1]*sf+a[0][2]*cf)-(b2[0][1]*sf+b2[0][2]*cf));
  for(const[[name,lon,lat,ph,sc]]of order)
   slzFigure(q,122,136,SLZ_S,idx,t,SLZ_VAR[name],ph,sc,lon*squeeze,lat*squeeze)});
 if(!flash)return base;
 return slzSprite('kf|'+count+'|'+idx+'|'+phaseB,244,150,q=>{
  q.drawImage(base,0,0);q.globalCompositeOperation='source-in';
  q.fillStyle='rgba(255,246,230,.92)';q.fillRect(0,0,244,150)})}
const slzCount=m=>m&&m.slCluster?
 Math.max(1,Math.min(8,Math.ceil(Math.max(0,m.hp)/Math.max(1,m.mhp)*8))):1;
/* variant passar platsen: sjukhus=sjuksköterska, polisstation=polis,
   bondgård=bonde, verkstad/industri=arbetare, skola=tonåring … */
const SLZ_KIND={sjukhus:'sjukskoterska',med:'sjukskoterska',polis:'polis',
 'gård':'bonde',verkstad:'arbetare',industri:'arbetare',lager:'arbetare',
 hamn:'arbetare',skola:'tonaring'};
const slzHash=s=>{let h=0;const str=String(s||'');
 for(let i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))|0;return Math.abs(h)};
function slzVariantFor(m){
 if(m.slVar&&SLZ_VAR[m.slVar])return m.slVar;
 const cid=String(m.cid||'');
 const hus=cid.match(/^alv:hus(\d+):/);
 if(hus){const kind=(HOUSES[+hus[1]]||[])[5];
  if(SLZ_KIND[kind])return m.slVar=SLZ_KIND[kind];
  const mix=['vanlig_kvinna','vanlig_man','aldre_man','tonaring'];
  return m.slVar=mix[slzHash(cid)%mix.length]}
 let best=null,bd=1e9;
 for(const h of HOUSES){
  const d=Math.hypot((h[0]+h[2]/2)*T-m.x,(h[1]+h[3]/2)*T-m.y);
  if(d<bd){bd=d;best=h}}
 if(best&&bd<12*T&&SLZ_KIND[best[5]])return m.slVar=SLZ_KIND[best[5]];
 if(best&&bd<12*T&&(best[5]==='mat'||best[5]==='bok')){
  const mix=['vanlig_kvinna','vanlig_man','aldre_man','tonaring','arbetare'];
  return m.slVar=mix[slzHash(cid||(m.x+'_'+m.y))%mix.length]}
 return m.slVar=SLZ_KEYS[slzHash(cid||(Math.round(m.x)+'_'+Math.round(m.y)))%8]}
/* kluster-camps: centrum + runt sjukhuset. Samma cid hos alla spelare =
   samma kluster syns/skadas/dör delat via befintliga camp/mob-synk. */
try{const _gen18=GEN11.lindbyn;GEN11.lindbyn=function(Z,R,carve,P2){
 _gen18.apply(this,arguments);
 const add=(id,tx,ty)=>{
  if(Z.camps.some(c=>c.id===id))return;
  if(Z.M[Math.round(ty)*Z.N+Math.round(tx)]!==0)return;
  Z.camps.push({id,x:(tx+.5)*T,y:(ty+.5)*T,t:1,lv:5,slCluster:1})};
 add('alv:kluster:centrum',101,110);
 add('alv:kluster:sjukhus',152,74);
}}catch(e){}
try{const _mk18=mkMobFrom;mkMobFrom=function(t,lv,x,y,o){
 const m=_mk18.apply(this,arguments);
 try{if(m&&t<=1){
  if(o&&String(o.cid||'').startsWith('alv:kluster')){
   m.slCluster=1;m.el=0;m.r=22;m.sp=28; /* långsam mur */
   m.mhp=m.hp=Math.round(MT[1].hp*(1+.35*(lv-1))*7.5); /* ~8 zombies liv */
   m.dmg=MT[1].dmg*(1+.25*(lv-1))*2; /* hårdare klösning */
   m.xp=Math.round(MT[1].xp*(1+.3*(lv-1))*8);
   m.slHome={x,y};m.slShown=8;
  }else slzVariantFor(m);
 }}catch(e){}
 return m}}catch(e){}
/* namnplatta: Zombiekluster ×N i stället för Zombie nivå */
try{const _tag18=tag;tag=function(x,y,name,col,hp,font){
 try{if(/^Zombie \d+$/.test(name)&&typeof mobs!=='undefined'){
  const m=mobs.find(o=>o.slCluster&&!o.dead&&Math.abs(o.x-x)<3&&y<o.y-90);
  if(m)name='Zombiekluster ×'+slzCount(m)+' · '+m.lv;
 }}catch(e){}
 return _tag18.call(this,x,y,name,col,hp,font)}}catch(e){}
/* ritning ytterst: nya zombies/kluster, träffryck + knufftilt + stjärnor kvar */
try{const _dm18=drawMob;drawMob=function(m,tm){
 if(!m||m.t>1||m.arb)return _dm18.apply(this,arguments);
 try{
  const now=Date.now();
  const f=m.slFace!=null?m.slFace:(m.aggro?Math.atan2(P.y-m.y,P.x-m.x):(m.wa||0)); /* v32 trög vändning */
  const step=Math.round(f/(Math.PI/9));
  const idx=((9-step)%18+18)%18;
  const dist33=m.slPx==null?0:Math.hypot(m.x-m.slPx,m.y-m.slPy);
  m.slPx=m.x;m.slPy=m.y;
  /* v33: benen går i takt med verklig fart — fasen ackumuleras av
     tillryggalagd sträcka (steglängd ~44 px), aldrig springande ben
     på långsam kropp och aldrig gång på stället vid aggro. */
  if(m.slPhase33==null)m.slPhase33=(m.ph||0);
  m.slPhase33+=Math.min(dist33,3)*(Math.PI*2/44);
  const phase=m.slPhase33+(dist33<.05?Math.sin(tm*.7+(m.ph||0))*.06:0);
  const phaseB=((Math.floor(phase/(Math.PI*2)*10)%10)+10)%10;
  const flash=(m.hit>0)||(m.slHitT&&now-m.slHitT<130);
  /* zombies faller ur klustret en efter en när liv sjunker */
  if(m.slCluster){
   const cnt=slzCount(m);
   if(m.slShown==null)m.slShown=cnt;
   if(cnt<m.slShown){
    const fallen=SLZ_FALL.slice(8-m.slShown,8-cnt);
    for(const fi of fallen){
     const[name,lon,lat]=SLZ_CLUSTER[fi];
     const a=f,ox=Math.cos(a)*lon-Math.sin(a)*lat,
      oy=(Math.sin(a)*lon+Math.cos(a)*lat)*.7;
     slCorpses.push({x:m.x+ox,y:m.y+oy,ang:a,f:a,t0:now,
      seed:Math.random(),slVar:name});
     slBloodSpray(m,a,14,true);
    }
    while(slCorpses.length>28)slCorpses.shift();
    pop(m.x,m.y-96,'En zombie föll ur klustret!','#ffb08a');
    try{slZomVoice({x:m.x,y:m.y,slSeed:Math.random()},
     Math.hypot(m.x-P.x,m.y-P.y),0,true)}catch(e){}
    m.slShown=cnt;
   }else if(cnt>m.slShown)m.slShown=cnt;
  }
  g.save();
  /* skugga */
  g.fillStyle='rgba(0,0,0,.32)';g.beginPath();
  g.ellipse(m.x,m.y+3,m.slCluster?56:20,m.slCluster?13:6,0,0,7);g.fill();
  /* knuff bakåt + tilt, träffryck, utfall vid klösning */
  let dx=0,dy=0,rot=0;
  const k=m.slKnock,kAge=k?now-k.t0:1e9;
  if(kAge<760){const p=kAge/760,back=Math.sin(Math.min(1,p)*Math.PI)*(m.slCluster?10:26);
   dx+=Math.cos(k.ang)*back;dy+=Math.sin(k.ang)*back*.7;
   rot+=Math.sin(Math.min(1,p*1.15)*Math.PI)*(m.slCluster?.18:.5)
    *(Math.cos(k.ang)>=0?1:-1)}
  const hAge=m.slHitT?now-m.slHitT:1e9;
  if(hAge<420){const kk=Math.sin(hAge/420*Math.PI);
   rot+=Math.cos(m.slHitAng||0)*.2*kk;
   dx+=Math.cos(m.slHitAng||0)*6*kk;dy+=-3*kk}
  if(m.lunge>0){dx+=Math.cos(f)*7;dy+=Math.sin(f)*4}
  g.translate(m.x+dx,m.y+dy);g.rotate(rot);
  if(m.slCluster){
   const spr=slzClusterSprite(slzCount(m),idx,phaseB,flash);
   g.drawImage(spr,-122,-136);
  }else{
   const spr=slzZombieSprite(slzVariantFor(m),idx,phaseB,flash);
   g.drawImage(spr,-72,-122);
  }
  /* flaxande armar vid knuff/träff */
  if(kAge<760||hAge<420){
   const age=Math.min(kAge,hAge);
   g.strokeStyle=SLZ_VAR[m.slCluster?'vanlig_man':slzVariantFor(m)].skin;
   g.lineCap='round';g.lineWidth=6;
   for(const sd of[-1,1]){
    const fl=Math.sin(age/42+sd*2)*17;
    g.beginPath();g.moveTo(sd*10,-42);
    g.lineTo(sd*30,-58+fl);g.stroke()}}
  g.restore();
  if(kAge<760){
   g.save();g.fillStyle='#ffe38a';g.font='900 15px system-ui';
   g.textAlign='center';
   g.fillText('✦ ✦',m.x+dx,m.y-92-Math.sin(kAge/760*Math.PI)*8);
   g.restore()}
  /* damm efter knuff (samma som v15) */
  try{for(let i=slDust.length-1;i>=0;i--){const d=slDust[i];
   const p=(now-d.t0)/d.life;if(p>=1){slDust.splice(i,1);continue}
   g.save();g.globalAlpha=.34*(1-p);g.fillStyle='#c9b18a';g.beginPath();
   g.arc(d.x+d.vx*p*.6,d.y+d.vy*p*.6,d.r*(1+p*1.6),0,6.29);g.fill();g.restore()}}catch(e){}
  return;
 }catch(e){return _dm18.apply(this,arguments)}
}}catch(e){}
/* fallna zombies i nya designen (ersätter gamla gröna kroppen) */
function slzDrawCorpse(c,now){
 const age=(now-c.t0)/1000;
 const fall=Math.min(1,age/.65),fe=1-Math.pow(1-fall,3);
 const fade=age>5?Math.max(0,1-(age-5)/1.5):1;
 const idx=((9-Math.round((c.f||0)/(Math.PI/9)))%18+18)%18;
 const drawOne=(x,y,varKey,ang,seed)=>{
  g.save();g.globalAlpha=fade;
  const pr=10+Math.min(26,age*7);
  g.fillStyle='rgba(64,6,10,.55)';g.beginPath();
  g.ellipse(x+Math.cos(ang)*14,y+6,pr,pr*.42,ang,0,7);g.fill();
  g.translate(x,y);g.rotate(ang+Math.PI/2);g.scale(1,1-.72*fe);
  g.translate(0,-6*fe);
  const tw=age<1.4?Math.sin(age*22+seed*7)*2.2*(1-age/1.4):0;
  g.translate(tw,0);
  g.drawImage(slzZombieSprite(varKey,idx,2,false),-72,-122);
  g.restore()};
 if(c.slClusterCorpse){
  const members=slzAliveMembers(c.slClusterCorpse);
  members.forEach(([mem],i)=>{
   const a=(c.ang||0)+(i-(members.length-1)/2)*.5;
   drawOne(c.x+Math.cos(a)*(10+i*4),c.y+Math.sin(a)*12+(i%3)*7,
    mem[0],a,c.seed+i)});
 }else drawOne(c.x,c.y,c.slVar||'vanlig_man',c.ang||0,c.seed||0);
}
try{const _dmi18=drawMobIcons;drawMobIcons=function(){
 const saved=slCorpses.slice();slCorpses.length=0;
 let r;try{r=_dmi18.apply(this,arguments)}finally{
  for(const c of saved)slCorpses.push(c)}
 try{
  const now=Date.now();
  for(const c of slCorpses)slzDrawCorpse(c,now);
  /* inbrott: klustrets alla händer på dörren + nytt ansikte i fönstret */
  if(typeof slBreach!=='undefined'&&slBreach.active&&typeof Z!=='undefined'&&Z){
   const tm=performance.now()/1000;
   const hitAge=Date.now()-(slBreach.hitT-1250);
   const shake=hitAge<320?Math.sin(hitAge/28)*4*(1-hitAge/320):0;
   const hands=(x,y,n,spread)=>{
    for(let i=0;i<n;i++){
     const hx=x+(i-(n-1)/2)*spread+Math.sin(tm*6+i*1.7)*3;
     const hy=y+Math.sin(tm*7+i*2.3)*9-(hitAge<200?6:0);
     const v=SLZ_VAR[SLZ_CLUSTER[i%8][0]];
     g.save();g.strokeStyle=v.skinD;g.lineCap='round';g.lineWidth=6;
     g.beginPath();g.moveTo(hx,hy+30);g.lineTo(hx,hy+6);g.stroke();
     g.fillStyle=v.skin;g.beginPath();g.ellipse(hx,hy,6.5,5.5,0,0,7);g.fill();
     g.strokeStyle=v.skin;g.lineWidth=2.2;
     for(let fi=0;fi<4;fi++){g.beginPath();
      g.moveTo(hx+(fi-1.5)*3,hy-3);
      g.lineTo(hx+(fi-1.5)*4.2,hy-11-(fi===1||fi===2?2:0));g.stroke()}
     g.restore()}};
   if(inHouse()===slBreach.house){
    if(slBreach.cluster)hands(10*T+shake,11.7*T+6,10,5.2);
    const w=slHouseWindows(slBreach.house)[0];
    if(w){
     const wx=w.x*T+shake*.6,wy=w.y*T;
     const varKey=slBreach.cluster?'sjukskoterska':
      (slOutMobs&&slOutMobs.find(m=>m&&!m.dead&&m.slVar)||{}).slVar||'vanlig_man';
     const sideW=w.wall==='vast'||w.wall==='ost';
     const WW=sideW?20:28,HH=sideW?27:19;
     g.save();g.beginPath();g.rect(wx-WW,wy-HH,WW*2,HH*2);g.clip();
     g.fillStyle='rgba(16,24,30,.95)';g.fillRect(wx-WW,wy-HH,WW*2,HH*2);
     const bob=Math.sin(tm*2.4)*3;
     g.drawImage(slzZombieSprite(varKey,4,2,false),wx-72,wy-86+bob);
     g.restore();
     if(slBreach.cluster)hands(wx,wy+16,6,6.4);
     /* fönsterkarm över ansiktet igen */
     g.save();g.translate(wx,wy);
     g.strokeStyle='#4a3421';g.lineWidth=5;g.strokeRect(-WW,-HH,WW*2,HH*2);
     g.beginPath();g.moveTo(0,-HH);g.lineTo(0,HH);
     g.moveTo(-WW,0);g.lineTo(WW,0);g.stroke();
     g.fillStyle='#7a5a38';g.fillRect(-WW-3,HH,WW*2+6,5);g.restore();
    }
   }
  }
 }catch(e){}
 return r}}catch(e){}
/* död: lik i rätt variant; klusterlik = de som stod kvar faller ihop */
try{const _kill18=kill;kill=function(m){
 const was=m&&m.dead,x=m&&m.x,y=m&&m.y;
 const cnt=m&&m.slCluster?slzCount(m):0;
 const varKey=m&&m.t<=1&&!m.slCluster?slzVariantFor(m):null;
 const before=slCorpses.length;
 const r=_kill18.apply(this,arguments);
 try{if(m&&!was&&m.t<=1){
  slCorpses.splice(before); /* ta bort gamla gröna liket */
  slCorpses.push({x,y,ang:Math.atan2(y-P.y,x-P.x),
   f:Math.atan2(P.y-y,P.x-x),t0:Date.now(),seed:Math.random(),
   slVar:varKey,slClusterCorpse:cnt||0});
  while(slCorpses.length>28)slCorpses.shift();
  if(m.slCluster){
   msg('Zombieklustret föll ihop! Alla åtta ligger stilla — för den här gången.');
   if(Z&&Z.cs&&m.cid)(Z.cs[m.cid]=Z.cs[m.cid]||{}).dead=Date.now()+600000;
  }
 }}catch(e){}
 return r}}catch(e){}
/* klustret är tungt: knuff/stagger biter sämre, stun kortare */
try{const _stag18=slStagger;slStagger=function(m,ang,power){
 return _stag18.call(this,m,ang,m&&m.slCluster?power*.22:power)}}catch(e){}
try{const _knock18=slKnockZombie;slKnockZombie=function(m,ang){
 _knock18.apply(this,arguments);
 if(m&&m.slCluster&&m.db&&m.db.stun)m.db.stun.t=.45}}catch(e){}
/* BLOCK bryter klustergrepp men kostar mer ork (45 i stället för 25) */
try{const _break18=slBreakGrab;slBreakGrab=function(){
 try{
  const cl=typeof mobs!=='undefined'&&mobs.find(m=>m.slCluster&&!m.dead&&
   Math.hypot(m.x-P.x,m.y-P.y)<150);
  if(cl&&slGrabT>.25){
   if((SL2.stam??100)<45){
    msg('Zombieklustret håller för hårt — BLOCK behöver 45 ork! Spring eller slå dig loss!');
    return false}
   const ok=_break18.apply(this,arguments);
   if(ok){SL2.stam=Math.max(0,SL2.stam-20);
    msg('BLOCK! Du bröt klustrets grepp — men det kostade 45 ork. Ork '
     +Math.round(SL2.stam)+'%');saveSL();drawHUD()}
   return ok}
 }catch(e){}
 return _break18.apply(this,arguments)}}catch(e){}
/* inbrott: klustret får inte plats i huset — slår med alla händer,
   en ensam zombie stapplar in vid genombrott, klustret väntar utanför */
try{const _bs18=slBreachStart;slBreachStart=function(house,attackers){
 const r=_bs18.apply(this,arguments);
 try{
  const cl=slOutMobs&&slOutMobs.find(m=>m&&!m.dead&&m.slCluster);
  slBreach.cluster=cl?1:0;
  if(cl){
   slBreach.attackers=Math.max(slBreach.attackers,6);
   msg('⚠️ Zombiekluster ×'+slzCount(cl)
    +' slår på dörren med alla händer — det får inte plats i huset, '
    +'men barrikaden går fortare sönder!');
  }
 }catch(e){}
 return r}}catch(e){}
/* klusterlogik: mur mot spelaren, klösning på armlängd, koppel hem,
   farligare grepp, extra ork-drain vid hållen block, inbrottsordning */
let slzLastPos=null,slzLastInf=0,slzBiteGuard=0;
setInterval(()=>{
 try{
  if(typeof hero==='undefined'||!hero||typeof P==='undefined'||!P||
   typeof mobs==='undefined'||typeof Z==='undefined'||!Z)return;
  const now=Date.now();
  const clusters=mobs.filter(m=>m.slCluster&&!m.dead);
  /* inbrott: klustret sist i kön + en ensam zombie som kan stappla in */
  if(typeof slBreach!=='undefined'&&slBreach.active&&slBreach.cluster&&
   Array.isArray(slOutMobs)){
   slOutMobs.sort((a,b2)=>(a.slCluster?1:0)-(b2.slCluster?1:0));
   if(!slOutMobs.some(m=>m&&!m.dead&&!m.slCluster)){
    const cl=slOutMobs.find(m=>m&&m.slCluster);
    slOutMobs.unshift({t:1,lv:3,hp:55,mhp:55,r:15,ph:1,db:{},aggro:1,dmg:11,sp:40,xp:11,
     dead:0,x:cl?cl.x:P.x,y:cl?cl.y:P.y,hx:P.x,hy:P.y,acd:.4,
     slVar:SLZ_CLUSTER[slzHash('breach'+slBreach.house)%8][0]});
   }
   if(slBreachWarnEl&&inHouse()===slBreach.house){
    const cl=slOutMobs.find(m=>m&&m.slCluster);
    slBreachWarnEl.textContent='⚠️ Zombiekluster ×'+(cl?slzCount(cl):8)
     +' slår med alla händer ↓ · dörr '
     +Math.max(0,Math.round(slBreach.hp/slBreach.max*100))+'%'
     +(slBreach.planks?' · plankor '+slBreach.planks:'')
     +' · fönster '+Math.max(0,Math.round(slBreach.winHp/(slBreach.winMax||55)*100))+'%';
   }
  }
  if(P.dead>0||!document.body.classList.contains('playing'))return;
  let speed=999;
  if(slzLastPos)speed=Math.hypot(P.x-slzLastPos.x,P.y-slzLastPos.y)/
   Math.max(.05,(now-slzLastPos.t)/1000);
  slzLastPos={x:P.x,y:P.y,t:now};
  for(const m of clusters){
   const d=Math.hypot(m.x-P.x,m.y-P.y);
   /* koppel: vandrar centrum/runt sjukhuset, jagar inte över hela Älvudden */
   if(m.slHome){
    if(!m.aggro&&(m.hx!==m.slHome.x||m.hy!==m.slHome.y)&&
     Math.hypot(m.x-m.slHome.x,m.y-m.slHome.y)>10*T){
     m.hx=m.slHome.x;m.hy=m.slHome.y}
    if(m.aggro&&d>950){m.aggro=0;m.hx=m.slHome.x;m.hy=m.slHome.y}
   }
   if(!slOutdoor())continue;
   /* mur: spelaren kan inte gå rakt igenom klustret */
   if(slInJeep<0&&d<46&&d>.01){
    const a=Math.atan2(P.y-m.y,P.x-m.x);
    move(P,Math.cos(a)*(46-d),Math.sin(a)*(46-d));
   }
   /* klösning på armlängd (många händer når längre än en zombie) */
   if(m.aggro&&d<66&&(m.acd||0)<=0&&!(m.db&&(m.db.stun||m.db.freeze))&&
    !safeAt(P.x,P.y)&&losClear(m.x,m.y,P.x,P.y)){
    m.acd=1.25;m.lunge=.25;
    hurtP(m.dmg);
   }
   /* farligare grepp: snabbare uppbyggnad nära klustret */
   if(slInJeep<0&&d<118&&now>=slGrabCd&&(speed<60||P.hp<(S&&S.mhp?S.mhp*.35:45))){ /* v33 */
    slGrabT=Math.min(3.2,slGrabT+.07);
    const grabEl=hudEl?hudEl.querySelector('#slGrab'):null;
    if(grabEl&&slGrabT>.25){
     grabEl.hidden=false;
     grabEl.textContent='⚠️ Zombieklustret greppar dig — Tryck BLOCK! (kostar 45 ork)';
    }
   }
   /* hållen block mot klustret tömmer ork fortare */
   if(window.SLblocking&&window.SLblocking()&&d<140)
    SL2.stam=Math.max(0,(SL2.stam??100)-2.4);
  }
  /* klusterbett är värre: extra infektion + skada ovanpå vanliga bettet */
  if(SL2.inf-slzLastInf>=15&&now>slzBiteGuard&&
   clusters.some(m=>Math.hypot(m.x-P.x,m.y-P.y)<130)){
   slzBiteGuard=now+4000;
   SL2.inf=Math.min(100,SL2.inf+10);
   slBiting=1;window.SLbiting=1;try{hurtP(7,false)}catch(e){}slBiting=0;
   msg('Klusterbett! Flera munnar — infektion '+Math.round(SL2.inf)
    +'% och extra skada. Inget botemedel — medicin bromsar bara!');
   saveSL();drawHUD();
  }
  slzLastInf=SL2.inf;
 }catch(e){window.SL46.err=String(e&&e.message||e)}
},120);
/* klusterljud: kör av stön + hjärtslag nära (ovanpå vanliga zombieljudet) */
const slzAudio={voices:0,heart:0,next:[],heartT:0};
window.SLclusterAudio=slzAudio;
setInterval(()=>{
 try{
  if(typeof hero==='undefined'||!hero||typeof P==='undefined'||!P||
   P.dead>0||!document.body.classList.contains('playing')||
   typeof mobs==='undefined'||typeof AC==='undefined'||!AC||
   AC.state!=='running'||(typeof SETG!=='undefined'&&!SETG.sfx))return;
  const cl=mobs.filter(m=>m.slCluster&&!m.dead)
   .map(m=>({m,d:Math.hypot(m.x-P.x,m.y-P.y)}))
   .filter(o=>o.d<950).sort((a,b2)=>a.d-b2.d)[0];
  slzAudio.voices=0;slzAudio.heart=0;
  if(!cl)return;
  const now=Date.now(),cnt=slzCount(cl.m);
  slZom.near=Math.max(slZom.near,cnt);
  if(slZom.bus)slZom.bus.gain.setTargetAtTime(
   Math.min(.95,.55+Math.max(0,(500-cl.d))/700),AC.currentTime,.3);
  /* varje zombie i klustret egen röst i kören (tak via slZom.voices) */
  for(let i=0;i<cnt;i++){
   if(slZom.voices>=8)break;
   if(!slzAudio.next[i])slzAudio.next[i]=now+Math.random()*1800;
   if(now>=slzAudio.next[i]){
    const pan=Math.max(-.85,Math.min(.85,(cl.m.x-P.x)/520+(i-3.5)*.09));
    if(slZomVoice({x:cl.m.x,y:cl.m.y,slSeed:(i*.37)%1},cl.d,pan,true)){
     slzAudio.voices++;
     slzAudio.next[i]=now+1100+Math.random()*2200;
    }
   }
  }
  if(cl.d<430){
   slzAudio.heart=1;slZom.heart=1;
   if(now>=slzAudio.heartT){
    slzAudio.heartT=now+(cl.d<220?560:760);
    slHeart(Math.min(.55,.3+(430-cl.d)/700),0);
   }
  }
 }catch(e){}
},300);
/* fönsterljus från husets faktiska fönster (v18: gamla fasta ljuskäglan
   satt fel — ljus ska falla in genom fönstren som faktiskt finns) */
try{const _lil18=lindInLight;lindInLight=function(i,tm){
 try{
  if(typeof HOUSES==='undefined'||!HOUSES[i])return _lil18.apply(this,arguments);
  g.save();
  for(const w of slHouseWindows(i)){
   const wx=w.x*T,wy=w.y*T;
   if(w.wall==='norr'){
    /* ljusstrimma från norrfönstrets bräda ner på golvet */
    const gr=g.createLinearGradient(0,wy,0,wy+3.4*T);
    gr.addColorStop(0,'rgba(255,232,180,.20)');
    gr.addColorStop(1,'rgba(255,232,180,0)');
    g.fillStyle=gr;g.beginPath();
    g.moveTo(wx-24,wy+18);g.lineTo(wx+24,wy+18);
    g.lineTo(wx+52,wy+3.4*T);g.lineTo(wx-52,wy+3.4*T);
    g.closePath();g.fill();
   }else{
    /* sidofönster: ljusfläck på golvet innanför väggen */
    const fx=w.wall==='vast'?4.6*T:15.4*T;
    const gr=g.createRadialGradient(fx,wy,8,fx,wy,110);
    gr.addColorStop(0,'rgba(255,220,150,.26)');
    gr.addColorStop(1,'rgba(255,220,150,0)');
    g.fillStyle=gr;g.beginPath();
    g.ellipse(fx,wy,110,58,0,0,7);g.fill();
   }
  }
  g.restore();
 }catch(e){return _lil18.apply(this,arguments)}
}}catch(e){}
/* ===== loot-ruta + väska med handkontroll/tangentbord (Robin) =====
   D-pad/vänster spak flyttar markering, A/✕ plockar upp markerad sak,
   B/◯ stänger, Y/△ Ta allt. Tangentbord: pilar/WASD, Enter/Mellanslag/E,
   Esc/B, T = Ta allt. Öppna med interact (pil upp) som förut.
   Medan loot-rutan är öppen styr kontrollen rutan, inte gubben. */
let slLootSel=0,slBagSel=0;
const slPadConnected=()=>{try{
 return !!(navigator.getGamepads&&[...navigator.getGamepads()]
  .some(gp=>gp&&gp.connected))}catch(e){return false}};
function slLootHintText(){
 return slPadConnected()
  ?'🎮 D-pad/spak: välj · A/✕: plocka upp · Y/△: Ta allt · B/◯: stäng'
  :'⌨️ Pilar/WASD: välj · Enter: plocka upp · T: Ta allt · Esc: stäng'}
function slLootApplySel(){
 if(!slLootEl)return;
 const rows=[...slLootEl.querySelectorAll('.slLootRow')];
 slLootSel=Math.max(0,Math.min(slLootSel,Math.max(0,rows.length-1)));
 rows.forEach((b,i)=>{
  const sel=i===slLootSel;
  b.style.outline=sel?'3px solid #ffd66a':'';
  b.style.outlineOffset=sel?'1px':'';
  b.style.background=sel?'rgba(255,214,106,.28)':'rgba(255,240,210,.07)';
  b.style.boxShadow=sel?'0 0 18px rgba(255,214,106,.55)':'';
  b.setAttribute('aria-selected',sel?'true':'false');
  const ta=b.lastElementChild;
  if(ta)ta.textContent=sel?'▶ Ta':'Ta';
  if(sel)b.scrollIntoView({block:'nearest'});
 });
 const hint=slLootEl.querySelector('#slLootHints');
 if(hint)hint.textContent=slLootHintText();
}
try{const _lr18=slLootRender;slLootRender=function(){
 const r=_lr18.apply(this,arguments);slLootApplySel();return r}}catch(e){}
try{const _lo18=slLootOpen;slLootOpen=function(kind,ctx,title){
 const r=_lo18.apply(this,arguments);
 try{
  slLootSel=0;
  if(typeof keys!=='undefined'&&keys&&keys.clear)keys.clear();
  if(typeof joy!=='undefined')joy=null;
  const box=slLootEl&&slLootEl.firstElementChild;
  if(box&&!box.querySelector('#slLootHints')){
   const hint=document.createElement('div');hint.id='slLootHints';
   hint.style.cssText='margin:2px 0 6px;padding:4px 8px;border:1px solid rgba(255,214,106,.25);border-radius:10px;background:rgba(255,214,106,.05);color:rgba(255,233,196,.85);font:700 11px system-ui;text-align:center';
   const bodyEl=box.querySelector('#slLootBody');
   if(bodyEl)box.insertBefore(hint,bodyEl);else box.append(hint);
  }
  slLootApplySel();
  /* knappen som öppnade rutan (pil upp) ska inte flytta markeringen */
  try{const gp=typeof padPick==='function'?padPick():null;
   if(gp&&gp.buttons)slPadPrev18=
    Array.prototype.map.call(gp.buttons,x=>!!(x&&x.pressed))}catch(e){}
 }catch(e){}
 return r}}catch(e){}
function slPadSyncPrev(){
 try{
  const gp=typeof padPick==='function'?padPick():null;
  if(!gp||!gp.buttons)return;
  const snap=Array.prototype.map.call(gp.buttons,x=>!!(x&&x.pressed));
  if(typeof padPrev!=='undefined')padPrev=snap.slice();
  if(typeof padPrev2!=='undefined')padPrev2=snap.slice();
 }catch(e){}
}
try{const _lc18=slLootClose;slLootClose=function(){
 const r=_lc18.apply(this,arguments);slPadSyncPrev();return r}}catch(e){}
function slLootMove(d){
 const rows=slLootEl?slLootEl.querySelectorAll('.slLootRow').length:0;
 if(!rows)return;
 slLootSel=(slLootSel+d+rows)%rows;slLootApplySel();
 try{snd('coin')}catch(e){}
}
function slLootConfirm(){
 if(!slLootEl)return;
 const rows=[...slLootEl.querySelectorAll('.slLootRow')];
 const b=rows[slLootSel];
 if(b)b.click();else slLootClose();
}
function slLootTakeAll(){
 const all=slLootEl&&slLootEl.querySelector('#slLootAll');
 if(all&&all.style.display!=='none')all.click();
}
/* väska: Equip/Av-equipa + använd-knappar styrbara på samma sätt */
function slBagButtons(){
 if(typeof pnlK==='undefined'||pnlK!=='inv'||typeof pnlB==='undefined')return[];
 const all=[...pnlB.querySelectorAll(
  '#slWepBag button,#slLootBag button,#slCraftBag button,[data-sl-use]')];
 const extra=[...pnlB.querySelectorAll('button')].filter(b=>
  /^(Equip|Av-equipa|Ät|Drick|Ta medicin|Bandagera|Läs|Ta på|Ta av)\b/.test(b.textContent.trim()));
 return[...new Set([...all,...extra])].filter(b=>b.offsetParent);
}
function slBagApplySel(){
 const btns=slBagButtons();
 slBagSel=Math.max(0,Math.min(slBagSel,Math.max(0,btns.length-1)));
 btns.forEach((b,i)=>{
  const sel=i===slBagSel;
  b.style.outline=sel?'3px solid #ffd66a':'';
  b.style.outlineOffset=sel?'1px':'';
  b.style.boxShadow=sel?'0 0 16px rgba(255,214,106,.6)':'';
  if(sel)b.scrollIntoView({block:'nearest'});
 });
 return btns;
}
function slBagMove(d){
 const btns=slBagButtons();if(!btns.length)return;
 slBagSel=(slBagSel+d+btns.length)%btns.length;slBagApplySel();
 try{snd('coin')}catch(e){}
}
function slBagConfirm(){
 const btns=slBagApplySel();const b=btns[slBagSel];
 if(b){b.click();setTimeout(slBagApplySel,60)}
}
window.SLLootPad={sel:()=>slLootSel,bagSel:()=>slBagSel,
 move:slLootMove,confirm:slLootConfirm,takeAll:slLootTakeAll,
 bagButtons:()=>slBagButtons().map(b=>b.textContent.trim())};
/* handkontroll: loot-rutan tar över kontrollen medan den är öppen */
let slPadPrev18=[],slStickNext=0,slStickDir=0;
try{const _pp18=padPoll;padPoll=function(){
 const lootOpen=typeof slLootEl!=='undefined'&&!!slLootEl;
 const bagOpen=!lootOpen&&typeof pnlK!=='undefined'&&pnlK==='inv';
 if(!lootOpen&&!bagOpen){slPadPrev18=[];return _pp18.apply(this,arguments)}
 let gp=null;
 try{gp=typeof padPick==='function'?padPick():null}catch(e){}
 if(!gp){try{const L=navigator.getGamepads?navigator.getGamepads():[];
  for(const p of L)if(p&&p.connected){gp=p;break}}catch(e){}}
 if(!gp)return lootOpen?undefined:_pp18.apply(this,arguments);
 const BT=gp.buttons&&gp.buttons.length!=null?gp.buttons:[],
  AX=gp.axes&&gp.axes.length!=null?gp.axes:[];
 const b=i=>!!(BT[i]&&BT[i].pressed),edge=i=>b(i)&&!slPadPrev18[i];
 const now=Date.now();
 /* vänster spak upp/ner med repetition */
 const ay=AX[1]||0,dir=ay>.55?1:ay<-.55?-1:0;
 if(dir!==slStickDir){slStickDir=dir;slStickNext=0}
 if(dir&&now>=slStickNext){
  if(lootOpen)slLootMove(dir);else slBagMove(dir);
  slStickNext=now+(slStickNext?170:300);
 }
 /* spelets knappremap (PADDEF i 11-start.js): fysisk d-pad ner=15,
    höger=9, vänster=8, upp=12, X/▢=10, Y/△=13, A/✕=0, B/◯=1 internt */
 if(edge(15))lootOpen?slLootMove(1):slBagMove(1);   /* d-pad ner */
 if(edge(12))lootOpen?slLootMove(-1):slBagMove(-1); /* d-pad upp */
 if(edge(9))lootOpen?slLootMove(1):slBagMove(1);    /* d-pad höger */
 if(edge(8))lootOpen?slLootMove(-1):slBagMove(-1);  /* d-pad vänster */
 if(edge(10))lootOpen?slLootConfirm():slBagConfirm(); /* v19: X(PS)/A(Xbox) plockar, Fyrkant/X är attack */
 if(lootOpen&&edge(13))slLootTakeAll();             /* Y/△ */
 if(lootOpen&&edge(1)){slLootClose();slPadPrev18=
  Array.prototype.map.call(BT,x=>!!(x&&x.pressed));return}
 const bagB=bagOpen&&edge(1);
 slPadPrev18=Array.prototype.map.call(BT,x=>!!(x&&x.pressed));
 if(bagOpen){
  /* B/◯ stänger väskan; spaken ska inte gå med gubben bakom panelen */
  if(typeof joy!=='undefined'&&joy&&joy.id==='pad')joy=null;
  if(bagB){try{if(typeof closePnl==='function')closePnl()}catch(e){}
   if(typeof pnlK!=='undefined'&&pnlK==='inv'){
    pnlK=null;try{pnl.hidden=true}catch(e){}}
   slPadSyncPrev()}
  else slPadSyncPrev();
 }
}}catch(e){}
/* tangentbord: samma styrning, spelet får inte tangenterna medan rutan är öppen */
addEventListener('keydown',e=>{
 const lootOpen=typeof slLootEl!=='undefined'&&!!slLootEl;
 const bagOpen=!lootOpen&&typeof pnlK!=='undefined'&&pnlK==='inv';
 if(!lootOpen&&!bagOpen)return;
 const t=e.target;
 if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))return;
 const k=e.key;
 const move=lootOpen?slLootMove:slBagMove;
 const confirm=lootOpen?slLootConfirm:slBagConfirm;
 if(k==='ArrowDown'||k==='s'||k==='S'){e.preventDefault();e.stopPropagation();move(1)}
 else if(k==='ArrowUp'||k==='w'||k==='W'){e.preventDefault();e.stopPropagation();move(-1)}
 else if(k==='ArrowRight'||k==='d'||k==='D'){e.preventDefault();e.stopPropagation();move(1)}
 else if(k==='ArrowLeft'||k==='a'||k==='A'){e.preventDefault();e.stopPropagation();move(-1)}
 else if(k==='Enter'||k===' '||((k==='e'||k==='E')&&lootOpen)){ /* v28: E i väskan = nästa flik */
  e.preventDefault();e.stopPropagation();if(!e.repeat)confirm()}
 else if(lootOpen&&(k==='t'||k==='T'||k==='y'||k==='Y')){
  e.preventDefault();e.stopPropagation();if(!e.repeat)slLootTakeAll()}
 else if(k==='Escape'||k==='b'||k==='B'){
  e.preventDefault();e.stopPropagation();
  if(lootOpen)slLootClose();else if(typeof closePnl==='function')closePnl()}
},true);
addEventListener('keyup',e=>{
 const lootOpen=typeof slLootEl!=='undefined'&&!!slLootEl;
 if(lootOpen&&['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','w','a','s','d',' ']
  .includes(e.key.toLowerCase())){e.preventDefault();e.stopPropagation()}
},true);
window.SLZOMB18={variants:SLZ_VAR,keys:SLZ_KEYS,cluster:SLZ_CLUSTER,
 count:slzCount,variantFor:slzVariantFor,
 zombieSprite:slzZombieSprite,clusterSprite:slzClusterSprite,
 cacheSize:()=>slzCache.size};


/* ===== v18 del 3: ljudmätare + lugn spawn (Robin 2026-12-26) =====
   Död zombie är död: camp-lås sparas i SL2.deadCamps över in/ut ur hus
   och omladdning. Nya vandrar in från stadens kanter/skogen, spawnar
   aldrig synligt framför spelaren och aldrig inne i hus medan man är där.
   Rensat område lugnt länge (villa/skog längst, centrum kortast).
   Ljudmätare vid staplarna: under gränsen (60) ingen ljud-uppmärksamhet,
   över vänder sig zombies i närheten mot ljudet och undersöker — fler
   och längre bort ju högre. Inne i hus dämpas ljud, skott hörs ändå ut. */
let slNoiseLvl=5,slNoiseBase=5,slNoisePeakT=0;
const SL_NOISE_LIM=60;
function slDeadMap(){SL2.deadCamps=SL2.deadCamps||{};return SL2.deadCamps}
function slCampCalmMs(c){
 if(!c)return 9*6e4;
 if(c.id&&c.id.startsWith('alv:kluster'))return 10*6e4;
 if(c.id&&(c.id.startsWith('nh:')||c.id.startsWith('vag:')))return 6*6e4;
 if(c.id&&c.id.startsWith('alv:hus'))return 20*6e4;
 const tx=c.x/T,ty=c.y/T;
 if(Math.hypot(tx-97,ty-105)<20)return 4*6e4;          /* centrum */
 if(Math.hypot(tx-153,ty-72)<15)return 5*6e4;          /* sjukhuset */
 if(tx<86&&ty<94)return 14*6e4;                        /* villaområdet */
 if(tx<40||tx>175||ty<35||ty>165)return 16*6e4;        /* skog/kanter */
 return 9*6e4;
}
{const _k=kill;kill=function(m,quiet){
  const r=_k.apply(this,arguments);
  try{if(m&&m.cid&&m.t<=1&&Z&&(slOutdoor()||String(Z.z).startsWith('lindhus:'))){
   const c=(Z.camps||[]).find(x=>x.id===m.cid);
   const until=Date.now()+slCampCalmMs(c||{id:m.cid,x:m.x,y:m.y});
   slDeadMap()[m.cid]=until;
   Z.cs[m.cid]=Z.cs[m.cid]||{};Z.cs[m.cid].dead=until;
   saveSL();
  }}catch(e){}
  return r}}
/* spawn-regler: ersätter campTick i Älvudden/hus */
{const _ct=campTick;campTick=function(){
 if(!Z||(!slOutdoor()&&!String(Z.z).startsWith('lindhus:')))return _ct.apply(this,arguments);
 if(!wild())return;
 const now=Date.now(),dead=slDeadMap();
 for(const k in dead)if(dead[k]<now-36e5)delete dead[k];
 const active=new Set();for(const m of mobs)if(m.cid)active.add(m.cid);
 const inside=String(Z.z).startsWith('lindhus:');
 for(const c of Z.camps){
  if(mobs.length>=32)break;
  if(active.has(c.id))continue;
  const st=Z.cs[c.id];
  const until=Math.max(st&&st.dead||0,dead[c.id]||0);
  if(now<until)continue;                                  /* död är död */
  const dP=Math.hypot(c.x-P.x,c.y-P.y);
  if(inside&&dP<380)continue;                             /* aldrig spawn inne i hus framför ögonen */
  if(!inside&&(dP<520||dP>1250))continue;                            /* aldrig synligt; bara nära nog att vandra in */
  const lv=c.lv||lvAt(c.x,c.y);
  let sx=c.x+((hash(c.id+':sx')%25)-12),sy=c.y+((hash(c.id+':sy')%25)-12);
  const wasDead=!!dead[c.id];
  if(wasDead&&!c.id.startsWith('alv:kluster')){
   /* ersättaren vandrar in från stadens kant/skogen mot sitt område */
   const edges=Z.z==='norrhamn'?[[330,646],[52,330],[620,330],[330,24],[120,620],[560,620]]
    :Z.z==='vagen'?[[105,196],[105,14],[100,110]]
    :[[24,120],[24,60],[105,18],[185,40],[192,120],[150,188],[70,192],[30,180]];
   let best=null,bd=1e18;
   for(const e of edges){const ex=e[0]*T,ey=e[1]*T;
    if(Math.hypot(ex-P.x,ey-P.y)<700)continue;
    const dd=Math.hypot(ex-c.x,ey-c.y);if(dd<bd){bd=dd;best=[ex,ey]}}
   if(!best)continue;                                     /* alla kanter för nära — vänta */
   sx=best[0]+((hash(c.id+':ex')%61)-30);sy=best[1]+((hash(c.id+':ey')%61)-30);
   delete dead[c.id];saveSL();
  }
  const m=mkMobFrom(c.t,lv,sx,sy,{cid:c.id,rare:c.rare,boss:c.boss,wb:c.wb});
  m.hx=c.x;m.hy=c.y;                                      /* hem = området den vandrar till */
  m.wa=Math.atan2(c.y-sy,c.x-sx);m.wt=2;
  if(st&&st.hp!=null&&now-st.hpT<60000){if(st.hp<=0)continue;m.hp=Math.min(m.mhp,st.hp)}
  mobs.push(m);
 }
 for(const m of mobs)if(m.cid&&Math.hypot(m.x-P.x,m.y-P.y)>1500){
  const s=Z.cs[m.cid]=Z.cs[m.cid]||{};s.hp=m.hp;s.hpT=now;m.gone=1}
 mobs=mobs.filter(m=>!m.gone);
}}
/* hus-zombies finns där när man går in (aldrig spawn framför ögonen inne) */
{const _tr=travel;travel=function(z,x,y){
  const r=_tr.apply(this,arguments);
  try{if(String(z).startsWith('lindhus:')&&Z&&String(Z.z).startsWith('lindhus:')){
   const now=Date.now(),dead=slDeadMap();
   for(const c of Z.camps){
    if(mobs.some(m=>m.cid===c.id))continue;
    const st=Z.cs[c.id];
    if(now<Math.max(st&&st.dead||0,dead[c.id]||0))continue;
    const m=mkMobFrom(c.t,c.lv||2,c.x,c.y,{cid:c.id});
    m.hx=c.x;m.hy=c.y;mobs.push(m);
   }
  }}catch(e){}
  return r}}
/* ---- ljud ---- */
function slNoiseSpike(lvl,gun){
 slNoiseLvl=Math.max(slNoiseLvl,lvl);slNoisePeakT=Date.now();
 const inside=Z&&String(Z.z).startsWith('lindhus:');
 let eff=lvl;
 if(inside)eff=gun?Math.max(75,lvl*.8):lvl*.45;           /* dämpat inne, skott hörs ut */
 if(eff<SL_NOISE_LIM)return 0;                             /* under gränsen: ingen uppmärksamhet */
 const rad=260+(eff-SL_NOISE_LIM)*22;                      /* högre = fler/längre bort */
 let n=0;
 if(!inside){
  for(const m of mobs){if(m.dead||m.t>1)continue;
   const d=Math.hypot(m.x-P.x,m.y-P.y);if(d>rad)continue;
   m.hx=P.x;m.hy=P.y;m.wa=Math.atan2(P.y-m.y,P.x-m.x);
   if(eff>85||d<320)m.aggro=1;                             /* undersöker, full jakt vid högt/nära */
   n++}
 }else{
  /* ljudet når ut: zombies utanför vänder sig mot huset */
  for(const m of slOutMobs){if(m.dead)continue;m.aggro=1;n++}
  if(gun&&n<3){
   /* skott drar till sig zombies från området — de kommer utifrån, aldrig spawn inne */
   const hi=inHouse(),h=hi>=0?HOUSES[hi]:null;
   if(h){const dx=(h[0]+h[2]/2)*T,dy=(h[1]+h[3])*T;
    for(let i=n;i<3;i++){
     const a=Math.random()*6.28,dd=520+Math.random()*260;
     const m=mkMobFrom(1,2,dx+Math.cos(a)*dd,dy+Math.abs(Math.sin(a))*dd,{cid:''});
     m.aggro=1;m.hx=dx;m.hy=dy;slOutMobs.push(m);n++;
    }}
  }
  if(n>0&&slOutAt)slOutAt=Math.min(slOutAt,Date.now()-4500); /* inbrott börjar snart */
 }
 return n;
}
{const _sn=slNoise;slNoise=function(rad){
  if(rad>=600){slNoiseSpike(100,true);return}              /* skott: taket direkt */
  if(rad>0){slNoiseSpike(Math.min(88,40+rad/12),false);return}
  return _sn.apply(this,arguments)}}
{const _hm=hitMob;hitMob=function(m,d,crit,src){
  const r=_hm.apply(this,arguments);
  try{if(m&&m.t<=1&&!src)slNoiseSpike(66,false)}catch(e){} /* slåss höjer över gränsen */
  return r}}
/* mätar-UI vid staplarna uppe vänster */
function slNoiseUI(){
 let el=document.getElementById('slNoise');
 if(!el){
  const bars=document.getElementById('slBars');if(!bars)return null;
  el=document.createElement('div');el.id='slNoise';
  el.title='Ljud — under strecket märker zombies ingenting';
  el.style.cssText='display:flex;align-items:center;gap:4px;padding:1px 0;pointer-events:none';
  el.innerHTML='<span style="font-size:13px;line-height:1;width:15px;text-align:center;flex:none">🔊</span>'
   +'<span style="position:relative;flex:1;min-width:90px;height:5px;border-radius:99px;background:rgba(0,0,0,.55);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)">'
   +'<span id="slNoiseFl" style="display:block;height:100%;width:5%;border-radius:99px;background:#7ad06a;transition:width .18s"></span>'
   +'<span style="position:absolute;left:'+SL_NOISE_LIM+'%;top:-2px;width:2px;height:9px;background:#ffd23d;border-radius:2px"></span></span>';
  bars.appendChild(el);
 }
 return el;
}
let slLastPX=null,slLastPY=null,slLastPT=0;
setInterval(()=>{
 try{
  if(typeof P==='undefined'||!P||!document.body.classList.contains('playing'))return;
  const now=Date.now();
  let speed=0;
  if(slLastPX!=null&&now>slLastPT)
   speed=Math.hypot(P.x-slLastPX,P.y-slLastPY)/((now-slLastPT)/1000);
  slLastPX=P.x;slLastPY=P.y;slLastPT=now;
  const lootOpen=!!document.querySelector('#slLoot:not([hidden])');
  if(typeof slInJeep!=='undefined'&&slInJeep>=0&&Math.abs(slJeepV||0)>12)slNoiseBase=92;
  else if(lootOpen)slNoiseBase=8;                          /* loota tyst */
  else if(speed<14)slNoiseBase=5;                          /* stilla/smyga */
  else if(speed<78)slNoiseBase=20;                         /* smyga långsamt */
  else if(speed<165)slNoiseBase=34;                        /* gå */
  else slNoiseBase=56;                                     /* springa — nära gränsen */
  if(slNoiseBase>=SL_NOISE_LIM&&now-slNoisePeakT>900)slNoiseSpike(slNoiseBase,false);
  const target=Math.max(slNoiseBase,now-slNoisePeakT<700?slNoiseLvl:0);
  slNoiseLvl+=(target-slNoiseLvl)*.28;
  if(Math.abs(target-slNoiseLvl)<.4)slNoiseLvl=target;
  const el=slNoiseUI();if(!el)return;
  const fl=document.getElementById('slNoiseFl');
  if(fl){fl.style.width=Math.max(2,Math.min(100,slNoiseLvl))+'%';
   fl.style.background=slNoiseLvl>=SL_NOISE_LIM?'#ff5a4d':slNoiseLvl>=42?'#ffd23d':'#7ad06a'}
  el.firstChild.textContent=slNoiseLvl>=SL_NOISE_LIM?'🔊':slNoiseLvl>=30?'🔉':'🔈';
  window.SLnoise={lvl:Math.round(slNoiseLvl),base:slNoiseBase,lim:SL_NOISE_LIM};
 }catch(e){}
},130);
window.SLnoiseSpike=slNoiseSpike;


/* ===== v18 del 4 (Robin 2026-12-26): realistisk block, gear-städning,
   hunger/törst/infektion, dricka ur älven, realistisk dödsanimation ===== */
/* --- 1. BLOCK: underarmar + vapen framför ansiktet, hukar, knuffar
   med kroppen. Ingen sköldpose, inga gnistor, ingen fantasy.
   Samma knapp på samma plats. 18 vinklar via ansiktsriktningen f. --- */
function slBlockThud(){
 try{
  if(typeof AC==='undefined'||!AC||AC.state!=='running')return;
  if(typeof SETG!=='undefined'&&SETG&&SETG.sfx===0)return;
  const t=AC.currentTime;
  const buf=AC.createBuffer(1,AC.sampleRate*.14,AC.sampleRate);
  const d=buf.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2.2);
  const src=AC.createBufferSource();src.buffer=buf;
  const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=420;
  const gn=AC.createGain();gn.gain.setValueAtTime(.5,t);
  gn.gain.exponentialRampToValueAtTime(.001,t+.16);
  src.connect(lp);lp.connect(gn);gn.connect(AC.destination);src.start();
  const o=AC.createOscillator();o.type='sine';
  o.frequency.setValueAtTime(88,t);o.frequency.exponentialRampToValueAtTime(46,t+.13);
  const og=AC.createGain();og.gain.setValueAtTime(.34,t);
  og.gain.exponentialRampToValueAtTime(.001,t+.15);
  o.connect(og);og.connect(AC.destination);o.start();o.stop(t+.16);
 }catch(e){}
}
function slDrawBlockPose(q,x,y,f,tm,knockP){
 const fx=Math.cos(f),fy=Math.sin(f),sx=-fy,sy=fx;
 const shove=knockP>0?Math.sin(Math.min(1,knockP)*Math.PI):0;
 const lunge=shove*20;                       /* knuffar med hela kroppen */
 const shake=Date.now()-slBlockHitT<240?Math.sin(Date.now()/16)*2.4:0;
 const cx=x+fx*(15+lunge)+sx*shake, cy=y-46+fy*7;   /* ansiktshöjd, hukad */
 const wk=(typeof SL2!=='undefined'&&SL2.weapon)?SL2.weapon.k:'hander';
 q.save();q.lineCap='round';q.lineJoin='round';
 /* överarmar från axlarna in mot ansiktet */
 q.strokeStyle='#4a4238';q.lineWidth=9;
 for(const s of[-1,1]){q.beginPath();
  q.moveTo(x+sx*13*s,y-40);
  q.lineTo(cx+sx*17*s-fx*4,cy+16);q.stroke()}
 /* underarmar korsade framför ansiktet */
 q.strokeStyle='#d9a878';q.lineWidth=7.5;
 for(const s of[-1,1]){q.beginPath();
  q.moveTo(cx+sx*17*s-fx*4,cy+16);
  q.lineTo(cx-sx*11*s+fx*5,cy-7);q.stroke()}
 /* händer som griper */
 q.fillStyle='#e2b184';
 for(const s of[-1,1]){q.beginPath();
  q.ellipse(cx-sx*11*s+fx*5,cy-7,4.6,3.8,0,0,7);q.fill()}
 /* vapnet hålls tvärs framför ansiktet, som en bom */
 const wx1=cx-sx*24+fx*6,wy1=cy-10,wx2=cx+sx*24+fx*6,wy2=cy-13;
 if(wk==='tra'||wk==='hammare'||wk==='kofot'||wk==='yxa'||wk==='machete'
    ||wk==='kniv'){
  q.strokeStyle=wk==='tra'?'#a87a48':'#6e5636';q.lineWidth=wk==='tra'?8:5.5;
  q.beginPath();q.moveTo(wx1,wy1);q.lineTo(wx2,wy2);q.stroke();
  if(wk==='yxa'||wk==='hammare'){q.fillStyle='#7a828c';
   q.save();q.translate(wx2,wy2);q.rotate(Math.atan2(wy2-wy1,wx2-wx1));
   q.fillRect(-3,-9,13,18);q.restore()}
  if(wk==='machete'||wk==='kniv'){q.strokeStyle='#c8d2dc';q.lineWidth=4.5;
   q.beginPath();q.moveTo(cx+sx*8+fx*6,cy-12);q.lineTo(wx2,wy2);q.stroke()}
 }else if(wk==='bage'||wk==='armborst'){
  q.strokeStyle='#7a5a38';q.lineWidth=4.5;
  q.beginPath();q.moveTo(wx1,wy1+8);
  q.quadraticCurveTo(cx+fx*13,cy-16,wx2,wy2+8);q.stroke();
 }else if(wk==='pistol'||wk==='hagel'||wk==='gevar'){
  q.strokeStyle='#2e3238';q.lineWidth=7;
  q.beginPath();q.moveTo(wx1+ (wx2-wx1)*.25,wy1);q.lineTo(wx2,wy2);q.stroke();
  q.lineWidth=5;q.beginPath();
  q.moveTo(cx-sx*2+fx*6,cy-11);q.lineTo(cx-sx*2+fx*6,cy-1);q.stroke();
 }
 q.restore();
}
window.SLdrawBlockPose=slDrawBlockPose;
/* --- 2. Gear-städning: inga Mörkervalv-gear drops, rarity-färger,
   stats eller fantasy-namn. Bara realistiska saker. --- */
function slIsRealItem(it){
 return !!it&&(!!it.slW||!!it.slItem||!!it.slCloth);
}
function slCleanGear(){
 try{
  if(typeof hero==='undefined'||!hero)return 0;
  let removed=0;
  if(Array.isArray(hero.bag)){
   const before=hero.bag.length;
   hero.bag=hero.bag.filter(it=>{const ok=slIsRealItem(it);
    if(!ok)removed++;return ok});
   if(hero.bag.length!==before){}
  }
  if(hero.eq)for(const slot in hero.eq){
   const it=hero.eq[slot];
   if(it&&!slIsRealItem(it)){hero.eq[slot]=null;removed++}
  }
  if(hero.tm)for(const slot in hero.tm)delete hero.tm[slot];
  if(removed>0){
   SL2.mat=(SL2.mat||0)+removed;   /* skrotet blir material — inget tappas helt */
   try{recalc();LK=look();LKF=lkFull()}catch(e){}
   dirty=1;try{save()}catch(e){}saveSL();
   msg('Gammal fantasy-utrustning städades bort och blev '+removed+' material. Bara realistiska saker kvar: kläder, mat, vatten, medicin, verktyg/vapen med skick, material, ammo, bok, bensin.');
  }
  return removed;
 }catch(e){return 0}
}
window.SLcleanGear=slCleanGear;
setTimeout(()=>{slCleanGear()},2500);
setInterval(()=>{ /* markloot: inga guld/dryck/fantasy-saker på marken */
 try{
  if(typeof loot!=='undefined'&&Array.isArray(loot)&&loot.length)
   for(let i=loot.length-1;i>=0;i--){
    const l=loot[i];
    if(l&&(l.k==='guld'||l.k==='dryck'||(l.k==='sak'&&!slIsRealItem(l.it))))
     loot.splice(i,1);
   }
 }catch(e){}
},900);
try{const _rw=reward;reward=function(m,shared){
 const before=(typeof loot!=='undefined'&&Array.isArray(loot))?loot.length:0;
 const r=_rw.apply(this,arguments);
 try{
  /* ta bort allt fantasy som core-looten just lade på marken */
  if(typeof loot!=='undefined'&&Array.isArray(loot))
   for(let i=loot.length-1;i>=before;i--){
    const l=loot[i];
    if(l&&(l.k==='guld'||l.k==='dryck'||(l.k==='sak'&&!slIsRealItem(l.it))))
     loot.splice(i,1);
   }
  /* realistiskt fynd på zombien ibland: det den bar på sig */
  if(m&&m.t<=1&&!shared&&Math.random()<(m.slCluster?.9:.32)){
   const pool=['food','food','water','mat','mat','med','ammo','cloth','book'];
   const k=pool[Math.random()*pool.length|0];
   const counter={food:'food',water:'water',med:'med',mat:'mat',
    ammo:'ammo',cloth:'cloth',book:'book'}[k];
   SL2[counter]=(SL2[counter]||0)+1;
   try{slItemSync()}catch(e){}
   pop(m.x,m.y-52,'+1 '+SLITEMS[k].n,'#c9f2a0');
   saveSL();drawHUD();
  }
 }catch(e){}
 return r}}catch(e){}
/* --- 3+5. Hunger/törst/infektion: nackdelar + tydlig varning --- */
window.SLmoveMul=1;window.SLweakMul=1;window.SLstamMul=1;window.SLhealMul=1;
function slSurvivalState(){
 const h=SL2.hunger,t=SL2.thirst,inf=SL2.inf;
 const low=Math.min(h,t);
 window.SLstamMul=low<30?.45:1;          /* under 30: långsammare ork */
 window.SLhealMul=low<30?.35:1;          /* under 30: sämre läkning */
 window.SLweakMul=low<15?.62:1;          /* under 15: svagare slag */
 window.SLmoveMul=low<15?.72:1;          /* under 15: långsammare gång */
 const warn=[];
 if(h<=0)warn.push('🍗 0% · SVÄLTER · Ät nu');
 else if(h<15)warn.push('🍗 '+Math.round(h)+'% · Ät snart');
 else if(h<30)warn.push('🍗 '+Math.round(h)+'% · Ät snart');
 if(t<=0)warn.push('💧 0% · TÖRSTAR · Drick nu');
 else if(t<15)warn.push('💧 '+Math.round(t)+'% · Drick snart');
 else if(t<30)warn.push('💧 '+Math.round(t)+'% · Drick snart');
 if(inf>0){
  const mins=Math.max(0,Math.round((100-inf)/3));
  if(inf>=85)warn.push('☣ '+Math.round(inf)+'% · ~'+mins+' min · FÖRVANDLING NÄRA');
  else if(inf>=25)warn.push('☣ '+Math.round(inf)+'% · ~'+mins+' min · inget botemedel');
  else warn.push('☣ '+Math.round(inf)+'% · ~'+mins+' min · inget botemedel');
 }
 return warn;
}
window.SLsurvival=slSurvivalState;
setInterval(()=>{
 try{
  if(typeof P==='undefined'||!P||!document.body.classList.contains('playing'))return;
  const warn=slSurvivalState();
  let el=document.getElementById('slWarn');
  if(!warn.length){if(el)el.style.display='none';return}
  if(!el){
   el=document.createElement('div');el.id='slWarn';
   /* v21 (Robin): liten diskret rad under staplarna, halvtransparent,
      aldrig klippt utanför skärmen */
   el.style.cssText='position:fixed;left:max(8px,env(safe-area-inset-left));'
    +'top:112px;z-index:6;pointer-events:none;box-sizing:border-box;'
    +'max-width:min(62vw,230px);background:rgba(50,10,8,.45);'
    +'border:1px solid rgba(255,138,90,.4);color:rgba(255,226,210,.94);'
    +'border-radius:8px;padding:3px 7px;font:700 10.5px/1.3 system-ui;'
    +'text-shadow:0 1px 2px rgba(0,0,0,.8)';
   document.body.appendChild(el);
  }
  el.style.display='';
  el.innerHTML=warn.map(w=>'<div class="slWarnRow">'+w+'</div>').join('');
 }catch(e){}
},600);
/* --- 4. Dricka ur älven vid strandkanten + fylla flaskan --- */
function slNearRiver(){
 try{
  if(!Z||!slOutdoor()||!Z.M)return false;
  const tx=Math.floor(P.x/T),ty=Math.floor(P.y/T);
  if(Z.M[ty*Z.N+tx]===3)return true;
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
   const x=tx+dx,y=ty+dy;
   if(x<0||y<0||x>=Z.N||y>=Z.N)continue;
   if(Z.M[y*Z.N+x]===3&&Math.hypot(dx,dy)<=2.2)return true;
  }
 }catch(e){}
 return false;
}
window.SLnearRiver=slNearRiver;
try{const _fa18=findAct;findAct=function(){
 try{
  if(typeof hero!=='undefined'&&hero&&P&&P.dead<=0&&slNearRiver()
     &&!(typeof slInJeep!=='undefined'&&slInJeep>=0))
   return{k:'sl',l:'Drick ur älven · fyll flaskan',f:()=>{
    SL2.thirst=Math.min(100,SL2.thirst+55);
    SL2.water=(SL2.water||0)+1;
    let extra='';
    if(Math.random()<.18){           /* orenat vatten: liten infektionsrisk */
     P.hp=Math.max(1,P.hp-4);
     extra=' Magen protesterar — orenat vatten, -4 liv. (Infektion får man bara av bett.)';
    }
    msg('Du dricker ur älven och fyller flaskan. Törst '+Math.round(SL2.thirst)
     +'% · vatten i väskan '+SL2.water+'.'+extra);
    try{slItemSync()}catch(e){}
    saveSL();drawHUD();
   }};
 }catch(e){}
 return _fa18.apply(this,arguments)}}catch(e){}
/* --- 6. Realistisk dödsanimation, 18 vinklar, faller åt slagets håll.
   Knän viker sig, armar flaxar/klamrar, landar tungt med damm, sista
   ryck/kramper, gurgel som tystnar, blodpöl växer, bleknar långsamt.
   Framåt/bakåt/sida efter vapen, skott, pil, jeep. Klusterlik faller
   ur med samma animation. Ingen fantasy, ingen teleport. --- */
try{const _hm18=hitMob;hitMob=function(m,d,crit,src){
 try{if(m&&m.t<=1){
  m.slHitAng=Math.atan2(m.y-P.y,m.x-P.x);
  const wk=(typeof SL2!=='undefined'&&SL2.weapon)?SL2.weapon.k:'hander';
  m.slHitKind=(typeof slInJeep!=='undefined'&&slInJeep>=0)?'jeep'
   :wk==='pistol'||wk==='hagel'||wk==='gevar'?'skott'
   :wk==='bage'||wk==='armborst'?'pil':'slag';
 }}catch(e){}
 return _hm18.apply(this,arguments)}}catch(e){}
try{const _kill18b=kill;kill=function(m){
 const was=m&&m.dead;
 const r=_kill18b.apply(this,arguments);
 try{if(m&&!was&&m.t<=1){
  const c=slCorpses[slCorpses.length-1];
  if(c&&Date.now()-c.t0<300){
   c.ang=m.slHitAng!=null?m.slHitAng:c.ang;
   c.slKind=m.slHitKind||'slag';
   c.slFall=m.slCluster?1:1;
  }
  /* gurgel som tystnar */
  try{slZomVoice({x:m.x,y:m.y,slSeed:Math.random()},
   Math.hypot(m.x-P.x,m.y-P.y),0,true)}catch(e){}
  setTimeout(()=>{try{slZomVoice({x:m.x,y:m.y,slSeed:Math.random()},
   Math.hypot(m.x-P.x,m.y-P.y),0,true)}catch(e){}},650);
 }}catch(e){}
 return r}}catch(e){}
function slzDrawCorpse(c,now){
 const age=(now-c.t0)/1000;
 if(age>16)return;
 const fade=age>11?Math.max(0,1-(age-11)/5):1;      /* bleknar långsamt */
 const idx=((9-Math.round((c.f||0)/(Math.PI/9)))%18+18)%18;
 const kind=c.slKind||'slag';
 const power=kind==='jeep'?1.9:kind==='skott'?1.45:kind==='pil'?1.15:1;
 const drawOne=(x,y,varKey,ang,seed)=>{
  g.save();g.globalAlpha=fade;
  /* blodpöl som växer */
  const pr=Math.min(19,5+age*4);
  g.fillStyle='rgba(58,4,8,.48)';g.beginPath();
  g.ellipse(x+Math.cos(ang)*16,y+7,pr,pr*.4,ang,0,7);g.fill();
  g.fillStyle='rgba(88,8,14,.5)';g.beginPath();
  g.ellipse(x+Math.cos(ang)*10,y+5,pr*.55,pr*.24,ang,0,7);g.fill();
  /* faser: knän viker (0–.28s) → faller (0.28–0.85s) → landar tungt
     med damm → ryck/kramper (1.1–2.8s) → stilla */
  const knee=Math.min(1,age/.28);
  const fallP=Math.max(0,Math.min(1,(age-.28)/.57));
  const fe=1-Math.pow(1-fallP,2.4);
  const land=age>.85&&age<1.15?Math.sin((age-.85)/.3*Math.PI)*2.2:0;
  if(age>.8&&age<.95&&!c.slDustDone){
   c.slDustDone=1;
   for(let i=0;i<12;i++)slDust.push({x:x+(Math.random()-.5)*46,
    y:y+8+Math.random()*8,vx:(Math.random()-.5)*60,
    vy:-10-Math.random()*26,t0:Date.now(),
    life:600+Math.random()*500,r:6+Math.random()*10});
  }
  const slide=fe*30*power;                          /* åt slagets håll */
  const flail=fallP>0&&fallP<1?Math.sin(age*26+seed*9)*.14*(1-fallP):0;
  const spasm=(age>1.1&&age<2.8)
   ?Math.sin(age*17+seed*7)*2.6*(1-(age-1.1)/1.7)
    *(Math.sin(age*3.1+seed)>0?1:.25):0;
  g.translate(x+Math.cos(ang)*slide,y+Math.sin(ang)*slide*.62+land);
  g.rotate((ang+Math.PI/2)*fe+flail);
  g.scale(1,(1-.3*knee*(1-fe))*(1-.7*fe));
  g.translate(spasm,-4*knee*(1-fe));
  /* armar flaxar/klamrar under fallet: gångfaserna rusar */
  const phase=fallP>0&&fallP<1
   ?Math.floor(age*14+seed*10)%10:2;
  g.drawImage(slzZombieSprite(varKey,idx,phase,false),-72,-122);
  g.restore()};
 if(c.slClusterCorpse){
  const members=slzAliveMembers(c.slClusterCorpse);
  members.forEach(([mem],i)=>{
   const a=(c.ang||0)+(i-(members.length-1)/2)*.5;
   const saveT0=c.t0;c.t0=saveT0+i*160;   /* faller ur en efter en */
   drawOne(c.x+Math.cos(a)*(10+i*4),c.y+Math.sin(a)*12+(i%3)*7,
    mem[0],a,(c.seed||0)+i);
   c.t0=saveT0});
 }else drawOne(c.x,c.y,c.slVar||'vanlig_man',c.ang||0,c.seed||0);
}


/* ===== v18 del 5 (Robin 2026-12-26): riddjur bort, interact + Start
   på handkontroll. Jeep/cykel kvar. Touch kvar överallt. ===== */
/* --- riddjur/mount helt bort: knapp, meny, väska, drops, text,
   sparning migreras --- */
try{toggleMount=function(){
 if(typeof P!=='undefined'&&P)P.mounted=false;
}}catch(e){}
function slNoMount(){
 try{
  if(typeof P!=='undefined'&&P)P.mounted=false;
  if(typeof hero!=='undefined'&&hero){
   if(hero.mount||(hero.mounts&&hero.mounts.length)){
    hero.mount=null;hero.mounts=[];dirty=1;try{save()}catch(e){}
   }
  }
  const b=document.querySelector('#bMount');
  if(b){b.hidden=true;b.style.display='none'}
 }catch(e){}
}
window.SLnoMount=slNoMount;
setInterval(()=>{
 slNoMount();
 try{ /* menytext/knappar om riddjur/häst städas bort */
  document.querySelectorAll('.panel button,.panel .cell,#menu button')
   .forEach(e=>{
    const t=(e.textContent||'').trim();
    if(/^(Rid|Kliv av riddjuret|Riddjur)/.test(t))e.remove();
   });
 }catch(e){}
},700);
try{const _lk18=lkFull;lkFull=function(){
 const o=_lk18.apply(this,arguments);
 try{if(o){delete o.mo;delete o.ml}}catch(e){}
 return o}}catch(e){}
/* --- interact på kontroll: pil upp för ALLT interact (dörr, loot,
   jeep in/ut, bensin, dricka älv, kropp/bag, generator, barrikad).
   Start/Menu öppnar/stänger väskan direkt. Hint visas när kontroll
   är ansluten. Touch-knappen fungerar som förut. --- */
let slPadUpPrev=false,slPadStartPrev=false,slActLastT=0,slActLastL='';
try{const _da18=doAct;doAct=function(){
 const now=Date.now(),l=(typeof ACT!=='undefined'&&ACT)?ACT.l:'';
 if(now-slActLastT<520)return;  /* ingen dubbel-interact */
 slActLastT=now;slActLastL=l;
 return _da18.apply(this,arguments)}}catch(e){}
function slPadConn18(){
 try{const L=navigator.getGamepads?navigator.getGamepads():[];
  for(const p of L)if(p&&p.connected)return p}catch(e){}
 return null;
}
setInterval(()=>{
 try{
  const gp=slPadConn18();
  /* hint på interact-knappen (attackknappen visar interact-texten) */
  const al=document.querySelector('#bAtk .al');
  if(al&&typeof ACT!=='undefined'&&ACT){
   const want=(gp?'⬆ ':'')+ACT.l;
   if(al.textContent!==want)al.textContent=want;
  }
  /* väska-hint när kontroll ansluten */
  let hint=document.getElementById('slBagHint');
  const bagOpen=typeof pnlK!=='undefined'&&pnlK==='inv';
  if(gp&&bagOpen){
   if(!hint){hint=document.createElement('div');hint.id='slBagHint';
    hint.style.cssText='position:fixed;left:50%;bottom:10px;transform:translateX(-50%);'
     +'z-index:60;pointer-events:none;background:rgba(16,14,10,.45);'
     +'border:1px solid rgba(255,210,120,.35);color:rgba(255,233,196,.92);border-radius:999px;transition:opacity 1.2s ease;'
     +'padding:3px 9px;font:700 11px system-ui;white-space:nowrap';
    document.body.appendChild(hint)}
   hint.style.display='';
   hint.textContent='🎮 D-pad/spak: välj · A/✕: använd/equipa · B/◯ eller Start: stäng';
  }else if(hint)hint.style.display='none';
  if(!gp){slPadUpPrev=false;slPadStartPrev=false;return}
  const BT=gp.buttons||[];
  const up=!!(BT[12]&&BT[12].pressed);       /* pil upp (remappad slot 12) */
  const start=!!(BT[7]&&BT[7].pressed);      /* Start/Menu (fysisk 9 → slot 7) */
  const lootOpen=typeof slLootEl!=='undefined'&&!!slLootEl;
  if(start&&!slPadStartPrev&&!lootOpen){
   if(typeof toggleInv==='function')toggleInv();
  }
  if(up&&!slPadUpPrev&&!lootOpen&&!bagOpen
     &&document.body.classList.contains('playing')
     &&typeof ACT!=='undefined'&&ACT){
   doAct();
  }
  slPadUpPrev=up;slPadStartPrev=start;
 }catch(e){}
},90);
window.SLstate=()=>({
 out:(typeof slOutMobs!=='undefined'&&slOutMobs?slOutMobs.length:0),
 outAggro:(typeof slOutMobs!=='undefined'&&slOutMobs
  ?slOutMobs.filter(m=>m.aggro).length:0),
 breach:(typeof slBreach!=='undefined'&&slBreach)
  ?{active:!!slBreach.active,attackers:slBreach.attackers,
    cluster:!!slBreach.cluster}:null,
 mounted:(typeof P!=='undefined'&&P)?!!P.mounted:null,
 mountBtn:(()=>{const b=document.querySelector('#bMount');
  return b?{hidden:b.hidden,display:b.style.display}:null})(),
 act:(typeof ACT!=='undefined'&&ACT)?ACT.l:null,
 actBtn:(()=>{const b=document.querySelector('#bAtk');
  return b?{text:b.textContent.trim()}:null})(),
});


/* ===== v18 del 6 (Robin 2026-12-26): talanger och level-styrka bort,
   kunskaper kvar. Level är bara en siffra. Styrka från vapen, kläder
   och kunskap. Alla menyer sveps efter Mörkervalv-rester. ===== */
try{const _st18=window.st;window.st=function(){
 const o=_st18.apply(this,arguments);
 /* samma liv/skada oavsett level, talanger, statpoäng eller gear-stats */
 o.mhp=120;o.mmp=0;o.dmg=10;o.def=0;o.res=0;
 o.crit=.05;o.dodge=.03;o.block=0;o.hit=0;
 o.abm=1;o.healm=1;o.cdm=1;o.spd=1;o.haste=1;o.xpm=1;o.regen=0;
 o.pw={};
 return o}}catch(e){}
try{const _gx=gainXp;gainXp=function(x){
 /* level behålls som siffra, ger ingen styrka och inga statpoäng */
 const before=hero?hero.lvl:0;
 const r=_gx.apply(this,arguments);
 try{if(hero){hero.sp=0;
  if(hero.lvl>before)msg('Nivå '+hero.lvl+' — bara en siffra. Styrka kommer från vapen, kläder och kunskap.');
 }}catch(e){}
 return r}}catch(e){}
function slNoTalents(){
 try{
  if(typeof hero!=='undefined'&&hero){
   hero.sp=0;
   if(hero.tal&&(hero.tal.spec||Object.keys(hero.tal.p||{}).length)){
    hero.tal={spec:'',p:{}};dirty=1;try{save()}catch(e){}
   }
  }
  /* menyer/HUD: bort med talanger, mästarträd, statpoäng, spellbok,
     klassförmågor och andra Mörkervalv-rester */
  const kill=/talang|mästar|förmåge|statpoäng|spellbok|klassförmåg|dungeon|raid|arena|klan|gille|smed|juvelerare|auktion|uppdrag|berättelsen|stil och vingar|topplista|säsong|dagliga|emotes|hemsten|världskarta|material och yrken|skade-mätare|riddjur|runor|husdjur|samlingsalbum|hjältesidor|färgning|världsboss|bossjakt|tornet|rift|skattkistor|gruppsökare|loren|värva|prestationer|stridslogg|karaktär|belöning|medan du var borta|yrken|äventyr/i;
  document.querySelectorAll('.panel button,.panel .cell,#menu button,.hudBtn')
   .forEach(e=>{
    const t=(e.textContent||'').trim();
    if(t&&t.length<60&&(kill.test(t)||/Rid$/.test(t)))e.remove();
   });
  /* förmågeknappar/spellbåge i HUD döljs */
  document.querySelectorAll('#bA0,#bA1,#bA2,#bA3,#bA4,#bUlt,#bPot,#bForm,#spellBar,.abBtn')
   .forEach(e=>{e.hidden=true;e.style.display='none'});
 }catch(e){}
}
window.SLnoTalents=slNoTalents;
setInterval(slNoTalents,800);
setTimeout(()=>{try{recalc()}catch(e){}},1200);
/* kunskap: lärs genom att göra, böcker snabbar upp, lärs om efter död
   (SL2.skill nollställs vid död, level behålls). Visa kunskap i väskan. */
try{const _rp18=renderPnl;renderPnl=function(){
 const r=_rp18.apply(this,arguments);
 try{
  if(typeof pnlK!=='undefined'&&pnlK==='inv'){
   const b=document.querySelector('#pnlB')||document.querySelector('.panel');
   if(b&&!b.querySelector('#slKnowledge')){
    const d=document.createElement('div');d.id='slKnowledge';
    d.style.cssText='margin:8px 2px;padding:8px 10px;border:1px solid rgba(255,210,120,.4);'
     +'border-radius:10px;background:rgba(20,16,10,.6);color:#ffe9c4;font:600 13px/1.45 system-ui';
    d.textContent='Kunskap '+((SL2.skill||1).toFixed(1))
     +' — lärs genom att göra, böcker snabbar upp. Level '
     +(hero?hero.lvl:1)+' är bara en siffra och ger ingen styrka. '
     +'Styrka kommer från vapen, kläder och kunskap. Vid död lärs kunskapen om.';
    b.prepend(d);
   }
  }
 }catch(e){}
 return r}}catch(e){}
window.SLstats=()=>({mhp:S?S.mhp:null,dmg:S?S.dmg:null,def:S?S.def:null,
 lvl:typeof hero!=='undefined'&&hero?hero.lvl:null,
 sp:typeof hero!=='undefined'&&hero?hero.sp:null,
 skill:SL2.skill});


/* ===== v19 (Robin 2026-12-26 15:50): död≠infekterad, attack på
   Fyrkant/X, egna blockarmar, ingen strid i bil, körning med
   vänster spak + gas/broms, synlig bestående bilskada, motor- och
   krockljud ===== */
/* --- 1. Död = inte infekterad: migrera befintlig död/respawn-state.
   Skärmbilden: Eira efter död, infektion 27%, pil till kroppen.
   Rotorsak: die() kapade infektionen till 25 i stället för 0. --- */
if(!SL2.v19mig){
 SL2.v19mig=1;
 try{
  const ownCorpse=(SL2.corpses||[]).some(c=>c.own&&slCorpseLeft(c)>0);
  if(ownCorpse&&SL2.inf>0)SL2.inf=0;
 }catch(e){}
 saveSL();
}
try{const _lk19=lkFull;lkFull=function(){
 const o=_lk19.apply(this,arguments);
 try{if(o){if(SL2.inf>0&&P&&P.dead<=0)o.slInf=Math.round(SL2.inf);
  else delete o.slInf;
  if(window.SLblocking&&window.SLblocking()&&P&&P.dead<=0)o.slBlk=1;
  else if(o.slBlk&&!(typeof slInJeep!=='undefined'&&slInJeep>=0))delete o.slBlk;
 }}catch(e){}
 return o}}catch(e){}
try{const _fl19=fixLook;fixLook=function(l){
 const o=_fl19.apply(this,arguments);
 try{if(l&&l.slBlk)o.slBlk=1;if(l&&l.slInf)o.slInf=l.slInf}catch(e){}
 return o}}catch(e){}
/* --- 2. Default kontroll: attack Fyrkant (PS) / X (Xbox).
   Spelets remap: intern knapp 0 = attack, 10 = parera. Byt deras
   fysiska knappar i default-mappen: attack 0→2 (Fyrkant/X),
   parera 10→0 (X/A). Interact/loot-plocka/gas = X/A (intern 10),
   broms/stäng = Cirkel/B (intern 1), block = LB/L1 (intern 3).
   Egen ombindning i Kontroller-menyn respekteras. --- */
try{
 if(typeof padMap!=='undefined'&&typeof PADDEF!=='undefined'&&!padMap){
  padMap=PADDEF.slice();padMap[0]=2;padMap[10]=0;
  if(typeof padMapSave==='function')padMapSave();
 }
}catch(e){}
function slPadKind(){
 try{const gp=slPadConn18();const id=(gp&&gp.id)||'';
  if(/dualsense|dualshock|playstation|054c|wireless controller/i.test(id))return'ps';
  if(/xbox|xinput|045e|microsoft/i.test(id))return'xbox';
 }catch(e){}
 return'';
}
function slPadNames(){
 const k=slPadKind();
 if(k==='ps')return{attack:'Fyrkant',confirm:'X',brake:'Cirkel',takeAll:'Triangel',block:'L1'};
 if(k==='xbox')return{attack:'X',confirm:'A',brake:'B',takeAll:'Y',block:'LB'};
 return{attack:'Fyrkant/X',confirm:'X/A',brake:'Cirkel/B',takeAll:'Triangel/Y',block:'LB/L1'};
}
window.SLpadNames=slPadNames;
try{slLootHintText=function(){
 const n=slPadNames();
 return slPadConnected()
  ?'🎮 D-pad/spak: välj · '+n.confirm+': plocka upp · '+n.takeAll+': Ta allt · '+n.brake+': stäng'
  :'⌨️ Pilar/WASD: välj · Enter: plocka upp · T: Ta allt · Esc: stäng'}}catch(e){}
/* --- 4. Ingen strid i bil --- */
const slInCar=()=>typeof slInJeep!=='undefined'&&slInJeep>=0;
window.SLinCar=slInCar;
try{const _atk19=attack;attack=function(){
 if(slInCar())return;return _atk19.apply(this,arguments)}}catch(e){}
try{const _bp19=window.SLblockPress;window.SLblockPress=function(){
 if(slInCar()){slBlocking=false;slBlockHeld=false;return}
 return _bp19.apply(this,arguments)}}catch(e){}
try{const _lo19=slLootOpen;slLootOpen=function(){
 if(slInCar()){msg('Du kan inte loota från bilen — gå ur först.');return}
 return _lo19.apply(this,arguments)};window.SLLootOpen=slLootOpen}catch(e){}
try{const _da19=doAct;doAct=function(){
 if(slInCar()){
  const l=(typeof ACT!=='undefined'&&ACT)?ACT.l:'';
  if(!/Gå ur transportern/.test(l))return;
 }
 return _da19.apply(this,arguments)}}catch(e){}
/* grepp/bett ska inte nå föraren i bilen */
try{const _hp19=hurtP;hurtP=function(d,pvp,src,dot){
 return _hp19.apply(this,arguments)}}catch(e){}
/* --- 6+7. Bilskada + motor/krockljud --- */
const slCarSndLog=[];
function slCarLog(n){slCarSndLog.push(n);if(slCarSndLog.length>40)slCarSndLog.shift()}
window.SLcarSndLog=()=>slCarSndLog.slice();
function slAudioOut(){
 try{
  if(typeof AC==='undefined'||!AC)return null;
  if(typeof SETG!=='undefined'&&SETG&&SETG.sfx===0)return null;
  if(AC.state==='suspended')AC.resume();
  if(typeof auInit==='function')auInit();
  return(typeof AUD!=='undefined'&&AUD&&AUD.sfx)?AUD.sfx:AC.destination;
 }catch(e){return null}
}
function slNoiseBurst(dur,freq,type,vol,slideTo){
 const out=slAudioOut();if(!out)return;
 try{
  const t=AC.currentTime;
  const buf=AC.createBuffer(1,Math.max(1,AC.sampleRate*dur),AC.sampleRate);
  const d=buf.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,1.6);
  const src=AC.createBufferSource();src.buffer=buf;
  const f=AC.createBiquadFilter();f.type=type||'lowpass';
  f.frequency.setValueAtTime(freq,t);
  if(slideTo)f.frequency.exponentialRampToValueAtTime(Math.max(30,slideTo),t+dur);
  const gn=AC.createGain();gn.gain.setValueAtTime(Math.min(.6,vol),t);
  gn.gain.exponentialRampToValueAtTime(.001,t+dur);
  src.connect(f);f.connect(gn);gn.connect(out);src.start();
 }catch(e){}
}
function slTone(freq0,freq1,dur,type,vol){
 const out=slAudioOut();if(!out)return;
 try{
  const t=AC.currentTime,o=AC.createOscillator(),gn=AC.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(freq0,t);
  o.frequency.exponentialRampToValueAtTime(Math.max(25,freq1),t+dur);
  gn.gain.setValueAtTime(Math.min(.5,vol),t);
  gn.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(gn);gn.connect(out);o.start();o.stop(t+dur+.03);
 }catch(e){}
}
function slCarCrashSound(sev,glassBroke,doorHit){
 slCarLog(sev>.55?'krock-hard':sev>.22?'krock-mellan':'krock-latt');
 slNoiseBurst(.18+sev*.35,900+sev*1600,'lowpass',.25+sev*.4,140);
 slTone(120+sev*60,38,.28+sev*.25,'sine',.3+sev*.3);
 slNoiseBurst(.3,3200,'bandpass',.1+sev*.18,900); /* plåt som viker sig */
 if(glassBroke){slCarLog('glas-kross');
  for(let i=0;i<5;i++)setTimeout(()=>slTone(2600+Math.random()*2400,1400,.09,'triangle',.12),i*45);
  slNoiseBurst(.22,5200,'highpass',.16,3000);}
 if(doorHit){slCarLog('dorr-slag');
  setTimeout(()=>{slNoiseBurst(.12,700,'lowpass',.3,180);slTone(90,45,.14,'sine',.25)},160);}
}
function slCarScrapeSound(){
 slCarLog('skrap');
 slNoiseBurst(.22,2400,'bandpass',.14,1400);
 slTone(880,620,.16,'sawtooth',.035);
}
function slCarSlamSound(what){
 slCarLog(what+'-slag');
 slNoiseBurst(.1,650,'lowpass',.26,160);slTone(85,42,.13,'sine',.22);
}
/* motor: kontinuerlig oscillator, varvtal efter gas/fart/back */
let slEng=null;
function slEngineStart(){
 slCarLog('motor-start');
 /* startmotor: hackande vev + motorn tänder */
 for(let i=0;i<4;i++)setTimeout(()=>slNoiseBurst(.07,500,'bandpass',.16,300),i*130);
 setTimeout(()=>slTone(55,110,.5,'sawtooth',.14),520);
 const out=slAudioOut();if(!out||slEng)return;
 try{
  const o1=AC.createOscillator();o1.type='sawtooth';o1.frequency.value=52;
  const o2=AC.createOscillator();o2.type='square';o2.frequency.value=26;
  const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=420;
  const gn=AC.createGain();gn.gain.value=0;
  const am=AC.createOscillator();am.frequency.value=11;
  const amG=AC.createGain();amG.gain.value=.35;
  am.connect(amG);amG.connect(gn.gain);
  o1.connect(lp);o2.connect(lp);lp.connect(gn);gn.connect(out);
  o1.start();o2.start();am.start();
  slEng={o1,o2,lp,gn,am};
 }catch(e){}
}
function slEngineStop(){
 slCarLog('motor-av');
 slTone(95,32,.55,'sawtooth',.12);
 if(!slEng)return;
 try{const e=slEng;slEng=null;const t=AC.currentTime;
  e.gn.gain.setTargetAtTime(0,t,.08);
  setTimeout(()=>{try{e.o1.stop();e.o2.stop();e.am.stop()}catch(_){}},450);
 }catch(e){slEng=null}
}
let slEngLogT=0,slCoughT=0,slSquealT=0,slSkidT=0;
function slEngineUpdate(j,v,gas,brake,steer){
 if(!slEng)return;
 try{
  const out=slAudioOut();
  if(!out){slEng.gn.gain.value=0;return}
  const spd=Math.abs(v),rev=v<-4;
  const rpm=52+Math.min(150,spd*.34)+(gas?46:0)+(rev?22:0)
   +(j.hp<40?Math.sin(performance.now()/90)*9:0);
  const t=AC.currentTime;
  slEng.o1.frequency.setTargetAtTime(rpm,t,.06);
  slEng.o2.frequency.setTargetAtTime(rpm/2,t,.06);
  slEng.lp.frequency.setTargetAtTime(360+spd*2.4+(gas?500:0),t,.08);
  slEng.am.frequency.setTargetAtTime(9+rpm/9,t,.1);
  const vol=j.fuel>0?.028+Math.min(.075,spd/430*.07)+(gas?.03:0):.012;
  slEng.gn.gain.setTargetAtTime(Math.min(.14,vol),t,.09);
  const now=Date.now();
  const mode=rev?'motor-back':gas&&spd>240?'motor-hogfart':gas?'motor-accelerera'
   :brake&&spd>30?'motor-broms':'motor-tomgang';
  if(now-slEngLogT>1600){slEngLogT=now;slCarLog(mode)}
  if(brake&&v>170&&now-slSquealT>700){slSquealT=now;slCarLog('bromsskrik');
   slTone(2100,1500,.32,'sine',.05)}
  if(Math.abs(steer)>.75&&spd>250&&now-slSkidT>800){slSkidT=now;slCarLog('sladd');
   slNoiseBurst(.4,1500,'bandpass',.1,900)}
  if(j.hp<42&&now-slCoughT>2600){slCoughT=now;slCarLog('motor-hostar');
   slNoiseBurst(.16,420,'bandpass',.2,160);slTone(70,40,.2,'square',.1)}
 }catch(e){}
}
window.SLcarAudio={log:()=>slCarSndLog.slice(),engine:()=>!!slEng,
 crash:slCarCrashSound,scrape:slCarScrapeSound};
/* skada efter krockhastighet + träffpunkt, sparas per jeep */
function slJeepDamage(j,impact,localX,localY){
 const d=slJeepDmg(j);
 const sev=Math.max(0,Math.min(1,(impact-55)/375));
 const amt=sev*sev*46+sev*10;
 const before={...d};
 if(localX>18){d.front+=amt;d.hood+=amt*.75;d.glass+=amt*.55}
 else if(localX<-18){d.rear+=amt;d.trunk+=amt*.7;d.glass+=amt*.3}
 if(localY>10){d.right+=amt*.9;d.door+=amt*.8;d.glass+=amt*.4}
 else if(localY<-10){d.left+=amt*.9;d.glass+=amt*.4}
 if(Math.abs(localX)<=18&&Math.abs(localY)<=10){d.front+=amt*.5;d.left+=amt*.4;d.right+=amt*.4}
 for(const k in d)d[k]=Math.max(0,Math.min(100,d[k]));
 slJeepHpSync(j);
 const glassBroke=before.glass<62&&d.glass>=62;
 const doorHit=(before.door<62&&d.door>=62)||(before.door<88&&d.door>=88);
 slJeepCrashFx(j,localX,localY,sev);
 slCarCrashSound(sev,glassBroke,doorHit);
 if(before.hood<38&&d.hood>=38)setTimeout(()=>slCarSlamSound('motorhuv'),240);
 if(before.trunk<38&&d.trunk>=38)setTimeout(()=>slCarSlamSound('baklucka'),320);
 saveSL();
 return{sev,amt,glassBroke,doorHit,hp:j.hp,dmg:{...d}};
}
window.SLjeepDamage=slJeepDamage;
/* migrera alla jeepar: dmg-objekt från hp */
try{for(const j of SL2.jeeps){slJeepDmg(j);slJeepHpSync(j)}}catch(e){}
/* --- 5. Körning: vänster spak styr, X/A gas, Cirkel/B broms/back.
   Touch: joystick styr + GAS/BROMS-knappar + Gå ur-knapp.
   Tangentbord: A/D eller pilar styr, W gas, S broms/back. --- */
let slGasTouch=false,slBrakeTouch=false,slHandTouch=false,slCarPrevIn=-1;
function slCarButtons(){
 let wrap=document.getElementById('slCarBtns');
 if(!wrap){
  wrap=document.createElement('div');wrap.id='slCarBtns';
  wrap.style.cssText='position:fixed;right:10px;bottom:10px;z-index:40;'
   +'display:none;gap:10px;align-items:flex-end';
  const mk=(id,label,bg)=>{
   const b=document.createElement('button');b.id=id;b.textContent=label;
   b.style.cssText='width:84px;height:84px;border-radius:50%;border:3px solid rgba(255,233,196,.7);'
    +'background:'+bg+';color:#fff;font:800 15px system-ui;touch-action:none;'
    +'box-shadow:0 6px 16px rgba(0,0,0,.55)';
   wrap.appendChild(b);return b};
  const hand=mk('slHandBtn','HANDBROMS','radial-gradient(circle at 45% 35%,#b8860b,#4a3205)');
  hand.style.width='72px';hand.style.height='72px';hand.style.fontSize='11px';
  const brake=mk('slBrakeBtn','BROMS','radial-gradient(circle at 45% 35%,#8a2a20,#3a0d08)');
  const gas=mk('slGasBtn','GAS','radial-gradient(circle at 45% 35%,#2e7a34,#0e2e12)');
  const exit=document.createElement('button');exit.id='slExitBtn';
  exit.textContent='Gå ur';
  exit.style.cssText='position:absolute;right:6px;bottom:98px;padding:9px 16px;'
   +'border-radius:999px;border:2px solid rgba(255,210,120,.7);'
   +'background:rgba(20,16,10,.88);color:#ffe9c4;font:800 14px system-ui;touch-action:none';
  wrap.appendChild(exit);
  const hold=(b,set)=>{
   const on=e=>{e.preventDefault();e.stopPropagation();set(true);
    b.style.transform='scale(.93)'};
   const off=e=>{e.preventDefault();set(false);b.style.transform=''};
   b.addEventListener('pointerdown',on);b.addEventListener('touchstart',on,{passive:false});
   b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);
   b.addEventListener('touchend',off);b.addEventListener('pointerleave',off)};
  hold(gas,v=>slGasTouch=v);hold(brake,v=>slBrakeTouch=v);hold(hand,v=>slHandTouch=v);
  exit.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();
   if(slInCar()&&typeof ACT!=='undefined'&&ACT&&/Gå ur transportern/.test(ACT.l))doAct();
   else if(slInCar()){const j=SL2.jeeps[slInJeep];slInJeep=-1;slJeepV=0;
    P.x=j.x+Math.cos(j.a+Math.PI/2)*52;P.y=j.y+Math.sin(j.a+Math.PI/2)*52;
    msg('Du gick ur transportern. Den står kvar här med '+Math.round(j.fuel)+'% bensin · skick '+Math.round(j.hp)+'%.');
    saveSL();drawHUD()}});
  document.body.appendChild(wrap);
 }
 return wrap;
}
setInterval(()=>{
 try{
  const inCar=slInCar()&&document.body.classList.contains('playing');
  const wrap=slCarButtons();
  wrap.style.display=inCar?'flex':'none';
  /* stridsknappar dolda i bilen (attack/block/rulla) */
  for(const id of['#bAtk','#bPar','#bRoll']){
   const b=document.querySelector(id);if(!b)continue;
   if(inCar){if(b.style.display!=='none'){b.dataset.slCarHide='1';b.style.display='none'}}
   else if(b.dataset.slCarHide){delete b.dataset.slCarHide;b.style.display=''}
  }
  if(inCar&&slCarPrevIn<0){slEngineStart();
   const n=slPadNames();
   msg('Kör: vänster spak styr · '+n.confirm+' gasar · '+n.brake+' bromsar/backar. Ingen strid i bilen.')}
  if(!inCar&&slCarPrevIn>=0){slEngineStop();slGasTouch=false;slBrakeTouch=false;slHandTouch=false}
  slCarPrevIn=inCar?slInJeep:-1;
  /* väska-hint med rätt knappnamn */
  const hint=document.getElementById('slBagHint');
  if(hint&&hint.style.display!=='none'){
   const n=slPadNames();
   hint.textContent='🎮 D-pad/spak: välj · '+n.confirm+': använd/equipa · '+n.brake+' eller Start: stäng · attack: '+n.attack;
  }
 }catch(e){}
},160);
/* handkontroll i bilen: kärnans padPoll (attack/rulla) stängs av,
   körningen läser spak + gas/broms själv i jeep-loopen */
try{const _pp19=padPoll;padPoll=function(){
 if(slInCar()){
  try{if(typeof atkHeld!=='undefined')atkHeld=0;
   if(typeof padAtk!=='undefined')padAtk=false;
   if(typeof joy!=='undefined'&&joy&&joy.id==='pad')joy=null;
   const gp=typeof padPick==='function'?padPick():null;
   if(gp&&gp.buttons&&typeof padPrev!=='undefined')
    padPrev=Array.prototype.map.call(gp.buttons,x=>!!(x&&x.pressed));
  }catch(e){}
  return;
 }
 return _pp19.apply(this,arguments)}}catch(e){}
window.SLsave=saveSL;
window.SLcar19=()=>({
 inJeep:typeof slInJeep!=='undefined'?slInJeep:-1,
 v:Math.round(slJeepV),gas:slGasTouch,brake:slBrakeTouch,
 names:slPadNames(),kind:slPadKind(),
 jeep:slInCar()?(()=>{const j=SL2.jeeps[slInJeep];
  return{fuel:Math.round(j.fuel*10)/10,hp:j.hp,a:j.a,dmg:{...slJeepDmg(j)}}})():null,
 audio:slCarSndLog.slice(),engine:!!slEng,
 atkBtn:(()=>{const b=document.querySelector('#bAtk');
  return b?b.style.display:null})(),
 carBtns:(()=>{const w=document.getElementById('slCarBtns');
  return w?w.style.display:null})(),
});


/* ===== v20: Triangel/Y går in/ur bilen (Robin 2026-12-26 16:02) =====
   Intern knapp 13 = fysisk Triangel (PS) / Y (Xbox) via remappen.
   Loot öppen: Triangel/Y tar fortfarande allt. Väska öppen: oförändrat.
   Bil bara när loot/väska stängd. Pil upp + touch kvar som alternativ.
   Gå ur bara under låg fart, annars "Bromsa först". */
let slTriPrev20=false,slBrakeHintT20=0;
function slNearJeep20(){
 try{
  if(!hero||P.dead>0||!Z||!slOutdoor())return -1;
  let best=-1,bd=1e9;
  SL2.jeeps.forEach((j,i)=>{if((j.z||'lindbyn')!==Z.z)return;const d=Math.hypot(j.x-P.x,j.y-P.y);
   if(d<bd){bd=d;best=i}});
  return bd<95?best:-1;
 }catch(e){return -1}
}
function slCarToggle20(){
 const lootOpen=typeof slLootEl!=='undefined'&&!!slLootEl;
 const bagOpen=typeof pnlK!=='undefined'&&pnlK==='inv';
 if(lootOpen||bagOpen)return false;
 if(slInCar()){
  if(Math.abs(slJeepV||0)>60){
   if(Date.now()-slBrakeHintT20>1500){slBrakeHintT20=Date.now();
    msg('Bromsa först — du kan inte gå ur i fart.')}
   return true;
  }
  const j=SL2.jeeps[slInJeep];slInJeep=-1;slJeepV=0;
  P.x=j.x+Math.cos(j.a+Math.PI/2)*52;P.y=j.y+Math.sin(j.a+Math.PI/2)*52;
  msg('Du gick ur transportern. Den står kvar här med '+Math.round(j.fuel)
   +'% bensin · skick '+Math.round(j.hp)+'%.');
  saveSL();drawHUD();return true;
 }
 const best=slNearJeep20();if(best<0)return false;
 const j=SL2.jeeps[best];slInJeep=best;slJeepV=0;P.x=j.x;P.y=j.y;
 const n=slPadNames();
 msg(j.fuel>0?'Transportern igång — vänster spak styr, R2 gasar analogt, L2 bromsar analogt, '
   +n.attack+' handbroms, '+n.takeAll+' går ur. Den låter mycket, zombies hör den!'
  :'Tanken är tom! Hämta en bensindunk i verkstad/industri/hamn/bondgård eller vid macken.');
 saveSL();drawHUD();return true;
}
window.SLcarToggle20=slCarToggle20;
/* fartspärr även för pil upp-interact och touch Gå ur */
try{const _da20=doAct;doAct=function(){
 if(slInCar()&&typeof ACT!=='undefined'&&ACT&&/Gå ur transportern/.test(ACT.l)
  &&Math.abs(slJeepV||0)>60){
  if(Date.now()-slBrakeHintT20>1500){slBrakeHintT20=Date.now();
   msg('Bromsa först — du kan inte gå ur i fart.')}
  return;
 }
 return _da20.apply(this,arguments)}}catch(e){}
document.addEventListener('click',e=>{
 try{
  if(e.target&&e.target.id==='slExitBtn'&&slInCar()
   &&Math.abs(slJeepV||0)>60){
   e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
   if(Date.now()-slBrakeHintT20>1500){slBrakeHintT20=Date.now();
    msg('Bromsa först — du kan inte gå ur i fart.')}
  }
 }catch(err){}
},true);
/* hint-pill: Triangel/Y + Sätt dig i/Gå ur, bara med kontroll ansluten */
function slCarHint20(){
 let el=document.getElementById('slCarHint20');
 if(!el){
  el=document.createElement('div');el.id='slCarHint20';
  /* v21 (Robin): hint mindre, halvtransparent, lägre, tonar ner */
  el.style.cssText='position:fixed;left:14px;'
   +'bottom:16px;z-index:41;display:none;pointer-events:none;'
   +'padding:4px 10px;border-radius:999px;border:1px solid rgba(255,210,120,.35);'
   +'background:rgba(20,16,10,.45);color:rgba(255,233,196,.92);'
   +'font:700 11px system-ui;white-space:nowrap;'
   +'transition:opacity 1.2s ease;text-shadow:0 1px 2px rgba(0,0,0,.8)';
  document.body.appendChild(el);
 }
 return el;
}
setInterval(()=>{
 try{
  const el=slCarHint20();
  const lootOpen=typeof slLootEl!=='undefined'&&!!slLootEl;
  const bagOpen=typeof pnlK!=='undefined'&&pnlK==='inv';
  const show=slPadConnected()&&!lootOpen&&!bagOpen
   &&document.body.classList.contains('playing')
   &&(slInCar()||slNearJeep20()>=0);
  if(!show){el.style.display='none';return}
  const n=slPadNames();
  const txt=slInCar()
   ?(Math.abs(slJeepV||0)>60?'🎮 Bromsa först för att gå ur'
     :'🎮 '+n.takeAll+': Gå ur transportern')
   :'🎮 '+n.takeAll+': Sätt dig i transportern';
  if(el.dataset.txt!==txt){el.dataset.txt=txt;el.dataset.since=Date.now();
   el.textContent=txt;el.style.opacity='1'}
  else if(Date.now()-(+el.dataset.since||0)>3500)el.style.opacity='.35';
  el.style.display='block';
  const exit=document.getElementById('slExitBtn');
  if(exit&&slPadConnected())exit.textContent='Gå ur · '+n.takeAll;
 }catch(e){}
},200);
/* Triangel/Y-edge ytterst: loot/väska delegeras orört (Ta allt kvar),
   nära/i bil hanteras bilen och kärnans läkedryck på samma knapp
   undertrycks, annars normal kärna. */
try{const _pp20=padPoll;padPoll=function(){
 const lootOpen=typeof slLootEl!=='undefined'&&!!slLootEl;
 const bagOpen=!lootOpen&&typeof pnlK!=='undefined'&&pnlK==='inv';
 let gp=null;
 try{gp=typeof padPick==='function'?padPick():null}catch(e){}
 const pressed=!!(gp&&gp.buttons&&gp.buttons[13]&&gp.buttons[13].pressed);
 const edge=pressed&&!slTriPrev20;slTriPrev20=pressed;
 if(!lootOpen&&!bagOpen&&(slInCar()||slNearJeep20()>=0)){
  if(edge)slCarToggle20();
  /* undertryck kärnans edge(13)=läkedryck medan bil är aktuell */
  try{if(typeof padPrev!=='undefined'&&pressed)padPrev[13]=true}catch(e){}
 }
 return _pp20.apply(this,arguments);
}}catch(e){}
window.SLcar20=()=>({
 inJeep:typeof slInJeep!=='undefined'?slInJeep:-1,
 v:Math.round(slJeepV||0),near:slNearJeep20(),
 hint:(()=>{const e=document.getElementById('slCarHint20');
  return e?{display:e.style.display,text:e.textContent}:null})(),
});


/* ===== v20 tillägg (Robin skärmbild v19): ingen förare i bilen,
   Mörkervalv-systemmeddelanden bort, infektionsmigrering förstärkt ===== */
/* andra spelare ser inte heller förare: lk.slCar döljer figuren,
   namnplattan ritas separat och får vara kvar ovanför bilen */
try{const _lk20=lkFull;lkFull=function(){
 const o=_lk20.apply(this,arguments);
 try{if(o){if(typeof slInJeep!=='undefined'&&slInJeep>=0)o.slCar=1;
  else delete o.slCar}}catch(e){}
 return o}}catch(e){}
try{const _fl20=fixLook;fixLook=function(l){
 const o=_fl20.apply(this,arguments);
 try{if(o&&l&&l.slCar)o.slCar=1}catch(e){}
 return o}}catch(e){}
try{const _dh20=drawHero;drawHero=function(x,y,cls,race,lk){
 if(lk&&lk.slCar)return;
 return _dh20.apply(this,arguments)}}catch(e){}
/* häst/meteor/zoner/monster-belöning och andra Mörkervalv-rester:
   filtrera msg + chatt och städa redan visade rader/banners */
const SL_BAD20=/häst|riddjur|meteor|sandhavet|glödängarna|rimdalen|brandgapet|dimmyren|djupviken|eldfjället|isborgen|nilriket|kronstad|lindbyn|molntopparna|demoninvasion|mal'?zareth|ärkedemon|jättedraken|valvmonster|valvets|världshändelse|arena|raid|dungeon|topplista|monster tillsammans för belöning/i;
try{const _msg20=msg;msg=function(s){
 if(SL_BAD20.test(String(s||'')))return;
 return _msg20.apply(this,arguments)}}catch(e){}
try{const _ac20=addChat;addChat=function(ch,n,t){
 if(SL_BAD20.test(String(t||''))||SL_BAD20.test(String(n||'')))return;
 return _ac20.apply(this,arguments)}}catch(e){}
try{wevSync=function(){}}catch(e){}
setInterval(()=>{
 try{
  document.querySelectorAll('#clog>div,.evt,#banner').forEach(e=>{
   if(SL_BAD20.test(e.textContent||'')){
    if(e.id==='banner'||e.classList.contains('evt'))e.style.display='none';
    else e.remove();
   }});
 }catch(e){}
},700);
/* infektion: v19-migreringen krävde aktiv egen kropp (<20 min) —
   Robins state (32% efter död) nollades inte. Nu: egen kropp i
   sparningen alls + infektion -> 0 en gång, och död håller alltid 0. */
if(!SL2.v20mig){
 SL2.v20mig=1;
 try{
  const ownCorpse=(SL2.corpses||[]).some(c=>c&&c.own);
  if(ownCorpse&&SL2.inf>0)SL2.inf=0;
 }catch(e){}
 saveSL();
}
setInterval(()=>{
 try{if(typeof P!=='undefined'&&P&&P.dead>0&&SL2.inf>0){SL2.inf=0;saveSL()}}catch(e){}
},500);


/* ===== v21: pilar återanvändbara + aim med streckad linje (Robin 16:09) =====
   Pil sitter fast synligt i zombie/spelare/vägg/mark och plockas tillbaka
   med interact. Aim: mus siktar med streckad linje + klick skjuter,
   kontroll håll R2/RT + höger spak + Fyrkant/X skjuter, touch håll
   attackknappen + dra för att vrida + släpp skjuter (snabbt tryck =
   rakt fram som förut, dra tillbaka till mitten = avbryt). */
const slStuckArrows=[];
window.SLStuckArrows=slStuckArrows;
window.SLAim={on:false,ang:0,src:'',cancel:false};
const slRanged21=()=>{try{const w=SLWEAPONS[SL2.weapon.k];
 return w&&w.ammo?w:null}catch(e){return null}};
const slAimOk21=()=>!!(hero&&P&&P.dead<=0&&Z&&(slOutdoor()||inHouse()>=0)
 &&!(typeof slInJeep!=='undefined'&&slInJeep>=0)&&slRanged21()
 &&document.body.classList.contains('playing'));
function slBowDraw21(){try{
 /* v63: pistol/skjutvapen siktar som pilbåge men låter som vapen,
    inte bågsträng */
 if(['pistol','hagel','gevar'].includes(SL2.weapon.k)){
  slNoiseBurst(.05,2600,'bandpass',.08,1800);slTone(900,500,.06,'square',.02);return}
 slTone(180,320,.28,'sine',.035);
 slNoiseBurst(.2,900,'bandpass',.03,1400)}catch(e){}}
window.SLbowSound=function(){try{slNoiseBurst(.09,1600,'bandpass',.09,700);
 slTone(420,180,.12,'triangle',.05)}catch(e){}};
function slArrowStickSound21(){try{slNoiseBurst(.07,500,'lowpass',.16,180);
 slTone(140,70,.09,'sine',.12)}catch(e){}}
function slTrace21(ang){
 const w=slRanged21();if(!w)return null;
 const rng=w.rng,x0=P.x,y0=P.y-18;
 for(let d=24;d<=rng;d+=8){
  const x=x0+Math.cos(ang)*d,y=y0+Math.sin(ang)*d;
  try{if(solid(x,y+10))return{x,y,d,hit:'vägg'}}catch(e){}
  if(typeof mobs!=='undefined')for(const m of mobs){
   if(m.dead||m.t>1)continue;
   if(Math.hypot(m.x-x,(m.y-18)-y)<(m.r||16)+4)return{x,y,d,hit:'zombie',mob:m}}
  try{for(const q of peers.values()){
   if(q.dead||q.z!==Z.z)continue;
   if(Math.hypot(q.x-x,(q.y-20)-y)<18)return{x,y,d,hit:'spelare',peer:q}}}catch(e){}
 }
 return{x:x0+Math.cos(ang)*rng,y:y0+Math.sin(ang)*rng,d:rng,hit:''};
}
window.SLtrace21=slTrace21;
function slDrawArrow21(x,y,a){
 g.save();g.translate(x,y);g.rotate(a);g.lineCap='round';
 g.strokeStyle='#3a2a18';g.lineWidth=3.4;
 g.beginPath();g.moveTo(-30,0);g.lineTo(2,0);g.stroke();
 g.strokeStyle='#d8c3a0';g.lineWidth=2;
 g.beginPath();g.moveTo(-30,0);g.lineTo(2,0);g.stroke();
 g.fillStyle='#c8ccd2';g.beginPath();
 g.moveTo(7,0);g.lineTo(0,-3.4);g.lineTo(0,3.4);g.closePath();g.fill();
 g.fillStyle='#b03030';
 g.beginPath();g.moveTo(-30,0);g.lineTo(-38,-5);g.lineTo(-34,0);g.lineTo(-38,5);
 g.closePath();g.fill();g.restore();
}
try{const _dmi21=drawMobIcons;drawMobIcons=function(){
 const r=_dmi21.apply(this,arguments);
 try{
  const now=Date.now();
  for(let i=slStuckArrows.length-1;i>=0;i--){
   const a=slStuckArrows[i];
   if(now-a.t0>600000){slStuckArrows.splice(i,1);continue}
   let x=a.x,y=a.y;
   if(a.mob){x=a.mob.x+a.dx;y=a.mob.y-26+a.dy}
   else if(a.peer){x=a.peer.x+a.dx;y=a.peer.y-28+a.dy}
   slDrawArrow21(x,y,a.a);
  }
  if(window.SLAim.on&&slAimOk21()){
   const w=slRanged21(),ang=window.SLAim.ang,tr=slTrace21(ang);
   const x0=P.x,y0=P.y-18;
   g.save();g.lineCap='round';
   if(w.pellets){ /* hagelgevär: spridning som solfjäder */
    const sp=.18;
    g.fillStyle='rgba(255,217,122,.13)';
    g.beginPath();g.moveTo(x0,y0);
    g.arc(x0,y0,w.rng,ang-sp,ang+sp);g.closePath();g.fill();
    g.strokeStyle='rgba(255,217,122,.75)';g.lineWidth=2;g.setLineDash([8,7]);
    for(const da of[-sp,0,sp]){g.beginPath();g.moveTo(x0,y0);
     g.lineTo(x0+Math.cos(ang+da)*w.rng,y0+Math.sin(ang+da)*w.rng);g.stroke()}
   }else{
    g.strokeStyle=window.SLAim.cancel?'rgba(160,160,160,.7)':'rgba(255,233,196,.92)';
    g.lineWidth=2.6;g.setLineDash([11,8]);
    g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=3;
    g.beginPath();g.moveTo(x0,y0);g.lineTo(tr.x,tr.y);g.stroke();
   }
   g.setLineDash([]);g.shadowBlur=0;
   if(tr.hit){ /* röd markör på första träff */
    g.strokeStyle='#ff3b30';g.lineWidth=3;
    g.beginPath();g.arc(tr.x,tr.y,11,0,7);g.stroke();
    g.beginPath();
    g.moveTo(tr.x-7,tr.y-7);g.lineTo(tr.x+7,tr.y+7);
    g.moveTo(tr.x+7,tr.y-7);g.lineTo(tr.x-7,tr.y+7);g.stroke();
   }else{
    g.strokeStyle='rgba(255,233,196,.8)';g.lineWidth=2;
    g.beginPath();g.arc(tr.x,tr.y,6,0,7);g.stroke();
   }
   g.restore();
  }
 }catch(e){}
 return r}}catch(e){}
/* pil fastnar i zombie/spelare vid träff, följer kroppen */
function slStickIn21(target,isPeer){
 try{
  if(typeof shots==='undefined')return;
  for(const s of shots){
   if(!s.slArrow||s.slStuck)continue;
   if(Math.hypot(target.x-s.x,target.y-12-s.y)<(target.r||16)+42){
    s.slStuck=1;
    const rec={a:s.a,kind:s.slArrowKind||'sten',t0:Date.now(),
     dx:s.x-target.x,dy:(s.y)-(target.y-26)-16,x:s.x,y:s.y-16};
    if(isPeer)rec.peer=target;else rec.mob=target;
    slStuckArrows.push(rec);
    if(slStuckArrows.length>180)slStuckArrows.shift();
    slArrowStickSound21();return;
   }
  }
 }catch(e){}
}
try{const _hm21=hitMob;hitMob=function(m){slStickIn21(m,false);
 return _hm21.apply(this,arguments)}}catch(e){}
try{const _pv21=pvpHit;pvpHit=function(q){slStickIn21(q,true);
 return _pv21.apply(this,arguments)}}catch(e){}
/* missad pil fastnar i vägg/mark, liten chans att gå sönder mot hårt */
const slArrowTrack21=new Map();
setInterval(()=>{
 try{
  if(typeof shots==='undefined')return;
  const alive=new Set(shots);
  for(const s of shots)if(s.slArrow&&!s.slStuck)
   slArrowTrack21.set(s,{x:s.x,y:s.y,a:s.a,kind:s.slArrowKind||'sten'});
  for(const[s,last]of[...slArrowTrack21]){
   if(alive.has(s))continue;
   slArrowTrack21.delete(s);
   if(s.slStuck)continue;
   let wall=false;try{wall=!!solid(last.x,last.y+10)}catch(e){}
   if(wall&&Math.random()<.25){
    try{pop(last.x,last.y-24,'Pilen gick sönder','#c9a26a')}catch(e){}
    try{slNoiseBurst(.08,2400,'bandpass',.1,900)}catch(e){}
    continue;
   }
   slStuckArrows.push({x:last.x,y:last.y,a:last.a,kind:last.kind||'sten',t0:Date.now(),wall});
   if(slStuckArrows.length>180)slStuckArrows.shift();
   slArrowStickSound21();
  }
 }catch(e){}
},40);
/* plocka tillbaka pil med interact (död kropp, vägg, mark) */
try{const _fa21=findAct;findAct=function(){
 try{
  if(hero&&P.dead<=0&&!(typeof slInJeep!=='undefined'&&slInJeep>=0)){
   let best=null,bd=78;
   for(const a of slStuckArrows){
    if(a.mob&&!a.mob.dead)continue;      /* levande zombie: för farligt */
    if(a.peer&&!a.peer.dead)continue;
    const x=a.mob?a.mob.x+a.dx:a.peer?a.peer.x+a.dx:a.x;
    const y=a.mob?a.mob.y-26+a.dy:a.peer?a.peer.y-28+a.dy:a.y;
    const d=Math.hypot(x-P.x,y-P.y);
    if(d<bd){bd=d;best=a}
   }
   if(best)return{k:'sl',l:'Plocka upp pil',f:()=>{
    const i=slStuckArrows.indexOf(best);
    if(i>=0)slStuckArrows.splice(i,1);
    if(best.kind==='tra')SL2.arrowsWood=(SL2.arrowsWood||0)+1;else SL2.arrows=(SL2.arrows||0)+1;
    try{slNoiseBurst(.06,1200,'bandpass',.07,1800)}catch(e){}
    msg('🏹 '+(best.kind==='tra'?'Träpil':'Stenpil')+' tillbaka i väskan (trä '+(SL2.arrowsWood||0)+' · sten '+(SL2.arrows||0)+').');
    try{slItemSync()}catch(e){}
    saveSL();drawHUD();slAtkBtnSync();
   }};
  }
 }catch(e){}
 return _fa21.apply(this,arguments)}}catch(e){}
/* --- mus: streckad linje mot muspekaren, klick/håll skjuter --- */
let slMouseAim21=false;
document.addEventListener('pointermove',e=>{
 try{
  if(e.pointerType!=='mouse')return;
  if(!slAimOk21()){if(window.SLAim.src==='mus')window.SLAim.on=false;return}
  const w=gmWorld(e.clientX,e.clientY);
  window.SLAim={on:true,src:'mus',cancel:false,
   ang:Math.atan2(w.y-(P.y-18),w.x-P.x)};
  P.face=window.SLAim.ang;P.lock=.2;
 }catch(err){}
},true);
document.addEventListener('pointerdown',e=>{
 try{
  if(e.pointerType!=='mouse'||e.button!==0)return;
  if(!slAimOk21())return;
  const cvEl=document.querySelector('canvas');
  if(e.target!==cvEl)return;
  e.preventDefault();e.stopPropagation();
  const w=gmWorld(e.clientX,e.clientY);
  window.SLAim={on:true,src:'mus',cancel:false,
   ang:Math.atan2(w.y-(P.y-18),w.x-P.x)};
  slMouseAim21=true;
  try{atkHeld=1}catch(err){}
  attack();
 }catch(err){}
},true);
document.addEventListener('pointerup',e=>{
 if(e.pointerType==='mouse'&&slMouseAim21){
  slMouseAim21=false;try{atkHeld=0}catch(err){}}
},true);
/* --- kontroll: håll R2/RT = aim, höger spak styr, Fyrkant/X skjuter --- */
let slPadAimPrev21=false;
setInterval(()=>{
 try{
  const gp=typeof padPick==='function'?padPick():null;
  const r2=!!(gp&&gp.buttons&&gp.buttons[5]&&gp.buttons[5].pressed);
  if(r2&&slAimOk21()){
   const rx=(gp.axes&&gp.axes[2])||0,ry=(gp.axes&&gp.axes[3])||0;
   const ang=Math.hypot(rx,ry)>.3?Math.atan2(ry,rx)
    :(window.SLAim.on?window.SLAim.ang:P.face);
   if(!slPadAimPrev21)slBowDraw21();
   window.SLAim={on:true,src:'kontroll',cancel:false,ang};
   P.face=ang;P.lock=.2;
   window.SLmoveMul=Math.min(window.SLmoveMul||1,.45); /* långsammare gång */
  }else if(window.SLAim.src==='kontroll'){
   window.SLAim.on=false;window.SLAim.src='';
  }
  slPadAimPrev21=r2;
 }catch(e){}
},50);
/* --- touch: håll attackknappen = aim, dra vrider, släpp skjuter --- */
let slTouchAim21=null;
document.addEventListener('pointerdown',e=>{
 try{
  if(e.pointerType!=='touch')return;
  const b=e.target.closest&&e.target.closest('#bAtk');
  if(!b||!slAimOk21())return;
  if(typeof ACT!=='undefined'&&ACT)return; /* interact har företräde */
  e.preventDefault();e.stopPropagation();
  slTouchAim21={id:e.pointerId,x:e.clientX,y:e.clientY,t:Date.now(),
   dragged:false,ang:P.face};
  window.SLAim={on:true,src:'touch',cancel:false,ang:P.face};
  slBowDraw21();
 }catch(err){}
},true);
document.addEventListener('pointermove',e=>{
 try{
  if(!slTouchAim21||e.pointerId!==slTouchAim21.id)return;
  const dx=e.clientX-slTouchAim21.x,dy=e.clientY-slTouchAim21.y;
  const d=Math.hypot(dx,dy);
  if(d>18){slTouchAim21.dragged=true;
   slTouchAim21.ang=Math.atan2(dy,dx);
   window.SLAim.ang=slTouchAim21.ang;window.SLAim.cancel=false;
   P.face=slTouchAim21.ang;P.lock=.2;
  }else if(slTouchAim21.dragged){
   window.SLAim.cancel=true; /* dra tillbaka till mitten = avbryt */
  }
  window.SLmoveMul=Math.min(window.SLmoveMul||1,.45);
 }catch(err){}
},true);
function slTouchAimEnd21(e,fire){
 if(!slTouchAim21||e.pointerId!==slTouchAim21.id)return;
 const t=slTouchAim21;slTouchAim21=null;
 const quick=Date.now()-t.t<260&&!t.dragged;
 const cancel=!fire||window.SLAim.cancel;
 window.SLAim.on=false;window.SLAim.src='';window.SLAim.cancel=false;
 if(cancel)return;
 if(quick){attack();return}       /* snabbt tryck: rakt fram som förut */
 window.SLAim={on:true,src:'touch',cancel:false,ang:t.ang};
 attack();
 window.SLAim.on=false;window.SLAim.src='';
}
document.addEventListener('pointerup',e=>slTouchAimEnd21(e,true),true);
document.addEventListener('pointercancel',e=>slTouchAimEnd21(e,false),true);
window.SLaim21=()=>({aim:{...window.SLAim},stuck:slStuckArrows.length,
 arrows:SL2.arrows,weapon:SL2.weapon.k,
 trace:window.SLAim.on?(()=>{const t=slTrace21(window.SLAim.ang);
  return t?{hit:t.hit,d:Math.round(t.d)}:null})():null});


/* ===== v22 AKUTFIX (Robin skärmbild 17:16): HP NaN/120, -14/-0/-25 HP
   utan synlig zombie, svärd equipat.
   Rotorsak: inbrottszombien skapades som handgjort objekt UTAN dmg/sp.
   mobAI anropade hurtP(undefined) -> dd=NaN -> P.hp=NaN och pop "-0 HP".
   Sedan fortsatte riktiga zombies (-14 natt lv4, -25 kluster) slå på
   NaN-hp. Fix: fake-mobs har dmg/sp (ovan) + guard ytterst här. ===== */
const slFin=(v,f)=>{v=+v;return Number.isFinite(v)?v:f};
let slDmgMsgT=0;window.SLlastBlocked=null;window.SLlastDmg=null;
function slSanitize22(){
 try{
  for(const k of['hunger','thirst','inf','stam','skill','food','water','med','mat','book','ammo','arrows','arrowsWood','cloth','fuelCan','barr'])
   if(SL2[k]!=null)SL2[k]=Math.max(0,Math.min(k==='hunger'||k==='thirst'||k==='inf'||k==='stam'?100:9999,slFin(SL2[k],k==='hunger'||k==='thirst'||k==='stam'?60:0)));
  if(Array.isArray(SL2.jeeps))for(const j of SL2.jeeps){j.fuel=Math.max(0,Math.min(100,slFin(j.fuel,35)));j.hp=Math.max(0,Math.min(100,slFin(j.hp,100)));j.x=slFin(j.x,START.x*T);j.y=slFin(j.y,START.y*T);j.a=slFin(j.a,0)}
  if(typeof S!=='undefined'&&S){S.mhp=120;S.mmp=0;S.dmg=10;S.def=0;S.res=0}
  if(typeof P!=='undefined'&&P){
   if(!Number.isFinite(P.hp))P.hp=120; /* Robins NaN-hp migreras till fullt */
   P.hp=Math.max(0,Math.min(120,P.hp));
   if(!Number.isFinite(P.mp))P.mp=0;
   if(P.db)for(const k of['poison','burn','silence','freeze','fear','dazed'])delete P.db[k]; /* fantasy-DoT bort: infektion är SL2.inf */
  }
  /* machete är inte ett svärd: migrera basform + namn */
  try{if(typeof hero!=='undefined'&&hero){
   const fix=it=>{if(it&&it.slW==='machete'){it.b='Dolk';it.n='Machete'}};
   if(hero.eq)Object.values(hero.eq).forEach(fix);
   if(Array.isArray(hero.bag))hero.bag.forEach(fix);
  }}catch(e){}
  /* mob-sanering i Älvudden: bara zombies, alla fält ändliga */
  try{if(typeof mobs!=='undefined'&&Array.isArray(mobs)&&typeof Z!=='undefined'&&Z
      &&(slOutdoor()||String(Z.z).startsWith('lindhus:'))){
   for(let i=mobs.length-1;i>=0;i--){const m=mobs[i];
    if(!m||m.t>1||m.arb||m.boss||m.wb||m.rare){mobs.splice(i,1);continue}
    m.lv=Math.max(1,Math.min(5,slFin(m.lv,2)));
    m.dmg=Math.max(1,Math.min(30,slFin(m.dmg,7*(1+.25*(m.lv-1))*(m.slCluster?2:1))));
    m.sp=Math.max(10,Math.min(m.slCluster?28:42,slFin(m.sp,m.slCluster?28:40))); /* v32 farttak */
    m.mhp=Math.max(10,slFin(m.mhp,60));m.hp=Math.max(0,Math.min(m.mhp,slFin(m.hp,m.mhp)));
    m.x=slFin(m.x,P.x+300);m.y=slFin(m.y,P.y);m.hx=slFin(m.hx,m.x);m.hy=slFin(m.hy,m.y);
    m.acd=slFin(m.acd,.5);m.r=slFin(m.r,m.slCluster?22:15);if(!m.db)m.db={};
    /* zombie fast i vägg/husgeometri = osynlig angripare: knuffa ut eller avaggra */
    try{if(!m.dead&&typeof blocked==='function'&&blocked(m.x,m.y,m.r)){
     let ok=false;
     for(let r=1;r<14&&!ok;r++)for(let a=0;a<8;a++){
      const x=m.x+Math.cos(a*.785)*r*T*.5,y=m.y+Math.sin(a*.785)*r*T*.5;
      if(!blocked(x,y,m.r)){m.x=x;m.y=y;ok=true;break}}
     if(!ok)m.aggro=0;
    }}catch(e){}
   }
  }}catch(e){}
 }catch(e){}
}
window.SLsanitize22=slSanitize22;
try{const _hp22=hurtP;hurtP=function(d,pvp,src,dot){
 slSanitize22();
 if(!Number.isFinite(+d)||+d<=0){window.SLlastBlocked={d:String(d),t:Date.now()};return 0}
 d=Math.min(80,+d);
 const before=P.hp;
 /* ingen osynlig skada: icke-PvP kräver synlig zombie nära med fri sikt,
    bett, eller överlevnad (hunger/törst/infektion tickar separat) */
 if(dot){window.SLlastBlocked={d,t:Date.now(),why:'zombie-DoT/range borttagen v24'};return 0} /* v24: zombies har ingen DoT/range */
 let source=pvp?'En annan spelare':null;
 if(!pvp&&!dot){
  if(window.SLbiting)source='Zombie-bett';
  else{
   let best=null,bd=1e9;
   try{for(const m of mobs){if(m.dead||m.t>1)continue;
    const dd=Math.hypot(m.x-P.x,m.y-P.y);
    if(dd<bd&&dd<85&&(typeof losClear!=='function'||losClear(m.x,m.y,P.x,P.y))){bd=dd;best=m}}}catch(e){}
   if(best)source=best.slCluster?'Zombiekluster klösning':'Zombie klösning';
   else{window.SLlastBlocked={d,t:Date.now(),why:'ingen synlig källa'};return 0}
  }
 }
 const r=_hp22.call(this,d,pvp,src,dot);
 if(!Number.isFinite(P.hp))P.hp=Math.max(0,before-Math.min(before,d));
 P.hp=Math.max(0,Math.min(120,P.hp));
 const lost=Math.max(0,before-P.hp);
 if(lost>0){window.SLlastDmg={source,amt:Math.round(lost),t:Date.now()};
  if(Date.now()-slDmgMsgT>6000){slDmgMsgT=Date.now();
   try{msg(source+' — du tog '+Math.round(lost)+' skada.')}catch(e){}}}
 return r}}catch(e){}
try{const _he22=heal;heal=function(f){if(!Number.isFinite(+f)||+f<=0)return;slSanitize22();
 const r=_he22.apply(this,arguments);
 if(!Number.isFinite(P.hp))P.hp=120;P.hp=Math.max(0,Math.min(120,P.hp));return r}}catch(e){}
slSanitize22();try{slCleanGear()}catch(e){}
setInterval(slSanitize22,250);


/* ===== v23: inga namn/Natt-taggar, health bar först efter träff,
   klustergrepp = blocka direkt eller dö ===== */
try{const _hm23=hitMob;hitMob=function(m,d,o){
 const hp0=m&&m.hp;const r=_hm23.apply(this,arguments);
 try{if(m&&m.t<=1&&hp0>m.hp)m.slBarT=Date.now()+4000}catch(e){}
 return r}}catch(e){}
let slClusterGrabEnd=0,slClusterGrabCd=0;
window.SLclusterGrab=()=>({end:slClusterGrabEnd,cd:slClusterGrabCd});
setInterval(()=>{
 try{
  if(!hero||!P||P.dead>0||!document.body.classList.contains('playing')
   ||typeof mobs==='undefined'||slInJeep>=0)return;
  const now=Date.now();
  const cl=mobs.find(m=>m.slCluster&&!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<105);
  const many=mobs.filter(m=>!m.dead&&m.t<=1&&Math.hypot(m.x-P.x,m.y-P.y)<90).length;
  const grabEl=hudEl?hudEl.querySelector('#slGrab'):null;
  if(!slClusterGrabEnd&&(cl||many>=5)&&now>=slClusterGrabCd){
   slClusterGrabEnd=now+1400;
   msg('⚠️ '+(cl?'Zombieklustret':'Zombiesarna')+' greppar dig — BLOCKA NU eller du dör!');
   try{snd('hurt')}catch(e){}
  }
  if(slClusterGrabEnd){
   if(grabEl){grabEl.hidden=false;
    grabEl.textContent='⚠️ GREPPAD — Tryck BLOCK NU! '
     +Math.max(0,(slClusterGrabEnd-now)/1000).toFixed(1)+' s'}
   if(window.SLblocking&&window.SLblocking()){
    /* block i fönstret: bryt greppet, knuffa klustret bakåt, ork-kostnad */
    slClusterGrabEnd=0;slClusterGrabCd=now+6000;slGrabT=0;
    SL2.stam=Math.max(0,(SL2.stam??100)-45);
    if(cl){const a=Math.atan2(cl.y-P.y,cl.x-P.x);
     for(let i=0;i<6;i++)move(cl,Math.cos(a)*18,Math.sin(a)*18,1);
     cl.acd=Math.max(cl.acd||0,1.6)}
    if(grabEl)grabEl.hidden=true;
    msg('BLOCK! Du bröt greppet i sista stund — spring!');
    saveSL();drawHUD();return;
   }
   if(now>=slClusterGrabEnd){
    slClusterGrabEnd=0;slClusterGrabCd=now+6000;
    if(grabEl)grabEl.hidden=true;
    msg('💀 '+(cl?'Zombieklustret':'Zombiesarna')
     +' drog ner dig. Missat block mot ett grepp är döden.');
    P.hp=0;die(false); /* snabb död, ingen NaN-odödlighet */
   }
  }
 }catch(e){}
},90);


/* ===== v24 (Robin 2026-12-26 17:24): zombies ingen range, egna pilar
   av pinnar+sten, allt Mörkervalv-irrelevant bort, zombies kvar ute ===== */
SL2.stick=SL2.stick||0;SL2.stone=SL2.stone||0;SL2.craftSkill=SL2.craftSkill||0;
/* 1) Zombie-range bort: strip ranged-fält, töm projektil/telegraf-arrayer,
   hurtP-spärren ovan kräver zombie <85px (klösning) eller bett. */
function slNoRange24(){
 try{
  if(typeof mobs!=='undefined'&&Array.isArray(mobs))
   for(const m of mobs){if(!m||m.t>1)continue;
    delete m.aff;delete m.vchan;delete m.vdrain;delete m.arb;
    if(m.db)for(const k of['poison','burn','silence','freeze','fear','dazed','bleed','slow'])delete m.db[k];}
  for(const nm of['ESH','TEL','UTG','raAoe'])
   try{const a=window[nm];if(Array.isArray(a))a.length=0;
    else if(a&&a.clear)a.clear()}catch(e){}
  if(typeof P!=='undefined'&&P&&P.db)
   for(const k of['poison','burn','silence','freeze','fear','dazed','bleed','slow'])delete P.db[k];
 }catch(e){}
}
window.SLnoRange24=slNoRange24;slNoRange24();setInterval(slNoRange24,400);
/* 2) Pinnar vid träd, sten vid älvstrand/mark — interact, touch+kontroll */
function slNearWater24(){
 try{if(!Z||!slOutdoor()||!Z.M)return false;
  const cx=Math.round(P.x/T),cy=Math.round(P.y/T);
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)
   if(Z.M[(cy+dy)*Z.N+(cx+dx)]===3)return true;
 }catch(e){}return false}
try{const _fa24=findAct;findAct=function(){
 /* sten före drick-act när pinnar finns (annars nås aldrig stenen) */
 try{if(hero&&P.dead<=0&&Z&&slOutdoor()&&(SL2.stick||0)>0&&slNearWater24()){
  const id='stone'+Math.round(P.x/T/4)+'_'+Math.round(P.y/T/4);
  if(!SL2.lootTaken[id]||Date.now()-SL2.lootTaken[id]>600e3)
   return{k:'sl',l:'Plocka sten vid älvstranden',f:()=>{
    SL2.lootTaken[id]=Date.now();SL2.stone+=2;
    msg('🪨 Sten ×2 ('+SL2.stone+'). Crafta i väskan: 1 pinne = 2 träpilar (55% skada), + sten = stenpilar (100%).');
    try{snd('coin')}catch(e){}saveSL();drawHUD()}}}}catch(e){}
 const prev=_fa24.apply(this,arguments);
 try{
  if(prev&&prev.k==='sl')return prev;
  if(hero&&P.dead<=0&&Z&&slOutdoor()){
   if(Z.decor){
    const tr=Z.decor.find(d=>(d.k==='barr'||d.k==='pil')
     &&Math.hypot(d.x-P.x,d.y-P.y)<76);
    if(tr){const id='stick'+Math.round(tr.x)+'_'+Math.round(tr.y);
     if(!SL2.lootTaken[id]||Date.now()-SL2.lootTaken[id]>600e3)
      return{k:'sl',l:'Plocka pinnar vid trädet',f:()=>{
       SL2.lootTaken[id]=Date.now();SL2.stick+=2;
       msg('🪵 Pinnar ×2 ('+SL2.stick+'). Crafta i väskan: 1 pinne = 2 träpilar (55% skada), + sten = stenpilar (100%).');
       try{snd('coin')}catch(e){}saveSL();drawHUD()}}}}
   if(slNearWater24()){
    const id='stone'+Math.round(P.x/T/4)+'_'+Math.round(P.y/T/4);
    if(!SL2.lootTaken[id]||Date.now()-SL2.lootTaken[id]>600e3)
     return{k:'sl',l:'Plocka sten vid älvstranden',f:()=>{
      SL2.lootTaken[id]=Date.now();SL2.stone+=2;
      msg('🪨 Sten ×2 ('+SL2.stone+'). Crafta i väskan: 1 pinne = 2 träpilar (55% skada), + sten = stenpilar (100%).');
      try{snd('coin')}catch(e){}saveSL();drawHUD()}}}
  }
 }catch(e){}
 return prev}}catch(e){}
/* crafta pilar: kunskap växer genom att göra, bok snabbar upp */
function slCraftArrows(stone){
 /* v58 Robin: pinnar räcker till pilar, sten ger ökad skada.
    Bara pinne = träpilar 55% skada. Pinne+sten = stenpilar 100%. */
 if((SL2.stick||0)<1||(stone&&(SL2.stone||0)<1)){
  msg(stone?'Stenpilar behöver 1 pinne + 1 sten. Träpilar räcker med 1 pinne (55% skada).'
   :'Träpilar behöver 1 pinne. Pinnar vid träd. (Har '
   +(SL2.stick||0)+' pinnar, '+(SL2.stone||0)+' sten)');return false}
 SL2.stick--;if(stone)SL2.stone--;
 SL2.craftSkill=(SL2.craftSkill||0)+(SL2.book>0?.5:.25);
 const yld=SL2.craftSkill>=10?3:2;
 if(stone)SL2.arrows=(SL2.arrows||0)+yld;
 else SL2.arrowsWood=(SL2.arrowsWood||0)+yld;
 msg('🏹 Du craftade '+yld+' '+(stone?'stenpilar (100% skada)':'träpilar (55% skada)')
  +' (trä '+(SL2.arrowsWood||0)+' · sten '+(SL2.arrows||0)+'). Kunskap '
  +Math.min(10,Math.floor(SL2.craftSkill))+'/10'
  +(SL2.craftSkill>=10?' — mästerlig, 3 pilar per craft!':''));
 try{snd('coin')}catch(e){}
 saveSL();drawHUD();
 try{slItemSync();if(typeof renderPnl==='function')renderPnl()}catch(e){}
 return true}
window.SLcraftArrows=slCraftArrows;
/* v50 crafta pilbåge (Robin): 4 pinnar + 1 material (materialet
   blir sträng/snöre) för hand i väskan, skick 85%. I vapen-
   verkstaden 3 pinnar + 1 material och skick 100% (bättre
   verktyg). Riktigt Mörkervalv-item (b='Båge', s='vapen') via
   slWepItem: syns i handen i 18 vinklar, ikon+skick på attack-
   knappen, equipa i väskan. Kunskap: snickeri + pil-crafting
   växer, bok snabbar upp. Pilar craftas som förut pinne+sten. */
function slCraftBow(workshop,free){
 const sticks=workshop?3:4;
 if(!free&&((SL2.stick||0)<sticks||(SL2.mat||0)<1)){
  msg('Crafta pilbåge kräver '+sticks+' pinnar + 1 material (sträng). '
   +'Pinnar vid träd, material i verkstad/industri/lager. (Har '
   +(SL2.stick||0)+' pinnar, '+(SL2.mat||0)+' material)');return false}
 if(!hero||!Array.isArray(hero.bag)
    ||hero.bag.length>=(typeof BAG!=='undefined'?BAG:24)){
  msg('Väskan är full — pilbågen blev inte klar.');return false}
 if(!free){SL2.stick-=sticks;SL2.mat--}
 const dur=workshop?100:85;
 const it=slWepItem('bage',dur);
 hero.bag.push(it);SL2.weapons.push({id:it.id,k:'bage',dur});
 SL2.craftSkill=(SL2.craftSkill||0)+(SL2.book>0?1:.5);
 if(typeof sl26Gain==='function')sl26Gain('snick',.5);
 msg('🏹 Pilbåge craftad'+(workshop?' i vapenverkstaden':'')
  +' (skick '+dur+'%) — equipa den i väskan, pilar craftas '
  +'1 pinne = träpilar, + sten = stenpilar med mer skada.');
 try{snd('coin')}catch(e){}
 dirty=1;try{slItemSync()}catch(e){}saveSL();drawHUD();
 try{if(typeof renderPnl==='function'
   &&typeof pnlK!=='undefined'&&pnlK==='inv')renderPnl()}catch(e){}
 return true}
window.SLcraftBow=slCraftBow;
/* crafting-rad i väskan: touch + kontroll (slBagButtons) */
try{const _rp24=renderPnl;renderPnl=function(){
 const r=_rp24.apply(this,arguments);
 try{
  if(typeof pnlK==='undefined'||pnlK!=='inv'||typeof hero==='undefined'||!hero)return r;
  if(pnlB.querySelector('#slCraftBag'))return r;
  const box=document.createElement('div');box.id='slCraftBag';
  box.style.cssText='margin:6px 0;padding:8px 10px;border:1px solid rgba(255,214,106,.5);border-radius:12px;background:rgba(24,18,8,.6);flex:none';
  const can=(SL2.stick||0)>=1;const canStone=can&&(SL2.stone||0)>=1;
  const h=document.createElement('h3');h.textContent='Crafting';
  h.style.cssText='margin:0 0 6px';box.append(h);
  const row=document.createElement('div');
  row.style.cssText='display:flex;align-items:center;gap:10px';
  const tx=document.createElement('div');tx.style.flex='1';
  tx.innerHTML='<b>🏹 Träpilar ×'+(SL2.craftSkill>=10?3:2)+' (55% skada)</b> · 1 pinne<br>'
   +'<b>🏹 Stenpilar ×'+(SL2.craftSkill>=10?3:2)+' (100% skada)</b> · 1 pinne + 1 sten<br><small>Har: 🪵 '+(SL2.stick||0)+' pinnar · 🪨 '+(SL2.stone||0)+' sten'
   +' · Träpilar: '+(SL2.arrowsWood||0)+' · Stenpilar: '+(SL2.arrows||0)+' · Kunskap '+Math.min(10,Math.floor(SL2.craftSkill||0))+'/10</small>';
  const btn=document.createElement('button');btn.type='button';
  btn.textContent='Crafta träpilar';
  btn.style.cssText='min-height:48px;padding:0 18px;border:0;border-radius:10px;font-weight:800;font-size:15px;cursor:pointer;'
   +(can?'background:linear-gradient(#e8b34a,#b97f22);color:#241505'
        :'background:rgba(255,255,255,.14);color:#ffe9c4');
  btn.onclick=e=>{e.stopPropagation();slCraftArrows(false)};
  const btn2=document.createElement('button');btn2.type='button';
  btn2.textContent='Crafta stenpilar';
  btn2.style.cssText=btn.style.cssText.replace(can?'linear-gradient(#e8b34a,#b97f22)':'rgba(255,255,255,.14)',
   canStone?'linear-gradient(#e8b34a,#b97f22)':'rgba(255,255,255,.14)');
  btn2.onclick=e=>{e.stopPropagation();slCraftArrows(true)};
  row.append(tx,btn,btn2);box.append(row);
  const loot=pnlB.querySelector('#slLootBag');
  const wep=pnlB.querySelector('#slWepBag');
  if(loot)loot.before(box);else if(wep)wep.after(box);
  else{const col=pnlB.querySelector('.bagR');
   if(col){const srch=col.querySelector('input');
    if(srch)srch.before(box);else col.append(box)}else pnlB.append(box)}
 }catch(e){}
 return r}}catch(e){}
/* 3) Mörkervalv-svep: allt irrelevant osynligt/oåtkomligt.
   Menyer/HUD/chatt/items/monster/spells/talanger/riddjur/husdjur/
   valvmonster/arena/raid/dungeon/guld/quest/zonnamn/titlar. */
const SL_BAD24=/mörkervalv|kronstad|lindbyn|molntopparna|nilriket|sandhavet|glödängarna|rimdalen|brandgapet|dimmyren|djupviken|eldfjället|isborgen|demoninvasion|mal'?zareth|ärkedemon|jättedraken|valvmonster|valvets|spellbok|talang|mästar|förmåge|statpoäng|klassförmåg|riddjur|hästknapp|husdjur|arena|raid|dungeon|topplista|klan|gille|smed|juvelerare|auktion|uppdrag|quest|berättelsen|världskarta|världsboss|bossjakt|tornet|rift|skattkistor|gruppsökare|prestationer|stridslogg|säsong|dagliga|emotes|hemsten|runor|samlingsalbum|hjältesidor|färgning|inloggningsbelöning|belöning|meteor|guldmynt|guld:|🪙|common|uncommon|\brare\b|epic|legendary|mythic|mana|sköld|mantel|smycke|axlar|plocka isär|transmog|pvp-mot|hjälten/i;
window.SLbad24=SL_BAD24;
function slSweep24(){
 try{
  /* synliga knappar/rader med Mörkervalv-innehåll döljs */
  document.querySelectorAll('button,.row,.list>div,[class*=menu] div,h3,h2,.slot,.stat,.eqslot,td,th,.charStats>div,.stats>div,.cslot').forEach(e=>{
   try{
    if(e.closest('#slLootBag,#slWepBag,#slCraftBag,#slHud,#chat'))return;
    const t=(e.textContent||'').trim();
    if(t&&t.length<90&&SL_BAD24.test(t)&&e.offsetParent)
     e.style.display='none';
   }catch(x){}});
  /* chattrader med Mörkervalv-systemtexter rensas */
  document.querySelectorAll('#chatLog>div,#chat .msg,.chatline').forEach(e=>{
   if(SL_BAD24.test(e.textContent||''))e.remove()});
  /* titlar/zonnamn */
  document.querySelectorAll('[class*=title],[id*=zone],[class*=zone]').forEach(e=>{
   const t=e.textContent||'';
   if(/Kronstad|Lindbyn|Molntopparna|Nilriket/.test(t))
    e.textContent=t.replace(/Kronstad|Lindbyn|Molntopparna|Nilriket/g,'Älvudden')});
 }catch(e){}
}
window.SLsweep24=slSweep24;slSweep24();setInterval(slSweep24,900);
/* guld/valuta + fantasy-items i sparning -> material, realistiskt kvar */
try{
 if(typeof hero!=='undefined'&&hero){
  if(hero.gold>0){SL2.mat=(SL2.mat||0)+Math.min(20,Math.floor(hero.gold/100));hero.gold=0}
  try{slCleanGear()}catch(e){}
 }
}catch(e){}
/* 4) Zombies vid fönster/dörr står kvar ute när spelaren går ut:
   samma objekt, hälsa/aggro kvar, placeras vid dörren/fönstret ute. */
try{const _tr24=travel;travel=function(to,o){
 const fromZ=typeof Z!=='undefined'&&Z?Z.z:null;
 const wasBreach=(typeof slBreach!=='undefined'&&slBreach&&slBreach.active
  &&fromZ&&String(fromZ).startsWith('lindhus:'));
 /* fånga samma zombie-objekt FÖRE inre travel() nollar slOutMobs */
 const breachMobs=wasBreach&&Array.isArray(slOutMobs)
  ?slOutMobs.filter(m=>m&&!m.dead).slice(0,slBreach.attackers||1):[];
 const r=_tr24.apply(this,arguments);
 try{
  if(fromZ&&String(fromZ).startsWith('lindhus:')&&to==='lindbyn'){
   const hi=+String(fromZ).slice(8),h=HOUSES[hi];
   const doorX=h?(h[0]+Math.floor(h[2]/2)+.5)*T:P.x;
   const doorY=h?(h[1]+h[3])*T+46:P.y;
   /* inbrotts-zombies (knackar på fönster/dörr) = aggro vid dörren ute */
   if(wasBreach&&breachMobs.length){
    let n=0;
    for(const m of breachMobs){
     if(!m||m.dead||n>=(slBreach.attackers||1))continue;
     m.aggro=1;m.acd=Math.max(m.acd||0,.5);
     const a=n*2.399,rad=64+n*14;
     m.x=doorX+Math.cos(a)*rad;m.y=doorY+Math.abs(Math.sin(a))*rad*.55+20;
     m.hx=m.x;m.hy=m.y;
     if(typeof mobs!=='undefined'&&!mobs.includes(m))mobs.push(m);
     n++}
    if(n)msg('⚠️ '+n+' zombie'+(n>1?'s':'')
     +' som knackade på fönstret/dörren står kvar här ute!');
    if(typeof slBreach!=='undefined'){slBreach.active=0;slBreach.breached=0}
   }
  }
 }catch(e){}
 return r}}catch(e){}
window.SLv24={craft:slCraftArrows,noRange:slNoRange24,sweep:slSweep24,
 nearWater:slNearWater24};


/* v24 tillägg: rivsår/blödning/bandage vs bett/infektion/medicin */
SL2.bandage=SL2.bandage||0;SL2.wounds=SL2.wounds||0;
RESPAWN_H.bandage=4;
/* bandage-loot: apotek(9) sjukhus(14) vårdcentral(15) + badrum i villor */
for(const [hi,x,y,n] of [[9,9,8,'Ta bandage · Apoteket'],
 [14,9,8,'Ta bandage · Sjukhuset'],[15,9,8,'Ta bandage · Vårdcentralen'],
 [0,13,8,'Ta bandage · badrummet'],[5,13,8,'Ta bandage · badrummet'],
 [16,13,8,'Ta bandage · badrummet'],[27,13,8,'Ta bandage · badrummet']])
 LOOT.push({id:'bandage'+hi,z:'lindhus:'+hi,x,y,k:'bandage',n});
let slWoundCd=0;
try{const _hp24=hurtP;hurtP=function(d,pvp,src,dot){
 const before=P?P.hp:0;
 const r=_hp24.apply(this,arguments);
 try{
  const lost=before-(P?P.hp:before);
  /* klösning (inte bett, inte PvP) kan riva upp sår */
  if(lost>0&&!pvp&&!dot&&!window.SLbiting&&P.dead<=0
     &&Date.now()>slWoundCd
     &&typeof mobs!=='undefined'
     &&mobs.some(m=>!m.dead&&m.t<=1&&Math.hypot(m.x-P.x,m.y-P.y)<85)){
   slWoundCd=Date.now()+2500;
   const chance=window.SLblocking&&window.SLblocking()?.25:.65;
   if(Math.random()<chance&&(SL2.wounds||0)<5){
    SL2.wounds=(SL2.wounds||0)+1;
    msg('🩸 Rivsår! Du blöder ('+SL2.wounds+' sår) — bandagera ur väskan. '
     +'Bandage stoppar blödning, medicin tar infektion.');
    try{pop(P.x,P.y-80,'🩸 Rivsår','#ff5a4d')}catch(e){}
    saveSL();drawHUD();
   }
  }
 }catch(e){}
 return r}}catch(e){}
/* blödning tickar, bloddroppar/spår, förblödning till död */
let slBleedTick=0;
setInterval(()=>{
 try{
  if(!hero||!P||P.dead>0||!document.body.classList.contains('playing'))return;
  const w=SL2.wounds||0;if(w<=0)return;
  slBleedTick++;
  P.hp-=w*.35; /* 1 sår långsamt, 3 sår ~1 liv/s, 5 sår livsfarligt */
  try{pop(P.x+(Math.random()-.5)*24,P.y-46,'🩸','#c22a3a')}catch(e){}
  if(typeof slStains!=='undefined'&&slStains.length<240)
   slStains.push({x:P.x+(Math.random()-.5)*20,y:P.y+14,r:3+w,t0:Date.now(),life:20000});
  if(slBleedTick%8===0)
   msg('🩸 Du blöder från '+w+' rivsår — bandage ur väskan, annars förblöder du!');
  if(P.hp<=0){P.hp=0;SL2.wounds=0;
   msg('💀 Du förblödde av rivsåren. Bandage hade stoppat det.');
   die(false)}
  drawHUD();
 }catch(e){}
},1000);
/* varning liten under staplarna: blödning + infektion nedräkning */
try{const _ss24=slSurvivalState;slSurvivalState=function(){
 const warn=_ss24.apply(this,arguments);
 const w=SL2.wounds||0;
 if(w>0)warn.unshift('🩸 '+w+' rivsår · blöder · BANDAGE NU');
 return warn}}catch(e){}
window.SLwounds=()=>SL2.wounds||0;


/* ===== v25 STEG 1/4: lag (max 4) + delad bas/förråd/barrikader/generator
   + delad jeep + kropp sover i basen offline + plundring 20:00-22:30
   mot riktiga spelare (Robin godkände förslag 1-4 2026-12-26 22:17).
   Firebase inom BEFINTLIGA publicerade regler, ingen ny publicering:
   - Lagdokument: guilds/sl25_<KOD> (create o=uid, update inloggad med
     o/n orörda — bryggans update() deep-mergar så o/n bevaras).
   - Basindex + delade jeepar: event/sl25_bases, event/sl25_jeeps
     (inloggad create/update). RTDB-regler orörda.
   Ärligt: klientstyrt som resten (ingen server/Blaze) — en fuskande
   klient kan skriva andras lagdokument; äkta skydd kräver server. */
let sl25Team=null,sl25Code=SL2.teamCode||'',sl25TeamUnsub=null;
let sl25Bases={},sl25BasesUnsub=null,sl25JeepsUnsub=null,sl25JeepsRemote=null;
let sl25RaidDoc=null,sl25RaidCode='',sl25RaidUnsub=null;
let sl25RaidOverride=null,sl25Init=0,sl25SleepApplied=0,sl25ForceBase=0;
let sl25LastBaseJson='',sl25LastJeepJson='',sl25LastIndexHouse=-1;
let sl25BaseRev=0,sl25HealT=0;
let sl25PanelEl=null,sl25Sel=0,sl25PadPrev=[],sl25StickNext=0,sl25StickDir=0;
let sl25BarrCd=0,sl25SleeperCd=0,sl25ProtectMsgT=0,sl25RaidWarned=0;
const sl25Db=()=>{try{return (typeof db!=='undefined'&&db&&typeof uid!=='undefined'&&uid)?db:null}catch(e){return null}};
const sl25Name=()=>{try{return hero&&hero.name?String(hero.name).slice(0,16):'Överlevare'}catch(e){return 'Överlevare'}};
const sl25TeamPath=code=>'guilds/sl25_'+code;
const sl25StoreKeys=['food','water','med','mat','bandage','ammo','arrows','book','cloth','stick','stone','fuel','rawWater','safeWater','rawFood','cooked','berry','mushroom','fish','backpack','sheet','rod']; /* v29 alla saker */
function sl25LocalBase(){const b={house:SL2.baseHouse|0,locked:SL2.baseLocked?1:0,
 gen:SL2.gen?1:0,barr:Math.max(0,SL2.barr|0),
 store:Object.assign(Object.fromEntries(sl25StoreKeys.map(k=>[k,Math.max(0,SL2.store[k]|0)])),{weapons:(SL2.store.weapons||[]).slice(0,40),log:(SL2.store.log||[]).slice(-30)})}; /* v29 vapen+logg */
 /* v27: barrikader per öppning/gardiner/fällor/generatorbensin/blod
    delas för laget i samma basdokument (inga nya regler) */
 try{if(b.house>=0&&typeof sl27House==='function'){
  const e=sl27House(b.house);
  b.b27={barr:{...e.barr},curt:{...e.curt},
   traps:e.traps.slice(-24),genFuel:Math.round(e.genFuel*10)/10,
   blood:e.blood.slice(-40)};
  b.barr=(e.barr.door|0)+(e.barr.w0|0)+(e.barr.w1|0)+(e.barr.w2|0);
 }}catch(e){}
 return b}
function sl25BaseJson(b){try{const c=JSON.parse(JSON.stringify(b));
 /* v29: bensin/blod tickar hela tiden och gjorde basen evigt
    "smutsig" -> lagkamraters förrådsändringar tillämpades aldrig */
 if(c&&c.b27){delete c.b27.genFuel;delete c.b27.blood}
 return JSON.stringify(c)}catch(e){return JSON.stringify(b)}}
function sl25ApplyBase(b){
 if(!b||typeof b!=='object')return;
 window.SL25pushLog=window.SL25pushLog||[];
 window.SL25pushLog.push({t:Date.now(),apply:1,locked:b.locked?1:0,
  gen:b.gen?1:0,house:b.house});
 if(b.rev&&b.rev<sl25BaseRev)return; /* gammal kopia vinner aldrig */
 if(b.rev)sl25BaseRev=b.rev;
 const house=typeof b.house==='number'?b.house|0:-1;
 SL2.baseHouse=house;SL2.baseLocked=b.locked?1:0;SL2.gen=b.gen?1:0;
 SL2.barr=Math.max(0,b.barr|0);
 if(b.store)for(const k of sl25StoreKeys)SL2.store[k]=Math.max(0,b.store[k]|0);
 if(b.store&&Array.isArray(b.store.weapons))SL2.store.weapons=b.store.weapons; /* v29 */
 if(b.store&&Array.isArray(b.store.log))SL2.store.log=b.store.log;
 try{if(b.b27&&house>=0&&typeof sl27House==='function'){
  const e=sl27House(house);
  if(b.b27.barr)e.barr=Object.assign({door:0,w0:0,w1:0,w2:0},b.b27.barr);
  if(b.b27.curt)e.curt=Object.assign({w0:0,w1:0,w2:0},b.b27.curt);
  if(Array.isArray(b.b27.traps))e.traps=b.b27.traps;
  if(typeof b.b27.genFuel==='number')e.genFuel=b.b27.genFuel;
  if(Array.isArray(b.b27.blood))e.blood=b.b27.blood;
  SL2.barr=(e.barr.door|0)+(e.barr.w0|0)+(e.barr.w1|0)+(e.barr.w2|0);
 }}catch(e){}
 sl25LastBaseJson=sl25BaseJson(sl25LocalBase());
 saveSL();try{drawHUD()}catch(e){}
 try{if(typeof slLootEl!=='undefined'&&slLootEl&&slLootCtx&&
   (slLootCtx.kind==='store'||slLootCtx.kind==='raidstore'))slLootRender()}catch(e){}
 sl25RefreshLook();
}
function sl25Members(team){
 const m=(team&&team.members)||{};
 return Object.keys(m).filter(u=>m[u]&&!m[u].left)
  .map(u=>Object.assign({uid:u},m[u]));
}
function sl25MemberOnline(m){
 if(!m||m.left||m.offline)return false;
 try{for(const q of peers.values())
  if(q.by===m.uid&&performance.now()-q.seenAt<20000)return true}catch(e){}
 return !m.offline&&Date.now()-(m.lastSeen||0)<45000;
}
function sl25MateAlive(){
 if(!sl25Team)return false;
 return sl25Members(sl25Team).some(m=>m.uid!==uid&&!m.dead&&
  (sl25MemberOnline(m)||(m.sleep&&m.sleep.hp>0&&!m.sleep.dead)));
}
function sl25SleepObj(){
 if(SL2.baseHouse<0)return null;
 const idx=sl25Team?Math.max(0,sl25Members(sl25Team)
  .findIndex(m=>m.uid===uid)):0;
 const spot=[[5,5],[8,5],[11,5],[14,5]][idx%4];
 return{house:SL2.baseHouse,x:spot[0]*T,y:spot[1]*T,
  hp:Math.max(0,Math.round(P?P.hp:120)),dead:0};
}
async function sl25PushMember(extra){
 const d=sl25Db();if(!d||!sl25Code)return false;
 const m=Object.assign({n:sl25Name(),lastSeen:Date.now(),offline:0,
  dead:(typeof P!=='undefined'&&P&&P.dead>0)?1:0,
  hp:(typeof P!=='undefined'&&P)?Math.max(0,Math.round(P.hp)):120,
  hunger:Math.round(SL2.hunger||0),thirst:Math.round(SL2.thirst||0),
  lv:(typeof hero!=='undefined'&&hero)?hero.lvl:1, /* v86 overlevnadslevel */
  zone:(typeof Z!=='undefined'&&Z)?Z.z:'',
  sleep:sl25SleepObj()},extra||{});
 try{await d.doc(sl25TeamPath(sl25Code)).update({members:{[uid]:m}});
  return true}catch(e){return false}
}
window.SL25pushLog=window.SL25pushLog||[];
async function sl25PushBase(){
 const d=sl25Db();if(!d)return false;
 const b=sl25LocalBase();
 window.SL25pushLog.push({t:Date.now(),locked:b.locked,gen:b.gen,
  house:b.house});if(window.SL25pushLog.length>30)window.SL25pushLog.shift();
 sl25LastBaseJson=sl25BaseJson(b);
 let ok=true;
 if(sl25Code){
  const rev=Date.now();sl25BaseRev=Math.max(sl25BaseRev,rev);
  try{await d.doc(sl25TeamPath(sl25Code)).update(
   {base:Object.assign({},b,{rev,by:uid})})}catch(e){ok=false}
 }
 /* basindex så andra spelare hittar basen att plundra (och ser vems den är) */
 try{
  const upd={};
  if(sl25LastIndexHouse>=0&&sl25LastIndexHouse!==b.house)
   upd[sl25LastIndexHouse]={gone:1,t:Date.now()};
  if(b.house>=0){
   const e={gone:0,house:b.house,locked:b.locked,gen:b.gen,barr:b.barr,
    b27:b.b27||null,
    code:sl25Code||'',owner:uid,
    name:sl25Code&&sl25Team?String(sl25Team.n||'Lag'):sl25Name(),
    t:Date.now()};
   if(sl25Code){e.store=null;e.sleep=null}
   if(!sl25Code){e.store=b.store;
    e.sleep=Object.assign({uid,n:sl25Name(),offline:0},
     sl25SleepObj()||{house:b.house,x:5*T,y:5*T,hp:120,dead:0})}
   upd[b.house]=e;sl25LastIndexHouse=b.house;
  }
  if(Object.keys(upd).length)
   await d.doc('event/sl25_bases').update({bases:upd})
    .catch(async()=>{await d.doc('event/sl25_bases').set({bases:upd})});
 }catch(e){ok=false}
 sl25RefreshLook();
 return ok;
}
let sl25PushBaseT=0;
function sl25PushBaseSoon(){clearTimeout(sl25PushBaseT);
 sl25PushBaseT=setTimeout(()=>sl25PushBase(),250)}
function sl25HouseBase(hi){
 const e=sl25Bases&&sl25Bases[hi];
 if(e&&!e.gone&&e.house===hi)return e;
 if(SL2.baseHouse===hi)return{house:hi,code:sl25Code||'',owner:uid,
  name:sl25Code&&sl25Team?String(sl25Team.n||'Lag'):sl25Name(),
  locked:SL2.baseLocked?1:0,gen:SL2.gen?1:0,barr:SL2.barr|0,
  store:sl25LocalBase().store};
 return null;
}
function sl25IsOwnBase(hi){
 if(SL2.baseHouse!==hi)return false;
 const e=sl25Bases&&sl25Bases[hi];
 if(!e||e.gone)return true;
 if(sl25Code)return e.code===sl25Code;
 return !e.code&&e.owner===uid;
}
function sl25RaidStore(entry){
 if(entry&&entry.code){
  const b=sl25RaidDoc&&sl25RaidDoc.base;
  return (b&&b.store)||{food:0,water:0,med:0,mat:0};
 }
 return (entry&&entry.store)||{food:0,water:0,med:0,mat:0};
}
function sl25RaidBarr(entry){
 const tot=b27=>b27&&b27.barr
  ?(b27.barr.door|0)+(b27.barr.w0|0)+(b27.barr.w1|0)+(b27.barr.w2|0):null;
 if(entry&&entry.code){
  const b=sl25RaidDoc&&sl25RaidDoc.base;
  const t=b&&tot(b.b27);if(t!=null)return t;
  if(b&&typeof b.barr==='number')return Math.max(0,b.barr|0);
 }
 const t2=entry&&tot(entry.b27);if(t2!=null)return t2;
 return Math.max(0,(entry&&entry.barr)|0);
}
function sl25RaidBreakPlank(entry){
 /* v27: plundrare bryter en riktig planka (dörr först, sedan fönster) */
 const src=(entry&&entry.code&&sl25RaidDoc&&sl25RaidDoc.base
  &&sl25RaidDoc.base.b27)||(entry&&entry.b27)||null;
 if(!src||!src.barr)return null;
 const b27=JSON.parse(JSON.stringify(src));
 for(const k of['door','w0','w1','w2'])
  if((b27.barr[k]|0)>0){b27.barr[k]--;break}
 return b27;
}
function sl25Sleepers(hi){
 const out=[];
 const entry=sl25HouseBase(hi);
 if(!entry)return out;
 const spots=[[5,5],[8,5],[11,5],[14,5]];
 const add=(uid2,n,sleep,i)=>{
  if(!sleep||sleep.house!==hi)return;
  const spot=spots[i%4];
  out.push({uid:uid2,n:n||'Överlevare',hp:Math.max(0,sleep.hp|0),
   dead:!!sleep.dead,x:typeof sleep.x==='number'?sleep.x:spot[0]*T,
   y:typeof sleep.y==='number'?sleep.y:spot[1]*T})};
 if(entry.code){
  const doc=entry.code===sl25Code?sl25Team:sl25RaidDoc;
  sl25Members(doc).forEach((m,i)=>{
   if(m.uid===uid)return;
   if(sl25MemberOnline(m))return; /* vaken spelare ritas som peer */
   add(m.uid,m.n,m.sleep,i)});
 }else if(entry.sleep&&entry.owner!==uid){
  if(!entry.sleep.offline&&
     Date.now()-(entry.t||0)<45000)return out;
  add(entry.owner,entry.sleep.n||entry.name,entry.sleep,0);
 }
 return out;
}
async function sl25RaidWrite(entry,hi,teamUpd,indexUpd){
 const d=sl25Db();if(!d)return false;
 try{
  if(entry.code&&teamUpd)
   await d.doc(sl25TeamPath(entry.code)).update(teamUpd);
  if(indexUpd)
   await d.doc('event/sl25_bases').update({bases:{[hi]:indexUpd}});
  return true;
 }catch(e){msg('Plundringen kunde inte sparas — kolla uppkopplingen.');return false}
}
/* ---- lag: skapa / gå med / lämna ---- */
function sl25GenCode(){
 const abc='ABCDEFGHJKMNPQRSTUVWXYZ23456789';let c='';
 for(let i=0;i<6;i++)c+=abc[Math.floor(Math.random()*abc.length)];
 return c;
}
/* v65: status/fel INNE i panelen (Robin kunde ej skapa lag och såg
   inget fel: msg() är liten rad uppe vänster bakom panelen och
   create-fel svaldes tyst i 8 försök). */
let sl25StatusTxt='',sl25StatusErr=0,sl25Busy=0;
function sl25Status(t,err){sl25StatusTxt=t||'';sl25StatusErr=err?1:0;
 try{const ae=document.activeElement;
  if(ae&&ae.tagName==='INPUT'&&sl25PanelEl&&sl25PanelEl.contains(ae))ae.blur();
  sl25RenderPanel()}catch(e){}}
function sl25ErrText(e){
 const c=String((e&&e.code)||'');
 if(c.includes('permission'))return 'Firebase nekade (permission-denied) — du är nog inte inloggad, eller reglerna saknas. Logga in igen och försök.';
 if(c.includes('unavailable')||c.includes('network')||c.includes('offline'))return 'Ingen kontakt med Firebase (offline/nätverk). Kolla uppkopplingen och försök igen.';
 if(c.includes('timeout'))return 'Firebase svarade inte i tid. Kolla uppkopplingen och försök igen.';
 return 'Firebase-fel'+(c?' ('+c+')':'')+': '+String((e&&e.message)||e||'okänt').slice(0,120);
}
function sl25Timeout(p,ms){return Promise.race([p,new Promise((_,rej)=>
 setTimeout(()=>{const e=new Error('timeout');e.code='timeout';rej(e)},ms))])}
async function sl25CreateTeam(name){
 const d=sl25Db();
 if(sl25Busy)return null;
 if(!d){sl25Status('⚠️ Lag kräver inloggning/online — du verkar inte vara inloggad. Logga in (gäst räcker) och försök igen.',1);return null}
 if(sl25Code){sl25Status('Du är redan i ett lag ('+sl25Code+') — lämna det först.',1);return null}
 sl25Busy=1;sl25Status('Skapar lag…');
 name=String(name||'').trim().slice(0,24)||(sl25Name()+'s lag');
 for(let tries=0;tries<8;tries++){
  const code=sl25GenCode();
  try{
   const snap=await sl25Timeout(d.doc(sl25TeamPath(code)).get(),12000);
   if(snap&&snap.exists)continue;
   await sl25Timeout(d.doc(sl25TeamPath(code)).set({o:uid,n:name,sl:1,code,
    created:Date.now(),
    members:{[uid]:{n:sl25Name(),lastSeen:Date.now(),offline:0,
     dead:0,sleep:sl25SleepObj()}},
    base:Object.assign({},sl25LocalBase(),{rev:Date.now(),by:uid})}),12000);
   sl25Code=code;SL2.teamCode=code;SL2.teamName=name;saveSL();
   sl25SubscribeTeam();sl25PushBase();
   sl25Busy=0;
   sl25Status('✅ Laget "'+name+'" skapat! Inbjudningskod: '+code+' — dela den med kompisarna (max 4).');
   msg('👥 Laget "'+name+'" skapat! Kod: '+code);
   sl25RenderPanel();sl25RefreshLook();
   return code;
  }catch(e){sl25Busy=0;sl25Status('⚠️ Kunde inte skapa lag. '+sl25ErrText(e),1);return null}
 }
 sl25Busy=0;sl25Status('⚠️ Kunde inte skapa lag — alla koder krockade, försök igen.',1);
 return null;
}
async function sl25JoinTeam(codeIn){
 const d=sl25Db();
 if(sl25Busy)return false;
 if(!d){sl25Status('⚠️ Lag kräver inloggning/online — du verkar inte vara inloggad. Logga in (gäst räcker) och försök igen.',1);return false}
 const code=String(codeIn||'').trim().toUpperCase().replace(/[^A-Z0-9]/g,'');
 if(code.length<4){sl25Status('⚠️ Skriv lagkoden du fått (6 tecken) i fältet ovan.',1);return false}
 if(sl25Code===code){sl25Status('Du är redan i det laget.');return true}
 if(sl25Code){sl25Status('⚠️ Lämna ditt nuvarande lag ('+sl25Code+') först.',1);return false}
 sl25Busy=1;sl25Status('Går med i laget…');
 try{
  const snap=await sl25Timeout(d.doc(sl25TeamPath(code)).get(),12000);
  if(!snap||!snap.exists){sl25Busy=0;sl25Status('⚠️ Inget lag med koden '+code+' — kolla att koden är rätt (6 tecken).',1);return false}
  const team=snap.data()||{};
  const mem=sl25Members(team);
  if(mem.length>=4&&!mem.some(m=>m.uid===uid)){
   sl25Busy=0;sl25Status('⚠️ Laget är fullt (max 4 spelare).',1);return false}
  /* egen solo-bas överges när man går med (lagets bas gäller) */
  const soloHouse=SL2.baseHouse;
  await sl25Timeout(d.doc(sl25TeamPath(code)).update({members:{[uid]:
   {n:sl25Name(),lastSeen:Date.now(),offline:0,dead:0,sleep:null,left:0}}}),12000);
  sl25Code=code;SL2.teamCode=code;SL2.teamName=String(team.n||'Lag');
  sl25ForceBase=1;saveSL();
  if(soloHouse>=0&&(!team.base||team.base.house!==soloHouse)){
   try{await d.doc('event/sl25_bases').update(
    {bases:{[soloHouse]:{gone:1,t:Date.now()}}})}catch(e){}
  }
  sl25SubscribeTeam();
  sl25Busy=0;
  sl25Status('✅ Du gick med i laget "'+SL2.teamName+'" ('+code+')!');
  msg('👥 Du gick med i laget "'+SL2.teamName+'"!');
  sl25RenderPanel();sl25RefreshLook();
  return true;
 }catch(e){sl25Busy=0;sl25Status('⚠️ Kunde inte gå med. '+sl25ErrText(e),1);return false}
}
async function sl25LeaveTeam(){
 const d=sl25Db();if(!sl25Code)return false;
 const code=sl25Code;
 if(d){try{await d.doc(sl25TeamPath(code)).update({members:{[uid]:
  {left:1,offline:1,sleep:null,lastSeen:Date.now()}}})}catch(e){}}
 if(sl25TeamUnsub){try{sl25TeamUnsub()}catch(e){}sl25TeamUnsub=null}
 sl25Code='';sl25Team=null;SL2.teamCode='';SL2.teamName='';
 /* basen stannar hos laget */
 SL2.baseHouse=-1;SL2.baseLocked=0;SL2.gen=0;SL2.barr=0;
 SL2.store={food:0,water:0,med:0,mat:0};sl25LastIndexHouse=-1;
 sl25LastBaseJson=sl25BaseJson(sl25LocalBase());
 saveSL();drawHUD();
 msg('Du lämnade laget. Basen och förrådet stannar hos laget — ta över ett eget hus.');
 sl25RenderPanel();sl25RefreshLook();
 return true;
}
function sl25SubscribeTeam(){
 const d=sl25Db();if(!d||!sl25Code)return;
 if(sl25TeamUnsub){try{sl25TeamUnsub()}catch(e){}sl25TeamUnsub=null}
 const code=sl25Code;
 sl25TeamUnsub=d.doc(sl25TeamPath(code)).onSnapshot(s=>{
  if(code!==sl25Code)return;
  if(!s||!s.exists){sl25Team=null;return}
  const team=s.data()||{};sl25Team=team;
  const me=(team.members||{})[uid];
  if(!me&&!sl25SleepApplied){sl25SleepApplied=1;sl25PushMember({})}
  if(me&&me.left){sl25Code='';SL2.teamCode='';saveSL();sl25Team=null;
   msg('Du är inte längre med i laget.');sl25RenderPanel();return}
  SL2.teamName=String(team.n||SL2.teamName||'Lag');
  /* delad bas: tillämpa om den skiljer sig och jag inte har osynkade
     egna ändringar på väg (då vinner min push, nästa snapshot jämnar ut) */
  const localDirty=sl25BaseJson(sl25LocalBase())!==sl25LastBaseJson;
  if(team.base&&(sl25ForceBase||!localDirty)){
   const rb={house:team.base.house,locked:team.base.locked,
    gen:team.base.gen,barr:team.base.barr,store:team.base.store,
    b27:team.base.b27||null,
    rev:team.base.rev||0};
   if(rb.rev&&rb.rev<sl25BaseRev){
    /* servern har en äldre kopia än min senaste push (race):
       skriv tillbaka min nyare bas så dokumentet läker */
    if(Date.now()-sl25HealT>3000){sl25HealT=Date.now();
     setTimeout(()=>sl25PushBase(),400)}
   }else if(sl25BaseJson(rb)!==sl25BaseJson(sl25LocalBase()))
    sl25ApplyBase(rb);
   sl25ForceBase=0;
  }
  sl25ApplySleepDamage(me);
  sl25RenderPanel();
 },()=>{});
}
function sl25ApplySleepDamage(me){
 if(sl25SleepApplied)return;
 if(!hero||typeof P==='undefined'||!P||
    !document.body.classList.contains('playing'))return;
 const sleep=me&&me.sleep;
 const wasAway=me&&(me.offline||Date.now()-(me.lastSeen||0)>40000);
 if(!me||!wasAway||!sleep){sl25SleepApplied=1;
  if(sl25Code)sl25PushMember({});return}
 sl25SleepApplied=1;
 if(sleep.dead||sleep.hp<=0){
  msg('💀 Du dödades i sömnen i basen under plundringstiden!');
  try{travel('lindhus:'+sleep.house,{x:10*T,y:10.2*T})}catch(e){}
  P.hp=1;die(false);
  sl25PushMember({dead:1,sleep:null});
  return;
 }
 if(sleep.hp<P.hp){
  P.hp=Math.max(1,sleep.hp);
  msg('🩸 Du vaknar skadad ('+Math.round(P.hp)+' liv) — någon slog '+
   'dig i sömnen under plundringstiden!');
 }
 if(sl25Code)sl25PushMember({});
 else{const d=sl25Db();
  if(d&&SL2.baseHouse>=0)d.doc('event/sl25_bases').update({bases:
   {[SL2.baseHouse]:{sleep:Object.assign({},sleep,
     {hp:Math.round(P.hp),offline:0}),t:Date.now()}}}).catch(()=>{})}
}
/* ---- delade jeepar ---- */
function sl25JeepJson(remote){
 return JSON.stringify((SL2.jeeps||[]).map((j,i)=>{
  const r=(remote||[])[i];
  if(r&&r.driver&&r.driver!==uid&&Date.now()-(r.t||0)<6000&&
     !(typeof slInJeep!=='undefined'&&slInJeep===i))return null;
  const c=sl25CleanJeep(j,i,remote||[]);
  return[c.x,c.y,c.fuel,c.hp,c.col,c.z,c.driver,
   (c.seats||[]).map(x=>x.uid+':'+x.seat).join(','),
   JSON.stringify(c.cargo||{}),c.cargoOwner||'',c.cargoLock?1:0]}));
}
function sl25CleanJeep(j,i,remote){
 const r=(remote&&remote[i])||{};
 const mine=typeof slInJeep!=='undefined'&&slInJeep===i;
 const mySeat=mine?(typeof sl51Seat!=='undefined'?sl51Seat:0):-1;
 const seats=((r.seats||[]).filter(x=>x&&x.uid&&x.uid!==uid
   &&Date.now()-(x.t||0)<15000&&x.seat!==mySeat));
 if(mine)seats.push({uid,n:(typeof hero!=='undefined'&&hero&&hero.name)||'Överlevare',
   seat:mySeat,t:Date.now()});
 return{x:Math.round(j.x),y:Math.round(j.y),a:+j.a||0,col:j.col|0,
  z:j.z||r.z||'lindbyn',seats,
  fuel:Math.max(0,Math.min(100,+j.fuel||0)),
  hp:Math.max(0,Math.min(100,+j.hp==null?100:+j.hp)),
  dmg:j.dmg?JSON.parse(JSON.stringify(j.dmg)):
   Object.fromEntries(['front','rear','left','right','glass','door',
    'hood','trunk'].map(k=>[k,Math.max(0,100-(+j.hp==null?100:+j.hp))])),
  driver:(mine&&mySeat===0)?uid:((r.driver&&Date.now()-(r.t||0)<6000)?r.driver:''),
  cargo:j.cargo?JSON.parse(JSON.stringify(j.cargo)):(r.cargo||{}),
  cargoOwner:j.cargoOwner||r.cargoOwner||'',
  cargoOwnerName:j.cargoOwnerName||r.cargoOwnerName||'',
  cargoLock:j.cargoLock==null?(r.cargoLock==null?1:r.cargoLock):j.cargoLock,
  t:Date.now()};
}
async function sl25PushJeeps(){
 const d=sl25Db();if(!d||!Array.isArray(SL2.jeeps))return false;
 let remote=sl25JeepsRemote||[];
 try{const snap=await d.doc('event/sl25_jeeps').get();
  if(snap&&snap.exists&&(snap.data()||{}).jeeps)
   remote=(snap.data()||{}).jeeps}catch(e){}
 const jeeps=SL2.jeeps.map((j,i)=>{
  const r=remote[i];
  /* annan förare kör den jeepen: skriv inte över hens läge */
  if(r&&r.driver&&r.driver!==uid&&Date.now()-(r.t||0)<6000&&
     !(typeof slInJeep!=='undefined'&&slInJeep===i))return r;
  return sl25CleanJeep(j,i,remote)});
 sl25LastJeepJson=sl25JeepJson(remote);
 try{await d.doc('event/sl25_jeeps').set(
  {jeeps,rev:Date.now(),by:uid});return true}catch(e){return false}
}
function sl25ApplyJeeps(remote){
 if(!Array.isArray(remote)||!remote.length)return;
 sl25JeepsRemote=remote;
 if(!Array.isArray(SL2.jeeps))SL2.jeeps=[];
 remote.forEach((rj,i)=>{
  if(!rj)return;
  if(typeof slInJeep!=='undefined'&&slInJeep===i
     &&(typeof sl51Seat==='undefined'||sl51Seat===0))return;
  const j=SL2.jeeps[i]||(SL2.jeeps[i]={});
  if(rj.z)j.z=rj.z;if(rj.seats)j.seats=rj.seats;
  j.x=+rj.x||j.x||0;j.y=+rj.y||j.y||0;j.a=+rj.a||0;j.col=rj.col|0;
  j.fuel=Math.max(0,Math.min(100,+rj.fuel||0));
  j.hp=Math.max(0,Math.min(100,rj.hp==null?100:+rj.hp));
  if(rj.cargo)j.cargo=JSON.parse(JSON.stringify(rj.cargo));
  if(rj.cargoOwner!=null)j.cargoOwner=rj.cargoOwner;
  if(rj.cargoOwnerName!=null)j.cargoOwnerName=rj.cargoOwnerName;
  if(rj.cargoLock!=null)j.cargoLock=rj.cargoLock;
  if(rj.dmg)j.dmg=JSON.parse(JSON.stringify(rj.dmg));
  else j.dmg=Object.fromEntries(['front','rear','left','right',
   'glass','door','hood','trunk'].map(k=>[k,100-j.hp]));
  /* dmg styr hp vid ritning (slJeepHpSync) — håll dem samstämmiga */
 });
 saveSL();
 sl25LastJeepJson=sl25JeepJson(remote);
}
function sl25SubscribeShared(){
 const d=sl25Db();if(!d)return;
 if(!sl25BasesUnsub)
  sl25BasesUnsub=d.doc('event/sl25_bases').onSnapshot(s=>{
   sl25Bases=(s&&s.exists&&(s.data()||{}).bases)||{};
   sl25MaybeSubscribeRaid();
   /* solo: sovskada från indexet */
   if(!sl25Code&&!sl25SleepApplied&&SL2.baseHouse>=0){
    const e=sl25Bases[SL2.baseHouse];
    if(e&&e.owner===uid&&e.sleep)
     sl25ApplySleepDamage({offline:e.sleep.offline,lastSeen:e.t,sleep:e.sleep});
   }
  },()=>{});
 if(!sl25JeepsUnsub)
  sl25JeepsUnsub=d.doc('event/sl25_jeeps').onSnapshot(s=>{
   if(s&&s.exists){const data=s.data()||{};
    if(data.by!==uid||!sl25JeepsRemote)sl25ApplyJeeps(data.jeeps);
    else sl25JeepsRemote=data.jeeps;
   }else{
    /* första klienten sår världens jeepar från sin sparning */
    sl25PushJeeps();
   }
  },()=>{});
}
function sl25MaybeSubscribeRaid(){
 const d=sl25Db();if(!d)return;
 const hi=inHouse();
 const entry=hi>=0?sl25HouseBase(hi):null;
 const code=entry&&entry.code&&entry.code!==sl25Code?entry.code:'';
 if(code===sl25RaidCode)return;
 if(sl25RaidUnsub){try{sl25RaidUnsub()}catch(e){}sl25RaidUnsub=null}
 sl25RaidCode=code;sl25RaidDoc=null;
 if(code)sl25RaidUnsub=d.doc(sl25TeamPath(code)).onSnapshot(s=>{
  sl25RaidDoc=s&&s.exists?s.data():null;
  try{if(typeof slLootEl!=='undefined'&&slLootEl&&slLootCtx&&
    slLootCtx.kind==='raidstore')slLootRender()}catch(e){}
 },()=>{});
}
/* ---- plundringstid (kan överstyras i test) ---- */
try{const _raid25=raidOpen;
 raidOpen=function(){return sl25RaidOverride!=null?
  !!sl25RaidOverride:_raid25()};
 window.SLraidOpen=raidOpen;
}catch(e){}
/* ---- presence: lag/bas/jeep syns för andra ---- */
function sl25RefreshLook(){try{if(typeof lkFull==='function')LKF=lkFull()}catch(e){}}
try{const _lk25=lkFull;lkFull=function(){
 const o=_lk25.apply(this,arguments);
 try{if(o){
  if(sl25Code)o.slTeam=sl25Code;else delete o.slTeam;
  o.slBase=SL2.baseHouse;
  o.slInBase=(inHouse()>=0&&inHouse()===SL2.baseHouse)?1:0;
  if(typeof slInJeep!=='undefined'&&slInJeep>=0){o.slCarJeep=slInJeep;
   o.slSeat=(typeof sl51Seat!=='undefined'?sl51Seat:0)}
  else{delete o.slCarJeep;delete o.slSeat}
 }}catch(e){}
 return o}}catch(e){}
try{const _fl25=fixLook;fixLook=function(l){
 const o=_fl25.apply(this,arguments);
 try{if(o&&l){
  if(l.slTeam)o.slTeam=String(l.slTeam).slice(0,8);
  if(typeof l.slBase==='number')o.slBase=l.slBase|0;
  if(l.slInBase)o.slInBase=1;
  if(typeof l.slCarJeep==='number')o.slCarJeep=l.slCarJeep|0;
  if(typeof l.slSeat==='number')o.slSeat=l.slSeat|0;
 }}catch(e){}
 return o}}catch(e){}
/* ---- PvP-skydd: lagkamrater + bas utanför plundringstid ---- */
function sl25ProtectMsg(t){
 if(Date.now()-sl25ProtectMsgT<4000)return;
 sl25ProtectMsgT=Date.now();msg(t);
}
try{const _pvp25=pvpHit;pvpHit=function(q,d,deb){
 try{
  if(q&&q.lk&&q.lk.slInf>0){/* v87: infekterad = försiktighetsmål, även lagkamrat */return _pvp25.apply(this,arguments)}
  if(q&&q.lk&&sl25Code&&q.lk.slTeam===sl25Code){
   sl25ProtectMsg('👥 Det är din lagkamrat — ni skadar inte varandra. (Infekterad lagkamrat får skjutas som försiktighet.)');
   return}
  if(q&&q.lk&&q.lk.slInBase&&!raidOpen()){
   sl25ProtectMsg('🛡️ Basen är skyddad utanför plundringstid '+
    '(20:00–22:30).');
   return}
 }catch(e){}
 return _pvp25.apply(this,arguments)}}catch(e){}
try{const _hp25=hurtP;hurtP=function(d,pvp,src,dot){
 try{
  if(pvp&&!dot){
   const q=src&&typeof peers!=='undefined'?peers.get(src):null;
   if(SL2.inf>0){/* v87: infekterad får skjutas som försiktighet, även av laget/i basen */}
   else if(q&&q.lk&&sl25Code&&q.lk.slTeam===sl25Code)return false;
   else if(SL2.baseHouse>=0&&inHouse()===SL2.baseHouse&&!raidOpen()){
    sl25ProtectMsg('🛡️ Din bas är skyddad utanför plundringstid '+
     '(20:00–22:30) — ingen skada här inne.');
    return false}
  }
 }catch(e){}
 return _hp25.apply(this,arguments)}}catch(e){}
/* ---- död: hela laget dött = låst bas; lagkamrat lever = vakna i basen ---- */
try{const _die25=die;die=function(pvp){
 const prevGen=SL2.gen,mateAlive=sl25MateAlive();
 const r=_die25.apply(this,arguments);
 try{
  if(SL2.baseHouse>=0){
   if(sl25Code&&mateAlive){SL2.baseLocked=0;SL2.gen=prevGen;
    msg('👥 En lagkamrat lever — basen hålls öppen, du vaknar där.')}
   else{SL2.baseLocked=1;SL2.gen=0;
    if(sl25Code)msg('🔒 Hela laget är dött — basen är låst. Rensa '+
     'huset och starta generatorn för att ta tillbaka den.')}
   saveSL();sl25PushBase();
  }
  if(sl25Code)sl25PushMember({dead:1,deadAt:Date.now(),sleep:null});
 }catch(e){}
 return r}}catch(e){}
try{const _rs25=respawn;respawn=function(){
 const r=_rs25.apply(this,arguments);
 try{if(sl25Code)sl25PushMember({dead:0})}catch(e){}
 return r}}catch(e){}
/* ---- förrådsrader för plundring (samma loot-ruta som vanligt) ---- */
try{const _rows25=slLootRows;slLootRows=function(){
 if(typeof slLootCtx!=='undefined'&&slLootCtx&&
    slLootCtx.kind==='raidstore'){
  const hi=slLootCtx.house,entry=sl25HouseBase(hi);
  const store=sl25RaidStore(entry),rows=[];
  for(const k of sl25StoreKeys){
   if(store[k]>0)rows.push({kind:k,
    n:SLITEMS[k].n+' (plundra)',sub:'×'+store[k]+' · tryck för att stjäla allt',
    take:()=>{
     if(!raidOpen()){msg('🛡️ Plundringstiden är slut — basen är skyddad igen.');return false}
     const amt=store[k];SL2[k]=(SL2[k]||0)+amt;store[k]=0;
     if(entry&&entry.code&&sl25RaidDoc&&sl25RaidDoc.base)
      sl25RaidDoc.base.store=store;
     if(entry&&!entry.code)entry.store=store;
     sl25RaidWrite(entry,hi,
      entry&&entry.code?{base:{store:{[k]:0},rev:Date.now(),by:uid}}:null,
      entry&&!entry.code?{store:Object.assign({},store),t:Date.now()}:null);
     msg('🏴‍☠️ Du stal '+amt+' × '+SLITEMS[k].n+' ur förrådet!');
     try{snd('coin')}catch(e){}
     try{slItemSync()}catch(e){}
     saveSL();drawHUD();return true}});
  }
  return rows;
 }
 return _rows25.apply(this,arguments)}}catch(e){}
/* ---- interact: andras bas (plundra/skydd), egen bas (synka), jeep (synka) ---- */
function sl25RaidAction(hi,entry){
 const barr=sl25RaidBarr(entry);
 const nearStore=Math.hypot(6*T-P.x,9*T-P.y)<115;
 const nearGen=Math.hypot(14*T-P.x,6*T-P.y)<115;
 const nearDoor=Math.hypot(10*T-P.x,10.5*T-P.y)<125;
 const sleepers=sl25Sleepers(hi);
 const sleeper=sleepers.find(s=>!s.dead&&
  Math.hypot(s.x-P.x,s.y-P.y)<90);
 if(sleeper)return{k:'sl',
  l:raidOpen()?'Slå sovande '+sleeper.n+' · plundringstid'
   :'Sovande '+sleeper.n+' — skyddad till 20:00',
  f:()=>{
   if(!raidOpen()){msg('🛡️ '+sleeper.n+' sover skyddad i basen — '+
    'sovande kan bara skadas under plundringstid 20:00–22:30.');return}
   if(barr>0){msg('🪵 Barrikaden ('+barr+' st) står i vägen — bryt den först.');return}
   if(Date.now()<sl25SleeperCd)return;
   sl25SleeperCd=Date.now()+800;
   const hp=Math.max(0,sleeper.hp-25);
   const dead=hp<=0;
   if(entry.code){
    if(sl25RaidDoc&&sl25RaidDoc.members&&
       sl25RaidDoc.members[sleeper.uid]){
     const m=sl25RaidDoc.members[sleeper.uid];
     m.sleep=Object.assign({},m.sleep,{hp,dead:dead?1:0});
     if(dead)m.dead=1;
    }
    sl25RaidWrite(entry,hi,{members:{[sleeper.uid]:
     {sleep:{hp,dead:dead?1:0},dead:dead?1:0}}},null);
   }else{
    if(entry.sleep){entry.sleep.hp=hp;entry.sleep.dead=dead?1:0}
    sl25RaidWrite(entry,hi,null,
     {sleep:Object.assign({},entry.sleep),t:Date.now()});
   }
   try{snd('swing')}catch(e){}
   try{pop(sleeper.x,sleeper.y-50,dead?'💀 Död i sömnen':'-25','#ff5a4d')}catch(e){}
   msg(dead?'💀 '+sleeper.n+' dog i sömnen!'
    :'Du slog sovande '+sleeper.n+' — '+hp+' liv kvar.');
  }};
 if(!(nearStore||nearGen||nearDoor))return null;
 if(!raidOpen())return{k:'sl',
  l:'🛡️ '+entry.name+'s bas — skyddad till 20:00',
  f:()=>msg('🛡️ Basen är skyddad utanför plundringstid. '+
   '20:00–22:30 kan barrikader brytas, förrådet plundras och '+
   'sovande skadas.')};
 if(barr>0)return{k:'sl',
  l:'🪓 Bryta barrikad ('+barr+' kvar) · plundringstid',
  f:()=>{
   if(Date.now()<sl25BarrCd)return;
   sl25BarrCd=Date.now()+900;
   const left=Math.max(0,barr-1);
   const b27=sl25RaidBreakPlank(entry);
   if(entry.code){
    if(sl25RaidDoc&&sl25RaidDoc.base){sl25RaidDoc.base.barr=left;
     if(b27)sl25RaidDoc.base.b27=b27}
    if(b27)entry.b27=b27;
    sl25RaidWrite(entry,hi,
     {base:{barr:left,b27:b27||null,rev:Date.now(),by:uid}},
     {barr:left,b27:b27||null,t:Date.now()});
   }else{
    entry.barr=left;if(b27)entry.b27=b27;
    sl25RaidWrite(entry,hi,null,
     {barr:left,b27:b27||null,t:Date.now()});
   }
   try{snd('creak')}catch(e){}
   try{slNoise(70)}catch(e){}
   msg(left>0?'🪵 Barrikadplanka bruten — '+left+' kvar!'
    :'🪵 Sista barrikaden bruten — förrådet är öppet!');
  }};
 if(nearStore)return{k:'sl',l:'🏴‍☠️ Plundra förrådet · plundringstid',
  f:()=>slLootOpen('raidstore',{house:hi},
   'Plundra förrådet — '+entry.name+'s bas')};
 return{k:'sl',l:'🏴‍☠️ Basen är öppen — förrådet står vid hyllorna',
  f:()=>msg('Gå till förrådet (hyllorna) för att plundra.')};
}
try{const _fa25=findAct;findAct=function(){
 try{
  if(hero&&P.dead<=0&&Z){
   const hi=inHouse();
   if(hi>=0){
    sl25MaybeSubscribeRaid();
    let entry=sl25HouseBase(hi);
    /* egen bas i indexet men lokalt osynkad (nyss gått med): adoptera */
    if(entry&&SL2.baseHouse!==hi&&
       ((entry.code&&entry.code===sl25Code)||
        (!entry.code&&entry.owner===uid))){
     if(entry.code&&sl25Team&&sl25Team.base)sl25ApplyBase(sl25Team.base);
     else if(!entry.code)sl25ApplyBase(entry);
     entry=sl25HouseBase(hi);
    }
    /* förrådet/övertagandet vinner över loot-punkter på samma plats
       (mat-loot ligger på förrådspunkten i vissa villor) */
    if(sl25IsOwnBase(hi)&&SL2.gen&&!SL2.baseLocked&&
       Math.hypot(6*T-P.x,9*T-P.y)<85)
     return{k:'sl',l:'Öppna förrådet (delat med laget)',
      f:()=>slLootOpen('store',{},'Basens förråd')};
    if(!entry&&SL2.baseHouse!==hi&&
       Math.hypot(10*T-P.x,8*T-P.y)<130&&
       !(sl25Code&&sl25Team&&sl25Team.base&&
         sl25Team.base.house>=0&&sl25Team.base.house!==hi))
     return{k:'sl',l:'Ta över '+HOUSES[hi][4]+' som bas (lagets enda bas)',
      f:()=>{SL2.baseHouse=hi;SL2.baseLocked=0;SL2.gen=0;
       msg(HOUSES[hi][4]+' är lagets bas. Starta generatorn, bygg '+
        'barrikader — plundring 20:00–22:30.');
       try{snd('coin')}catch(e){}saveSL();drawHUD();sl25PushBaseSoon()}};
    if(entry&&!sl25IsOwnBase(hi)){
     const raid=sl25RaidAction(hi,entry);
     if(raid)return raid;
     const a=_fa25.apply(this,arguments);
     if(a&&/^Ta över/.test(a.l))
      return{k:'sl',l:'🛡️ '+entry.name+'s bas',
       f:()=>msg(raidOpen()?'🏴‍☠️ Plundringstid! Bryt barrikaderna '+
        'vid dörren/förrådet och stjäl allt.'
        :'🛡️ '+entry.name+'s bas är skyddad till 20:00 '+
        '(plundring 20:00–22:30).')};
     return a;
    }
    const a=_fa25.apply(this,arguments);
    if(a&&/^Ta över/.test(a.l)){
     if(sl25Code&&sl25Team&&sl25Team.base&&
        sl25Team.base.house>=0&&sl25Team.base.house!==hi)
      return{k:'sl',
       l:'Lagets bas är redan i '+HOUSES[sl25Team.base.house][4],
       f:()=>msg('👥 Ett lag har en bas — den är i '+
        HOUSES[sl25Team.base.house][4]+'.')};
     const f0=a.f;a.f=()=>{f0();sl25PushBaseSoon()};
    }else if(a&&/generatorn|barrikad|Öppna förrådet/i.test(a.l)){
     const f0=a.f;a.f=()=>{f0();sl25PushBaseSoon()};
    }
    return a;
   }
   if(slOutdoor()){
    const a=_fa25.apply(this,arguments);
    if(a&&/jeepen|bensin från dunk/i.test(a.l)){
     if(/^Sätt dig/.test(a.l)){
      let best=-1,bd=1e9;
      SL2.jeeps.forEach((j,i)=>{if((j.z||'lindbyn')!==Z.z)return;const dd=Math.hypot(j.x-P.x,j.y-P.y);
       if(dd<bd){bd=dd;best=i}});
      const r=best>=0&&sl25JeepsRemote&&sl25JeepsRemote[best];
      if(r&&r.driver&&r.driver!==uid&&Date.now()-(r.t||0)<6000)
       return{k:'sl',l:'🚙 Jeepen körs av en annan spelare',
        f:()=>msg('Jeepen är upptagen — den körs av en annan spelare.')};
     }
     const f0=a.f;a.f=()=>{f0();setTimeout(()=>sl25PushJeeps(),60);
      sl25RefreshLook()};
    }
    return a;
   }
  }
 }catch(e){}
 return _fa25.apply(this,arguments)}}catch(e){}
/* ---- sovande kroppar ritas i basen ---- */
function sl25DrawSleeper(s,tm){
 g.save();g.translate(s.x,s.y);
 g.fillStyle='rgba(0,0,0,.4)';
 g.beginPath();g.ellipse(0,10,34,9,0,0,7);g.fill();
 /* madrass + filt */
 g.fillStyle='#4a4238';g.fillRect(-32,-4,64,13);
 g.fillStyle=s.dead?'#5a3a3a':'#3e5a6e';
 g.beginPath();
 if(g.roundRect)g.roundRect(-30,-13,58,15,7);else g.rect(-30,-13,58,15);
 g.fill();
 g.fillStyle='rgba(255,255,255,.13)';g.fillRect(-30,-13,58,4);
 /* huvud på kudde */
 g.fillStyle='#d8d2c2';g.fillRect(-34,-12,15,11);
 g.fillStyle='#d9b48f';g.beginPath();g.arc(-26,-8,7.5,0,7);g.fill();
 g.fillStyle='#3a2c20';g.beginPath();g.arc(-28,-11,6.5,Math.PI*.9,Math.PI*1.9);g.fill();
 g.strokeStyle='rgba(20,14,8,.8)';g.lineWidth=1.4;
 g.beginPath();g.moveTo(-29,-7);g.lineTo(-24,-7);g.stroke();
 const bob=Math.sin(tm*1.6+s.x)*2;
 g.font='800 13px system-ui';g.textAlign='center';
 const label=(s.dead?'💀 ':'💤 ')+s.n+(s.dead?' (död)':' sover');
 g.strokeStyle='rgba(0,0,0,.85)';g.lineWidth=4;
 g.strokeText(label,0,-26+bob*.4);
 g.fillStyle=s.dead?'#ff9c8a':'#ffe9c4';
 g.fillText(label,0,-26+bob*.4);
 if(!s.dead&&s.hp<120){
  g.fillStyle='rgba(0,0,0,.6)';g.fillRect(-24,-20,48,5);
  g.fillStyle=s.hp<40?'#ff5a4d':'#7ad06a';
  g.fillRect(-24,-20,48*Math.max(0,s.hp)/120,5);
 }
 g.restore();
}
try{const _dmi25=drawMobIcons;drawMobIcons=function(){
 const r=_dmi25.apply(this,arguments);
 try{
  const hi=inHouse();
  if(hi>=0&&typeof Z!=='undefined'&&Z){
   const tm=performance.now()/1000;
   for(const s of sl25Sleepers(hi))sl25DrawSleeper(s,tm);
  }
 }catch(e){}
 return r}}catch(e){}
/* ---- lagpanel + HUD-knapp + plundringsvarning ---- */
let sl25BtnEl=null,sl25WarnEl=null;
function sl25EnsureHud(){
 if(sl25BtnEl)return;
 const st=document.createElement('style');
 st.textContent=
  '#slTeamBtn{position:fixed;top:calc(max(6px,env(safe-area-inset-top)) + 29px);left:50%;transform:translateX(-50%);z-index:5;pointer-events:auto;cursor:pointer;border:1px solid rgba(255,210,120,.4);background:rgba(10,14,10,.55);color:#ffe9c4;border-radius:999px;padding:7px 16px;min-height:34px;font:700 13px system-ui;white-space:nowrap}'
  +'#slRaidWarn{position:fixed;top:calc(max(6px,env(safe-area-inset-top)) + 54px);left:50%;transform:translateX(-50%);z-index:5;pointer-events:none;border:1px solid #ff5a4d;background:rgba(60,8,8,.72);color:#ffd9d2;border-radius:999px;padding:3px 11px;font:800 11.5px system-ui;white-space:nowrap}'
  +'.slTeamRow{display:block;width:100%;min-height:44px;padding:7px 10px;margin:4px 0;border:1px solid rgba(255,210,120,.35);border-radius:12px;background:rgba(255,240,210,.07);color:#ffe9c4;text-align:left;font:600 14px system-ui;box-sizing:border-box}'
  +'button.slTeamRow{cursor:pointer}'
  +'.slTeamIn{width:100%;min-height:46px;margin:4px 0;padding:8px 12px;border:1px solid rgba(255,210,120,.5);border-radius:12px;background:rgba(0,0,0,.45);color:#ffe9c4;font:700 16px system-ui;box-sizing:border-box;text-transform:uppercase}';
 document.head.append(st);
 sl25BtnEl=document.createElement('button');
 sl25BtnEl.id='slTeamBtn';sl25BtnEl.type='button';
 sl25BtnEl.textContent='👥 Lag';sl25BtnEl.style.display='none';
 sl25BtnEl.onclick=e=>{e.stopPropagation();sl25OpenPanel()};
 document.body.append(sl25BtnEl);
 sl25WarnEl=document.createElement('div');
 sl25WarnEl.id='slRaidWarn';sl25WarnEl.hidden=true;
 sl25WarnEl.textContent='⚠️ PLUNDRINGSTID 20:00–22:30 — basen kan plundras!';
 document.body.append(sl25WarnEl);
}
function sl25HudTick(){
 sl25EnsureHud();
 const panelOpen=!!sl25PanelEl||
  (typeof slLootEl!=='undefined'&&!!slLootEl)||
  [...document.querySelectorAll('.panel,#start,#updBox')].some(e=>{
   if(!e||e.hidden)return false;
   const cs=getComputedStyle(e),r=e.getBoundingClientRect();
   return cs.display!=='none'&&r.width>0&&r.height>0});
 const show=document.body.classList.contains('playing')&&!panelOpen&&
  typeof P!=='undefined'&&P&&P.dead<=0;
 sl25BtnEl.style.display=show?'':'none';
 sl25BtnEl.textContent=sl25Code?
  '👥 '+(SL2.teamName||'Lag')+' · '+sl25Code:'👥 Lag';
 const hi=inHouse();
 const inBaseHouse=hi>=0&&!!sl25HouseBase(hi);
 const warn=show&&raidOpen()&&(SL2.baseHouse>=0||inBaseHouse);
 sl25WarnEl.hidden=!warn;
 if(warn)sl25WarnEl.textContent=SL2.baseHouse>=0?
  '⚠️ PLUNDRINGSTID 20:00–22:30 — basen kan plundras!':
  '⚠️ PLUNDRINGSTID 20:00–22:30 — baser kan plundras!';
 if(warn&&!sl25RaidWarned){sl25RaidWarned=1;
  msg('⚠️ PLUNDRINGSTID 20:00–22:30! Andra kan bryta barrikader, '+
   'stjäla förrådet och skada sovande i basen.')}
 if(!raidOpen())sl25RaidWarned=0;
}
function sl25ClosePanel(){
 if(sl25PanelEl){sl25PanelEl.remove();sl25PanelEl=null}
 try{slPadSyncPrev()}catch(e){}
}
function sl25OpenPanel(){
 sl25ClosePanel();
 try{if(typeof keys!=='undefined'&&keys&&keys.clear)keys.clear()}catch(e){}
 const ov=document.createElement('div');ov.id='slTeamOv';
 ov.style.cssText='position:fixed;inset:0;z-index:61;background:rgba(4,6,4,.45);display:flex;align-items:center;justify-content:center;pointer-events:auto';
 const box=document.createElement('div');
 box.style.cssText='width:min(430px,92vw);max-height:82dvh;overflow:auto;border:1px solid rgba(255,210,120,.55);border-radius:16px;background:rgba(16,14,10,.96);color:#ffe9c4;padding:14px;box-shadow:0 18px 50px rgba(0,0,0,.6);box-sizing:border-box';
 const head=document.createElement('div');
 head.style.cssText='display:flex;align-items:center;gap:10px';
 const h=document.createElement('h3');
 h.textContent='👥 Lag';h.style.cssText='flex:1;margin:0;font-size:19px';
 const x=document.createElement('button');x.type='button';x.textContent='✕';
 x.setAttribute('aria-label','Stäng lagpanelen');
 x.style.cssText='width:48px;height:48px;border:0;border-radius:12px;background:rgba(255,255,255,.12);color:#ffe9c4;font-size:20px;cursor:pointer';
 x.onclick=e=>{e.stopPropagation();sl25ClosePanel()};
 head.append(h,x);
 const body=document.createElement('div');body.id='slTeamBody';
 box.append(head,body);ov.append(box);
 ov.addEventListener('pointerdown',e=>{if(e.target===ov)sl25ClosePanel()});
 document.body.append(ov);
 sl25PanelEl=ov;sl25Sel=0;
 sl25RenderPanel();
 try{const gp=typeof padPick==='function'?padPick():null;
  if(gp&&gp.buttons)sl25PadPrev=
   Array.prototype.map.call(gp.buttons,b=>!!(b&&b.pressed))}catch(e){}
}
function sl25Row(html,btn){
 const e=document.createElement(btn?'button':'div');
 if(btn)e.type='button';
 e.className='slTeamRow'+(btn?' slTeamBtnRow':'');
 e.innerHTML=html;
 return e;
}
function sl25RenderPanel(){
 if(!sl25PanelEl)return;
 const ae=document.activeElement;
 if(ae&&ae.tagName==='INPUT'&&sl25PanelEl.contains(ae))return;
 const body=sl25PanelEl.querySelector('#slTeamBody');
 if(!body)return;
 const nameVal=(body.querySelector('#slTeamName')||{}).value;
 const codeVal=(body.querySelector('#slTeamCodeIn')||{}).value;
 body.replaceChildren();
 const sub=document.createElement('div');
 sub.style.cssText='color:#cbbfa5;font-size:12.5px;margin:2px 0 8px';
 sub.textContent=slPadConnected()?
  '🎮 D-pad/spak: välj · A/✕: bekräfta · B/◯: stäng':
  'Max 4 spelare. Bas, förråd, barrikader och generator delas.';
 body.append(sub);
 if(sl25StatusTxt){
  const st=sl25Row(sl25StatusTxt);
  st.id='slTeamStatus';
  st.style.borderColor=sl25StatusErr?'rgba(255,90,77,.85)':'rgba(122,208,106,.8)';
  st.style.background=sl25StatusErr?'rgba(120,20,14,.45)':'rgba(24,70,24,.45)';
  st.style.fontWeight='800';
  body.append(st);
 }
 if(!sl25Db()){
  body.append(sl25Row('Lag kräver inloggning/online.'));
 }
 if(!sl25Code){
  const nameIn=document.createElement('input');
  nameIn.id='slTeamName';nameIn.className='slTeamIn';
  nameIn.placeholder='Lagnamn';nameIn.maxLength=24;
  nameIn.style.textTransform='none';
  if(nameVal)nameIn.value=nameVal;
  const create=sl25Row('➕ Skapa lag (du får en inbjudningskod)',true);
  create.onclick=async e=>{e.stopPropagation();
   await sl25CreateTeam(nameIn.value)};
  const codeIn=document.createElement('input');
  codeIn.id='slTeamCodeIn';codeIn.className='slTeamIn';
  codeIn.placeholder='Lagkod (6 tecken)';codeIn.maxLength=8;
  if(codeVal)codeIn.value=codeVal;
  const join=sl25Row('🔑 Gå med med kod',true);
  join.onclick=async e=>{e.stopPropagation();
   await sl25JoinTeam(codeIn.value)};
  body.append(nameIn,create,codeIn,join);
 }else{
  const team=sl25Team||{};
  body.append(sl25Row('<b>'+String(team.n||SL2.teamName||'Lag')+
   '</b>&nbsp;· kod <b style="letter-spacing:2px">'+sl25Code+
   '</b><br><small style="color:#cbbfa5">Bjud in: dela koden — '+
   'kompisen trycker 👥 Lag och skriver in den.</small>'));
  const mem=sl25Members(team);
  if(!mem.length)body.append(sl25Row('Hämtar medlemmar…'));
  for(const m of mem){
   const online=sl25MemberOnline(m);
   const state=m.dead?'💀 död':online?'🟢 online':
    (m.sleep?'💤 sover i basen':'⚪ offline');
   const zn={lindbyn:'Älvudden',norrhamn:'Norrhamn',vagen:'Vägen norrut'}[m.zone]||m.zone||'';
   body.append(sl25Row((m.uid===uid?'⭐ ':'👤 ')+
    '<b>'+String(m.n||'Överlevare')+'</b>&nbsp;· '+state+
    (m.uid===uid?' · du':'')+
    '<br><small style="color:#cbbfa5">Lv '+(m.lv||1)+' · ❤️ '+(m.hp==null?'?':m.hp)
    +' · 🍗 '+(m.hunger==null?'?':m.hunger+'%')
    +' · 💧 '+(m.thirst==null?'?':m.thirst+'%')
    +(zn?' · 📍 '+zn:'')+'</small>'));
  }
  const b=sl25LocalBase();
  body.append(sl25Row(b.house>=0?
   '🏠 Bas: <b>'+HOUSES[b.house][4]+'</b> · '+
   (b.locked?'🔒 LÅST — rensa + generator':
    b.gen?'generator på':'starta generatorn')+
   ' · barrikader '+b.barr+'<br><small style="color:#cbbfa5">'+
   'Förråd: mat '+b.store.food+' · vatten '+b.store.water+
   ' · medicin '+b.store.med+' · material '+b.store.mat+
   ' · plundring 20:00–22:30</small>'
   :'🏠 Ingen bas ännu — gå in i ett hus och ta över det tillsammans.'));
  const leave=sl25Row('🚪 Lämna laget',true);
  leave.style.borderColor='rgba(255,90,77,.6)';
  leave.onclick=async e=>{e.stopPropagation();await sl25LeaveTeam()};
  body.append(leave);
 }
 sl25ApplySel();
}
function sl25PanelButtons(){
 if(!sl25PanelEl)return[];
 return[...sl25PanelEl.querySelectorAll('.slTeamBtnRow')];
}
function sl25ApplySel(){
 const btns=sl25PanelButtons();
 sl25Sel=Math.max(0,Math.min(sl25Sel,Math.max(0,btns.length-1)));
 btns.forEach((b,i)=>{
  const sel=i===sl25Sel;
  b.style.outline=sel?'3px solid #ffd66a':'';
  b.style.outlineOffset=sel?'1px':'';
  b.style.boxShadow=sel?'0 0 16px rgba(255,214,106,.55)':'';
  if(sel)b.scrollIntoView({block:'nearest'});
 });
}
function sl25Move(d){
 const btns=sl25PanelButtons();if(!btns.length)return;
 sl25Sel=(sl25Sel+d+btns.length)%btns.length;sl25ApplySel();
 try{snd('coin')}catch(e){}
}
function sl25Confirm(){
 const btns=sl25PanelButtons(),b=btns[sl25Sel];
 if(b)b.click();else sl25ClosePanel();
}
/* panelen styrs med kontroll som loot/väska */
try{const _pp25=padPoll;padPoll=function(){
 if(!sl25PanelEl)return _pp25.apply(this,arguments);
 let gp=null;
 try{gp=typeof padPick==='function'?padPick():null}catch(e){}
 if(!gp){try{const L=navigator.getGamepads?navigator.getGamepads():[];
  for(const p of L)if(p&&p.connected){gp=p;break}}catch(e){}}
 if(!gp)return;
 const BT=gp.buttons||[],AX=gp.axes||[];
 const b=i=>!!(BT[i]&&BT[i].pressed),edge=i=>b(i)&&!sl25PadPrev[i];
 const now=Date.now(),ay=AX[1]||0,dir=ay>.55?1:ay<-.55?-1:0;
 if(dir!==sl25StickDir){sl25StickDir=dir;sl25StickNext=0}
 if(dir&&now>=sl25StickNext){sl25Move(dir);
  sl25StickNext=now+(sl25StickNext?170:300)}
 if(edge(15)||edge(9))sl25Move(1);
 if(edge(12)||edge(8))sl25Move(-1);
 if(edge(0)||edge(10))sl25Confirm(); /* Kryss/A (intern 0) eller Fyrkant/X (intern 10) bekräftar — v65: förut bara 10, Kryss gjorde inget */
 if(edge(1)){sl25PadPrev=
  Array.prototype.map.call(BT,x=>!!(x&&x.pressed));
  sl25ClosePanel();return} /* B/◯ stänger */
 sl25PadPrev=Array.prototype.map.call(BT,x=>!!(x&&x.pressed));
}}catch(e){}
addEventListener('keydown',e=>{
 if(sl25PanelEl){
  const t=e.target;
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();
   sl25ClosePanel();return}
  if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA')){
   if(e.key==='Enter'){e.preventDefault();
    const btns=sl25PanelButtons();
    const b=t.id==='slTeamCodeIn'?btns[1]:btns[0];
    if(b)b.click()}
   return}
  const k=e.key;
  if(k==='ArrowDown'||k==='s'||k==='S'){e.preventDefault();
   e.stopPropagation();sl25Move(1)}
  else if(k==='ArrowUp'||k==='w'||k==='W'){e.preventDefault();
   e.stopPropagation();sl25Move(-1)}
  else if(k==='Enter'||k===' '){e.preventDefault();
   e.stopPropagation();if(!e.repeat)sl25Confirm()}
  return;
 }
 if((e.key==='l'||e.key==='L')&&hero&&
    document.body.classList.contains('playing')&&
    !(e.target&&(e.target.tagName==='INPUT'||
      e.target.tagName==='TEXTAREA'))){
  e.preventDefault();sl25OpenPanel()}
},true);
/* ---- init, heartbeat, synk-intervall, offline-sömn ---- */
async function sl25GoOffline(){
 if(sl25Code)await sl25PushMember({offline:1,sleep:sl25SleepObj()});
 else if(SL2.baseHouse>=0){
  const d=sl25Db();
  if(d){try{await d.doc('event/sl25_bases').update({bases:
   {[SL2.baseHouse]:{sleep:Object.assign({uid,n:sl25Name(),offline:1},
     sl25SleepObj()||{}),t:Date.now()}}})}catch(e){}}
 }
}
try{addEventListener('beforeunload',()=>{sl25GoOffline()});
 addEventListener('pagehide',()=>{sl25GoOffline()});
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)sl25GoOffline();
  else if(sl25Code&&sl25SleepApplied)sl25PushMember({})});
}catch(e){}
setInterval(()=>{
 try{
  sl25HudTick();
  const d=sl25Db();
  if(d&&hero&&document.body.classList.contains('playing')){
   if(!sl25Init){
    sl25Init=1;
    sl25SubscribeShared();
    if(sl25Code)sl25SubscribeTeam();
    if(SL2.baseHouse>=0)sl25PushBase();
    /* pushMember väntar tills sovskada tillämpats (snapshot) */
    sl25RefreshLook();
   }
   /* egen bas/förråd ändrad lokalt (förrådspanel, barrikad, generator)
      -> dela med laget + basindex */
   if(sl25BaseJson(sl25LocalBase())!==sl25LastBaseJson)
    sl25PushBase();
   /* jeep ändrad (körning/bensin/skada) -> dela exakt läge */
   if(Array.isArray(SL2.jeeps)){
    const jJson=sl25JeepJson(sl25JeepsRemote||[]);
    if(jJson!==sl25LastJeepJson)sl25PushJeeps();
   }
   /* annan spelare kör: jeepen följer hens position mjukt */
   try{for(const q of peers.values()){
    const idx=q.lk&&q.lk.slCarJeep;
    if(typeof idx==='number'&&['lindbyn','vagen','norrhamn'].includes(q.z)&&SL2.jeeps[idx]&&
       !(typeof slInJeep!=='undefined'&&slInJeep===idx)){
     SL2.jeeps[idx].x=q.x;SL2.jeeps[idx].y=q.y;
    }
   }}catch(e){}
   sl25MaybeSubscribeRaid();
  }
 }catch(e){}
},700);
setInterval(()=>{
 try{
  if(sl25Init&&sl25Code&&sl25SleepApplied&&hero&&
     document.body.classList.contains('playing'))
   sl25PushMember({});
  sl25RefreshLook();
 }catch(e){}
},15000);
window.SL25={createTeam:sl25CreateTeam,joinTeam:sl25JoinTeam,
 leaveTeam:sl25LeaveTeam,openPanel:sl25OpenPanel,
 closePanel:sl25ClosePanel,goOffline:sl25GoOffline,
 pushBase:sl25PushBase,pushJeeps:sl25PushJeeps,
 heartbeat:()=>sl25PushMember({}),mateAlive:sl25MateAlive,
 sleepers:hi=>sl25Sleepers(hi==null?inHouse():hi),
 houseBase:sl25HouseBase,
 setRaidOverride:v=>{sl25RaidOverride=v;sl25HudTick();
  return raidOpen()},
 state:()=>({code:sl25Code,team:sl25Team,
  members:sl25Members(sl25Team).map(m=>({uid:m.uid,n:m.n,
   online:sl25MemberOnline(m),dead:!!m.dead,
   sleep:m.sleep||null})),
  base:sl25LocalBase(),bases:sl25Bases,
  jeeps:(SL2.jeeps||[]).map(j=>({x:Math.round(j.x),y:Math.round(j.y),
   col:j.col,fuel:Math.round(j.fuel*10)/10,hp:Math.round(j.hp)})),
  raidOpen:raidOpen()})};



/* ===== v26 STEG 2/4: överlevnad på djupet + Zomboid-inspiration
   (Robin godkände förslag 1-4 2026-12-26 22:17 + Zomboid 22:32/22:34).
   Eld i basen, koka älvvatten, laga mat, bär/svamp, fiske, kunskaper
   som växer genom att göra (nollas vid död), bärvikt/ryggsäck,
   panik/utmattning/tung väska som små ikoner, el/vatten stängs av
   efter speldygn + regntunna, vapen går sönder tydligt + knuff.
   INTE: yrken/klasser, obotlig infektion, sömn/kyla-mätare. ===== */
for(const k of['rawWater','safeWater','rawFood','cooked','berry','mushroom',
 'fish','backpack'])SL2[k]=SL2[k]||0;
SL2.skills=Object.assign({sjuk:0,snick:0,mat:0,mek:0},SL2.skills||{});
SL2.fire=SL2.fire||null; /* {house,until} */
SL2.barrels=SL2.barrels||{}; /* husindex -> liter regnvatten */
SL2.playSec=SL2.playSec||0;SL2.utilOff=SL2.utilOff||0;
const SL26_UTIL_DAYS=2; /* speldygn (2h/dygn) innan el/vatten dör */
Object.assign(SLITEMS,{
 rawWater:{n:'Okokt vatten',icon:'🧴',use:'Drick (risk)',d:'Älv-/regnvatten — koka vid eld för säkert vatten'},
 safeWater:{n:'Kokt vatten',icon:'💧',use:'Drick',d:'Säkert vatten, ingen infektionsrisk'},
 rawFood:{n:'Rå mat',icon:'🥩',use:'Ät rå (risk)',d:'Laga vid eld = lagad mat, mer hunger + lite liv'},
 cooked:{n:'Lagad mat',icon:'🍲',use:'Ät',d:'Lagad vid eld — mättar mer och ger lite liv'},
 berry:{n:'Bär',icon:'🫐',use:'Ät',d:'Plockade i skogen, ätbara direkt'},
 mushroom:{n:'Svamp',icon:'🍄',use:'Ät',d:'Vissa svampar är farliga om du inte kan matlagning'},
 fish:{n:'Fisk',icon:'🐟',use:'Ät rå (risk)',d:'Laga vid eld för bästa effekt'},
 backpack:{n:'Ryggsäck',icon:'🎒',use:'Ta på/av',d:'Större väska — bär mer innan du blir långsam'}});
Object.assign(SLITEM_COUNTER,{rawWater:'rawWater',safeWater:'safeWater',
 rawFood:'rawFood',cooked:'cooked',berry:'berry',mushroom:'mushroom',
 fish:'fish',backpack:'backpack'});
for(const k of['rawWater','safeWater','rawFood','cooked','berry','mushroom',
 'fish','backpack']){SLITEM_SLOT[k]='ring';SLITEM_BASE[k]='Amulett'}
RESPAWN_H.backpack=72;
/* ryggsäckar + rå mat i husen */
HOUSES.forEach((h,i)=>{
 if(i%6===0)LOOT.push({id:'backpack'+i,z:'lindhus:'+i,x:13,y:10,
  k:'backpack',n:'Ta ryggsäck · '+h[4]});
 if(h[5]==='mat'||h[5]==='gård'||h[5]==='hamn')
  LOOT.push({id:'rawfood'+i,z:'lindhus:'+i,x:11,y:10,k:'rawFood',
   n:'Ta rå mat · '+h[4]});
});
/* ikoner för nya items i samma kodritade stil */
try{const _dt26=slDrawThing;slDrawThing=function(q,kind){
 const known=['food','water','med','fuel','ammo','arrows','mat','book',
  'cloth','bandage','stick','stone'];
 if(known.includes(kind))return _dt26(q,kind);
 const OL='#140b06';q.lineJoin='round';q.lineCap='round';
 const R=(x,y,w,h,f,r)=>{q.beginPath();q.roundRect(x,y,w,h,r||3);
  q.fillStyle=f;q.fill();q.strokeStyle=OL;q.lineWidth=2.2;q.stroke()};
 const L=(x1,y1,x2,y2,c,w)=>{q.strokeStyle=c;q.lineWidth=w||3;
  q.beginPath();q.moveTo(x1,y1);q.lineTo(x2,y2);q.stroke()};
 if(kind==='rawWater'||kind==='safeWater'){
  R(-8,-8,16,28,kind==='safeWater'?'rgba(90,200,160,.9)':'rgba(140,150,120,.85)',5);
  R(-5,-16,10,9,kind==='safeWater'?'#2a7a5a':'#5a5a3a',2);
  if(kind==='safeWater'){L(-4,4,0,9,'#fff',3);L(0,9,6,-2,'#fff',3)}
  else{L(-4,-2,4,6,'#3a3a2a',2.6);L(4,-2,-4,6,'#3a3a2a',2.6)}}
 else if(kind==='rawFood'){q.beginPath();q.ellipse(0,0,17,12,-.4,0,7);
  q.fillStyle='#b04a4a';q.fill();q.strokeStyle=OL;q.lineWidth=2.4;q.stroke();
  q.beginPath();q.ellipse(-3,-2,9,6,-.4,0,7);q.fillStyle='#c96a5a';q.fill()}
 else if(kind==='cooked'){R(-17,-2,34,16,'#5a5a62',4);
  q.beginPath();q.ellipse(0,-2,17,6,0,0,7);q.fillStyle='#c97a34';q.fill();
  q.strokeStyle=OL;q.lineWidth=2;q.stroke();
  L(-8,-12,-6,-18,'rgba(255,255,255,.7)',2.4);L(2,-12,4,-19,'rgba(255,255,255,.7)',2.4)}
 else if(kind==='berry'){L(0,-4,4,-16,'#3a6a2e',3);
  for(const[x,y]of[[-9,2],[2,-4],[10,4],[-2,10],[8,13]]){
   q.beginPath();q.arc(x,y,7,0,7);q.fillStyle='#3a4a9a';q.fill();
   q.strokeStyle=OL;q.lineWidth=1.8;q.stroke();
   q.beginPath();q.arc(x-2,y-2,2,0,7);q.fillStyle='rgba(255,255,255,.6)';q.fill()}}
 else if(kind==='mushroom'){R(-5,2,10,15,'#efe3c4',3);
  q.beginPath();q.arc(0,4,17,Math.PI,0);q.closePath();
  q.fillStyle='#b83a2e';q.fill();q.strokeStyle=OL;q.lineWidth=2.2;q.stroke();
  for(const[x,y]of[[-8,-4],[4,-9],[10,-2]]){q.beginPath();q.arc(x,y,3,0,7);
   q.fillStyle='#efe3c4';q.fill()}}
 else if(kind==='fish'){q.beginPath();q.ellipse(-3,0,16,8,0,0,7);
  q.fillStyle='#7aa8b8';q.fill();q.strokeStyle=OL;q.lineWidth=2.2;q.stroke();
  q.beginPath();q.moveTo(11,0);q.lineTo(20,-8);q.lineTo(20,8);q.closePath();
  q.fillStyle='#5a8a9a';q.fill();q.stroke();
  q.beginPath();q.arc(-11,-2,2.2,0,7);q.fillStyle='#140b06';q.fill()}
 else if(kind==='backpack'){R(-13,-14,26,32,'#5a6a3a',6);
  R(-9,-20,18,9,'#46542e',4);R(-9,2,18,13,'#6a7a46',4);
  L(-13,-6,13,-6,'#3a4626',3)}
 else return _dt26(q,kind);
};window.SLdrawThing=slDrawThing}catch(e){}
/* --- kunskaper: växer genom att göra, bok snabbar upp --- */
const SL26_SK={sjuk:'🩹 Sjukvård',snick:'🔨 Snickeri',mat:'🍲 Matlagning',
 mek:'🔧 Mekanik'};
function sl26Gain(k,amt){
 const before=Math.floor(SL2.skills[k]||0);
 SL2.skills[k]=Math.min(10,(SL2.skills[k]||0)+amt*(SL2.book>0?1.6:1));
 const after=Math.floor(SL2.skills[k]);
 if(after>before)msg('📈 '+SL26_SK[k]+' nivå '+after+'/10 — du lär dig genom att göra.'
  +(SL2.book>0?' Boken i väskan snabbar upp.':''));
 saveSL();
}
window.SL26gain=sl26Gain;
/* --- bärvikt --- */
const SL26_W={food:.6,water:1,rawWater:1,safeWater:1,med:.2,bandage:.1,
 fuel:6,ammo:.05,arrows:.08,mat:2.5,book:.8,cloth:1.2,stick:.3,stone:.8,
 rawFood:.7,cooked:.6,berry:.2,mushroom:.2,fish:.6,backpack:1};
function sl26Weight(){
 let w=0;
 for(const k in SL26_W)w+=(SL2[SLITEM_COUNTER[k]]||0)*SL26_W[k];
 if(SL2.weapon&&SL2.weapon.k!=='hander')w+=2;
 return Math.round(w*10)/10;
}
const sl26Cap=()=>SL2.backpack>0&&SL2.backpackOn!==0?30:18;
const sl26Heavy=()=>sl26Weight()>sl26Cap();
/* --- eld i basen --- */
const SL26_FIRE={x:4,y:10}; /* eldplats/kamin i basen */
const sl26FireLit=()=>!!(SL2.fire&&SL2.fire.until>Date.now());
const sl26NearFire=()=>inHouse()>=0&&SL2.baseHouse===inHouse()
 &&Math.hypot(SL26_FIRE.x*T-P.x,SL26_FIRE.y*T-P.y)<120;
function sl26LightFire(){
 if(sl26FireLit()){ /* lägg på mer bränsle */
  if((SL2.stick||0)>=1){SL2.stick--;SL2.fire.until+=5*60e3;
   msg('🔥 Du lägger på pinnar — elden brinner längre.');}
  else if((SL2.mat||0)>=1){SL2.mat--;SL2.fire.until+=8*60e3;
   msg('🔥 Du lägger på material — elden brinner längre.');}
  else{msg('🔥 Elden brinner. Lägg på pinnar/material för att hålla den vid liv.');return false}
 }else{
  if((SL2.stick||0)>=2)SL2.stick-=2;
  else if((SL2.mat||0)>=1)SL2.mat-=1;
  else{msg('Eldplatsen behöver 2 pinnar eller 1 material. Pinnar vid träd ute.');return false}
  SL2.fire={house:inHouse(),until:Date.now()+8*60e3};
  msg('🔥 Elden är tänd i basen. Värme och lugn här — koka vatten, laga mat. '
   +'Men ljus och ljud kan locka zombies.');
  try{snd('coin')}catch(e){}
 }
 slItemSync();saveSL();drawHUD();return true;
}
function sl26Boil(){
 if(!sl26FireLit()||!sl26NearFire()){
  msg('Koka vatten kräver en tänd eld i basen — stå vid eldplatsen.');return false}
 if((SL2.rawWater||0)<1){
  msg('Inget okokt vatten att koka. Fyll flaskan vid älven eller regntunnan.');return false}
 SL2.rawWater--;SL2.safeWater++;
 sl26Gain('mat',.3);
 msg('💧 Vattnet kokar — säkert vatten i väskan ('+SL2.safeWater
  +'), ingen infektionsrisk.');
 try{snd('coin')}catch(e){}
 slItemSync();saveSL();drawHUD();
 if(typeof pnlK!=='undefined'&&pnlK==='inv')renderPnl();
 return true;
}
function sl26Cook(){
 if(!sl26FireLit()||!sl26NearFire()){
  msg('Laga mat kräver en tänd eld i basen — stå vid eldplatsen.');return false}
 const src=(SL2.fish||0)>0?'fish':(SL2.rawFood||0)>0?'rawFood':null;
 if(!src){msg('Ingen rå mat eller fisk att laga. Fiska i älven, loota rå mat.');return false}
 SL2[src]--;SL2.cooked++;
 sl26Gain('mat',.35);
 msg('🍲 '+(src==='fish'?'Fisken':'Maten')+' lagad vid elden — lagad mat ×'
  +SL2.cooked+' (mättar mer + lite liv).');
 try{snd('coin')}catch(e){}
 slItemSync();saveSL();drawHUD();
 if(typeof pnlK!=='undefined'&&pnlK==='inv')renderPnl();
 return true;
}
/* --- fiske, bär, svamp --- */
let sl26FishCd=0;
function sl26Fish(){
 if(Date.now()<sl26FishCd){msg('Fisken nappar inte än — vänta lite.');return false}
 const rod=(SL2.stick||0)>=1;
 sl26FishCd=Date.now()+(rod?9000:20000);
 const chance=rod?.75:.4;
 if(Math.random()<chance){
  SL2.fish++;
  msg('🐟 Du fick en fisk! ('+SL2.fish+' i väskan) Laga den vid elden i basen.');
  try{snd('coin')}catch(e){}
 }else msg(rod?'Fisken smet från pinnen/snöret. Försök igen om en stund.'
  :'För hand är det långsamt — fisken smet. En pinne som spö hjälper.');
 if(rod&&Math.random()<.12){SL2.stick--;
  msg('Pinnen gick sönder som fiskespö.')}
 slItemSync();saveSL();drawHUD();return true;
}
/* bärbuskar/svampställen vid träden i skogen (deterministiska) */
function sl26ForageSpots(){
 const spots=[];
 try{
  if(!Z||!slOutdoor()||Z.z==='norrhamn'||!Z.decor)return spots;
  Z.decor.forEach((d,i)=>{
   if(d.k!=='barr'&&d.k!=='pil')return;
   if(i%7===3)spots.push({k:'berry',x:d.x+34,y:d.y+18,id:'berry'+i});
   if(i%11===5)spots.push({k:'mushroom',x:d.x-32,y:d.y+22,id:'mush'+i});
  });
 }catch(e){}
 return spots;
}
/* --- regn + regntunna + el/vatten av --- */
let sl26RainOverride=null;
const sl26Raining=()=>sl26RainOverride!=null?sl26RainOverride
 :(Math.floor(Date.now()/600e3)%4===1); /* regn ~10 min av 40 */
function sl26BarrelPos(i){
 const h=HOUSES[i];
 return{x:(h[0]+Math.floor(h[2]/2)+2.2)*T,y:(h[1]+h[3])*T+26};
}
function sl26UtilTick(){
 if(!SL2.utilOff&&SL2.playSec>=SL26_UTIL_DAYS*7200){
  SL2.utilOff=1;
  msg('⚡💧 Elen och vattnet i husen har slutat fungera efter '
   +SL26_UTIL_DAYS+' speldygn. Nu gäller kokt älvvatten, regntunnor, '
   +'generator och eld.');
  saveSL();
 }
}
/* --- panik / utmattning --- */
function sl26Status(){
 let panic=0,exhausted=0;
 try{
  if(typeof mobs!=='undefined'&&P&&P.dead<=0){
   const near=mobs.filter(m=>!m.dead&&m.t<=1
    &&Math.hypot(m.x-P.x,m.y-P.y)<230);
   const cluster=near.some(m=>m.slCluster);
   panic=(near.length>=3||cluster)?1:0; /* v28 panik från 3 zombies */
   if(sl26FireLit()&&sl26NearFire())panic=0; /* lugn zon vid elden */
  }
  exhausted=((SL2.stam??100)<25||SL2.hunger<20||SL2.thirst<20)?1:0;
 }catch(e){}
 return{panic,exhausted,heavy:sl26Heavy()?1:0,
  weight:sl26Weight(),cap:sl26Cap()};
}
/* små statusikoner vid staplarna */
let sl26StatusEl=null;
function sl26StatusHud(){
 const st=sl26Status();
 const icons=[];
 if(st.panic)icons.push('<span title="Panik — sikte skakar, slag svagare">😨</span>');
 if(st.exhausted)icons.push('<span title="Utmattad — slag och gång långsammare">🥵</span>');
 if(st.heavy)icons.push('<span title="Tung väska '+st.weight+'/'+st.cap+' kg">🎒⚠️</span>');
 if(!icons.length){if(sl26StatusEl)sl26StatusEl.style.display='none';return}
 if(!sl26StatusEl){
  sl26StatusEl=document.createElement('div');sl26StatusEl.id='slStatus26';
  sl26StatusEl.style.cssText='position:fixed;left:max(8px,env(safe-area-inset-left));'
   +'top:96px;z-index:6;pointer-events:none;background:rgba(10,14,10,.45);'
   +'border:1px solid rgba(255,210,120,.3);border-radius:8px;padding:1px 6px;'
   +'font-size:13px;line-height:1.5;opacity:.92';
  document.body.appendChild(sl26StatusEl);
 }
 sl26StatusEl.style.display=document.body.classList.contains('playing')?'':'none';
 sl26StatusEl.innerHTML=icons.join(' ');
}
/* effekter: tung/utmattad/panik på gång+slag+ork, efter överlevnadsbasen */
try{const _ss26=slSurvivalState;slSurvivalState=function(){
 const warn=_ss26.apply(this,arguments);
 const st=sl26Status();
 if(st.heavy){
  const over=st.weight/st.cap;
  window.SLmoveMul*=over>1.3?.55:.72;
  window.SLstamMul*=.5;
  warn.push('🎒 Tung väska '+st.weight+'/'+st.cap+' kg · långsam');
 }
 if(st.exhausted){window.SLweakMul*=.8;window.SLmoveMul*=.85}
 if(st.panic)window.SLweakMul*=.85;
 return warn};window.SLsurvival=slSurvivalState}catch(e){}
/* panik: aim skakar lite */
let sl26AimJit=0;
setInterval(()=>{
 try{
  const amp63=window.SL63swayAmp?window.SL63swayAmp()
   :(sl26Status().panic?.035:0);
  if(window.SLAim&&window.SLAim.on&&amp63>0){
   const j=(Math.sin(Date.now()/140)+.5*Math.sin(Date.now()/71+1.7))/1.5*amp63;
   window.SLAim.ang+=j-sl26AimJit;sl26AimJit=j;
  }else if(sl26AimJit&&window.SLAim){window.SLAim.ang-=sl26AimJit;sl26AimJit=0}
 }catch(e){}
},50);
/* --- använda nya items + kunskapsvinster på gamla --- */
try{const _ui26=slUseItem;slUseItem=function(k){
 try{
  const cnt=()=>SL2[SLITEM_COUNTER[k]]||0;
  if(k==='cooked'||k==='berry'||k==='mushroom'||k==='fish'
   ||k==='rawFood'||k==='safeWater'||k==='rawWater'||k==='backpack'){
   if(cnt()<=0){msg('Ingen '+SLITEMS[k].n.toLowerCase()+' i väskan.');return false}
   if(k==='cooked'){SL2.cooked--;SL2.hunger=Math.min(100,SL2.hunger+58);
    P.hp=Math.min(120,P.hp+10);
    msg('🍲 Lagad mat — hunger '+Math.round(SL2.hunger)+'% · +10 liv. Lagat ger mer än rått.')}
   else if(k==='berry'){SL2.berry--;SL2.hunger=Math.min(100,SL2.hunger+16);
    msg('🫐 Bär — hunger '+Math.round(SL2.hunger)+'% · bär kvar '+SL2.berry)}
   else if(k==='mushroom'){SL2.mushroom--;
    const knows=(SL2.skills.mat||0)>=3;
    if(!knows&&Math.random()<.4){
     P.hp=Math.max(1,P.hp-6);
     msg('🍄 Fel svamp! Magen protesterar, -6 liv. Matlagningskunskap 3+ känner igen dem.');
    }else{SL2.hunger=Math.min(100,SL2.hunger+22);
     msg('🍄 Svamp — hunger '+Math.round(SL2.hunger)+'%'
      +(knows?' · du känner igen ätbara svampar.':''))}}
   else if(k==='fish'||k==='rawFood'){SL2[k]--;
    SL2.hunger=Math.min(100,SL2.hunger+24);
    let extra='';
    if(Math.random()<.3){P.hp=Math.max(1,P.hp-4);
     extra=' Rått var riskabelt — magen protesterar, -4 liv. Laga vid eld nästa gång.'}
    msg((k==='fish'?'🐟 Rå fisk':'🥩 Rå mat')+' — hunger '
     +Math.round(SL2.hunger)+'%'+extra)}
   else if(k==='safeWater'){SL2.safeWater--;
    SL2.thirst=Math.min(100,SL2.thirst+48);
    msg('💧 Kokt vatten — törst '+Math.round(SL2.thirst)
     +'%, ingen infektionsrisk.')}
   else if(k==='rawWater'){SL2.rawWater--;
    SL2.thirst=Math.min(100,SL2.thirst+42);
    let extra='';
    if(Math.random()<.18){P.hp=Math.max(1,P.hp-4);
     extra=' Okokt — magen protesterar, -4 liv. Koka vid eld för säkert vatten.'}
    msg('🧴 Okokt vatten — törst '+Math.round(SL2.thirst)+'%'+extra)}
   else if(k==='backpack'){SL2.backpackOn=SL2.backpackOn===0?1:0;
    msg(SL2.backpackOn===0?'🎒 Ryggsäcken av — bärvikt '+sl26Cap()+' kg.'
     :'🎒 Ryggsäck på — bärvikt '+sl26Cap()+' kg.')}
   slItemSync();dirty=1;try{save()}catch(e){}saveSL();drawHUD();
   if(typeof pnlK!=='undefined'&&pnlK==='inv')renderPnl();
   return true;
  }
  const before={bandage:SL2.bandage||0,med:SL2.med||0,book:SL2.book||0,
   fuel:SL2.fuelCan||0};
  const r=_ui26.apply(this,arguments);
  if(r){
   if(k==='bandage'&&(SL2.bandage||0)<before.bandage)sl26Gain('sjuk',.4);
   if(k==='med'&&(SL2.med||0)<before.med)sl26Gain('sjuk',.3);
   if(k==='fuel'&&(SL2.fuelCan||0)<before.fuel)sl26Gain('mek',.3);
   if(k==='book'&&(SL2.book||0)<before.book)
    for(const s in SL26_SK)sl26Gain(s,.15);
  }
  return r;
 }catch(e){return _ui26.apply(this,arguments)}
};window.SLUseItem=slUseItem}catch(e){}
/* crafta pilar = snickeri */
try{const _ca26=slCraftArrows;slCraftArrows=function(){
 const r=_ca26.apply(this,arguments);
 if(r)sl26Gain('snick',.3);
 return r};window.SLcraftArrows=slCraftArrows}catch(e){}
/* barrikad/generator = snickeri/mekanik (diff-vakt) */
let sl26Prev={barr:SL2.barr||0,gen:SL2.gen||0};
setInterval(()=>{
 try{
  if((SL2.barr||0)>sl26Prev.barr)sl26Gain('snick',.4);
  if(SL2.gen&&!sl26Prev.gen)sl26Gain('mek',.4);
  sl26Prev={barr:SL2.barr||0,gen:SL2.gen||0};
 }catch(e){}
},800);
/* --- interact: eld, koka, laga, fiske, bär/svamp, regntunna --- */
try{const _fa26=findAct;findAct=function(){
 try{
  if(hero&&P.dead<=0&&Z){
   /* eldplatsen i basen */
   if(sl26NearFire()){
    if(!sl26FireLit())
     return{k:'sl',l:'🔥 Tänd eld i basen (2 pinnar / 1 material)',
      f:()=>sl26LightFire()};
    if((SL2.rawWater||0)>0)
     return{k:'sl',l:'💧 Koka vatten vid elden (säkert vatten)',
      f:()=>sl26Boil()};
    if((SL2.fish||0)>0||(SL2.rawFood||0)>0)
     return{k:'sl',l:'🍲 Laga mat vid elden',f:()=>sl26Cook()};
    const mins=Math.max(1,Math.round((SL2.fire.until-Date.now())/60e3));
    return{k:'sl',l:'🔥 Eldplats · brinner ~'+mins+' min · lägg på pinnar',
     f:()=>sl26LightFire()};
   }
   if(slOutdoor()&&!(typeof slInJeep!=='undefined'&&slInJeep>=0)){
    /* regntunna vid husdörr */
    for(let i=0;i<HOUSES.length;i++){if(slHouseZone(i)!==Z.z)continue;
     const bp=sl26BarrelPos(i),amt=SL2.barrels[i]||0;
     if(amt>=1&&Math.hypot(bp.x-P.x,bp.y-P.y)<80)
      return{k:'sl',l:'🛢️ Regntunna · '+Math.floor(amt)
       +' liter — fyll flaskan (okokt)',f:()=>{
        SL2.barrels[i]=Math.max(0,amt-1);SL2.rawWater++;
        msg('🛢️ Du fyller flaskan ur regntunnan (okokt vatten ×'
         +SL2.rawWater+'). Koka vid eld för säkert vatten.');
        slItemSync();saveSL();drawHUD()}};
    }
    /* bär/svamp i skogen */
    for(const s of sl26ForageSpots()){
     if(Math.hypot(s.x-P.x,s.y-P.y)<72
      &&(!SL2.lootTaken[s.id]||Date.now()-SL2.lootTaken[s.id]>900e3))
      return{k:'sl',l:s.k==='berry'?'🫐 Plocka bär vid busken'
        :'🍄 Plocka svamp vid trädet',f:()=>{
        SL2.lootTaken[s.id]=Date.now();
        if(s.k==='berry'){SL2.berry+=2;
         msg('🫐 Bär ×2 ('+SL2.berry+') — ätbara direkt ur väskan.')}
        else{SL2.mushroom+=2;
         msg('🍄 Svamp ×2 ('+SL2.mushroom+') — vissa är farliga om matlagningen är låg.')}
        try{snd('coin')}catch(e){}
        slItemSync();saveSL();drawHUD()}};
    }
    /* älven: törstig = drick/fyll, annars fiska */
    if(slNearRiver()){
     if(SL2.thirst<50)
      return{k:'sl',l:'Drick ur älven · fyll flaskan (okokt)',f:()=>{
       SL2.thirst=Math.min(100,SL2.thirst+55);SL2.rawWater++;
       let extra='';
       if(Math.random()<.18){P.hp=Math.max(1,P.hp-4);
        extra=' Magen protesterar — orenat vatten, -4 liv.'}
       msg('Du dricker ur älven och fyller flaskan med okokt vatten ×'
        +SL2.rawWater+'. Törst '+Math.round(SL2.thirst)
        +'%. Koka vid eld i basen för säkert vatten.'+extra);
       slItemSync();saveSL();drawHUD()}};
     return{k:'sl',l:(SL2.stick||0)>=1
      ?'🎣 Fiska i älven (pinne/snöre)':'🎣 Fiska för hand (långsamt)',
      f:()=>sl26Fish()};
    }
   }
  }
 }catch(e){}
 return _fa26.apply(this,arguments)}}catch(e){}
/* el/vatten av: kranvatten i hus slutar (bas med generator undantagen) */
try{const _lp26=slLootPickup;slLootPickup=function(l){
 try{
  if(l&&l.k==='water'&&SL2.utilOff&&String(l.z).startsWith('lindhus:')){
   const hi=+String(l.z).slice(8);
   if(!(hi===SL2.baseHouse&&SL2.gen)){
    msg('💧 Kranen är död — el och vatten är avstängt i husen. '
     +'Älvvatten/regntunna + koka vid eld, eller generator i basen.');
    return false;
   }
  }
 }catch(e){}
 return _lp26.apply(this,arguments)}}catch(e){}
/* --- väska: kunskaper + vikt + recept (touch + kontroll) --- */
try{const _rp26=renderPnl;renderPnl=function(){
 const r=_rp26.apply(this,arguments);
 try{
  if(typeof pnlK==='undefined'||pnlK!=='inv'||typeof hero==='undefined'
   ||!hero)return r;
  if(pnlB.querySelector('#sl26Bag'))return r;
  const st=sl26Status();
  const box=document.createElement('div');box.id='sl26Bag';
  box.style.cssText='margin:6px 0;padding:8px 10px;border:1px solid '
   +'rgba(140,220,160,.45);border-radius:12px;background:rgba(10,20,12,.6);flex:none';
  const sk=Object.keys(SL26_SK).map(k=>SL26_SK[k]+' '
   +Math.min(10,Math.floor(SL2.skills[k]||0))+'/10').join(' · ');
  const h=document.createElement('h3');h.textContent='Kunskaper & bärvikt';
  h.style.cssText='margin:0 0 4px';box.append(h);
  const tx=document.createElement('div');
  tx.innerHTML='<small>'+sk+'<br>🎒 Vikt '+st.weight+'/'+st.cap+' kg'
   +(st.heavy?' · <b style="color:#ff8a7a">TUNG — långsam, orken dräneras</b>':'')
   +(SL2.backpack>0?' · ryggsäck':' · ingen ryggsäck (loota en för mer plats)')
   +'<br>Recept vid eld i basen: okokt vatten → kokt vatten · '
   +'rå mat/fisk → lagad mat</small>';
  box.append(tx);
  const row=document.createElement('div');
  row.style.cssText='display:flex;gap:8px;margin-top:6px;flex-wrap:wrap';
  const mk=(label,fn)=>{
   const b=document.createElement('button');b.type='button';
   b.textContent=label;b.dataset.sl26='1';
   b.style.cssText='min-height:46px;padding:0 14px;border:0;border-radius:10px;'
    +'font-weight:800;font-size:14px;cursor:pointer;'
    +'background:linear-gradient(#e8b34a,#b97f22);color:#241505';
   b.onclick=e=>{e.stopPropagation();fn()};
   row.append(b)};
  mk('💧 Koka vatten',sl26Boil);
  mk('🍲 Laga mat',sl26Cook);
  box.append(row);
  const craft=pnlB.querySelector('#slCraftBag');
  if(craft)craft.after(box);else pnlB.append(box);
 }catch(e){}
 return r}}catch(e){}
try{const _bb26=slBagButtons;slBagButtons=function(){
 const base=_bb26.apply(this,arguments);
 const extra=[...document.querySelectorAll('#sl26Bag button')]
  .filter(b=>b.offsetParent);
 return[...new Set([...base,...extra])]}}catch(e){}
/* --- rita eld, bärbuskar, svamp, regntunnor, regn i världen --- */
try{const _dmi26=drawMobIcons;drawMobIcons=function(){
 const r=_dmi26.apply(this,arguments);
 try{
  if(typeof g==='undefined'||!Z)return r;
  const now=Date.now();
  if(inHouse()>=0&&SL2.baseHouse===inHouse()){
   const fx=SL26_FIRE.x*T,fy=SL26_FIRE.y*T;
   g.save();
   /* eldplats: stenar + stockar alltid synliga */
   g.fillStyle='#4a4238';
   for(let i=0;i<7;i++){const a=i/7*Math.PI*2;
    g.beginPath();g.arc(fx+Math.cos(a)*26,fy+Math.sin(a)*13,7,0,7);g.fill()}
   g.strokeStyle='#5a3a22';g.lineWidth=7;g.lineCap='round';
   g.beginPath();g.moveTo(fx-18,fy+6);g.lineTo(fx+16,fy-4);g.stroke();
   g.beginPath();g.moveTo(fx-16,fy-5);g.lineTo(fx+18,fy+7);g.stroke();
   if(sl26FireLit()){
    const fl=1+Math.sin(now/110)*.18+Math.sin(now/47)*.08;
    const glow=g.createRadialGradient(fx,fy-14,4,fx,fy-14,150);
    glow.addColorStop(0,'rgba(255,170,60,.5)');
    glow.addColorStop(1,'rgba(255,120,30,0)');
    g.fillStyle=glow;g.beginPath();g.arc(fx,fy-14,150,0,7);g.fill();
    for(const[s,c]of[[1,'#ff7a26'],[.68,'#ffb03a'],[.4,'#ffe08a']]){
     g.beginPath();
     g.moveTo(fx-15*s,fy+2);
     g.quadraticCurveTo(fx-12*s,fy-26*s*fl,fx,fy-46*s*fl);
     g.quadraticCurveTo(fx+12*s,fy-26*s*fl,fx+15*s,fy+2);
     g.quadraticCurveTo(fx,fy+9*s,fx-15*s,fy+2);
     g.fillStyle=c;g.fill();
    }
    g.fillStyle='rgba(255,210,120,.9)';
    for(let i=0;i<5;i++){const ph=(now/700+i*.37)%1;
     g.beginPath();g.arc(fx+Math.sin(i*7+now/300)*12,
      fy-20-ph*46,2.2*(1-ph)+.6,0,7);g.fill()}
   }
   g.restore();
  }
  if(slOutdoor()){
   g.save();
   for(const s of sl26ForageSpots()){
    if(Math.hypot(s.x-P.x,s.y-P.y)>900)continue;
    const ready=!SL2.lootTaken[s.id]
     ||now-SL2.lootTaken[s.id]>900e3;
    if(!ready)continue;
    if(s.k==='berry'){
     g.fillStyle='#2e5a2a';g.beginPath();
     g.ellipse(s.x,s.y,26,17,0,0,7);g.fill();
     g.fillStyle='#4a5ac9';
     for(let i=0;i<9;i++){g.beginPath();
      g.arc(s.x-16+(i%3)*15,s.y-8+Math.floor(i/3)*9,3.6,0,7);g.fill()}
    }else{
     for(const[dx,dy]of[[-10,4],[4,-3],[13,7]]){
      g.fillStyle='#efe3c4';g.fillRect(s.x+dx-2.4,s.y+dy,4.8,8);
      g.beginPath();g.arc(s.x+dx,s.y+dy+1,8,Math.PI,0);g.closePath();
      g.fillStyle='#b83a2e';g.fill();
      g.fillStyle='#efe3c4';g.beginPath();
      g.arc(s.x+dx-2,s.y+dy-3,1.7,0,7);g.fill()}
    }
   }
   /* regntunnor vid husdörrar */
   for(let i=0;i<HOUSES.length;i++){
    const bp=sl26BarrelPos(i);
    if(Math.hypot(bp.x-P.x,bp.y-P.y)>900)continue;
    const amt=SL2.barrels[i]||0;
    g.fillStyle='#4a5a62';g.beginPath();
    g.roundRect(bp.x-13,bp.y-20,26,32,4);g.fill();
    g.strokeStyle='#2a343a';g.lineWidth=2;g.stroke();
    if(amt>0){g.fillStyle='rgba(110,190,235,.85)';g.beginPath();
     g.ellipse(bp.x,bp.y-19,11,4,0,0,7);g.fill()}
    g.fillStyle='rgba(255,233,196,.85)';g.font='700 10px system-ui';
    g.textAlign='center';
    g.fillText('regntunna'+(amt>=1?' '+Math.floor(amt)+'l':''),bp.x,bp.y+24);
   }
   if(sl26Raining()&&typeof camX!=='undefined'){
    g.strokeStyle='rgba(170,200,230,.45)';g.lineWidth=1.4;
    g.beginPath();
    for(let i=0;i<70;i++){
     const x=camX+((i*173+now/6)%(typeof W!=='undefined'?W:900));
     const y=camY+((i*251+now/2.4)%(typeof H!=='undefined'?H:500));
     g.moveTo(x,y);g.lineTo(x-4,y+13);
    }
    g.stroke();
   }
   g.restore();
  }
 }catch(e){}
 return r}}catch(e){}
/* --- vapen går sönder tydligt + knuff skapar avstånd --- */
SLWEAPONS.hander.knock=190;SLWEAPONS.hander.dmg=.38;
SLWEAPONS.hander.d='knuffar zombies bakåt med stagger, skapar avstånd';
try{const _sw26=slWear;slWear=function(w){
 const wasK=SL2.weapon.k;
 _sw26.apply(this,arguments);
 if(wasK!=='hander'&&SL2.weapon.k==='hander'){
  msg('💥 '+(w&&w.n||'Vapnet')+' gick sönder mitt i striden! '
   +'Tomma händer nu — attackknappen knuffar zombien bakåt.');
  try{pop(P.x,P.y-84,'💥 VAPNET GICK SÖNDER','#ff8a5a')}catch(e){}
  try{snd('thunder')}catch(e){}
  try{if(typeof addShake==='function')addShake(5,P.x,P.y)}catch(e){}
  drawHUD();try{slAtkBtnSync()}catch(e){}
 }
}}catch(e){}
/* --- död: kunskaper nollas (level kvar utan styrka), nya items i kroppen --- */
try{const _die26=die;die=function(pvp){
 /* v80: nya items ligger redan i kroppen med 25%-förlusten avdragen
    (die-wrappern överst) — återställ INTE fulla antal här, och skriv
    inte över dödsmeddelandet med förlustlistan. Bara kunskaper nollas. */
 const r=_die26.apply(this,arguments);
 try{
  for(const k of['rawWater','safeWater','rawFood','cooked','berry',
   'mushroom','fish','backpack'])SL2[k]=0;
  SL2.skills={sjuk:0,snick:0,mat:0,mek:0};
  SL2.craftSkill=0;
  saveSL();
 }catch(e){}
 return r}}catch(e){}
/* kroppens nya items går att plocka tillbaka (bag-items bär antalen) */
/* --- tick: speltid, regn fyller tunnor, eld slocknar/lockar, lugn zon --- */
let sl26Tick=0,sl26FireMsg=0;
setInterval(()=>{
 try{
  sl26StatusHud();
  if(typeof hero==='undefined'||!hero||!P||P.dead>0
   ||!document.body.classList.contains('playing'))return;
  sl26Tick++;
  SL2.playSec=(SL2.playSec||0)+1;
  sl26UtilTick();
  if(sl26Raining()){
   for(let i=0;i<HOUSES.length;i++)
    SL2.barrels[i]=Math.min(8,(SL2.barrels[i]||0)+.02);
  }
  if(SL2.fire&&!sl26FireLit()){
   SL2.fire=null;
   msg('🔥 Elden i basen har slocknat. Tänd den igen med pinnar/material.');
   saveSL();drawHUD();
  }
  if(sl26FireLit()){
   /* värme/lugn: orken återhämtar sig fortare vid elden */
   if(sl26NearFire())SL2.stam=Math.min(100,(SL2.stam??100)+2.5);
   /* ljus/ljud lockar lite zombies */
   if(sl26Tick%25===0&&Math.random()<.4){
    if(inHouse()>=0&&SL2.baseHouse===inHouse()
     &&typeof slBreach!=='undefined'&&!slBreach.active
     &&typeof slBreachStart==='function'){
     msg('🔥 Eldens ljus syns utifrån — något rör sig vid huset…');
     slBreachStart(inHouse(),1);
    }else if(typeof mobs!=='undefined'){
     for(const m of mobs)if(!m.dead&&m.t<=1
      &&Math.hypot(m.x-P.x,m.y-P.y)<520){m.aggro=1;m.hx=P.x;m.hy=P.y}
    }
   }
  }
  /* tung väska dränerar ork vid gång */
  if(sl26Heavy()&&sl26Tick%2===0)
   SL2.stam=Math.max(0,(SL2.stam??100)-.6);
  if(sl26Tick%10===0)saveSL();
 }catch(e){}
},1000);
window.SL26={lightFire:sl26LightFire,boil:sl26Boil,cook:sl26Cook,
 fish:sl26Fish,status:sl26Status,weight:sl26Weight,cap:sl26Cap,
 fireLit:sl26FireLit,nearFire:sl26NearFire,gain:sl26Gain,
 raining:sl26Raining,setRain:v=>{sl26RainOverride=v;return sl26Raining()},
 forage:sl26ForageSpots,barrelPos:sl26BarrelPos,utilDays:SL26_UTIL_DAYS,
 state:()=>({skills:{...SL2.skills},fire:SL2.fire,fireLit:sl26FireLit(),
  weight:sl26Weight(),cap:sl26Cap(),utilOff:SL2.utilOff,
  playSec:SL2.playSec,raining:sl26Raining(),
  barrels:{...SL2.barrels},status:sl26Status()})};
/* ===== v27 STEG 3/4: basbygge + Zomboid visuellt (Robin godkände
   förslag 1-4 2026-12-26 22:17 + Zomboid 22:32/22:34).
   Barrikader per fönster/dörr (plankor syns inne+ute, zombies slår
   sönder en och en, reparera), gardiner/lakan (zombies ser inte in,
   blockerar ljus), spikfällor, verkstäder i basen (vapen + sjukvård),
   generator drar bensin (ljus natt lockar, gardiner dämpar), dämpad
   Zomboid-palett, blodfläckar som stannar, tomma hyllor efter loot,
   dagsljus genom fönster som rör sig med dygnet. Delat för laget via
   v25:s basdokument (b27-fältet) — inga nya Firebase-regler, Spark. ===== */
SL2.sheet=SL2.sheet||0;
SL2.houses27=SL2.houses27||{}; /* husindex -> {barr,curt,traps,genFuel,blood} */
SL2.blood27=Array.isArray(SL2.blood27)?SL2.blood27:[];
Object.assign(SLITEMS,{sheet:{n:'Lakan/gardin',icon:'🪟',use:'',
 d:'Häng för ett fönster i basen — zombies ser inte in, ljus läcker inte ut. Eller riv till bandage i sjukvårdshörnan'}});
SLITEM_COUNTER.sheet='sheet';SLITEM_SLOT.sheet='ring';SLITEM_BASE.sheet='Amulett';
RESPAWN_H.sheet=48;
HOUSES.forEach((h,i)=>{
 if(i%2===0)LOOT.push({id:'sheet'+i,z:'lindhus:'+i,x:5,y:10,
  k:'sheet',n:'Ta lakan/gardin · '+h[4]});
});
/* lakan-ikon i samma kodritade stil */
try{const _dt27=slDrawThing;slDrawThing=function(q,kind){
 if(kind!=='sheet')return _dt27(q,kind);
 const OL='#140b06';q.lineJoin='round';q.lineCap='round';
 q.strokeStyle='#7a5a38';q.lineWidth=4;
 q.beginPath();q.moveTo(-20,-18);q.lineTo(20,-18);q.stroke();
 q.beginPath();
 q.moveTo(-17,-18);
 for(let i=0;i<=6;i++)q.lineTo(-17+i*5.7,-18+((i%2)?3:0));
 q.lineTo(17,16);
 for(let i=6;i>=0;i--)q.lineTo(-17+i*5.7,16+((i%2)?4:0));
 q.closePath();q.fillStyle='#cfc4ae';q.fill();
 q.strokeStyle=OL;q.lineWidth=2.2;q.stroke();
 q.strokeStyle='rgba(90,80,60,.55)';q.lineWidth=2;
 for(const x of[-10,-3,4,11]){q.beginPath();
  q.moveTo(x,-14);q.quadraticCurveTo(x+2,0,x,15);q.stroke()}
 q.fillStyle='rgba(120,30,30,.35)';
 q.beginPath();q.ellipse(7,9,5,3.4,.4,0,7);q.fill();
};window.SLdrawThing=slDrawThing}catch(e){}
/* --- husdata --- */
function sl27House(hi){
 hi=hi|0;
 let e=SL2.houses27[hi];
 if(!e)e=SL2.houses27[hi]={barr:{door:0,w0:0,w1:0,w2:0},
  curt:{w0:0,w1:0,w2:0},traps:[],genFuel:40,blood:[]};
 e.barr=Object.assign({door:0,w0:0,w1:0,w2:0},e.barr||{});
 e.curt=Object.assign({w0:0,w1:0,w2:0},e.curt||{});
 if(!Array.isArray(e.traps))e.traps=[];
 if(!Array.isArray(e.blood))e.blood=[];
 if(typeof e.genFuel!=='number'||!isFinite(e.genFuel))e.genFuel=40;
 return e;
}
const sl27WinKey=i=>'w'+i;
function sl27TotalBarr(hi){const b=sl27House(hi).barr;
 return (b.door|0)+(b.w0|0)+(b.w1|0)+(b.w2|0)}
function sl27SyncBarr(){if(SL2.baseHouse>=0)
 SL2.barr=sl27TotalBarr(SL2.baseHouse)}
function sl27Changed(hi){
 sl27SyncBarr();saveSL();drawHUD();
 if(hi===SL2.baseHouse&&typeof sl25PushBaseSoon==='function')
  sl25PushBaseSoon();
}
/* gammal barrikadräknare -> plankor på dörren (migrering, en gång) */
try{if(SL2.baseHouse>=0&&(SL2.barr|0)>0
 &&sl27TotalBarr(SL2.baseHouse)===0){
  sl27House(SL2.baseHouse).barr.door=Math.min(3,SL2.barr|0);
  sl27SyncBarr();saveSL();
 }}catch(e){}
const sl27AllCurtained=hi=>{
 const wins=slHouseWindows(hi),c=sl27House(hi).curt;
 return wins.length>0&&wins.every((w,i)=>c[sl27WinKey(i)]);
};
const sl27AnyCurtain=hi=>Object.values(sl27House(hi).curt).some(v=>v);
/* --- dygn/sol (dayPhase: natt .62-.97) --- */
let sl27SunOverride=null;
const sl27Phase=()=>sl27SunOverride!=null?sl27SunOverride
 :(typeof dayPhase==='function'?dayPhase():.3);
function sl27Sun(){
 const p=sl27Phase();
 /* solbåge: uppgång ~.97, morgon 0-.18, dag .18-.48, kväll .48-.62 */
 let t; /* 0=uppgång, .5=middag, 1=nedgång */
 if(p>=.97)t=(p-.97)/.65;else if(p<=.62)t=(p+.03)/.65;else t=-1;
 const night=t<0;
 const ang=night?0:-70+140*Math.max(0,Math.min(1,t)); /* ljusets sidled */
 let col,alpha;
 if(night){col='170,190,230';alpha=.10} /* månljus, svagt blått */
 else if(t<.18){col='255,176,102';alpha=.30} /* morgon orange */
 else if(t>.82){col='255,140,80';alpha=.32} /* kväll djuporange */
 else{col='255,236,190';alpha=.24} /* dag blekt */
 return{p,t,night,ang,col,alpha,
  label:night?'natt':t<.18?'morgon':t>.82?'kväll':'dag'};
}
const sl27Night=()=>sl27Sun().night;
/* --- ser zombien in? gardin + mörker + tystnad = ingen aggro --- */
function sl27ZombieSeesIn(hi){
 const covered=sl27AllCurtained(hi);
 const lightOn=(SL2.gen&&SL2.baseHouse===hi)
  ||(typeof sl26FireLit==='function'&&sl26FireLit()
   &&SL2.fire&&SL2.fire.house===hi);
 const noisy=(typeof slNoiseLvl!=='undefined'&&slNoiseLvl>=42);
 if(covered)return{sees:0,covered:1,lightOn:!!lightOn,
  why:'gardiner för alla fönster — ingen ser in'
   +(noisy?' (ljud kan ändå locka via ljudmätaren)':'')}
 if(lightOn&&sl27Night())return{sees:1,covered:0,lightOn:1,
  why:'ljus läcker ut genom otäckta fönster'};
 if(!covered&&!sl27Night())return{sees:1,covered:0,lightOn:!!lightOn,
  why:'otäckt fönster — rörelse syns inne'};
 return{sees:0,covered:0,lightOn:!!lightOn,
  why:'mörkt och tyst inne'};
}
/* ljusläckage utåt (generator/eld natt): gardiner dämpar kraftigt */
function sl27LightLeak(hi){
 const lightOn=(SL2.gen&&SL2.baseHouse===hi)
  ||(typeof sl26FireLit==='function'&&sl26FireLit()
   &&SL2.fire&&SL2.fire.house===hi);
 if(!lightOn)return 0;
 const base=sl27Night()?1:.35;
 return base*(sl27AllCurtained(hi)?.18:sl27AnyCurtain(hi)?.55:1);
}
/* --- bygg: barrikadplanka + gardin --- */
function sl27PayPlank(){
 if((SL2.mat||0)>=1){SL2.mat--;return '1 material'}
 if((SL2.stick||0)>=2){SL2.stick-=2;return '2 pinnar'}
 return null;
}
function sl27BuildPlank(hi,key,label){
 const e=sl27House(hi);
 if((e.barr[key]|0)>=3){msg('🪵 '+label+' är fullt barrikaderad (3 plankor).');return false}
 const paid=sl27PayPlank();
 if(!paid){msg('Barrikad kräver 1 material eller 2 pinnar per planka. '
  +'Pinnar vid träd, material i verkstad/industri/lager.');return false}
 e.barr[key]=(e.barr[key]|0)+1;
 msg('🪵 Planka spikad för '+label+' ('+e.barr[key]+'/3, kostade '
  +paid+'). Zombies måste slå sönder dem en och en.');
 try{snd('creak')}catch(err){}
 try{slNoise(46)}catch(err){}
 if(typeof sl26Gain==='function')sl26Gain('snick',.35);
 slItemSync();sl27Changed(hi);
 return true;
}
function sl27Curtain(hi,idx){
 const e=sl27House(hi),key=sl27WinKey(idx);
 if(e.curt[key]){e.curt[key]=0;SL2.sheet++;
  msg('🪟 Du tar ner lakanet/gardinen — tillbaka i väskan (×'
   +SL2.sheet+'). Nu syns det in genom fönstret igen.')}
 else{
  if((SL2.sheet||0)<1){msg('Du behöver ett lakan/en gardin. '
   +'Loota i villor (vid sängen) eller riv tyg i sjukvårdshörnan.');
   return false}
  SL2.sheet--;e.curt[key]=1;
  msg('🪟 Lakan upphängt för fönstret. Zombies ser inte in och '
   +'ljus läcker inte ut genom det här fönstret.');
 }
 try{snd('coin')}catch(err){}
 slItemSync();sl27Changed(hi);
 return true;
}
/* --- spikfälla --- */
function sl27PlaceTrap(){
 if(!Z||!slOutdoor()){msg('Spikfällan sätts utomhus — '
  +'utanför basens dörr är bäst.');return false}
 let paid=null;
 if((SL2.stick||0)>=2&&(SL2.stone||0)>=1){
  SL2.stick-=2;SL2.stone--;paid='2 pinnar + 1 sten'}
 else if((SL2.mat||0)>=1&&(SL2.stick||0)>=1){
  SL2.mat--;SL2.stick--;paid='1 material + 1 pinne'}
 if(!paid){msg('Spikfälla kräver 2 pinnar + 1 sten (eller '
  +'1 material + 1 pinne).');return false}
 const hi=SL2.baseHouse>=0?SL2.baseHouse:-1;
 const trap={x:Math.round(P.x),y:Math.round(P.y),hp:3,
  owner:(typeof uid!=='undefined'?uid:''),
  code:(typeof sl25Code!=='undefined'?sl25Code:'')||'',
  t:Date.now()};
 if(hi>=0)sl27House(hi).traps.push(trap);
 else{SL2.traps27=SL2.traps27||[];SL2.traps27.push(trap)}
 msg('🪤 Spikfälla satt ('+paid+'). Zombie som går på den skadas '
  +'och fastnar en stund. Du och laget vet var den är — '
  +'plundrare gör det inte.');
 try{snd('creak')}catch(e){}
 if(typeof sl26Gain==='function')sl26Gain('snick',.3);
 slItemSync();sl27Changed(hi);
 return true;
}
function sl27AllTraps(){
 const out=[];
 for(const hi in SL2.houses27)
  for(const tr of sl27House(+hi).traps)out.push({tr,hi:+hi});
 for(const tr of SL2.traps27||[])out.push({tr,hi:-1});
 return out;
}
let sl27TrapCd=0,sl27StuckUntil=0;
setInterval(()=>{
 try{
  if(typeof hero==='undefined'||!hero||!P||P.dead>0||!Z
   ||!slOutdoor()
   ||!document.body.classList.contains('playing'))return;
  const now=Date.now();
  for(const {tr,hi} of sl27AllTraps()){
   if(tr.hp<=0)continue;
   /* zombie på fällan: skada + fastnar, fällan slits */
   if(typeof mobs!=='undefined')for(const m of mobs){
    if(!m||m.dead||m.t>1||m.slTrapT&&now<m.slTrapT)continue;
    if(Math.hypot(m.x-tr.x,m.y-tr.y)<34){
     m.slTrapT=now+2600;m.slStunUntil=now+2400;
     tr.hp--;
     try{pop(m.x,m.y-54,'🪤 SPIKFÄLLA','#ff8a5a')}catch(e){}
     try{snd('creak')}catch(e){}
     msg('🪤 En zombie gick i spikfällan — skadad och fast en stund!'
      +(tr.hp>0?' Fällan håller '+tr.hp+' gång(er) till.'
       :' Fällan är förbrukad.'));
     try{hitMob(m,26)}catch(e){}
     if(hi>=0)sl27Changed(hi);else saveSL();
     break;
    }
   }
   /* spelare: egen/lagets fälla = varning, andras = fastna+skada */
   const mine=!tr.owner||(typeof uid!=='undefined'&&tr.owner===uid)
    ||(tr.code&&typeof sl25Code!=='undefined'&&tr.code===sl25Code);
   if(Math.hypot(P.x-tr.x,P.y-tr.y)<30&&now>sl27TrapCd){
    if(mine){
     sl27TrapCd=now+6000;
     msg('🪤 Din spikfälla här — du kliver försiktigt runt den.');
    }else{
     sl27TrapCd=now+4000;sl27StuckUntil=now+2200;tr.hp--;
     msg('🪤 SPIKFÄLLA! Du fastnar och skadas — någon har '
      +'försvarat sin bas.');
     try{pop(P.x,P.y-70,'🪤 FAST I FÄLLA','#ff5a4d')}catch(e){}
     try{hurtP(9,true)}catch(e){}
     if(hi>=0)sl27Changed(hi);else saveSL();
    }
   }
  }
  /* fast i fälla = långsam; stunnade zombies står stilla */
  if(now<sl27StuckUntil)window.SLmoveMul=
   Math.min(window.SLmoveMul||1,.12);
  if(typeof mobs!=='undefined')for(const m of mobs){
   if(m&&m.slStunUntil&&now<m.slStunUntil){m.aggro=m.aggro;
    m.x=m.slTrapX==null?m.x:m.slTrapX;
    m.y=m.slTrapY==null?m.y:m.slTrapY}
   else if(m){m.slTrapX=m.x;m.slTrapY=m.y}
  }
 }catch(e){}
},220);
/* --- verkstäder + generator (paneler via loot-rutan: touch+kontroll) --- */
const SL27_WEP={x:14,y:10},SL27_MED={x:5,y:6},SL27_GEN={x:14,y:6};
const sl27InBase=()=>inHouse()>=0&&SL2.baseHouse===inHouse();
function sl27CraftWeapon(k){
 if(k==='bage')return slCraftBow(true); /* v50 */
 const cost={kniv:'1 pinne + 1 sten',kofot:'2 material',
  tra:'3 pinnar'}[k];
 const pay=()=>{
  if(k==='kniv'&&(SL2.stick||0)>=1&&(SL2.stone||0)>=1){
   SL2.stick--;SL2.stone--;return true}
  if(k==='kofot'&&(SL2.mat||0)>=2){SL2.mat-=2;return true}
  if(k==='tra'&&(SL2.stick||0)>=3){SL2.stick-=3;return true}
  return false};
 if(!pay()){msg('Vapenverkstaden: '+SLWEAPONS[k].n+' kräver '+cost+'.');
  return false}
 const it=slWepItem(k,100);
 if(!it||hero.bag.length>=(typeof BAG!=='undefined'?BAG:24)){
  msg('Väskan är full — vapnet blev inte klart.');return false}
 hero.bag.push(it);SL2.weapons.push({id:it.id,k:it.slW,dur:100});
 msg('🔨 '+SLWEAPONS[k].n+' craftad i vapenverkstaden ('+cost
  +') — equipa den i väskan.');
 try{snd('coin')}catch(e){}
 if(typeof sl26Gain==='function')sl26Gain('snick',.4);
 dirty=1;slItemSync();saveSL();drawHUD();
 return true;
}
function sl27RepairWeapon(){
 const k=SL2.weapon&&SL2.weapon.k;
 if(!k||k==='hander'){msg('Inget vapen equipat att reparera.');return false}
 if(SL2.weapon.dur>=100){msg(SLWEAPONS[k].n+' är redan i fullt skick.');return false}
 if((SL2.mat||0)<1&&(SL2.stick||0)<2){
  msg('Reparation kräver 1 material eller 2 pinnar.');return false}
 if((SL2.mat||0)>=1)SL2.mat--;else SL2.stick-=2;
 SL2.weapon.dur=Math.min(100,SL2.weapon.dur+45);
 try{const it=hero.eq&&hero.eq.vapen;
  if(it&&it.slW){it.dur=SL2.weapon.dur;
   const rec=SL2.weapons.find(x=>x.id===it.id);
   if(rec)rec.dur=it.dur}}catch(e){}
 msg('🔨 '+SLWEAPONS[k].n+' reparerad — skick '
  +Math.round(SL2.weapon.dur)+'%.');
 try{snd('coin')}catch(e){}
 if(typeof sl26Gain==='function')sl26Gain('snick',.35);
 dirty=1;slItemSync();saveSL();drawHUD();
 try{slAtkBtnSync()}catch(e){}
 return true;
}
function sl27CraftArrows4(stone){
 if((SL2.stick||0)<1||(stone&&(SL2.stone||0)<1)){
  msg(stone?'Stenpilar i verkstaden kräver 1 pinne + 1 sten.'
   :'Träpilar i verkstaden kräver 1 pinne.');return false}
 SL2.stick--;if(stone)SL2.stone--;
 if(stone)SL2.arrows=(SL2.arrows||0)+4;else SL2.arrowsWood=(SL2.arrowsWood||0)+4;
 msg('🏹 4 '+(stone?'stenpilar (100% skada)':'träpilar (55% skada)')
  +' craftade i vapenverkstaden. Trä '+(SL2.arrowsWood||0)+' · sten '+(SL2.arrows||0)+'.');
 try{snd('coin')}catch(e){}
 if(typeof sl26Gain==='function')sl26Gain('snick',.3);
 slItemSync();saveSL();drawHUD();
 return true;
}
function sl27CraftBandage(){
 if((SL2.sheet||0)>=1){SL2.sheet--;SL2.bandage=(SL2.bandage||0)+2;
  msg('🩹 Lakan rivet till 2 bandage i sjukvårdshörnan. '
   +'Bandage: '+SL2.bandage+'.')}
 else if((SL2.mat||0)>=1){SL2.mat--;SL2.bandage=(SL2.bandage||0)+1;
  msg('🩹 Bandage gjort av material. Bandage: '+SL2.bandage+'.')}
 else{msg('Bandage kräver 1 lakan (=2 bandage) eller 1 material. '
  +'Lakan lootas i villor.');return false}
 try{snd('coin')}catch(e){}
 if(typeof sl26Gain==='function')sl26Gain('sjuk',.4);
 slItemSync();saveSL();drawHUD();
 return true;
}
function sl27CraftMed(){
 const sjuk=(SL2.skills&&SL2.skills.sjuk)||0;
 if(sjuk<4){msg('Medicin är ett sällsynt recept — kräver '
  +'sjukvårdskunskap 4/10 (du har '+Math.floor(sjuk)
  +'). Bandagera och vårda för att lära dig.');return false}
 if((SL2.mushroom||0)<2||(SL2.berry||0)<1){
  msg('Medicinrecept: 2 svamp + 1 bär (sällsynt — apoteket/'
   +'sjukhuset är fortfarande säkrare).');return false}
 SL2.mushroom-=2;SL2.berry--;SL2.med=(SL2.med||0)+1;
 msg('💊 Medicin tillverkad i sjukvårdshörnan (2 svamp + 1 bär). '
  +'Medicinburkar: '+SL2.med+'.');
 try{snd('coin')}catch(e){}
 if(typeof sl26Gain==='function')sl26Gain('sjuk',.5);
 slItemSync();saveSL();drawHUD();
 return true;
}
function sl27GenToggle(){
 const hi=SL2.baseHouse;if(hi<0)return false;
 const e=sl27House(hi);
 if(SL2.gen){SL2.gen=0;
  msg('⚡ Generatorn avstängd. Mörkt och tyst — zombies lockas '
   +'inte av ljus/ljud, men kran/eldstad saknar el.');
 }else{
  const zomb=(typeof mobs!=='undefined')
   ?mobs.some(m=>!m.dead&&m.t===1&&typeof sl44At==='function'&&sl44At(m.x,m.y)===hi):false; /* v44 bara zombies inne i basen */
  if(SL2.baseLocked&&zomb){
   msg('Rensa huset på zombies först — sedan generatorn.');return false}
  if(e.genFuel<=0){msg('⚡ Generatorn är tom på bensin — fyll '
   +'från en bensindunk först.');return false}
  SL2.gen=1;SL2.baseLocked=0;
  msg('⚡ Generatorn går (bensin '+Math.round(e.genFuel)
   +'%). Ljus i basen, el till kran och eldstad — men ljus och '
   +'ljud kan locka zombies på natten. Gardiner dämpar.');
  if(typeof sl26Gain==='function')sl26Gain('mek',.3);
 }
 try{snd('coin')}catch(err){}
 sl27Changed(hi);
 return true;
}
function sl27GenFill(){
 const hi=SL2.baseHouse;if(hi<0)return false;
 const e=sl27House(hi);
 if((SL2.fuelCan||0)<1){msg('Ingen bensindunk i väskan — loota '
  +'mack/verkstad/industri.');return false}
 if(e.genFuel>=100){msg('Generatorn är redan fulltankad.');return false}
 SL2.fuelCan--;e.genFuel=Math.min(100,e.genFuel+45);
 msg('⛽ Generatorn fylld från dunk — bensin '
  +Math.round(e.genFuel)+'% · dunkar kvar '+SL2.fuelCan+'.');
 try{snd('coin')}catch(err){}
 if(typeof sl26Gain==='function')sl26Gain('mek',.3);
 slItemSync();sl27Changed(hi);
 return true;
}
/* el till eldstaden: koka/laga med generator i stället för eld */
function sl27ElCook(boil){
 if(!SL2.gen){msg('Eldstaden saknar el — starta generatorn '
  +'(eller tänd eld).');return false}
 if(boil){
  if((SL2.rawWater||0)<1){msg('Inget okokt vatten att koka.');return false}
  SL2.rawWater--;SL2.safeWater=(SL2.safeWater||0)+1;
  msg('💧 Vatten kokt på eldstaden med generator-el — säkert '
   +'vatten ×'+SL2.safeWater+'.');
 }else{
  const src=(SL2.fish||0)>0?'fish':(SL2.rawFood||0)>0?'rawFood':null;
  if(!src){msg('Ingen rå mat/fisk att laga på eldstaden.');return false}
  SL2[src]--;SL2.cooked=(SL2.cooked||0)+1;
  msg('🍲 Mat lagad på eldstaden med generator-el — lagad mat ×'
   +SL2.cooked+'.');
 }
 try{snd('coin')}catch(e){}
 if(typeof sl26Gain==='function')sl26Gain('mat',.3);
 slItemSync();saveSL();drawHUD();
 return true;
}
/* panelrader (samma loot-ruta = touch + handkontroll + tangentbord) */
try{const _rows27=slLootRows;slLootRows=function(){
 const ctx=typeof slLootCtx!=='undefined'?slLootCtx:null;
 if(ctx&&ctx.kind==='build27'){
  const hi=ctx.house,key=ctx.key,e=sl27House(hi);
  const rows=[];
  const planks=e.barr[key]|0;
  rows.push({kind:'mat',
   n:(planks?'🔨 Reparera/bygg barrikadplanka':'🪵 Bygg barrikadplanka')
    +' · '+ctx.label,
   sub:'Plankor '+planks+'/3 · kostar 1 material eller 2 pinnar · '
    +'har: material '+(SL2.mat||0)+' · pinnar '+(SL2.stick||0),
   take:()=>sl27BuildPlank(hi,key,ctx.label)});
  if(ctx.winIdx!=null){
   const cur=e.curt[sl27WinKey(ctx.winIdx)];
   rows.push({kind:'sheet',
    n:cur?'🪟 Ta ner lakan/gardin':'🪟 Häng lakan/gardin för fönstret',
    sub:cur?'Nu täckt: zombies ser inte in, ljus läcker inte ut'
     :'Lakan i väskan ×'+(SL2.sheet||0)
      +' · täckt fönster = ingen aggro genom det, inget ljusläckage',
    take:()=>sl27Curtain(hi,ctx.winIdx)});
  }
  if(key==='door'&&ctx.inside)
   rows.push({kind:'mat',n:'🚪 Gå ut genom dörren',
    sub:'Barrikaden sitter kvar när du går',
    take:()=>{const h=HOUSES[hi];slLootClose();
     travel('lindbyn',{x:(h[0]+Math.floor(h[2]/2)+.5)*T,
      y:(h[1]+h[3])*T+46});return true}});
  if(key==='door'&&!ctx.inside)
   rows.push({kind:'stick',n:'🪤 Sätt spikfälla här utanför dörren',
    sub:'2 pinnar + 1 sten (eller 1 material + 1 pinne) · '
     +'zombie skadas + fastnar · plundrare kan fastna',
    take:()=>sl27PlaceTrap()});
  return rows;
 }
 if(ctx&&ctx.kind==='wep27'){
  const wk=SL2.weapon&&SL2.weapon.k;
  return[
   {kind:'mat',n:'🔨 Reparera equipat vapen',
    sub:wk&&wk!=='hander'?SLWEAPONS[wk].n+' skick '
     +Math.round(SL2.weapon.dur)+'% · +45% för 1 material/2 pinnar'
     :'Inget vapen equipat',
    take:()=>sl27RepairWeapon()},
   {kind:'mat',n:'🚙 Reparera transportern',
    sub:(()=>{const j=SL2.jeeps.reduce((b,x)=>Math.hypot(x.x-P.x,x.y-P.y)<Math.hypot(b.x-P.x,b.y-P.y)?x:b,SL2.jeeps[0]);
     return 'Närmaste jeep skick '+Math.round(j.hp)+'%'
      +((j.partOff&&j.partOff.hood)?' · motorhuven borta':'')
      +((j.partOff&&j.partOff.door)?' · dörren borta':'')
      +' · 2 material = +35% skick, delar sätts tillbaka · har material '+(SL2.mat||0)})(),
    take:()=>window.SL71&&SL71.repair()},
   {weapon:'kniv',n:'🔪 Crafta kniv',
    sub:'1 pinne + 1 sten · snabb och tyst',
    take:()=>sl27CraftWeapon('kniv')},
   {weapon:'kofot',n:'🪝 Crafta kofot',
    sub:'2 material · öppnar låsta skåp',
    take:()=>sl27CraftWeapon('kofot')},
   {weapon:'tra',n:'🏏 Crafta baseballträ',
    sub:'3 pinnar · knuffar hårt',
    take:()=>sl27CraftWeapon('tra')},
   {weapon:'bage',n:'🏹 Crafta pilbåge',
    sub:'3 pinnar + 1 material (sträng) · skick 100% · tyst, pilar återanvänds · har pinnar '+(SL2.stick||0)+' · material '+(SL2.mat||0),
    take:()=>sl27CraftWeapon('bage')},
   {kind:'arrowsWood',n:'🏹 Crafta 4 träpilar (55% skada)',
    sub:'1 pinne · verkstaden ger fler än för hand (2) · har pinnar '+(SL2.stick||0),
    take:()=>sl27CraftArrows4(false)},
   {kind:'arrows',n:'🏹 Crafta 4 stenpilar (100% skada)',
    sub:'1 pinne + 1 sten · sten ger ökad skada · har pinnar '+(SL2.stick||0)+' · sten '+(SL2.stone||0),
    take:()=>sl27CraftArrows4(true)},
  ];
 }
 if(ctx&&ctx.kind==='med27'){
  const sjuk=Math.floor((SL2.skills&&SL2.skills.sjuk)||0);
  return[
   {kind:'bandage',n:'🩹 Crafta bandage',
    sub:'1 lakan = 2 bandage · eller 1 material = 1 · har lakan ×'
     +(SL2.sheet||0)+' · bandage ×'+(SL2.bandage||0),
    take:()=>sl27CraftBandage()},
   {kind:'med',n:'💊 Crafta medicin (sällsynt recept)',
    sub:'Kräver sjukvård 4/10 (du har '+sjuk+') · 2 svamp + 1 bär',
    take:()=>sl27CraftMed()},
   {kind:'sheet',n:'🪟 Lakan/gardin i väskan ×'+(SL2.sheet||0),
    sub:'Häng för fönster (interact vid fönstret) eller riv '
     +'till bandage här',
    take:()=>{msg('Gå till ett fönster i basen och använd '
     +'interact för att hänga lakanet.');return false}},
  ];
 }
 if(ctx&&ctx.kind==='gen27'){
  const e=sl27House(SL2.baseHouse);
  return[
   {kind:'fuel',n:SL2.gen?'⚡ Stäng av generatorn'
     :'⚡ Starta generatorn',
    sub:'Bensin '+Math.round(e.genFuel)+'% · drar bensin över tid · '
     +'ljus natt lockar zombies, gardiner dämpar läckaget (nu '
     +Math.round(sl27LightLeak(SL2.baseHouse)*100)+'%)',
    take:()=>sl27GenToggle()},
   {kind:'fuel',n:'⛽ Fyll bensin från dunk',
    sub:'+45% · dunkar i väskan ×'+(SL2.fuelCan||0),
    take:()=>sl27GenFill()},
   {kind:'safeWater',n:'💧 Koka vatten på eldstaden (el)',
    sub:SL2.gen?'Okokt vatten ×'+(SL2.rawWater||0)
     :'Kräver generatorn på',
    take:()=>sl27ElCook(true)},
   {kind:'cooked',n:'🍲 Laga mat på eldstaden (el)',
    sub:SL2.gen?'Rå mat/fisk i väskan':'Kräver generatorn på',
    take:()=>sl27ElCook(false)},
  ];
 }
 return _rows27.apply(this,arguments)}}catch(e){}
/* interact: fönster/dörr/verkstäder/generator (före loot på samma plats
   bara vid själva öppningen/verkstaden) */
try{const _fa27=findAct;findAct=function(){
 try{
  if(hero&&P.dead<=0&&Z&&!(typeof slInJeep!=='undefined'&&slInJeep>=0)){
   const hi=inHouse();
   if(hi>=0){
    const wins=slHouseWindows(hi);
    for(let i=0;i<wins.length;i++){
     const w=wins[i];
     if(Math.hypot(w.x*T-P.x,w.y*T-P.y)<95){
      const e=sl27House(hi);
      return{k:'sl',l:'🪟 Fönster · barrikad '+(e.barr[sl27WinKey(i)]|0)
       +'/3 plankor'+(e.curt[sl27WinKey(i)]?' · gardin för':''),
       f:()=>slLootOpen('build27',{house:hi,key:sl27WinKey(i),
        winIdx:i,label:'fönstret',inside:1},
        'Fönster — barrikad & gardin')};
     }
    }
    if(Math.hypot(10*T-P.x,11.7*T-P.y)<85){
     const e=sl27House(hi);
     return{k:'sl',l:'🚪 Dörr · barrikad '+(e.barr.door|0)+'/3 plankor',
      f:()=>slLootOpen('build27',{house:hi,key:'door',label:'dörren',
       inside:1},'Dörr — barrikad')};
    }
    if(sl27InBase()){
     if(Math.hypot(SL27_GEN.x*T-P.x,SL27_GEN.y*T-P.y)<100){
      const e=sl27House(hi);
      return{k:'sl',l:'⚡ Generator '+(SL2.gen?'PÅ':'av')+' · bensin '
       +Math.round(e.genFuel)+'%',
       f:()=>slLootOpen('gen27',{},'Generator & eldstad')};
     }
     if(Math.hypot(SL27_WEP.x*T-P.x,SL27_WEP.y*T-P.y)<95)
      return{k:'sl',l:'🔨 Vapenverkstad · reparera/crafta',
       f:()=>slLootOpen('wep27',{},'Vapenverkstad i basen')};
     if(Math.hypot(SL27_MED.x*T-P.x,SL27_MED.y*T-P.y)<95)
      return{k:'sl',l:'🩹 Sjukvårdshörna · bandage/medicin',
       f:()=>slLootOpen('med27',{},'Sjukvårdshörna i basen')};
    }
   }else if(slOutdoor()&&SL2.baseHouse>=0&&Z.z===slHouseZone(SL2.baseHouse)){
    const h=HOUSES[SL2.baseHouse];
    const dx=(h[0]+Math.floor(h[2]/2)+.5)*T,dy=(h[1]+h[3])*T+16;
    if(Math.hypot(dx-P.x,dy-P.y)<95){
     const e=sl27House(SL2.baseHouse);
     return{k:'sl',l:'🚪 Basens dörr ute · barrikad '+(e.barr.door|0)
      +'/3 · spikfälla',
      f:()=>slLootOpen('build27',{house:SL2.baseHouse,key:'door',
       label:'dörren',inside:0},'Basens dörr — barrikad & fälla')};
    }
   }
  }
 }catch(e){}
 return _fa27.apply(this,arguments)}}catch(e){}
/* väska: spikfälla-knapp (touch + kontroll via bag-knapparna) */
try{const _rp27=renderPnl;renderPnl=function(){
 const r=_rp27.apply(this,arguments);
 try{
  if(typeof pnlK==='undefined'||pnlK!=='inv'||!hero)return r;
  if(pnlB.querySelector('#sl27Bag'))return r;
  const box=document.createElement('div');box.id='sl27Bag';
  box.style.cssText='margin:6px 0;padding:8px 10px;border:1px solid '
   +'rgba(220,180,120,.45);border-radius:12px;'
   +'background:rgba(20,16,10,.6);flex:none';
  const h=document.createElement('h3');
  h.textContent='Basbygge (steg 3)';
  h.style.cssText='margin:0 0 4px';box.append(h);
  const tx=document.createElement('div');
  tx.innerHTML='<small>🪵 Barrikader/gardiner: interact vid '
   +'fönster/dörr i basen · 🔨 vapenverkstad + 🩹 sjukvårdshörna '
   +'i basen · ⚡ generatorn drar bensin, gardiner dämpar '
   +'ljusläckage · lakan ×'+(SL2.sheet||0)+'</small>';
  box.append(tx);
  const row=document.createElement('div');
  row.style.cssText='display:flex;gap:8px;margin-top:6px;flex-wrap:wrap';
  const b=document.createElement('button');b.type='button';
  b.textContent='🪤 Sätt spikfälla (2 pinnar + 1 sten)';
  b.dataset.sl27='1';
  b.style.cssText='min-height:46px;padding:0 14px;border:0;'
   +'border-radius:10px;font-weight:800;font-size:14px;cursor:pointer;'
   +'background:linear-gradient(#e8b34a,#b97f22);color:#241505';
  b.onclick=e=>{e.stopPropagation();sl27PlaceTrap();
   if(typeof pnlK!=='undefined'&&pnlK==='inv')renderPnl()};
  row.append(b);box.append(row);
  const craft=pnlB.querySelector('#sl26Bag');
  if(craft)craft.after(box);else pnlB.append(box);
 }catch(e){}
 return r}}catch(e){}
try{const _bb27=slBagButtons;slBagButtons=function(){
 const base=_bb27.apply(this,arguments);
 const extra=[...document.querySelectorAll('#sl27Bag button')]
  .filter(b=>b.offsetParent);
 return[...new Set([...base,...extra])]}}catch(e){}
/* död: lakan tappas i kroppen som allt annat */
try{const _die27=die;die=function(pvp){
 /* v80: lakan ligger redan i kroppen med 25%-förlusten avdragen */
 const r=_die27.apply(this,arguments);
 try{SL2.sheet=0;saveSL()}catch(e){}
 return r}}catch(e){}
/* --- blodfläckar som stannar (golv + vägg, sparas, delas i bas) --- */
function sl27AddBlood(x,y,big){
 try{
  const hi=inHouse();
  const stain={z:Z?Z.z:'lindbyn',x:Math.round(x),y:Math.round(y),
   r:big?12+Math.random()*7:6+Math.random()*5,
   seed:Math.round(Math.random()*1e6),
   wall:(hi>=0&&y<5.2*T)?1:0};
  if(hi>=0&&hi===SL2.baseHouse){
   const e=sl27House(hi);e.blood.push(stain);
   while(e.blood.length>60)e.blood.shift();
   sl27Changed(hi);
  }else{
   SL2.blood27.push(stain);
   while(SL2.blood27.length>120)SL2.blood27.shift();
   saveSL();
  }
  return stain;
 }catch(e){return null}
}
try{const _kill27=kill;kill=function(m){
 const was=m&&m.dead,x=m&&m.x,y=m&&m.y,t=m&&m.t;
 const r=_kill27.apply(this,arguments);
 try{if(m&&!was&&t<=1)sl27AddBlood(x,y+8,true)}catch(e){}
 return r}}catch(e){}
try{const _hm27=hitMob;hitMob=function(m,d,o){
 const hp0=m?m.hp:0;
 const r=_hm27.apply(this,arguments);
 try{if(m&&m.t<=1&&m.hp<hp0&&inHouse()>=0&&Math.random()<.45)
  sl27AddBlood(m.x+(Math.random()-.5)*30,m.y+10,false)}catch(e){}
 return r}}catch(e){}
function sl27DrawBloodStain(s){
 const rnd=n=>{const v=Math.sin(s.seed+n*127.1)*43758.5453;
  return v-Math.floor(v)};
 g.save();g.translate(s.x,s.y);
 if(s.wall){
  /* smear på väggen: mörk fläck + droppar som runnit ner */
  g.fillStyle='rgba(58,6,10,.72)';
  g.beginPath();g.ellipse(0,-14,s.r*.85,s.r*.62,0,0,7);g.fill();
  g.fillStyle='rgba(74,8,12,.6)';
  for(let i=0;i<5;i++){const dx=(rnd(i)-.5)*s.r*1.3;
   g.fillRect(dx,-12,3.4,16+rnd(i+9)*30);
   g.beginPath();g.arc(dx+1.7,6+rnd(i+9)*30,2.6,0,7);g.fill()}
 }else{
  /* v33: liten oregelbunden fläck av flera blobbar, aldrig stor oval.
     s.r skalas ner även för gamla sparade fläckar (r upp till 40). */
  const rr=Math.min(s.r,17);
  g.fillStyle='rgba(52,5,9,.58)';
  for(let i=0;i<5;i++){const a=rnd(i+3)*6.28,dd=rnd(i+11)*rr*.75;
   g.beginPath();g.ellipse(Math.cos(a)*dd,Math.sin(a)*dd*.45,
    rr*(.42+rnd(i+7)*.4),rr*(.2+rnd(i+13)*.2),rnd(i+5)*.9,0,7);g.fill()}
  g.fillStyle='rgba(70,8,13,.5)';
  g.beginPath();g.ellipse(rr*.35,2,rr*.5,rr*.24,0,0,7);g.fill();
  for(let i=0;i<7;i++){
   g.beginPath();
   g.arc((rnd(i)-.5)*s.r*3.1,(rnd(i+20)-.5)*s.r*1.15,
    1.6+rnd(i+40)*3.2,0,7);g.fill()}
 }
 g.restore();
}
/* --- Zomboid-palett: dämpat grått/blekt/förfall, läsbarhet kvar --- */
try{
 if(typeof PAL!=='undefined'){
  PAL.lindbyn={f:['#4c5540','#525a44','#47503c','#565f48'],
   w:['#4c5540','#47503c','#525a44','#424c38'],
   top:'#5f6a52',face:'#2a3226',fog:.05,wat:'#3d545c'};
  PAL.hus={f:['#57493a','#534436','#5b4d3e','#4f4134'],
   w:['#3f342a','#3b3128','#43382d','#382e25'],
   top:'#5c4e3e',face:'#1f1811',fog:.04};
 }
 const mute={villa:['#c9bda2','#6e4a3a'],mat:['#aeb6ba','#42525e'],
  med:['#c2c6c0','#4a5e52'],skola:['#c2ab8c','#66443a'],
  bok:['#bdaa90','#54422e'],polis:['#a8b2ba','#3a4656'],
  sjukhus:['#c8ccc8','#54666e'],verkstad:['#b3a28a','#544636'],
  industri:['#9d9a94','#464c52'],lager:['#ac9c84','#5e4c34'],
  hamn:['#aab6ba','#3e525e'],'gård':['#c4b294','#7a4436']};
 for(const k in mute)if(STYLES[k]){
  STYLES[k].wall=mute[k][0];STYLES[k].roof=mute[k][1]}
}catch(e){}
/* grå overlay + vinjett över golden hour (förfall, inte sagoljus) */
try{const _dw27=drawWeather;drawWeather=function(){
 const r=_dw27.apply(this,arguments);
 try{
  if(!hero||!Z)return r;
  if(slOutdoor()||inHouse()>=0){
   g.fillStyle='rgba(66,74,78,.34)';g.fillRect(0,0,W,H);
   const vg=g.createRadialGradient(W/2,H/2,H*.42,W/2,H/2,W*.78);
   vg.addColorStop(0,'rgba(10,12,10,0)');
   vg.addColorStop(1,'rgba(10,12,10,.46)');
   g.fillStyle=vg;g.fillRect(0,0,W,H);
  }
 }catch(e){}
 return r}}catch(e){}
/* --- dagsljus genom fönster/dörr rör sig med dygnet; gardin blockerar --- */
try{const _lil27=lindInLight;lindInLight=function(i,tm){
 try{
  if(typeof HOUSES==='undefined'||!HOUSES[i])
   return _lil27.apply(this,arguments);
  const sun=sl27Sun(),e=sl27House(i);
  g.save();
  slHouseWindows(i).forEach((w,idx)=>{
   if(e.curt[sl27WinKey(idx)])return; /* gardin blockerar ljuset */
   const wx=w.x*T,wy=w.y*T;
   const dx=sun.ang; /* morgon snett åt ena hållet, kväll åt andra */
   if(w.wall==='norr'){
    const gr=g.createLinearGradient(0,wy,0,wy+3.4*T);
    gr.addColorStop(0,'rgba('+sun.col+','+sun.alpha+')');
    gr.addColorStop(1,'rgba('+sun.col+',0)');
    g.fillStyle=gr;g.beginPath();
    g.moveTo(wx-24,wy+18);g.lineTo(wx+24,wy+18);
    g.lineTo(wx+52+dx,wy+3.4*T);g.lineTo(wx-52+dx,wy+3.4*T);
    g.closePath();g.fill();
   }else{
    const fx=(w.wall==='vast'?4.6*T:15.4*T)+dx*.7;
    const gr=g.createRadialGradient(fx,wy,8,fx,wy,115);
    gr.addColorStop(0,'rgba('+sun.col+','+(sun.alpha+.05)+')');
    gr.addColorStop(1,'rgba('+sun.col+',0)');
    g.fillStyle=gr;g.beginPath();
    g.ellipse(fx,wy,115,58,sun.ang/240,0,7);g.fill();
   }
  });
  /* ljusstrimma under dörren, vinkel/färg med dygnet */
  const gr2=g.createLinearGradient(0,11.7*T,0,9.6*T);
  gr2.addColorStop(0,'rgba('+sun.col+','+(sun.alpha*.8)+')');
  gr2.addColorStop(1,'rgba('+sun.col+',0)');
  g.fillStyle=gr2;g.beginPath();
  g.moveTo(10*T-24,12.1*T);g.lineTo(10*T+24,12.1*T);
  g.lineTo(10*T+40+sun.ang*.8,9.6*T);
  g.lineTo(10*T-40+sun.ang*.8,9.6*T);
  g.closePath();g.fill();
  /* generatorljus inne: varmt sken i basen på natten */
  if(SL2.gen&&SL2.baseHouse===i){
   const gg=g.createRadialGradient(14*T,6*T,10,10*T,8*T,340);
   gg.addColorStop(0,'rgba(255,196,110,'+(sl27Night()?.34:.14)+')');
   gg.addColorStop(1,'rgba(255,170,80,0)');
   g.fillStyle=gg;g.fillRect(2*T,3*T,16*T,9.4*T);
  }
  g.restore();
 }catch(e){return _lil27.apply(this,arguments)}
}}catch(e){}
/* --- ritning: plankor+gardiner inne/ute, fällor, verkstäder,
       generatorljus i fönster ute, blod, tomma hyllor, förfall --- */
function sl27DrawPlanks(x,y,w2,h2,n,vertical){
 for(let i=0;i<n;i++){
  g.save();g.translate(x,y);
  if(vertical)g.rotate(Math.PI/2);
  const off=-h2/2+ (i+.5)*(h2/3);
  g.rotate(i%2?.10:-.09);
  g.fillStyle=i%2?'#96703f':'#a87a48';
  g.fillRect(-w2/2,off-7,w2,14);
  g.fillStyle='rgba(0,0,0,.28)';g.fillRect(-w2/2,off+4,w2,3);
  g.strokeStyle='rgba(40,26,12,.8)';g.lineWidth=1.6;
  g.strokeRect(-w2/2,off-7,w2,14);
  g.fillStyle='#3a3f44';
  for(const nx of[-w2/2+7,w2/2-7]){
   g.beginPath();g.arc(nx,off,2.4,0,7);g.fill()}
  g.restore();
 }
}
function sl27DrawCurtain(x,y,w2,h2,tm){
 g.save();g.translate(x,y);
 g.strokeStyle='#5a4028';g.lineWidth=4;
 g.beginPath();g.moveTo(-w2/2-4,-h2/2-2);g.lineTo(w2/2+4,-h2/2-2);
 g.stroke();
 g.beginPath();
 g.moveTo(-w2/2,-h2/2);
 for(let i=0;i<=6;i++)
  g.lineTo(-w2/2+i*(w2/6),-h2/2+((i%2)?3:0));
 g.lineTo(w2/2,h2/2);
 for(let i=6;i>=0;i--)
  g.lineTo(-w2/2+i*(w2/6),h2/2+((i%2)?4+Math.sin(tm*1.7+i)*1.2:0));
 g.closePath();
 g.fillStyle='#c4b89e';g.fill();
 g.strokeStyle='rgba(60,50,36,.8)';g.lineWidth=1.8;g.stroke();
 g.strokeStyle='rgba(96,84,62,.6)';g.lineWidth=2;
 for(const fx of[-.32,-.12,.1,.32]){
  g.beginPath();g.moveTo(fx*w2,-h2/2+3);
  g.quadraticCurveTo(fx*w2+3,0,fx*w2,h2/2-3);g.stroke()}
 g.fillStyle='rgba(110,28,28,.32)';
 g.beginPath();g.ellipse(w2*.18,h2*.22,w2*.13,h2*.1,.4,0,7);g.fill();
 g.restore();
}
function sl27DrawTrap(tr,tm){
 g.save();g.translate(tr.x,tr.y);
 g.fillStyle='rgba(0,0,0,.4)';
 g.beginPath();g.ellipse(0,6,30,9,0,0,7);g.fill();
 /* pinnar i kors + vassa spikar upp */
 g.strokeStyle='#6e4f30';g.lineCap='round';g.lineWidth=6;
 g.beginPath();g.moveTo(-24,8);g.lineTo(24,-4);g.stroke();
 g.beginPath();g.moveTo(-22,-6);g.lineTo(22,9);g.stroke();
 for(const[dx,dy]of[[-16,2],[-5,-3],[6,3],[16,-2],[0,7]]){
  g.fillStyle='#c8ccd0';
  g.beginPath();g.moveTo(dx-4,dy+6);g.lineTo(dx,dy-13);
  g.lineTo(dx+4,dy+6);g.closePath();g.fill();
  g.strokeStyle='rgba(30,30,34,.8)';g.lineWidth=1.2;g.stroke();
  g.fillStyle='rgba(120,20,20,.75)';
  g.beginPath();g.arc(dx,dy-11,1.9,0,7);g.fill();
 }
 if(Math.hypot(tr.x-P.x,tr.y-P.y)<170){
  g.font='800 11px system-ui';g.textAlign='center';
  g.strokeStyle='rgba(0,0,0,.85)';g.lineWidth=3.4;
  const lbl='🪤 spikfälla'+(tr.hp<3?' · sliten '+tr.hp+'/3':'');
  g.strokeText(lbl,0,-22);g.fillStyle='#ffd9a1';g.fillText(lbl,0,-22);
 }
 g.restore();
}
function sl27DrawBench(x,y,kind,tm){
 g.save();g.translate(x,y);
 g.fillStyle='rgba(0,0,0,.42)';
 g.beginPath();g.ellipse(0,16,44,10,0,0,7);g.fill();
 /* bänk */
 g.fillStyle='#5e4a34';g.fillRect(-42,-8,84,12);
 g.fillStyle='#6e583e';g.fillRect(-42,-12,84,6);
 g.fillStyle='#463626';
 g.fillRect(-38,4,8,16);g.fillRect(30,4,8,16);
 g.strokeStyle='rgba(24,16,8,.8)';g.lineWidth=1.8;
 g.strokeRect(-42,-12,84,16);
 if(kind==='wep'){
  /* hammare + kniv + plankor på bänken, verktygstavla */
  g.fillStyle='#4a3a2a';g.fillRect(-40,-46,80,30);
  g.strokeRect(-40,-46,80,30);
  g.strokeStyle='#c8ccd0';g.lineWidth=3.4;g.lineCap='round';
  g.beginPath();g.moveTo(-30,-40);g.lineTo(-18,-24);g.stroke();
  g.beginPath();g.moveTo(-6,-42);g.lineTo(4,-26);g.stroke();
  g.fillStyle='#8a929c';g.fillRect(14,-42,18,8);
  g.strokeStyle='#7a5230';g.lineWidth=5;
  g.beginPath();g.moveTo(23,-34);g.lineTo(23,-22);g.stroke();
  g.fillStyle='#a87a48';g.fillRect(-34,-20,44,6);
  g.fillStyle='#96703f';g.fillRect(-30,-14,44,6);
 }else{
  /* sjukvård: vita lådor med rött kors, bandagerullar, flaska */
  for(const dx of[-30,-4,22]){
   g.fillStyle='#ddd6c6';g.fillRect(dx,-30,22,18);
   g.strokeStyle='rgba(60,54,44,.8)';g.lineWidth=1.6;
   g.strokeRect(dx,-30,22,18);
   g.fillStyle='#b03a30';
   g.fillRect(dx+9,-27,4,12);g.fillRect(dx+5,-23,12,4);
  }
  g.fillStyle='#efe6d4';
  for(const dx of[-24,2]){g.beginPath();
   g.ellipse(dx,-16,9,5.4,0,0,7);g.fill();
   g.strokeStyle='rgba(120,100,76,.7)';g.stroke()}
  g.fillStyle='rgba(110,170,190,.9)';g.fillRect(24,-24,8,14);
 }
 const near=Math.hypot(x-P.x,y-P.y)<190;
 if(Math.hypot(x-P.x,y-P.y)<175){ /* v45 etikett bara nara */
 g.font='800 12px system-ui';g.textAlign='center';
 g.strokeStyle='rgba(0,0,0,.85)';g.lineWidth=3.6;
 const lbl=kind==='wep'?'🔨 Vapenverkstad':'🩹 Sjukvårdshörna';
 g.strokeText(lbl,0,-54);g.fillStyle='#ffe9c4';g.fillText(lbl,0,-54);}
 if(near){g.font='700 10.5px system-ui';
  const sub=kind==='wep'?'reparera · crafta vapen/pilar'
   :'crafta bandage · medicin (sällsynt)';
  g.strokeText(sub,0,34);g.fillStyle='#d8cbb2';g.fillText(sub,0,34)}
 g.restore();
}
function sl27DrawGen(x,y,tm){
 const e=sl27House(SL2.baseHouse);
 g.save();g.translate(x,y);
 g.fillStyle='rgba(0,0,0,.45)';
 g.beginPath();g.ellipse(0,18,40,10,0,0,7);g.fill();
 if(SL2.gen){
  const glow=g.createRadialGradient(0,-16,4,0,-16,120);
  glow.addColorStop(0,'rgba(255,196,110,.5)');
  glow.addColorStop(1,'rgba(255,160,60,0)');
  g.fillStyle=glow;g.beginPath();g.arc(0,-16,120,0,7);g.fill();
 }
 g.fillStyle='#4c5257';g.beginPath();
 g.roundRect(-34,-30,68,44,6);g.fill();
 g.strokeStyle='#2c3034';g.lineWidth=2.4;g.stroke();
 g.fillStyle='#3a4046';g.fillRect(-34,-30,68,10);
 g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=2;
 for(let i=0;i<4;i++){g.beginPath();
  g.moveTo(-26,-12+i*7);g.lineTo(2,-12+i*7);g.stroke()}
 /* bensinmätare */
 g.fillStyle='#20262a';g.fillRect(10,-14,18,26);
 g.fillStyle=e.genFuel<18?'#ff5a4d':e.genFuel<45?'#ffd23d':'#7ad06a';
 g.fillRect(12,-12+22*(1-e.genFuel/100),14,22*e.genFuel/100);
 if(SL2.gen){
  g.fillStyle='#ffd98a';
  g.beginPath();g.arc(24,-24,3.6+Math.sin(tm*9)*.7,0,7);g.fill();
 }
 if(Math.hypot(x-P.x,y-P.y)<175){ /* v45 etikett bara nara */
 g.font='800 12px system-ui';g.textAlign='center';
 g.strokeStyle='rgba(0,0,0,.85)';g.lineWidth=3.6;
 const lbl='⚡ Generator '+(SL2.gen?'PÅ':'av')+' · '
  +Math.round(e.genFuel)+'% bensin';
 g.strokeText(lbl,0,-42);g.fillStyle='#ffe9c4';g.fillText(lbl,0,-42);}
 g.restore();
}
try{const _dmi27=drawMobIcons;drawMobIcons=function(){
 const r=_dmi27.apply(this,arguments);
 try{
  if(typeof g==='undefined'||!Z)return r;
  const tm=performance.now()/1000,hi=inHouse();
  /* blod som stannar */
  /* v29: blodfläckar ritas i marklagret under figurer */
  if(hi>=0){
   const e=sl27House(hi);
   /* v29: husblod i marklagret */
   /* tomma hyllor där loot är tagen (återkommer med looten) */
   for(const l of LOOT){
    if(l.z!==Z.z||lootReady(l))continue;
    const x=l.x*T,y=l.y*T;
    g.save();g.translate(x,y);
    g.fillStyle='rgba(0,0,0,.34)';
    g.beginPath();g.ellipse(0,13,26,8,0,0,7);g.fill();
    g.fillStyle='#4e3d2a';g.fillRect(-30,-34,60,46);
    g.fillStyle='#5e4a34';g.fillRect(-30,-34,60,5);
    g.fillRect(-30,-14,60,4);g.fillRect(-30,6,60,4);
    g.fillStyle='rgba(0,0,0,.42)';
    g.fillRect(-26,-29,52,15);g.fillRect(-26,-10,52,16);
    g.strokeStyle='rgba(24,16,8,.85)';g.lineWidth=2;
    g.strokeRect(-30,-34,60,46);
    /* damm + en ensam burk kvar */
    g.fillStyle='rgba(200,190,170,.35)';
    g.fillRect(-26,-16,52,2);g.fillRect(-26,4,52,2);
    g.fillStyle='#7a7f72';g.fillRect(14,-26,9,12);
    if(Math.hypot(x-P.x,y-P.y)<165){
     g.font='800 11.5px system-ui';g.textAlign='center';
     g.strokeStyle='rgba(0,0,0,.85)';g.lineWidth=3.4;
     g.strokeText('tom hylla — plundrad',0,-44);
     g.fillStyle='#cbbfa5';g.fillText('tom hylla — plundrad',0,-44);
    }
    g.restore();
   }
   /* gardiner + plankor på fönstren (inne) */
   slHouseWindows(hi).forEach((w,i)=>{
    const side=w.wall==='vast'||w.wall==='ost';
    const w2=side?40:56,h2=side?54:38;
    if(e.curt[sl27WinKey(i)])
     sl27DrawCurtain(w.x*T,w.y*T,w2-4,h2-2,tm);
    const n=e.barr[sl27WinKey(i)]|0;
    if(n)sl27DrawPlanks(w.x*T,w.y*T,w2+16,h2+8,n,side);
   });
   /* dörrplankor inne */
   if(e.barr.door|0)
    sl27DrawPlanks(10*T,11.7*T,72,64,e.barr.door|0,false);
   if(sl27InBase()){
    sl27DrawBench(SL27_WEP.x*T,SL27_WEP.y*T,'wep',tm);
    sl27DrawBench(SL27_MED.x*T,SL27_MED.y*T,'med',tm);
    sl27DrawGen(SL27_GEN.x*T,SL27_GEN.y*T,tm);
   }
  }
  if(slOutdoor()){
   /* spikfällor ute */
   for(const {tr} of sl27AllTraps())
    if(tr.hp>0&&Math.abs(tr.x-P.x)<900&&Math.abs(tr.y-P.y)<640)
     sl27DrawTrap(tr,tm);
   /* basens fasad: plankor+gardiner ute, generatorljus i fönster,
      förfall (strimmor/sprickor) på hus nära spelaren */
   HOUSES.forEach((h,i)=>{
    const cx=(h[0]+h[2]/2)*T,base=(h[1]+h[3])*T+8;
    if(Math.abs(cx-P.x)>980||Math.abs(base-P.y)>720)return;
    const sc=(STYLES[h[5]]||{}).sc||1;
    const wallTop=base-196*sc;
    g.save();
    /* förfall: mörka strimmor + sprickor, deterministiskt per hus */
    g.fillStyle='rgba(38,40,36,.30)';
    for(let k=0;k<5;k++){
     const sx=cx-h[2]*T/2+((i*67+k*113)%Math.max(40,h[2]*T-30));
     const sy0=wallTop+18+((i+k*29)%50);
     g.fillRect(sx,sy0,7+((i+k)%3)*4,
      Math.max(12,Math.min(44+((i*13+k*37)%70),base-14-sy0)));
    }
    g.strokeStyle='rgba(24,24,22,.55)';g.lineWidth=1.8;
    for(let k=0;k<3;k++){
     let sx=cx-h[2]*T/2+((i*89+k*151)%Math.max(40,h[2]*T-24));
     let sy=wallTop+26+k*36;
     g.beginPath();g.moveTo(sx,sy);
     for(let s2=0;s2<4;s2++){sx+=(k%2?9:-7);sy+=15;g.lineTo(sx,sy)}
     g.stroke();
    }
    g.restore();
    if(i!==SL2.baseHouse)return;
    const e=sl27House(i);
    const leak=sl27LightLeak(i);
    /* fönster på sydfasaden: gardin/plankor/ljus */
    const wins=[{x:(h[0]+1.4)*T,y:base-92,curt:e.curt.w0,
      barr:e.barr.w0},
     {x:(h[0]+h[2]-1.4)*T,y:base-92,curt:e.curt.w1,barr:e.barr.w1}];
    for(const w of wins){
     if(leak>0&&!w.curt){
      const glow=g.createRadialGradient(w.x,w.y,4,w.x,w.y,86);
      glow.addColorStop(0,'rgba(255,196,110,'+(.55*leak)+')');
      glow.addColorStop(1,'rgba(255,160,60,0)');
      g.fillStyle=glow;g.beginPath();g.arc(w.x,w.y,86,0,7);g.fill();
      g.fillStyle='rgba(255,214,140,'+(.85*leak)+')';
      g.fillRect(w.x-17,w.y-22,34,44);
     }
     if(w.curt)sl27DrawCurtain(w.x,w.y,38,46,tm);
     if(w.barr|0)sl27DrawPlanks(w.x,w.y,54,52,w.barr|0,false);
    }
    /* dörrplankor ute */
    if(e.barr.door|0)
     sl27DrawPlanks((h[0]+Math.floor(h[2]/2)+.5)*T,base-42,
      66,78,e.barr.door|0,false);
   });
  }
 }catch(e){}
 return r}}catch(e){}
/* --- generator tick: bensin dras, ljus/ljud lockar (gardin dämpar),
       zombies ser in genom otäckta fönster --- */
let sl27Tick=0,sl27GenMsgT=0;
setInterval(()=>{
 try{
  if(typeof hero==='undefined'||!hero||!P||P.dead>0
   ||!document.body.classList.contains('playing'))return;
  sl27Tick++;
  const hi=SL2.baseHouse;
  if(hi>=0&&SL2.gen){
   const e=sl27House(hi);
   e.genFuel=Math.max(0,e.genFuel-.085); /* ~100% på ~20 min */
   if(e.genFuel<=0){
    SL2.gen=0;
    msg('⚡ Generatorn stannade — bensinen är slut. Fyll från '
     +'en dunk vid generatorn i basen.');
    sl27Changed(hi);
   }else if(sl27Tick%10===0)saveSL();
   /* lockelse: oftare på natten, gardiner dämpar kraftigt */
   if(sl27Tick%20===0){
    const leak=sl27LightLeak(hi);
    const chance=sl27Night()?.5*leak:.16*leak;
    if(Math.random()<chance){
     if(inHouse()===hi&&typeof slBreach!=='undefined'
      &&!slBreach.active&&typeof slBreachStart==='function'){
      msg('⚡ Generatorns ljus/ljud lockar — något slår mot huset!');
      slBreachStart(hi,1);
     }else if(typeof mobs!=='undefined'){
      for(const m of mobs)if(!m.dead&&m.t<=1
       &&Math.hypot(m.x-P.x,m.y-P.y)<560){
       m.aggro=1;m.hx=P.x;m.hy=P.y}
     }
    }
   }
  }
  /* zombie ute ser in: otäckt fönster + ljus/rörelse -> aggro/inbrott;
     gardiner + tyst + mörkt = den går förbi */
  if(sl27Tick%4===0&&inHouse()>=0
   &&typeof slOutMobs!=='undefined'&&slOutMobs&&slOutMobs.length
   &&typeof slBreach!=='undefined'&&!slBreach.active){
   const house=inHouse(),see=sl27ZombieSeesIn(house);
   const near=slOutMobs.filter(m=>m&&!m.dead);
   if(near.length&&see.sees&&Math.random()<.5){
    msg('👁️ En zombie såg in genom fönstret ('+see.why
     +') — den kommer mot dörren! Häng gardiner för fönstren.');
    if(typeof slBreachStart==='function')
     slBreachStart(house,Math.min(4,near.length));
   }
  }
 }catch(e){}
},1000);
window.SL27={house:sl27House,totalBarr:sl27TotalBarr,
 buildPlank:sl27BuildPlank,curtain:sl27Curtain,
 placeTrap:sl27PlaceTrap,traps:sl27AllTraps,
 repair:sl27RepairWeapon,craftWeapon:sl27CraftWeapon,
 craftArrows:sl27CraftArrows4,craftBandage:sl27CraftBandage,
 craftMed:sl27CraftMed,genToggle:sl27GenToggle,genFill:sl27GenFill,
 elCook:sl27ElCook,seesIn:sl27ZombieSeesIn,lightLeak:sl27LightLeak,
 sun:sl27Sun,setSun:v=>{sl27SunOverride=v;return sl27Sun()},
 allCurtained:sl27AllCurtained,addBlood:sl27AddBlood,
 state:()=>({base:SL2.baseHouse,
  house:SL2.baseHouse>=0?JSON.parse(JSON.stringify(
   sl27House(SL2.baseHouse))):null,
  sheet:SL2.sheet,blood:SL2.blood27.length,sun:sl27Sun(),
  leak:SL2.baseHouse>=0?sl27LightLeak(SL2.baseHouse):0,
  sees:SL2.baseHouse>=0?sl27ZombieSeesIn(SL2.baseHouse):null})};



/* ===== v28 NÄRSTRID (Robin 2026-12-26 23:17 "närstrid för enkel"
   + 23:19 blod/kroppsdelar). Egen version före steg 4 natten.
   Slag kostar ork (synligt), tom ork = svaga långsamma slag,
   utmattning svagare/långsammare, zombie tål fler slag,
   knockdown != död (ligger, reser sig, avslutningsslag),
   huvudträff/kritiskt (håll attack = sikta mot huvudet,
   närstridskunskap + lite snickeri höjer chansen),
   miss = recovery-öppning, stå kvar och hamra = greppchans
   stiger, bakifrån/flank farligare, vapen slits snabbare och
   kan gå sönder mitt i, panik = misschans, knuff kostar ork
   (tomma händer eller BLOCK+attack). Blod flyger i slagets
   riktning, stänk på mark/vägg stannar (v27-fläckar), tunga/
   kritiska slag kan slå av käke/arm, skada ansikte/ben:
   utan käke inget bett/infektion, utan arm sämre klösning,
   benskada = haltar. Kluster oförändrat dödligt, ingen range. */
const SL28_COST={hander:9,kniv:7,kofot:10,tra:12,hammare:14,yxa:16,machete:11};
const SL28_DMG={hander:.25,kniv:.55,kofot:.7,tra:.85,hammare:1,yxa:1.25,machete:1.05};
const SL28_HP=[46,62],SL28_ZDMG=[7,9];
try{MT[0].hp=SL28_HP[0];MT[0].dmg=SL28_ZDMG[0];MT[0].sp=38;
 MT[1].hp=SL28_HP[1];MT[1].dmg=SL28_ZDMG[1];MT[1].sp=40;
 for(const k in SL28_DMG)if(SLWEAPONS[k]){SLWEAPONS[k].dmg=SL28_DMG[k];
  SLWEAPONS[k].wear=(SLWEAPONS[k].wear||0)*2.3} /* slits snabbare */
 SLWEAPONS.tra.d='tungt trä — knockdown, kan slå av käke/arm vid huvudträff';
 SLWEAPONS.hander.d='knuffar zombies bakåt, skapar avstånd (kostar ork)';
}catch(e){}
let sl28RecoverUntil=0,sl28LastSwing=0,sl28HeldSince=0,sl28Hammer=0,
 sl28HammerPos=null,sl28MsgT={},sl28BloodSaveT=0;
const sl28Parts=[];window.SL28parts=sl28Parts;
function sl28Msg(k,s,ms){const now=Date.now();
 if(now-(sl28MsgT[k]||0)<(ms||6000))return;sl28MsgT[k]=now;msg(s)}
function sl28Panic(){
 try{
  if(typeof mobs==='undefined'||!P||P.dead>0)return 0;
  const near=mobs.filter(m=>!m.dead&&m.t<=1&&!sl28Down(m)
   &&Math.hypot(m.x-P.x,m.y-P.y)<230);
  if(near.some(m=>m.slCluster))return 1;
  if(near.length>=3)return 1;
  if(near.length>=2&&P.hp<36)return 1;
 }catch(e){}
 return 0}
function sl28Down(m){return !!(m&&m.slDown&&Date.now()<m.slDown.until)}
function sl28Exhaust(){const s=SL2.stam??100;
 return s<10?{dmg:.4,cd:1.9}:s<25?{dmg:.55,cd:1.5}:s<45?{dmg:.8,cd:1.2}:{dmg:1,cd:1}}
/* normalisera zombie-liv/skada en gång per zombie (level ger
   inte spelaren styrka, så zombie-skalningen kapas) */
function sl28Norm(m){
 if(!m||m.t>1||m.slCluster||m.sl28norm)return;
 m.sl28norm=1;
 const lv=Math.max(1,Math.min(5,m.lv||1));
 const mhp=Math.round(SL28_HP[m.t]*(1+.18*(lv-1)));
 const frac=m.mhp>0?Math.max(0,Math.min(1,m.hp/m.mhp)):1;
 m.mhp=mhp;m.hp=Math.max(m.dead?0:1,Math.round(mhp*frac));
 m.dmg=SL28_ZDMG[m.t]*(1+.15*(lv-1));
 if(m.slSp0==null)m.slSp0=m.sp||44;
}
/* --- blod: partiklar i slagets riktning + stänk som stannar --- */
function sl28Blood(m,ang,dmg,crit){
 try{
  const n=Math.min(46,Math.round(8+dmg*1.3)*(crit?2:1));
  for(let i=0;i<n;i++){
   const a=ang+(Math.random()-.5)*1.15,sp=(crit?230:150)*(.35+Math.random());
   slBlood.push({x:m.x+(Math.random()-.5)*10,y:m.y-34-Math.random()*16,
    vx:Math.cos(a)*sp,vy:-50-Math.random()*130,
    gy:m.y+6+Math.random()*16,t:.85});
  }
  while(slBlood.length>220)slBlood.shift();
  /* stänk på marken direkt, längre bort i slagriktningen */
  slStains.push({x:m.x+Math.cos(ang)*(16+Math.random()*30),
   y:m.y+8+Math.sin(ang)*12,r:(crit?7:4)+Math.random()*5,
   t0:Date.now(),life:26000});
  while(slStains.length>140)slStains.shift();
  /* vägg bakom zombien: blodsmear på väggen (v27-fläck) */
  const wx=m.x+Math.cos(ang)*44,wy=m.y+Math.sin(ang)*44;
  let wall=false;try{wall=blocked(wx,wy,6)}catch(e){}
  if((crit||wall)&&Date.now()-sl28BloodSaveT>1800){
   sl28BloodSaveT=Date.now();
   try{sl27AddBlood(wall?wx:m.x,wall?wy:m.y+10,crit)}catch(e){}
  }
 }catch(e){}
}
function sl28Crack(kind){
 try{
  if(typeof SETG!=='undefined'&&!SETG.sfx)return;
  if(typeof auInit==='function')auInit();
  if(typeof AC==='undefined'||!AC||AC.state!=='running')return;
  const t=AC.currentTime,out=AC.createGain();out.gain.value=.8;
  out.connect(typeof AUD!=='undefined'&&AUD.sfx?AUD.sfx:AC.destination);
  if(typeof AUD!=='undefined'&&AUD.nz){ /* ben/käke: kort hårt knak */
   const src=AC.createBufferSource();src.buffer=AUD.nz;
   const bp=AC.createBiquadFilter();bp.type='bandpass';bp.Q.value=2.2;
   bp.frequency.setValueAtTime(kind==='jaw'?1900:1100,t);
   bp.frequency.exponentialRampToValueAtTime(240,t+.13);
   const ng=AC.createGain();ng.gain.setValueAtTime(.95,t);
   ng.gain.exponentialRampToValueAtTime(.001,t+.16);
   src.connect(bp);bp.connect(ng);ng.connect(out);
   src.start(t,Math.random()*.4);src.stop(t+.2);
  }
  const o=AC.createOscillator();o.type='triangle'; /* kött: dovt */
  o.frequency.setValueAtTime(kind==='jaw'?320:170,t);
  o.frequency.exponentialRampToValueAtTime(52,t+.24);
  const og=AC.createGain();og.gain.setValueAtTime(.7,t);
  og.gain.exponentialRampToValueAtTime(.001,t+.26);
  o.connect(og);og.connect(out);o.start(t);o.stop(t+.3);
 }catch(e){}
}
function sl28PartFly(m,k,ang){
 const p={k,x:m.x,y:m.y-44,vx:Math.cos(ang)*(120+Math.random()*130),
  vy:-150-Math.random()*110,gy:m.y+10+Math.random()*14,
  t0:Date.now(),landed:0,ang:Math.random()*6.28,spin:(Math.random()-.5)*9};
 sl28Parts.push(p);while(sl28Parts.length>26)sl28Parts.shift();
 return p}
/* --- kroppsdelar vid tunga/kritiska slag --- */
function sl28Gore(m,wk,crit,dmg,ang,knocked){
 if(!m||m.dead||m.slCluster)return null;
 const heavy=['tra','hammare','yxa','kofot'].includes(wk);
 const sharp=['kniv','machete'].includes(wk);
 const done=[];
 const roll=(cond,p)=>cond&&Math.random()<p;
 if(!m.slJawOff&&roll(heavy&&(crit||knocked),.38)||
    !m.slJawOff&&roll(sharp&&crit,.12)){
  m.slJawOff=1;done.push('jaw');sl28PartFly(m,'jaw',ang);
  pop(m.x,m.y-92,'🦷 KÄKEN LOSSNADE!','#ffb1a1');
  sl28Msg('jaw','🦷 Käken flög av — den kan inte bita eller infektera längre, bara klösa!',9000);
  sl28Crack('jaw');sl28Blood(m,ang,dmg+8,true);
 }
 if(m.slArm!=='off'&&roll((heavy&&crit)||(sharp&&crit),.3)){
  m.slArm='off';done.push('armOff');sl28PartFly(m,'arm',ang);
  pop(m.x,m.y-92,'💪 ARMEN AV!','#ffb1a1');
  sl28Msg('arm','💪 Armen slets av och landade på marken — klösningen blir mycket sämre.',9000);
  sl28Crack('arm');sl28Blood(m,ang,dmg+10,true);
 }else if(!m.slArm&&roll(heavy&&dmg>=10,.24)){
  m.slArm='hang';done.push('armHang');
  pop(m.x,m.y-92,'🦴 Armen bruten — hänger!','#ffd9a1');
  sl28Msg('armh','🦴 Armen hänger bruten — den klöser sämre och långsammare.',9000);
  sl28Crack('arm');sl28Blood(m,ang,dmg,false);
 }
 if(!m.slFace&&roll(crit,.36)){
  m.slFace=1;done.push('face');
  pop(m.x,m.y-92,'🩸 Ansiktet förstört!','#ffb1a1');
  sl28Msg('face','🩸 Ansiktet är söndertrasat — den ser sämre och missar ibland.',9000);
  sl28Crack('face');sl28Blood(m,ang,dmg+6,true);
 }
 if(!m.slLeg&&roll(dmg>=10||sharp,.2)){
  m.slLeg=1;done.push('leg');
  pop(m.x,m.y-92,'🦵 Benskada — den haltar!','#ffd9a1');
  sl28Msg('leg','🦵 Benet är skadat — zombien haltar långsammare nu.',9000);
  sl28Crack('leg');sl28Blood(m,ang,dmg,false);
 }
 if(done.length){SL2.skill=Math.min(10,(SL2.skill||1)+.05);saveSL()}
 return done.length?done:null}
function sl28Knockdown(m,ang,why){
 if(!m||m.dead||m.slCluster||sl28Down(m))return false;
 const dur=3000+Math.random()*900;
 m.slDown={until:Date.now()+dur,ang,t0:Date.now()};
 m.slPoise=0;m.slPoiseThr=(m.slPoiseThr||34)*1.45; /* svårare nästa gång */
 m.acd=Math.max(m.acd||0,dur/1000+.7);
 try{slStagger(m,ang,150)}catch(e){}
 pop(m.x,m.y-88,'⬇ KNOCKAD — avsluta den!','#ffe38a');
 sl28Msg('kd','⬇ Zombien är knockad, inte död — den reser sig om några sekunder. Avslutningsslag mot huvudet nu!',8000);
 sl28Blood(m,ang,10,false);
 return true}
/* --- närstrid: egen attack-väg (skjutvapen delegeras) --- */
try{const _atk28=attack;attack=function(tg){
 try{
  const w0=SLWEAPONS[SL2.weapon.k]||SLWEAPONS.hander;
  if(w0.ammo||!hero||!Z||(!slOutdoor()&&inHouse()<0))
   return _atk28.apply(this,arguments);
  if(P.cd>0||P.dead>0||P.db.freeze||P.db.stun||P.db.fear)return;
  const wk=SL2.weapon.k,w=w0,now=Date.now();
  const shove=wk==='hander'||(window.SLblocking&&window.SLblocking());
  const aimed=!shove&&sl28HeldSince&&now-sl28HeldSince>400;
  const ex=sl28Exhaust(),panic=sl28Panic();
  const cost=(SL28_COST[wk]||10)+(aimed?4:0)+(shove&&wk!=='hander'?2:0);
  const stamBefore=SL2.stam??100;
  SL2.stam=Math.max(0,stamBefore-cost); /* ork kostar varje slag */
  sl28LastSwing=now;
  /* stå kvar och hamra på samma plats = greppchans stiger */
  if(sl28HammerPos&&Math.hypot(P.x-sl28HammerPos.x,P.y-sl28HammerPos.y)<30
     &&now-sl28HammerPos.t<4500)sl28Hammer++;
  else{sl28Hammer=1;sl28HammerPos={x:P.x,y:P.y,t:now}}
  if(sl28HammerPos)sl28HammerPos.t=now;
  aim(w.rng+40);
  if(aimed)P.lock=Math.max(P.lock||0,.3);
  P.cd=w.cd*ex.cd*(aimed?1.2:1);P.swing=.25;P.swc++;actBreak();
  try{snd('swing')}catch(e){}
  fxAdd({k:'arc',x:P.x,y:P.y,a:P.face,r:w.rng+10,t:.2,m:.2});
  pop(P.x+26,P.y-64,'-'+cost+'⚡',SL2.stam<25?'#ff8a7a':'#bfe8a8',1);
  if(SL2.stam<25&&stamBefore>=25)
   sl28Msg('exh','🥵 Orken är slut — slagen blir svaga och långsamma. Backa och vila orken!',7000);
  if(aimed)pop(P.x,P.y-86,'🎯 siktar mot huvudet','#ffe38a',1);
  const know=1+Math.min(.4,((SL2.skill||1)-1)*.04);
  let D=dmgNow()*w.dmg*know*(window.SLweakMul||1)*ex.dmg;
  if(shove&&wk!=='hander')D*=.3; /* BLOCK+attack = knuff med vapnet */
  /* mål i bågen, närmaste = huvudmål, övriga svep-skada */
  const targets=[];
  for(const m of sphMobs(P.x,P.y,w.rng+30)){
   if(m.dead||m.t>1)continue;
   const d=Math.hypot(m.x-P.x,m.y-P.y);
   if(d<w.rng+m.r+14&&Math.abs(angDiff(Math.atan2(m.y-P.y,m.x-P.x),P.face))<1.2
      &&losClear(P.x,P.y,m.x,m.y))targets.push({m,d});
  }
  targets.sort((a,b)=>a.d-b.d);
  /* panik/utmattning = misschans, kunskap minskar den */
  const missCh=Math.min(.32,Math.max(.01,
   .05+(panic?.14:0)+((SL2.stam??100)<25?.09:0)-((SL2.skill||1)-1)*.006));
  let hit=0,missed=0;
  if(targets.length&&Math.random()<missCh){
   missed=1;hit=0;
   const t=targets[0].m;
   pop(t.x,t.y-78,panic?'😨 Panik — MISS!':'MISS!','#d8d8d8');
   sl28RecoverUntil=now+780; /* recovery-öppning: zombien klöser */
   P.cd+=.32;
   sl28Msg('miss','Du missade och är öppen — zombien klöser i öppningen! Rör dig!',7000);
  }else{
   targets.forEach(({m},idx)=>{
    sl28Norm(m);
    const ang=Math.atan2(m.y-P.y,m.x-P.x);
    const down=sl28Down(m);
    let dmg=D*(idx===0?1:.5); /* svep träffar andra svagare */
    /* huvudträff/kritiskt avgör */
    const critCh=Math.min(.55,.07+((SL2.skill||1)-1)*.012
     +Math.min(.04,(SL2.skills&&SL2.skills.snick||0)*.005)
     +(aimed?.12:0)+(down?.35:0)-(panic?.03:0));
    const crit=!shove&&idx===0&&Math.random()<Math.max(.02,critCh);
    if(down)dmg*=2.2; /* avslutningsslag på liggande */
    if(crit)dmg*=down?1.45:2.4;
    const hp0=m.hp;
    hitMob(m,dmg,{nocrit:1});
    const dealt=Math.max(0,hp0-m.hp);
    hit++;
    if(dealt>0||m.dead){
     sl28Blood(m,ang,dealt||dmg,crit);
     if(crit&&!m.dead){
      pop(m.x,m.y-96,'💥 HUVUDTRÄFF!','#ffdf6b');
      try{if(typeof addShake==='function')addShake(4,m.x,m.y)}catch(e){}
      sl28Msg('crit','💥 Huvudträff! Det är så man dödar dem — sikta mot huvudet (håll attack).',8000);
     }
     if(down&&!m.dead)pop(m.x,m.y-84,'Avslutningsslag!','#ffe38a',1);
     /* poise -> knockdown (inte död) */
     let knocked=false;
     if(!m.dead&&!down&&!m.slCluster){
      m.slPoise=(m.slPoise||0)+dealt+(shove?w.knock/9:w.knock/16)
       +(crit?16:0);
      const thr=(m.slPoiseThr||34)*(m.slLeg?.7:1);
      if(m.slPoise>=thr||(crit&&Math.random()<.42))
       knocked=sl28Knockdown(m,ang,crit?'crit':'poise');
     }
     if(!m.dead)sl28Gore(m,wk,crit,dealt,ang,knocked);
     if(!m.dead&&w.knock&&!down){
      const kp=shove?w.knock*1.9:w.knock;
      slStagger(m,ang,kp*(ex.dmg<1?.6:1)*Math.max(.22,1-.16*Math.max(0,sl28Hammer-1)));m.hit=.2; /* hamrar du stilla spjärnar den emot */
      if(shove)pop(m.x,m.y-80,'Knuff!','#cfe8ff',1);
     }
    }
   });
   for(const q of sphPeers(P.x,P.y,w.rng))if(enemyPeer(q)
     &&Math.hypot(q.x-P.x,q.y-P.y)<w.rng+14
     &&Math.abs(angDiff(Math.atan2(q.y-P.y,q.x-P.x),P.face))<1.2
     &&losClear(P.x,P.y,q.x,q.y)){pvpHit(q,D*(.85+Math.random()*.3));hit++}
  }
  if(!hit&&!missed){
   /* slag i luften med zombie nära = öppning */
   const nearZ=typeof mobs!=='undefined'&&mobs.some(m=>!m.dead&&m.t<=1
    &&Math.hypot(m.x-P.x,m.y-P.y)<170);
   if(nearZ){sl28RecoverUntil=now+480;P.cd+=.18;
    pop(P.x,P.y-80,'Öppen!','#ffb1a1',1)}
  }
  if(hit||missed){
   const wasK=SL2.weapon.k,durBefore=SL2.weapon.dur;
   slWear(w);slNoise(w.noise);
   if(wasK!=='hander'&&SL2.weapon.k==='hander'){
    sl28RecoverUntil=now+900; /* vapnet gick sönder mitt i = öppning */
   }else if(wasK!=='hander'&&SL2.weapon.dur<25&&durBefore>=25){
    sl28Msg('wear','⚠️ '+w.n+' är nästan sönder ('+Math.round(SL2.weapon.dur)
     +'% skick) — reparera i vapenverkstaden eller hitta ett nytt!',9000);
   }
  }
  saveSL();drawHUD();return;
 }catch(e){return _atk28.apply(this,arguments)}
}}catch(e){}
/* --- zombie-skada: bakifrån/flank/recovery/arm/käke/ansikte --- */
try{const _hp28=hurtP;hurtP=function(d,pvp,src,dot){
 try{
  if(!pvp&&!dot&&typeof mobs!=='undefined'&&P&&P.dead<=0){
   const near=mobs.filter(m=>!m.dead&&m.t<=1&&!sl28Down(m)
    &&Math.hypot(m.x-P.x,m.y-P.y)<92);
   if(window.SLbiting){
    /* utan käke (eller knockad) kan ingen bita/infektera */
    if(!near.some(m=>!m.slJawOff&&!m.slCluster)){
     sl28Msg('nobite','🦷 Ingen käke — bettet misslyckas, ingen infektion!',7000);
     return 0;
    }
   }else if(near.length){
    const now=Date.now();
    /* ansikte förstört: ibland klöser den i luften */
    const main=near.slice().sort((a,b)=>
     Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0];
    if(main.slFace&&Math.random()<.16){
     pop(P.x,P.y-78,'Den missar dig!','#cfe8ff',1);return 0}
    if(main.slArm==='off')d*=.5;
    else if(main.slArm==='hang')d*=.65;
    if(main.slJawOff)d*=.9;
    /* bakifrån/flank: värsta vinkeln bland nära zombies */
    let flank=1,behind=false;
    for(const m of near){
     const a=Math.abs(angDiff(Math.atan2(m.y-P.y,m.x-P.x),P.face));
     if(a>2.2){flank=Math.max(flank,1.45);behind=true}
     else if(a>1.2)flank=Math.max(flank,1.2);
    }
    if(flank>1){d*=flank;
     pop(P.x,P.y-84,behind?'⚠️ BAKIFRÅN!':'Flankad!','#ff8a7a');
     sl28Msg('flank','⚠️ Zombie bakom/flank — extra skada. Håll ryggen fri och rör dig!',8000)}
    if(now<sl28RecoverUntil){d*=Math.min(1.5,1.9/Math.max(1,flank));
     pop(P.x,P.y-72,'Klösning i öppningen!','#ffb1a1',1)}
   }
  }
 }catch(e){}
 return _hp28.call(this,d,pvp,src,dot)}}catch(e){}
/* --- zombie-AI: knockad ligger, ben haltar, arm klöser långsammare --- */
try{const _ai28=mobAI;mobAI=function(m,dt){
 try{
  if(m&&m.t<=1&&!m.slCluster){
   sl28Norm(m);
   if(sl28Down(m)){m.acd=Math.max(m.acd||0,.4);m.hit-=dt;return}
   if(m.slDown&&Date.now()>=m.slDown.until){
    m.slDown=null;m.acd=Math.max(m.acd||0,.85);
    pop(m.x,m.y-84,'Den reser sig!','#ffb1a1');
    sl28Msg('rise','Zombien reste sig igen — knockad är inte död. Avsluta den nästa gång den ligger!',8000);
   }
   if(m.slSp0==null)m.slSp0=m.sp||44;
   m.sp=m.slSp0*(m.slLeg?.55:1)*(m.slFace?.92:1);
   const acdBefore=m.acd;
   const r=_ai28.apply(this,arguments);
   /* klösning nyss satt: arm-skada = längre mellan klösningar */
   if(acdBefore<=0&&m.acd>.9&&(m.slArm==='off'||m.slArm==='hang'))
    m.acd=m.slArm==='off'?1.9:1.65;
   return r;
  }
 }catch(e){}
 return _ai28.apply(this,arguments)}}catch(e){}
/* --- tick: hamrande->grepp, käklös/knockad greppar inte,
   delar flyger/landar med blodspår, hållen attack-spårning --- */
setInterval(()=>{
 try{
  if(typeof atkHeld!=='undefined'&&atkHeld){
   if(!sl28HeldSince)sl28HeldSince=Date.now();
  }else sl28HeldSince=0;
  /* kroppsdelar: flyger, landar, ligger kvar med blod */
  const now=Date.now();
  for(let i=sl28Parts.length-1;i>=0;i--){
   const p=sl28Parts[i];
   if(!p.landed){
    p.x+=p.vx*.05;p.y+=p.vy*.05;p.vy+=620*.05;p.ang+=p.spin*.05;
    if(Math.random()<.7)slStains.push({x:p.x,y:p.y+16,r:2.5+Math.random()*3,
     t0:now,life:20000});
    if(p.y>=p.gy){p.y=p.gy;p.landed=now;
     slStains.push({x:p.x,y:p.y+4,r:8+Math.random()*5,t0:now,life:40000});
     try{sl27AddBlood(p.x,p.y+4,false)}catch(e){}}
   }else if(now-p.landed>45000)sl28Parts.splice(i,1);
  }
  if(!hero||!P||P.dead>0||typeof mobs==='undefined')return;
  /* flyttade du dig? hamrande nollas */
  if(sl28HammerPos&&Math.hypot(P.x-sl28HammerPos.x,P.y-sl28HammerPos.y)>72){
   sl28Hammer=0;sl28HammerPos=null;
  }
  const near=mobs.filter(m=>!m.dead&&m.t<=1
   &&Math.hypot(m.x-P.x,m.y-P.y)<138);
  const grabbers=near.filter(m=>!sl28Down(m)&&!m.slJawOff);
  if(slGrabT>0&&near.length&&!grabbers.length){
   slGrabT=0; /* knockade/käklösa kan inte greppa/bita */
   const ge=hudEl?hudEl.querySelector('#slGrab'):null;
   if(ge)ge.hidden=true;
  }
  /* stå kvar och hamra: greppchansen stiger per slag på samma plats */
  if(sl28Hammer>=3&&near.length&&Date.now()-sl28LastSwing<2600){
   slGrabT+=.085*(sl28Hammer-1);
   sl28Msg('hammer','⚠️ Du står kvar och hamrar på samma plats — greppet hårdnar! Rör dig mellan slagen!',5000);
  }
  if(slInJeep<0&&near.some(m=>m.aggro&&!sl28Down(m))&&P.hp>0)
   P.hp=Math.max(1,P.hp-.024); /* ingen liv-regen mitt i strid (v33: aldrig i jeep) */
  /* flank: andra zombien cirklar mot sidan/ryggen */
  const aggro=mobs.filter(m=>!m.dead&&m.t<=1&&m.aggro&&!sl28Down(m)
   &&Math.hypot(m.x-P.x,m.y-P.y)<330);
  if(aggro.length>=2){
   aggro.slice(1).forEach((m,i)=>{
    const side=i%2?1:-1,a=Math.atan2(P.y-m.y,P.x-m.x)+side*1.15;
    const tx=P.x+Math.cos(P.face+side*2.4)*66,ty=P.y+Math.sin(P.face+side*2.4)*66;
    if(Math.hypot(m.x-P.x,m.y-P.y)>92){
     try{const _fs=(m.sp||40)*.7*.05;move(m,Math.cos(a)*_fs,Math.sin(a)*_fs,1)}catch(e){} /* v32: flank = långsam shuffle, aldrig cirkling */
     m.hx=tx;m.hy=ty;
    }
   });
  }
 }catch(e){}
},50);
/* ork-regen: långsammare i strid + paus direkt efter slag
   (hanteras i block-intervallet via sl28LastSwing nedan) */
window.SL28={panic:sl28Panic,down:sl28Down,gore:sl28Gore,
 knockdown:sl28Knockdown,parts:sl28Parts,blood:sl28Blood,
 cost:SL28_COST,exhaust:sl28Exhaust,
 state:()=>({stam:Math.round(SL2.stam??100),panic:sl28Panic(),
  hammer:sl28Hammer,recover:Math.max(0,sl28RecoverUntil-Date.now()),
  held:sl28HeldSince?Date.now()-sl28HeldSince:0,blood:slBlood.length,stains:slStains.length,
  parts:sl28Parts.map(p=>({k:p.k,landed:!!p.landed,
   x:Math.round(p.x),y:Math.round(p.y)})),
  zombies:(typeof mobs!=='undefined'?mobs:[])
   .filter(m=>!m.dead&&m.t<=1).map(m=>({hp:Math.round(m.hp),
    mhp:m.mhp,dmg:Math.round(m.dmg*10)/10,sp:Math.round(m.sp||0),
    down:sl28Down(m),jawOff:!!m.slJawOff,arm:m.slArm||null,
    face:!!m.slFace,leg:!!m.slLeg,poise:Math.round(m.slPoise||0)}))})};
/* --- rita: knockad ligger, saknad käke/arm, hängande arm,
   ansikte, haltande ben, delar på marken --- */
try{const _dm28=drawMob;drawMob=function(m,tm){
 const down=m&&m.t<=1&&sl28Down(m);
 let r;
 if(down){
  g.save();g.translate(m.x,m.y+4);
  g.rotate((m.slDown.ang||0)+Math.PI/2);g.scale(1,.42);
  g.translate(-m.x,-m.y);
  r=_dm28.apply(this,arguments);g.restore();
  g.save();
  const left=Math.max(0,(m.slDown.until-Date.now())/1000);
  /* v29: knockad-pölen ritas i marklagret under figuren */
  /* v33: ingen metatext — liggande kropp + långsam uppstigning visar det */
  g.restore();return r;
 }
 if(m&&m.t<=1&&m.slLeg){ /* halt gång: kroppen lutar i takt */
  g.save();g.translate(m.x,m.y);
  g.rotate(Math.sin(tm*5.2+(m.ph||0))*.09);g.translate(-m.x,-m.y);
  r=_dm28.apply(this,arguments);g.restore();
 }else r=_dm28.apply(this,arguments);
 try{
  if(!m||m.t>1||m.dead)return r;
  const fx=Math.cos(Math.atan2(P.y-m.y,P.x-m.x));
  const hx=m.x+fx*7,hy=m.y-56; /* huvudets ungefärliga plats */
  g.save();g.lineCap='round';
  if(m.slJawOff){ /* saknad underkäke: mörk blodig mun, tunga */
   g.fillStyle='#2a0508';g.beginPath();
   g.ellipse(hx,hy+7,8,6,0,0,7);g.fill();
   g.fillStyle='#8a1420';g.beginPath();
   g.ellipse(hx+fx*3,hy+11,4.5,7,fx*.4,0,7);g.fill();
   g.strokeStyle='rgba(120,10,18,.9)';g.lineWidth=3;
   g.beginPath();g.moveTo(hx-5,hy+9);g.lineTo(hx-6,hy+22);g.stroke();
   g.beginPath();g.moveTo(hx+5,hy+9);g.lineTo(hx+7,hy+19);g.stroke();
  }
  if(m.slFace){ /* söndertrasat ansikte: blodigt snitt + öga */
   g.strokeStyle='rgba(140,12,20,.95)';g.lineWidth=4;
   g.beginPath();g.moveTo(hx-8,hy-7);g.lineTo(hx+8,hy+5);g.stroke();
   g.fillStyle='#1a0508';g.beginPath();g.arc(hx+4,hy-3,3.6,0,7);g.fill();
   g.strokeStyle='rgba(120,10,18,.85)';g.lineWidth=2.6;
   g.beginPath();g.moveTo(hx+3,hy);g.lineTo(hx+2,hy+16);g.stroke();
  }
  if(m.slArm==='hang'){ /* bruten arm hänger och släpar */
   const sway=Math.sin(tm*3.4+(m.ph||0))*4;
   g.strokeStyle='#46543a';g.lineWidth=8;
   g.beginPath();g.moveTo(m.x-fx*13,m.y-40);
   g.quadraticCurveTo(m.x-fx*20,m.y-22,m.x-fx*17+sway,m.y-6);g.stroke();
   g.fillStyle='#7a8a62';g.beginPath();
   g.arc(m.x-fx*17+sway,m.y-4,5,0,7);g.fill();
   g.strokeStyle='rgba(130,12,20,.9)';g.lineWidth=3;
   g.beginPath();g.moveTo(m.x-fx*15,m.y-26);
   g.lineTo(m.x-fx*16+sway,m.y-12);g.stroke();
  }else if(m.slArm==='off'){ /* stump med blod */
   g.fillStyle='#5a0a12';g.beginPath();
   g.ellipse(m.x-fx*14,m.y-40,8,7,0,0,7);g.fill();
   g.strokeStyle='rgba(150,16,24,.95)';g.lineWidth=3.4;
   g.beginPath();g.moveTo(m.x-fx*14,m.y-36);
   g.lineTo(m.x-fx*15,m.y-18);g.stroke();
   g.fillStyle='rgba(150,16,24,.9)';g.beginPath();
   g.arc(m.x-fx*15,m.y-15,2.6,0,7);g.fill();
  }
  if(m.slLeg){ /* blodigt ben */
   g.strokeStyle='rgba(140,12,20,.9)';g.lineWidth=4;
   g.beginPath();g.moveTo(m.x+5,m.y-16);g.lineTo(m.x+7,m.y-2);g.stroke();
  }
  g.restore();
 }catch(e){}
 return r}}catch(e){}
try{const _dmi28=drawMobIcons;drawMobIcons=function(){
 const r=_dmi28.apply(this,arguments);
 try{
  for(const p of sl28Parts.filter(p=>!p.landed)){ /* v29 landade under fötter */
   g.save();g.translate(p.x,p.y);g.rotate(p.ang);g.lineCap='round';
   /* blod under delen */
   g.fillStyle='rgba(74,8,12,.6)';g.beginPath();
   g.ellipse(0,5,p.k==='arm'?20:13,p.k==='arm'?7:6,0,0,7);g.fill();
   if(p.k==='jaw'){ /* käkben med tänder */
    g.strokeStyle='#e6dcc2';g.lineWidth=5;
    g.beginPath();g.arc(0,0,11,.25,Math.PI-.25);g.stroke();
    g.fillStyle='#f2ecd8';
    for(let i=0;i<6;i++){const a=.45+i*.42;
     g.fillRect(Math.cos(a)*10-1.6,Math.sin(a)*10-4,3.2,5)}
    g.fillStyle='rgba(140,16,24,.85)';g.beginPath();
    g.ellipse(0,3,8,4,0,0,7);g.fill();
   }else{ /* avskuren arm: ärm + hand */
    g.strokeStyle='#46543a';g.lineWidth=10;
    g.beginPath();g.moveTo(-17,0);g.lineTo(8,2);g.stroke();
    g.fillStyle='#5a0a12';g.beginPath();g.arc(-18,0,6,0,7);g.fill();
    g.strokeStyle='#7a8a62';g.lineWidth=5;
    for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(9,2);
     g.lineTo(19,2+i*5);g.stroke()}
    g.fillStyle='#7a8a62';g.beginPath();g.arc(10,2,5.5,0,7);g.fill();
   }
   g.restore();
  }
 }catch(e){}
 return r}}catch(e){}



/* ===== v28 VÄSKA med flikar (Robin skärmbild 23:25: högra delen
   scrollable, text överlappar, crafting klippt).
   Flikar: Vapen · Mat/vatten · Medicin · Material · Crafting ·
   Kunskaper. Bara listan i aktiv flik scrollar internt, ingen
   hel-scroll, ingen överlappande/klippt text. Touch-tryck på
   flik, L1/R1 på handkontroll, Q/E + 1-6 på tangentbord.
   D-pad/spak + A/X + B/Cirkel som förut (slBagButtons).
   Alla handlingar kvar: equip/använd/bandagera/crafta m.m. ===== */
const SL28_TABS=[['vapen','⚔️ Vapen'],['mat','🍗 Mat/vatten'],
 ['medicin','🩹 Medicin'],['material','🧱 Material'],
 ['crafting','🔨 Crafting'],['kunskap','📖 Kunskaper']];
let sl28BagTab='vapen';
const SL28_CAT={
 mat:['food','water','safeWater','rawWater','cooked','rawFood','berry','mushroom','fish'],
 medicin:['med','bandage'],
 material:['mat','stick','stone','fuel','sheet','cloth','backpack'],
 vapenItems:['arrowsWood','arrows','ammo']};
function sl28BagCss(){
 if(document.querySelector('#sl28BagCss'))return;
 const st=document.createElement('style');st.id='sl28BagCss';
 st.textContent=
  '#pnl #pnlB>[data-sl28hidden="1"]{display:none!important}'
  +'#sl28Bag{display:flex;flex-direction:column;flex:1 1 auto;min-height:0;'
  +'box-sizing:border-box;padding:8px 2px 0;color:#ffe9c4}'
  +'#sl28BagHead{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;'
  +'padding:2px 4px 6px;font:700 13px system-ui;flex:none}'
  +'#sl28BagHead .warn{color:#ff9a8a}'
  +'#sl28Tabs{display:flex;gap:5px;flex-wrap:wrap;flex:none;padding:0 2px 7px}'
  +'#sl28Tabs button{flex:1 1 auto;min-height:42px;padding:4px 8px;border-radius:10px;'
  +'border:1px solid rgba(255,210,120,.4);background:rgba(255,240,210,.07);'
  +'color:#ffe9c4;font:800 13px system-ui;cursor:pointer;white-space:nowrap}'
  +'#sl28Tabs button.on{background:linear-gradient(#e8b34a,#b97f22);color:#241505;'
  +'border-color:#ffd66a}'
  +'#sl28List{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;'
  +'-webkit-overflow-scrolling:touch;padding:0 2px 8px;box-sizing:border-box}'
  +'.sl28Row{display:flex;align-items:center;gap:10px;padding:7px 8px;margin:0 0 6px;'
  +'border:1px solid rgba(255,210,120,.22);border-radius:12px;'
  +'background:rgba(20,16,10,.5);box-sizing:border-box}'
  +'.sl28Row .tx{flex:1 1 auto;min-width:0}'
  +'.sl28Row .tx b{display:block;font-size:15px;line-height:1.25;'
  +'overflow-wrap:anywhere}'
  +'.sl28Row .tx small{display:block;font-size:12.5px;line-height:1.35;'
  +'opacity:.88;overflow-wrap:anywhere}'
  +'.sl28Row button{flex:none;min-height:46px;padding:0 16px;border:0;'
  +'border-radius:10px;font:800 14px system-ui;cursor:pointer;'
  +'background:linear-gradient(#e8b34a,#b97f22);color:#241505}'
  +'.sl28Row button.alt{background:rgba(255,255,255,.14);color:#ffe9c4}'
  +'.sl28Row button:disabled{opacity:.45;cursor:default}'
  +'.sl28Empty{padding:18px 10px;text-align:center;opacity:.85;font:600 14px system-ui}'
  +'#sl28BagFoot{flex:none;padding:5px 4px 2px;font:600 11.5px system-ui;'
  +'opacity:.75;text-align:center}';
 document.head.appendChild(st);
}
function sl28Row(list,iconEl,title,sub,btnLabel,btnFn,btnAlt,btnDisabled,dropFn){
 const row=document.createElement('div');row.className='sl28Row';
 if(iconEl)row.append(iconEl);
 const tx=document.createElement('div');tx.className='tx';
 const b=document.createElement('b');b.textContent=title;tx.append(b);
 if(sub){const sm=document.createElement('small');sm.textContent=sub;tx.append(sm)}
 row.append(tx);
 if(btnLabel){
  const btn=document.createElement('button');btn.type='button';
  btn.textContent=btnLabel;if(btnAlt)btn.className='alt';
  if(btnDisabled)btn.disabled=true;
  btn.onclick=e=>{e.stopPropagation();if(btnFn)btnFn();
   setTimeout(()=>{if(typeof pnlK!=='undefined'&&pnlK==='inv')renderPnl()},80)};
  row.append(btn);
 }
 if(dropFn){ /* v36: släpp på marken, synlig för alla */
  const db=document.createElement('button');db.type='button';
  db.className='alt';db.textContent='⬇️ Släpp';
  db.onclick=e=>{e.stopPropagation();dropFn();
   setTimeout(()=>{if(typeof pnlK!=='undefined'&&pnlK==='inv')renderPnl()},80)};
  row.append(db);
 }
 list.append(row);return row;
}
function sl28ItemRow(list,k){
 const def=SLITEMS[k];if(!def)return;
 const cnt=SL2[SLITEM_COUNTER[k]]||0;
 if(cnt<=0)return;
 let sub=def.d;
 if(k==='cloth')sub+=' · lager '+(SL2.cloth||0)+'/3'+(SL2.clothOn===0?' · av':' · på');
 if(k==='backpack')sub+=' · '+(SL2.backpackOn===0?'av':'på');
 sl28Row(list,slItemIconEl(k,cnt,42),def.n+' ×'+cnt,sub,
  def.use||null,def.use?()=>slUseItem(k):null,false,false,
  ()=>sl36DropItem(k));
}
function sl28BagBuild(){
 sl28BagCss();
 const wrap=document.createElement('div');wrap.id='sl28Bag';
 const head=document.createElement('div');head.id='sl28BagHead';
 let weightTxt='';
 try{weightTxt='🎒 Vikt '+sl26Weight()+'/'+sl26Cap()+' kg'
  +((typeof sl26Heavy==='function'&&sl26Heavy())?' · TUNG':'')}catch(e){}
 head.innerHTML='<span>'+weightTxt+'</span>'
  +'<span>⚡ Ork '+Math.round(SL2.stam??100)+'%</span>'
  +'<span>🍗 '+Math.round(SL2.hunger)+'%</span>'
  +'<span>💧 '+Math.round(SL2.thirst)+'%</span>'
  +((SL2.wounds||0)>0?'<span class="warn">🩸 '+SL2.wounds+' rivsår — bandagera!</span>':'')
  +(SL2.inf>0?'<span class="warn">☣ Infektion '+Math.round(SL2.inf)+'%</span>':'');
 wrap.append(head);
 const tabs=document.createElement('div');tabs.id='sl28Tabs';
 for(const [k,label] of SL28_TABS){
  const b=document.createElement('button');b.type='button';
  b.textContent=label;b.dataset.tab=k;
  if(k===sl28BagTab)b.className='on';
  b.setAttribute('aria-label','Flik '+label);
  b.onclick=e=>{e.stopPropagation();sl28BagTab=k;renderPnl()};
  tabs.append(b);
 }
 wrap.append(tabs);
 const list=document.createElement('div');list.id='sl28List';
 wrap.append(list);
 const foot=document.createElement('div');foot.id='sl28BagFoot';
 foot.textContent='Flikar: tryck · L1/R1 kontroll · Q/E tangentbord — D-pad + A/X väljer, B/Cirkel stänger · ⬇️ Släpp = på marken för alla';
 wrap.append(foot);
 const empty=t=>{const d=document.createElement('div');
  d.className='sl28Empty';d.textContent=t;list.append(d)};
 try{
  if(sl28BagTab==='vapen'){
   const items=[...(hero.bag||[]),hero.eq&&hero.eq.vapen]
    .filter(Boolean).filter(it=>it.slW);
   if(!items.length)empty('Inga vapen — tomma händer knuffar. Loota hus för kniv/baseballträ.');
   for(const it of items){
    const eq=hero.eq.vapen&&hero.eq.vapen.id===it.id;
    sl28Row(list,itemIconEl(it,44),
     it.n+(eq?' · equipad i handen':''),
     'Skick '+Math.round(it.dur==null?100:it.dur)+'% · '+SLWEAPONS[it.slW].d
      +' · slag kostar '+(SL28_COST[it.slW]||10)+' ork',
     eq?'Av-equipa':'Equip',()=>slEquipWeapon(it.id),eq,false,
     ()=>sl36DropWeapon(it.id));
   }
   for(const k of SL28_CAT.vapenItems)sl28ItemRow(list,k);
  }else if(sl28BagTab==='mat'||sl28BagTab==='medicin'
      ||sl28BagTab==='material'){
   const keys=SL28_CAT[sl28BagTab];
   const any=keys.some(k=>(SL2[SLITEM_COUNTER[k]]||0)>0);
   if(!any)empty(sl28BagTab==='mat'
    ?'Ingen mat/vatten — loota mataffären, älven och skogen.'
    :sl28BagTab==='medicin'
    ?'Ingen medicin/bandage — apoteket och sjukhuset har.'
    :'Inget material — pinnar vid träd, sten vid älven, material i verkstad/industri.');
   for(const k of keys)sl28ItemRow(list,k);
  }else if(sl28BagTab==='crafting'){
   sl28Row(list,slItemIconEl('arrowsWood',SL2.arrowsWood||0,42),
    '🏹 Träpilar ×'+((SL2.craftSkill||0)>=10?3:2)+' · skada 55%',
    'Recept: 1 pinne (räcker med pinnar) · Har 🪵 '+(SL2.stick||0)+' pinnar'
     +' · Träpilar '+(SL2.arrowsWood||0)+' · används först, sparar stenpilarna',
    'Crafta träpilar',()=>slCraftArrows(false),false,
    !((SL2.stick||0)>=1));
   sl28Row(list,slItemIconEl('arrows',SL2.arrows||0,42),
    '🏹 Stenpilar ×'+((SL2.craftSkill||0)>=10?3:2)+' · skada 100%',
    'Recept: 1 pinne + 1 sten · sten ger ökad skada · Har 🪵 '+(SL2.stick||0)+' pinnar · 🪨 '
     +(SL2.stone||0)+' sten · Stenpilar '+(SL2.arrows||0),
    'Crafta stenpilar',()=>slCraftArrows(true),false,
    !((SL2.stick||0)>=1&&(SL2.stone||0)>=1));
   sl28Row(list,itemIconEl({n:'Pilbåge',b:'Båge',s:'vapen',slW:'bage',dur:85,r:0,lv:1},42),'🏹 Pilbåge',
    'Recept: 4 pinnar + 1 material (sträng) · skick 85% (verkstaden: 3 pinnar, 100%) · Har 🪵 '+(SL2.stick||0)+' pinnar · 🧱 '+(SL2.mat||0)+' material · pilar '+(SL2.arrows||0),
    'Crafta pilbåge',()=>slCraftBow(false),false,
    !((SL2.stick||0)>=4&&(SL2.mat||0)>=1));
   sl28Row(list,null,'🪤 Spikfälla',
    'Sätt utanför basens dörr eller där du står · 2 pinnar + 1 sten (eller 1 material + 1 pinne) · lakan ×'+(SL2.sheet||0),
    'Sätt spikfälla',()=>{try{sl27PlaceTrap()}catch(e){}});
   sl28Row(list,slItemIconEl('safeWater',SL2.safeWater||0,42),
    '💧 Koka vatten','Vid elden i basen: okokt vatten ×'+(SL2.rawWater||0)
     +' → kokt (säkert)','Koka vatten',()=>{try{sl26Boil()}catch(e){}});
   sl28Row(list,slItemIconEl('cooked',SL2.cooked||0,42),
    '🍲 Laga mat','Vid elden i basen: rå mat/fisk → lagad mat (mättar mer, +liv)',
    'Laga mat',()=>{try{sl26Cook()}catch(e){}});
   sl28Row(list,null,'🔨 Verkstäder i basen',
    'Vapenverkstad: reparera/crafta vapen + pilar · Sjukvårdshörna: bandage/medicin · Barrikader/gardiner: interact vid fönster/dörr',
    null,null);
  }else if(sl28BagTab==='kunskap'){
   const sk=SL2.skills||{};
   sl28Row(list,null,'⚔️ Närstrid '+Math.min(10,Math.floor(SL2.skill||1))+'/10',
    'Huvudträff-chans och skada växer när du slåss · håll attack = sikta mot huvudet',null,null);
   sl28Row(list,null,'🎯 Skytte '+Math.min(10,Math.floor(SL2.aimSkill||0))+'/10',
    'Träffar med pilbåge/skjutvapen höjer den · högre = mindre siktvobbel och misspridning · nollas vid död',null,null);
   for(const k of Object.keys(SL26_SK))
    sl28Row(list,null,SL26_SK[k]+' '+Math.min(10,Math.floor(sk[k]||0))+'/10',
     'Växer genom att göra · bok snabbar upp · nollas vid död',null,null);
   sl28Row(list,null,'🏹 Pil-crafting '+Math.min(10,Math.floor(SL2.craftSkill||0))+'/10',
    (SL2.craftSkill||0)>=10?'Mästerlig: 3 pilar per craft':'10/10 ger 3 pilar per craft',null,null);
   sl28ItemRow(list,'book');
   sl28Row(list,null,'🎒 Bärvikt',
    weightTxt+' · tung väska = långsam gång och orken dräneras'
     +(SL2.backpack>0?' · ryggsäck '+(SL2.backpackOn===0?'av':'på'):' · ingen ryggsäck'),
    null,null);
  }
 }catch(e){}
 return wrap;
}
try{const _rp28=renderPnl;renderPnl=function(){
 const r=_rp28.apply(this,arguments);
 try{
  if(typeof pnlK==='undefined'||pnlK!=='inv'||typeof hero==='undefined'
     ||!hero||typeof pnlB==='undefined'||!pnlB)return r;
  /* göm motorns gamla väska (överlapp/scroll) — flikarna ersätter den */
  for(const el of [...pnlB.children]){
   if(el.id==='sl28Bag')continue;
   el.style.display='none';el.dataset.sl28hidden='1';
  }
  const old=pnlB.querySelector('#sl28Bag');if(old)old.remove();
  pnlB.style.overflow='hidden';
  pnlB.style.display='flex';pnlB.style.flexDirection='column';
  pnlB.style.minHeight='0';
  pnlB.append(sl28BagBuild());
  try{slBagApplySel()}catch(e){}
 }catch(e){}
 return r}}catch(e){}
/* kontroll/keyboard ska bara nå aktiva flikens handlingar */
try{const _bb28=slBagButtons;slBagButtons=function(){
 if(typeof pnlK!=='undefined'&&pnlK==='inv'
    &&document.querySelector('#sl28List')){
  return [...document.querySelectorAll('#sl28List button')]
   .filter(b=>b.offsetParent&&!b.disabled);
 }
 return _bb28.apply(this,arguments)}}catch(e){}
function sl28BagTabMove(d){
 const i=SL28_TABS.findIndex(t=>t[0]===sl28BagTab);
 sl28BagTab=SL28_TABS[(i+d+SL28_TABS.length)%SL28_TABS.length][0];
 try{snd('coin')}catch(e){}
 if(typeof pnlK!=='undefined'&&pnlK==='inv')renderPnl();
 return sl28BagTab}
window.SL28bag={tab:()=>sl28BagTab,move:sl28BagTabMove,
 set:k=>{sl28BagTab=k;if(typeof pnlK!=='undefined'&&pnlK==='inv')renderPnl();return k},
 tabs:SL28_TABS.map(t=>t[0])};
/* L1/R1 (standard 4/5) bläddrar flikar i väskan */
let sl28PadPrev=[];
try{const _pp28=padPoll;padPoll=function(){
 try{
  if(typeof pnlK!=='undefined'&&pnlK==='inv'
     &&!(typeof slLootEl!=='undefined'&&slLootEl)){
   let gp=null;
   try{gp=typeof padPick==='function'?padPick():null}catch(e){}
   if(!gp){const L=navigator.getGamepads?navigator.getGamepads():[];
    for(const p of L)if(p&&p.connected){gp=p;break}}
   if(gp&&gp.buttons){
    const b=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed);
    if(b(3)&&!sl28PadPrev[3])sl28BagTabMove(-1); /* L1 intern slot 3 */
    if(b(4)&&!sl28PadPrev[4])sl28BagTabMove(1);  /* R1 intern slot 4 */
    sl28PadPrev=Array.prototype.map.call(gp.buttons,x=>!!(x&&x.pressed));
   }
  }else sl28PadPrev=[];
 }catch(e){}
 return _pp28.apply(this,arguments)}}catch(e){}
/* Q/E + 1-6 bläddrar flikar (pilar/D-pad väljer handling som förut) */
addEventListener('keydown',e=>{
 try{
  if(typeof pnlK==='undefined'||pnlK!=='inv')return;
  if(typeof slLootEl!=='undefined'&&slLootEl)return;
  const t=e.target;
  if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))return;
  const k=e.key.toLowerCase();
  if(k==='q'){e.preventDefault();e.stopPropagation();sl28BagTabMove(-1)}
  else if(k==='e'){e.preventDefault();e.stopPropagation();sl28BagTabMove(1)}
  else if(k>='1'&&k<='6'){e.preventDefault();e.stopPropagation();
   sl28BagTab=SL28_TABS[+k-1][0];renderPnl()}
 }catch(err){}
},true);



/* ===== v29 FÖRRÅD för alla (Robin 2026-12-26 23:40: "andra
   spelare ska se förrådet, vad kan jag göra med förrådet").
   Egen version före steg 4 natten (v28 redan live).
   - Förrådet är en fysisk låda/hylla i basen som ALLA spelare
     ser (även icke-lag), med innehållsindikator + lås/plundring.
   - Lagkamrater lägger in/tar ut ALLT: mat/vatten/medicin/
     bandage/material/vapen/ammo/pilar/bok/kläder/lakan/dunk.
   - Andra ser lådan men kan bara öppna/stjäla 20:00-22:30
     (och barrikaderna måste brytas först); skyddat annars med
     tydlig text vid lådan och i interact.
   - Logg vem tog/lade/stal vad, senaste händelser i UI:t,
     delas med laget (stöld syns i loggen).
   - UI med samma flikar som väskan: Vapen/Mat/Medicin/Material/
     Logg, L1/R1 + Q/E + touch, D-pad/A/B, ingen överlapp.
   Delas via befintliga lag-/basdokument, inga nya regler. */
const SL29_KEYS=Object.keys(SLITEM_COUNTER);
function sl29NormStore(st){
 st=st&&typeof st==='object'?st:{};
 for(const k of SL29_KEYS)st[k]=Math.max(0,Math.min(9999,st[k]|0));
 if(!Array.isArray(st.weapons))st.weapons=[];
 st.weapons=st.weapons.filter(w=>w&&SLWEAPONS[w.k])
  .map(w=>({id:String(w.id||('w'+Math.random().toString(36).slice(2,9))),
   k:w.k,dur:Math.max(1,Math.min(100,+w.dur||100)),
   by:String(w.by||'').slice(0,16)})).slice(0,40);
 if(!Array.isArray(st.log))st.log=[];
 st.log=st.log.filter(e=>e&&e.n&&e.act).slice(-30)
  .map(e=>({t:+e.t||0,n:String(e.n).slice(0,16),
   act:String(e.act).slice(0,8),k:String(e.k||'').slice(0,24),
   amt:Math.max(0,e.amt|0)}));
 return st}
SL2.store=sl29NormStore(SL2.store);
function sl29Total(st){
 st=sl29NormStore(st||SL2.store);
 return SL29_KEYS.reduce((s,k)=>s+(st[k]|0),0)+st.weapons.length}
function sl29Log(st,act,k,amt){
 st=sl29NormStore(st);
 st.log.push({t:Date.now(),n:sl25Name(),act,k,amt:amt|0});
 while(st.log.length>30)st.log.shift();
 return st}
function sl29ItemName(k){
 if(SLITEMS[k])return SLITEMS[k].n;
 if(SLWEAPONS[k])return SLWEAPONS[k].n;
 return k}
function sl29Sync(){
 SL2.store=sl29NormStore(SL2.store);
 saveSL();try{slItemSync()}catch(e){}drawHUD();
 try{sl25PushBaseSoon()}catch(e){}
}
/* --- lägg in / ta ut (egen/lagets bas) --- */
function sl29PutItem(k){
 const c=SLITEM_COUNTER[k];if(!c)return false;
 const amt=SL2[c]|0;if(amt<=0)return false;
 SL2[c]=0;SL2.store[k]=(SL2.store[k]|0)+amt;
 sl29Log(SL2.store,'lade',k,amt);
 msg('📦 '+amt+' × '+sl29ItemName(k)+' lagt i förrådet (laget ser det).');
 try{snd('coin')}catch(e){}sl29Sync();return true}
function sl29TakeItem(k){
 const amt=SL2.store[k]|0;if(amt<=0)return false;
 const c=SLITEM_COUNTER[k];if(!c)return false;
 SL2.store[k]=0;SL2[c]=(SL2[c]|0)+amt;
 if(k==='cloth')SL2.clothOn=1;
 sl29Log(SL2.store,'tog',k,amt);
 msg('📦 '+amt+' × '+sl29ItemName(k)+' till väskan.');
 try{snd('coin')}catch(e){}sl29Sync();return true}
function sl29PutWeapon(id){
 let it=(hero.bag||[]).find(x=>x.id===id&&x.slW);
 const equipped=hero.eq&&hero.eq.vapen&&hero.eq.vapen.id===id;
 if(!it&&equipped)it=hero.eq.vapen;
 if(!it)return false;
 if(equipped){hero.eq.vapen=null;SL2.eqW=null;
  SL2.weapon={k:'hander',dur:100}}
 hero.bag=(hero.bag||[]).filter(x=>x.id!==id);
 SL2.weapons=(SL2.weapons||[]).filter(w=>w.id!==id);
 SL2.store.weapons.push({id:it.id,k:it.slW,
  dur:Math.round(it.dur==null?100:it.dur),by:sl25Name()});
 sl29Log(SL2.store,'lade',it.slW,1);
 msg('📦 '+it.n+' lagt i förrådet — lagkamrater kan ta det.');
 try{snd('coin')}catch(e){}dirty=1;try{save()}catch(e){}
 sl29Sync();try{slAtkBtnSync()}catch(e){}return true}
function sl29TakeWeapon(id){
 const i=SL2.store.weapons.findIndex(w=>w.id===id);
 if(i<0)return false;
 if(hero.bag.length>=(typeof BAG!=='undefined'?BAG:24)){
  msg('Väskan är full — vapnet ligger kvar i förrådet.');return false}
 const w=SL2.store.weapons.splice(i,1)[0];
 const it=slWepItem(w.k,w.dur);it.id=w.id;
 hero.bag.push(it);SL2.weapons.push({id:it.id,k:it.slW,dur:it.dur});
 sl29Log(SL2.store,'tog',w.k,1);
 msg('📦 '+it.n+' till väskan — equipa den där.');
 try{snd('coin')}catch(e){}dirty=1;try{save()}catch(e){}
 sl29Sync();return true}
/* --- plundra andras förråd (bara plundringstid) --- */
function sl29RaidStoreOf(entry){
 if(entry&&entry.code){
  const b=sl25RaidDoc&&sl25RaidDoc.base;
  if(b){b.store=sl29NormStore(b.store);return b.store}
  return sl29NormStore({});
 }
 if(entry){entry.store=sl29NormStore(entry.store);return entry.store}
 return sl29NormStore({})}
function sl29RaidWriteStore(entry,hi,st){
 st=sl29NormStore(st);
 if(entry&&entry.code){
  if(sl25RaidDoc&&sl25RaidDoc.base)sl25RaidDoc.base.store=st;
  sl25RaidWrite(entry,hi,
   {base:{store:JSON.parse(JSON.stringify(st)),
    rev:Date.now(),by:uid}},null);
 }else if(entry){
  entry.store=st;
  sl25RaidWrite(entry,hi,null,
   {store:JSON.parse(JSON.stringify(st)),t:Date.now()});
 }
}
function sl29StealItem(entry,hi,k){
 if(!raidOpen()){msg('🛡️ Plundringstiden är slut — förrådet är skyddat igen.');return false}
 const st=sl29RaidStoreOf(entry),amt=st[k]|0;
 if(amt<=0)return false;
 st[k]=0;const c=SLITEM_COUNTER[k];
 if(c)SL2[c]=(SL2[c]|0)+amt;
 sl29Log(st,'stal',k,amt);
 sl29RaidWriteStore(entry,hi,st);
 msg('🏴‍☠️ Du stal '+amt+' × '+sl29ItemName(k)+' ur förrådet!');
 try{snd('coin')}catch(e){}saveSL();
 try{slItemSync()}catch(e){}drawHUD();return true}
function sl29StealWeapon(entry,hi,id){
 if(!raidOpen()){msg('🛡️ Plundringstiden är slut — förrådet är skyddat igen.');return false}
 const st=sl29RaidStoreOf(entry);
 const i=st.weapons.findIndex(w=>w.id===id);
 if(i<0)return false;
 if(hero.bag.length>=(typeof BAG!=='undefined'?BAG:24)){
  msg('Väskan är full — vapnet ligger kvar.');return false}
 const w=st.weapons.splice(i,1)[0];
 const it=slWepItem(w.k,w.dur);it.id=w.id;
 hero.bag.push(it);SL2.weapons.push({id:it.id,k:it.slW,dur:it.dur});
 sl29Log(st,'stal',w.k,1);
 sl29RaidWriteStore(entry,hi,st);
 msg('🏴‍☠️ Du stal '+it.n+' ur förrådet!');
 try{snd('coin')}catch(e){}dirty=1;try{save()}catch(e){}
 saveSL();drawHUD();return true}
/* --- förråds-UI med flikar (samma som väskan) --- */
const SL29_TABS=[['vapen','⚔️ Vapen'],['mat','🍗 Mat/vatten'],
 ['medicin','🩹 Medicin'],['material','🧱 Material'],
 ['logg','📜 Logg']];
let sl29Tab='vapen',sl29El=null,sl29Ctx=null,sl29Sel=0,sl29PadPrev=[];
function sl29Close(){if(sl29El){sl29El.remove();sl29El=null;sl29Ctx=null}}
window.SL29close=sl29Close;
function sl29Open(mode,hi){
 /* mode: own (lagets) | raid (plundra) */
 sl29Close();
 const entry=mode==='raid'?sl25HouseBase(hi):null;
 sl29Ctx={mode,hi,entry};
 const ov=document.createElement('div');ov.id='sl29StoreOv';
 ov.style.cssText='position:fixed;inset:0;z-index:62;background:rgba(4,6,4,.5);'
  +'display:flex;align-items:center;justify-content:center;pointer-events:auto';
 const box=document.createElement('div');box.id='sl29StoreBox';
 box.style.cssText='width:min(560px,94vw);height:min(560px,92vh);'
  +'display:flex;flex-direction:column;box-sizing:border-box;'
  +'border:1px solid rgba(255,210,120,.55);border-radius:16px;'
  +'background:rgba(16,14,10,.97);color:#ffe9c4;padding:12px;'
  +'box-shadow:0 18px 50px rgba(0,0,0,.6)';
 const head=document.createElement('div');
 head.style.cssText='display:flex;align-items:center;gap:10px;flex:none';
 const h=document.createElement('h3');h.id='sl29Title';
 h.style.cssText='flex:1;margin:0;font-size:19px';
 h.textContent=mode==='raid'
  ?'🏴‍☠️ Plundra förrådet — '+(entry?entry.name:'')+'s bas'
  :'📦 Basens förråd (delat med laget)';
 const x=document.createElement('button');x.type='button';x.textContent='✕';
 x.setAttribute('aria-label','Stäng förrådet');
 x.style.cssText='width:48px;height:48px;border:0;border-radius:12px;'
  +'background:rgba(255,255,255,.12);color:#ffe9c4;font-size:20px;cursor:pointer';
 x.onclick=e=>{e.stopPropagation();sl29Close()};
 head.append(h,x);box.append(head);
 const sub=document.createElement('div');sub.id='sl29Sub';
 sub.style.cssText='color:#cbbfa5;font-size:13px;margin:4px 0 8px;flex:none';
 box.append(sub);
 const tabs=document.createElement('div');tabs.id='sl29Tabs';
 tabs.style.cssText='display:flex;gap:5px;flex-wrap:wrap;flex:none;padding-bottom:7px';
 for(const [k,label] of SL29_TABS){
  const b=document.createElement('button');b.type='button';
  b.textContent=label;b.dataset.tab=k;
  b.style.cssText='flex:1 1 auto;min-height:42px;padding:4px 8px;'
   +'border-radius:10px;border:1px solid rgba(255,210,120,.4);'
   +'font:800 13px system-ui;cursor:pointer;white-space:nowrap';
  b.onclick=e=>{e.stopPropagation();sl29Tab=k;sl29Sel=0;sl29Render()};
  tabs.append(b);
 }
 box.append(tabs);
 const list=document.createElement('div');list.id='sl29List';
 list.style.cssText='flex:1 1 auto;min-height:0;overflow-y:auto;'
  +'overflow-x:hidden;-webkit-overflow-scrolling:touch;box-sizing:border-box';
 box.append(list);
 const foot=document.createElement('div');
 foot.style.cssText='flex:none;padding-top:6px;font:600 11.5px system-ui;'
  +'opacity:.75;text-align:center';
 foot.textContent='Flikar: tryck · L1/R1 kontroll · Q/E tangentbord — D-pad + A/X väljer, B/Cirkel stänger';
 box.append(foot);
 ov.append(box);
 ov.addEventListener('pointerdown',e=>{if(e.target===ov)sl29Close()});
 document.body.append(ov);sl29El=ov;sl29Sel=0;sl29Render();
}
function sl29Row(list,iconEl,title,sub,btnLabel,fn,alt){
 const row=document.createElement('div');
 row.style.cssText='display:flex;align-items:center;gap:10px;'
  +'padding:7px 8px;margin:0 0 6px;border:1px solid rgba(255,210,120,.22);'
  +'border-radius:12px;background:rgba(20,16,10,.5);box-sizing:border-box';
 if(iconEl)row.append(iconEl);
 const tx=document.createElement('div');
 tx.style.cssText='flex:1 1 auto;min-width:0';
 const b=document.createElement('b');b.textContent=title;
 b.style.cssText='display:block;font-size:15px;line-height:1.25;overflow-wrap:anywhere';
 tx.append(b);
 if(sub){const sm=document.createElement('small');sm.textContent=sub;
  sm.style.cssText='display:block;font-size:12.5px;line-height:1.35;opacity:.88;overflow-wrap:anywhere';
  tx.append(sm)}
 row.append(tx);
 if(btnLabel){
  const btn=document.createElement('button');btn.type='button';
  btn.textContent=btnLabel;btn.className='sl29Act';
  btn.style.cssText='flex:none;min-height:46px;padding:0 16px;border:0;'
   +'border-radius:10px;font:800 14px system-ui;cursor:pointer;'
   +(alt?'background:rgba(255,255,255,.14);color:#ffe9c4'
        :'background:linear-gradient(#e8b34a,#b97f22);color:#241505');
  btn.onclick=e=>{e.stopPropagation();if(fn&&fn())sl29Render()};
  row.append(btn);
 }
 list.append(row);return row}
function sl29Render(){
 if(!sl29El||!sl29Ctx)return;
 const {mode,hi,entry}=sl29Ctx;
 const st=mode==='raid'?sl29RaidStoreOf(entry):sl29NormStore(SL2.store);
 if(mode==='own')SL2.store=st;
 const sub=sl29El.querySelector('#sl29Sub');
 sub.textContent=mode==='raid'
  ?'Plundringstid 20:00–22:30 — tryck för att stjäla. Ägarna ser stölden i loggen.'
  :'Lagkamrater lägger in och tar ut allt här. Andra ser lådan men kan '
   +'bara plundra 20:00–22:30. Saldo: '+sl29Total(st)+' saker · '
   +SL29_TABS.slice(0,4).map(([k,label])=>label+' '
    +((k==='vapen'?st.weapons.length:0)
     +(SL28_CAT[k==='vapen'?'vapenItems':k]||[])
      .reduce((a,x)=>a+(st[x]|0),0))).join(' · ')+'.';
 for(const b of sl29El.querySelectorAll('#sl29Tabs button')){
  const on=b.dataset.tab===sl29Tab;
  b.style.background=on?'linear-gradient(#e8b34a,#b97f22)'
   :'rgba(255,240,210,.07)';
  b.style.color=on?'#241505':'#ffe9c4';
 }
 const list=sl29El.querySelector('#sl29List');
 list.replaceChildren();
 const empty=t=>{const d=document.createElement('div');
  d.textContent=t;
  d.style.cssText='padding:18px 10px;text-align:center;opacity:.85;font:600 14px system-ui';
  list.append(d)};
 const cats={mat:SL28_CAT.mat,medicin:SL28_CAT.medicin,
  material:SL28_CAT.material};
 if(sl29Tab==='logg'){
  const log=[...st.log].reverse();
  if(!log.length)empty('Ingen logg ännu — lägg in eller ta ut något så syns det här för laget.');
  for(const e of log){
   const when=e.t?new Date(e.t).toLocaleTimeString('sv-SE',
    {hour:'2-digit',minute:'2-digit'}):'';
   sl29Row(list,null,
    (e.act==='stal'?'🏴‍☠️ ':e.act==='lade'?'📥 ':'📤 ')
     +e.n+' '+e.act+' '+e.amt+' × '+sl29ItemName(e.k),
    when?('kl. '+when):'',null,null);
  }
 }else if(sl29Tab==='vapen'){
  let any=false;
  for(const w of st.weapons){any=true;
   sl29Row(list,itemIconEl(slWepItem(w.k,w.dur),42),
    SLWEAPONS[w.k].n+' (i förrådet)',
    'Skick '+Math.round(w.dur)+'%'+(w.by?' · lades av '+w.by:''),
    mode==='raid'?'Stjäl':'Ta ut',
    mode==='raid'?()=>sl29StealWeapon(entry,hi,w.id)
                 :()=>sl29TakeWeapon(w.id));
  }
  if(mode==='own'){
   const mine=[...(hero.bag||[]).filter(i=>i.slW),
    ...(hero.eq&&hero.eq.vapen&&hero.eq.vapen.slW?[hero.eq.vapen]:[])];
   for(const it of mine){any=true;
    const eq=hero.eq.vapen&&hero.eq.vapen.id===it.id;
    sl29Row(list,itemIconEl(it,42),
     it.n+(eq?' · equipad':'')+' (i väskan)',
     'Skick '+Math.round(it.dur==null?100:it.dur)+'%',
     'Lägg in',()=>sl29PutWeapon(it.id),true);
   }
  }
  for(const k of SL28_CAT.vapenItems){
   if((st[k]|0)>0){any=true;
    sl29Row(list,slItemIconEl(k,st[k],42),
     SLITEMS[k].n+' ×'+st[k]+' (i förrådet)',SLITEMS[k].d,
     mode==='raid'?'Stjäl':'Ta ut',
     mode==='raid'?()=>sl29StealItem(entry,hi,k):()=>sl29TakeItem(k));}
   if(mode==='own'&&(SL2[SLITEM_COUNTER[k]]|0)>0){any=true;
    sl29Row(list,slItemIconEl(k,SL2[SLITEM_COUNTER[k]],42),
     SLITEMS[k].n+' ×'+SL2[SLITEM_COUNTER[k]]+' (i väskan)',SLITEMS[k].d,
     'Lägg in',()=>sl29PutItem(k),true);}
  }
  if(!any)empty('Inga vapen/ammo/pilar här ännu.');
 }else{
  let any=false;
  for(const k of cats[sl29Tab]||[]){
   if((st[k]|0)>0){any=true;
    sl29Row(list,slItemIconEl(k,st[k],42),
     SLITEMS[k].n+' ×'+st[k]+' (i förrådet)',SLITEMS[k].d,
     mode==='raid'?'Stjäl':'Ta ut',
     mode==='raid'?()=>sl29StealItem(entry,hi,k):()=>sl29TakeItem(k));}
   if(mode==='own'&&(SL2[SLITEM_COUNTER[k]]|0)>0){any=true;
    sl29Row(list,slItemIconEl(k,SL2[SLITEM_COUNTER[k]],42),
     SLITEMS[k].n+' ×'+SL2[SLITEM_COUNTER[k]]+' (i väskan)',SLITEMS[k].d,
     'Lägg in',()=>sl29PutItem(k),true);}
  }
  if(!any)empty(mode==='raid'?'Tomt här — inget att stjäla i den här fliken.'
   :'Tomt här — loota och lägg in så laget delar.');
 }
 sl29ApplySel();
}
function sl29Buttons(){
 if(!sl29El)return[];
 return [...sl29El.querySelectorAll('#sl29List .sl29Act')]
  .filter(b=>b.offsetParent)}
function sl29ApplySel(){
 const btns=sl29Buttons();
 sl29Sel=Math.max(0,Math.min(sl29Sel,Math.max(0,btns.length-1)));
 btns.forEach((b,i)=>{
  b.style.outline=i===sl29Sel?'3px solid #ffd66a':'';
  b.style.outlineOffset=i===sl29Sel?'1px':'';
  if(i===sl29Sel)b.scrollIntoView({block:'nearest'});
 });
 return btns}
function sl29TabMove(d){
 const i=SL29_TABS.findIndex(t=>t[0]===sl29Tab);
 sl29Tab=SL29_TABS[(i+d+SL29_TABS.length)%SL29_TABS.length][0];
 sl29Sel=0;try{snd('coin')}catch(e){}sl29Render();return sl29Tab}
addEventListener('keydown',e=>{
 try{
  if(!sl29El)return;
  const t=e.target;
  if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))return;
  const k=e.key.toLowerCase();
  if(k==='q'){e.preventDefault();e.stopPropagation();sl29TabMove(-1)}
  else if(k==='e'){e.preventDefault();e.stopPropagation();sl29TabMove(1)}
  else if(k>='1'&&k<='5'){e.preventDefault();e.stopPropagation();
   sl29Tab=SL29_TABS[+k-1][0];sl29Sel=0;sl29Render()}
  else if(k==='arrowdown'||k==='s'){e.preventDefault();e.stopPropagation();
   const n=sl29Buttons().length;if(n)sl29Sel=(sl29Sel+1)%n;sl29ApplySel()}
  else if(k==='arrowup'||k==='w'){e.preventDefault();e.stopPropagation();
   const n=sl29Buttons().length;if(n)sl29Sel=(sl29Sel-1+n)%n;sl29ApplySel()}
  else if(k==='enter'||k===' '){e.preventDefault();e.stopPropagation();
   if(!e.repeat){const b=sl29Buttons()[sl29Sel];if(b)b.click()}}
  else if(k==='escape'||k==='b'){e.preventDefault();e.stopPropagation();
   sl29Close()}
 }catch(err){}
},true);
try{const _pp29=padPoll;padPoll=function(){
 try{
  if(sl29El){
   let gp=null;
   try{gp=typeof padPick==='function'?padPick():null}catch(e){}
   if(!gp){const L=navigator.getGamepads?navigator.getGamepads():[];
    for(const p of L)if(p&&p.connected){gp=p;break}}
   if(gp&&gp.buttons){
    const b=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed);
    const edge=i=>b(i)&&!sl29PadPrev[i];
    if(edge(3))sl29TabMove(-1);       /* L1 intern slot 3 */
    if(edge(4))sl29TabMove(1);        /* R1 intern slot 4 */
    const n=sl29Buttons().length;
    if((edge(15)||edge(9))&&n){sl29Sel=(sl29Sel+1)%n;sl29ApplySel()} /* d-pad ner/höger intern */
    if((edge(12)||edge(8))&&n){sl29Sel=(sl29Sel-1+n)%n;sl29ApplySel()}/* d-pad upp/vänster */
    if(edge(0)||edge(10)){const btn=sl29Buttons()[sl29Sel];if(btn)btn.click()} /* A/X intern */
    if(edge(1))sl29Close();           /* B/Cirkel */
    sl29PadPrev=Array.prototype.map.call(gp.buttons,x=>!!(x&&x.pressed));
   }
   return; /* kontrollen styr förrådet, inte gubben */
  }else sl29PadPrev=[];
 }catch(e){}
 return _pp29.apply(this,arguments)}}catch(e){}
/* --- interact vid förrådslådan --- */
try{const _fa29=findAct;findAct=function(){
 try{
  if(hero&&P.dead<=0&&Z){
   const hi=inHouse();
   if(hi>=0&&Math.hypot(6*T-P.x,9*T-P.y)<118){
    const entry=sl25HouseBase(hi);
    if(entry&&sl25IsOwnBase(hi)){
     if(SL2.baseLocked)
      return{k:'sl',l:'🔒 Förrådet — basen är låst',
       f:()=>msg('🔒 Basen är låst (hela laget dog). Rensa huset och '
        +'starta generatorn för att öppna förrådet igen.')};
     return{k:'sl',l:'📦 Öppna förrådet (delat med laget · '
      +sl29Total(SL2.store)+' saker)',
      f:()=>sl29Open('own',hi)};
    }
    if(entry&&!sl25IsOwnBase(hi)){
     if(!raidOpen())
      return{k:'sl',l:'🛡️ '+entry.name+'s förråd — skyddat till 20:00',
       f:()=>msg('🛡️ Förrådet är skyddat utanför plundringstid. '
        +'Du ser lådan, men den kan bara öppnas/plundras '
        +'20:00–22:30 (och barrikaderna måste brytas först).')};
     if(sl25RaidBarr(entry)>0)
      return _fa29.apply(this,arguments); /* bryt barrikad-flödet */
     return{k:'sl',l:'🏴‍☠️ Plundra förrådet · plundringstid',
      f:()=>sl29Open('raid',hi)};
    }
   }
  }
 }catch(e){}
 return _fa29.apply(this,arguments)}}catch(e){}
/* --- fysisk förrådslåda/hylla i basen, synlig för ALLA --- */
try{const _dmi29=drawMobIcons;drawMobIcons=function(){
 const r=_dmi29.apply(this,arguments);
 try{
  const hi=houseAt94();
  if(hi<0||typeof g==='undefined')return r;
  const entry=sl25HouseBase(hi);
  if(!entry&&SL2.baseHouse!==hi)return r; /* bara baser har förråd */
  const own=sl25IsOwnBase(hi);
  const st=own?sl29NormStore(SL2.store):sl29RaidStoreOf(entry);
  const total=sl29Total(st);
  const x=6*T,y=9*T,tm=performance.now()/1000;
  g.save();g.translate(x,y);
  /* skugga + hyllstomme */
  g.fillStyle='rgba(0,0,0,.42)';
  g.beginPath();g.ellipse(0,16,52,13,0,0,7);g.fill();
  g.fillStyle='#4a3421';g.fillRect(-46,-64,92,78);
  g.fillStyle='#5d4229';g.fillRect(-46,-64,92,8);
  g.strokeStyle='rgba(20,11,6,.85)';g.lineWidth=2.4;
  g.strokeRect(-46,-64,92,78);
  /* tre hyllplan med saker efter innehåll */
  const kinds=SL29_KEYS.filter(k=>(st[k]|0)>0).slice(0,9);
  for(let shelf=0;shelf<3;shelf++){
   const sy=-34+shelf*26;
   g.fillStyle='#6e4f30';g.fillRect(-42,sy,84,6);
   g.fillStyle='rgba(255,255,255,.12)';g.fillRect(-42,sy,84,2);
   for(let i=0;i<3;i++){
    const k=kinds[shelf*3+i];
    if(k){g.save();g.translate(-27+i*27,sy-11);g.scale(.62,.62);
     try{slDrawThing(g,k)}catch(e){}g.restore()}
   }
  }
  /* vapen lutade mot hyllan */
  if(st.weapons.length){
   g.strokeStyle='#8a6a42';g.lineWidth=6;g.lineCap='round';
   g.beginPath();g.moveTo(38,14);g.lineTo(52,-38);g.stroke();
   g.fillStyle='#c9a86a';g.beginPath();
   g.ellipse(53,-42,7,10,.5,0,7);g.fill();
  }
  /* låda framför hyllan */
  g.fillStyle='#7a5a34';g.fillRect(-30,2,60,20);
  g.strokeStyle='rgba(20,11,6,.8)';g.lineWidth=2;
  g.strokeRect(-30,2,60,20);
  g.beginPath();g.moveTo(-30,2);g.lineTo(30,22);
  g.moveTo(30,2);g.lineTo(-30,22);g.stroke();
  /* lås / plundringsläge */
  const locked=!own&&!raidOpen();
  g.font='15px system-ui';g.textAlign='center';
  g.fillText(locked?'🔒':(!own&&raidOpen()?'🏴‍☠️':'📦'),0,-70);
  /* skylt med innehållsindikator */
  const label='📦 Förråd · '+total+' saker'
   +(own?'':locked?' · skyddat till 20:00':' · PLUNDRA!');
  g.font='800 12.5px system-ui';
  const wdt=g.measureText(label).width+16;
  g.fillStyle='rgba(12,10,7,.82)';
  g.beginPath();
  if(g.roundRect)g.roundRect(-wdt/2,-96,wdt,20,9);
  else g.rect(-wdt/2,-96,wdt,20);
  g.fill();
  g.strokeStyle=locked?'rgba(140,200,255,.7)'
   :(!own?'rgba(255,120,90,.85)':'rgba(255,214,106,.8)');
  g.lineWidth=1.6;g.stroke();
  g.fillStyle='#ffe9c4';g.fillText(label,0,-82);
  /* mjuk glöd så den syns i mörker */
  g.globalAlpha=.16+.06*Math.sin(tm*2.4);
  g.fillStyle='#ffd97a';g.beginPath();
  g.ellipse(0,-24,58,44,0,0,7);g.fill();
  g.restore();
 }catch(e){}
 return r}}catch(e){}
window.SL29={open:sl29Open,close:sl29Close,tab:()=>sl29Tab,
 tabMove:sl29TabMove,total:()=>sl29Total(SL2.store),
 putItem:sl29PutItem,takeItem:sl29TakeItem,
 putWeapon:sl29PutWeapon,takeWeapon:sl29TakeWeapon,
 state:()=>({store:JSON.parse(JSON.stringify(sl29NormStore(SL2.store))),
  total:sl29Total(SL2.store),open:!!sl29El,tab:sl29Tab,
  mode:sl29Ctx?sl29Ctx.mode:null})};



/* --- v29 BLOD UNDER FIGURER (Robin: blod på mark/vägg ska inte
   ligga över spelaren i overlay). Markblod/pölar/spår/lik/
   landade delar ritas i världslagret (v10Under, före figurerna),
   väggblod på väggen bakom figurer. Bara flygande blodpartiklar
   och flygande delar ritas kort över. --- */
function sl29DrawPart(p){
 g.save();g.translate(p.x,p.y);g.rotate(p.ang);g.lineCap='round';
 g.fillStyle='rgba(74,8,12,.6)';g.beginPath();
 g.ellipse(0,5,p.k==='arm'?20:13,p.k==='arm'?7:6,0,0,7);g.fill();
 if(p.k==='jaw'){
  g.strokeStyle='#e6dcc2';g.lineWidth=5;
  g.beginPath();g.arc(0,0,11,.25,Math.PI-.25);g.stroke();
  g.fillStyle='#f2ecd8';
  for(let i=0;i<6;i++){const a=.45+i*.42;
   g.fillRect(Math.cos(a)*10-1.6,Math.sin(a)*10-4,3.2,5)}
  g.fillStyle='rgba(140,16,24,.85)';g.beginPath();
  g.ellipse(0,3,8,4,0,0,7);g.fill();
 }else{
  g.strokeStyle='#46543a';g.lineWidth=10;
  g.beginPath();g.moveTo(-17,0);g.lineTo(8,2);g.stroke();
  g.fillStyle='#5a0a12';g.beginPath();g.arc(-18,0,6,0,7);g.fill();
  g.strokeStyle='#7a8a62';g.lineWidth=5;
  for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(9,2);
   g.lineTo(19,2+i*5);g.stroke()}
  g.fillStyle='#7a8a62';g.beginPath();g.arc(10,2,5.5,0,7);g.fill();
 }
 g.restore();
}
function sl29GroundBlood(){
 try{
  if(typeof g==='undefined'||!Z||!P)return;
  const now=Date.now();
  /* v27 blodfläckar mark+vägg (bakom figurer) */
  for(const s of SL2.blood27)
   if(s.z===Z.z&&Math.abs(s.x-P.x)<900&&Math.abs(s.y-P.y)<640)
    sl27DrawBloodStain(s);
  const hi=inHouse();
  if(hi>=0){const e=sl27House(hi);
   for(const s of e.blood)sl27DrawBloodStain(s)}
  /* stänk på marken */
  for(const s of slStains){
   const a=Math.max(0,.42*(1-(now-s.t0)/s.life));
   if(a<=0)continue;
   g.fillStyle='rgba(74,8,12,'+a+')';
   const rr=Math.min(s.r,11);
   g.beginPath();g.ellipse(s.x,s.y,rr*1.25,rr*.52,0,0,7);g.fill();
   g.beginPath();g.ellipse(s.x+rr*.8,s.y+2,rr*.55,rr*.3,.5,0,7);g.fill();
  }
  /* knockade zombies blodpöl under kroppen */
  for(const m of mobs)if(m&&m.t<=1&&!m.dead&&sl28Down(m)){
   g.fillStyle='rgba(90,6,12,.45)';g.beginPath();
   g.ellipse(m.x,m.y+8,16,6,0,0,7);g.fill();
   g.beginPath();g.ellipse(m.x+11,m.y+11,8,3.4,.4,0,7);g.fill();
   g.beginPath();g.ellipse(m.x-12,m.y+10,6,2.8,-.3,0,7);g.fill();
  }
  /* fallna zombies: pöl + kropp under fötter */
  for(const c of slCorpses){
   const age=(now-c.t0)/1000;
   const fall=Math.min(1,age/.65),fe=1-Math.pow(1-fall,3);
   const fade=age>5?Math.max(0,1-(age-5)/1.5):1;
   if(fade<=0)continue;
   g.save();g.globalAlpha=fade;
   const pr=10+Math.min(26,age*7);
   g.fillStyle='rgba(64,6,10,.55)';
   g.beginPath();g.ellipse(c.x+Math.cos(c.ang)*16,c.y+6,pr,pr*.42,c.ang,0,7);g.fill();
   g.translate(c.x,c.y);g.rotate(c.ang+Math.PI/2);
   g.scale(1,1-.72*fe);g.translate(0,-6*fe);
   const tw=age<1.4?Math.sin(age*22)*2.2*(1-age/1.4):0;
   g.fillStyle='#3d4a2b';
   g.beginPath();g.ellipse(tw,-24,12,20,0,0,7);g.fill();
   g.fillStyle='#4a5a36';
   g.beginPath();g.arc(tw,-50,8.5,0,7);g.fill();
   g.strokeStyle='#3d4a2b';g.lineCap='round';g.lineWidth=6;
   for(const sd of[-1,1]){
    const fl=age<.8?Math.sin(age*26+sd*2)*14*(1-age/.8):sd*4;
    g.beginPath();g.moveTo(sd*9,-34);g.lineTo(sd*24,-22+fl);g.stroke();
    g.beginPath();g.moveTo(sd*6,-8);g.lineTo(sd*11,8+fl*.4);g.stroke();
   }
   g.fillStyle='rgba(90,10,14,.8)';
   g.beginPath();g.ellipse(tw,-30,6,9,0,0,7);g.fill();
   g.restore();
  }
  /* avhuggna delar på marken under fötter */
  for(const p of sl28Parts)if(p.landed)sl29DrawPart(p);
 }catch(e){}
}
try{const _vu29=v10Under;v10Under=function(tm){
 const r=_vu29.apply(this,arguments);
 sl29GroundBlood();
 return r}}catch(e){}
window.SL29groundBlood=sl29GroundBlood;


/* ===== v30 BUGGFIX: zombies kastar/skjuter visuellt (Robin live).
   ROTORSAK: Mörkervalv-motorns v10-lager (js/9-v10.js) ger ~11%
   av vilda monster role='ranged' och ~6% role='heal' vid spawn
   (mkMobFrom-wrapper), och dess mobAI-wrapper kallar eshot()
   var 1,9 s inom 430 px (projektil i ESH + kite-beteende) resp.
   healTick med beam. v24 spärrade SKADAN (hurtP kräver närhet)
   och rensade aff/vchan/arb + ESH/TEL/UTG var 400 ms, men tog
   aldrig bort m.role — så kastanimationen/projektilen hann synas
   mellan rensningarna. Samma familj: bossMech (TEL-telegrafer
   om boss/rare/wb-flagga), vdBoss/vchan-kanalisering, urTel-
   telegrafer, affix (aff), arena-bot (arb), cast/wind/kT.
   FIX: ta bort beteendet helt — strippa alla sådana fält vid
   spawn och varje tick, gör eshot/bossMech/healTick/urTel/
   drawEsh/drawTel till no-ops, töm ESH/TEL/UTG kontinuerligt.
   Ingen zombie (alla typer/kluster/inbrott/natt) kan någonsin
   starta kast/skjut/spell-animation. Spelarens egna pilar
   (shots k='pil') påverkas inte. */
function sl30Strip(m){
 if(!m)return m;
 try{
  delete m.role;delete m.aff;delete m.vchan;delete m.vdrain;
  delete m.arb;delete m.cast;delete m.chan;delete m.wind;
  delete m.kT;delete m.bph;delete m.bmt;delete m.glades;
  delete m.dk;delete m.vbc;delete m.sb;delete m.boss;
  delete m.rare;delete m.wb;delete m.enr;delete m.intro;
  delete m.flew;delete m.flyT;delete m.hcd;delete m.cfx;
  delete m.sp0;delete m.vbuf;delete m.vdx;delete m.hard;
  if(m.db)for(const k of['poison','burn','silence','freeze',
   'fear','dazed','bleed','slow'])delete m.db[k];
 }catch(e){}
 return m}
function sl30ClearFx(){
 try{if(typeof ESH!=='undefined'&&Array.isArray(ESH))ESH.length=0}catch(e){}
 try{if(typeof TEL!=='undefined'&&Array.isArray(TEL))TEL.length=0}catch(e){}
 try{if(typeof UTG!=='undefined'&&Array.isArray(UTG))UTG.length=0}catch(e){}
 try{if(typeof raAoe!=='undefined'&&raAoe&&raAoe.clear)raAoe.clear()}catch(e){}
}
/* vid spawn */
try{const _mk30=mkMobFrom;mkMobFrom=function(){
 const m=_mk30.apply(this,arguments);
 return sl30Strip(m)}}catch(e){}
/* varje tick, före motorns AI */
try{const _ai30=mobAI;mobAI=function(m,dt){
 sl30Strip(m);sl30ClearFx();
 return _ai30.apply(this,arguments)}}catch(e){}
/* källorna själva avstängda */
try{eshot=function(){}}catch(e){}
try{bossMech=function(){}}catch(e){}
try{healTick=function(){}}catch(e){}
try{urTel=function(){}}catch(e){}
try{drawEsh=function(){}}catch(e){}
try{drawTel=function(){}}catch(e){}
/* bälte och hängslen: svep alla zombies + arrayer regelbundet
   (inbrott/natt/kluster spawnar via samma vägar, men även om
   någon annan väg sätter fält i efterhand rensas de här) */
function sl30Sweep(){
 try{
  if(typeof mobs!=='undefined'&&Array.isArray(mobs))
   for(const m of mobs)sl30Strip(m);
  sl30ClearFx();
  if(typeof P!=='undefined'&&P&&P.db)
   for(const k of['poison','burn','silence','freeze','fear',
    'dazed','bleed','slow'])delete P.db[k];
 }catch(e){}
}
sl30Sweep();setInterval(sl30Sweep,250);
window.SL30={strip:sl30Strip,sweep:sl30Sweep,
 state:()=>({mobs:(typeof mobs!=='undefined'?mobs:[]).length,
  ranged:(typeof mobs!=='undefined'?mobs:[])
   .filter(m=>m&&(m.role||m.aff||m.vchan||m.arb||m.cast)).length,
  esh:(typeof ESH!=='undefined'&&Array.isArray(ESH))?ESH.length:-1,
  tel:(typeof TEL!=='undefined'&&Array.isArray(TEL))?TEL.length:-1,
  utg:(typeof UTG!=='undefined'&&Array.isArray(UTG))?UTG.length:-1})};



/* ===== v31 STEG 4/4: NATTEN + JEEPBUGGFIX (Robin godkände 1-4
   2026-12-26 22:17 + Zomboid + jeepbugg 2026-12-27 00:01).
   JEEPBUGG rotorsak: påkörningen träffade VARJE frame så länge
   zombien var inom 72 px (26 skada/frame, stagger-hastigheten
   skrevs över varje frame, riktning från jeepens centrum i
   stället för körriktningen), motorns hitMob flyttade zombien
   7 px direkt och spelar-separationen knuffade ut hela
   överlappet i en frame — tillsammans såg det ut som teleport/
   snap och zombien kunde fastna i bilen. FIX: en träff per
   passage, impuls efter fart i bilens riktning, mjuk fysik
   (hastighet+friktion+rull+ligg+reser sig långsamt på SAMMA
   plats) för jeep/slag/skott/pil/knockdown. Ingen positions-
   snap någonstans: move() kapas för zombies och hitMob:s
   direkta 7 px blir hastighet i stället. Zombie väjer aldrig
   för bil — den går långsamt mot ljudet.
   NATTEN: zombies dras till ljus/ljud/bas (generator/eld/
   ficklampa/skott/jeep), fler i centrum på natten, klustret
   vandrar centrum/sjukhus/bas, minne av senast sedda plats +
   gruppen drar varandra, riktigt mörker (sikt begränsad,
   ficklampans kon med skuggor, svagt månljus, ljus genom
   fönster/dörr, gardiner blockerar), ficklampa+batterier
   (loot, tar slut, blinkar, byt batteri), dimma/regn/snö
   påverkar sikt, haltar/blöder synligt vid rivsår/lågt liv,
   panik värre på natten, skymningsvarning + gryning lugnar.
   Dag loota / natt håll bas. 18 vinklar + små HUD kvar. ===== */
SL2.torch=SL2.torch||0;SL2.battery=SL2.battery||0;
SL2.torchCharge=SL2.torchCharge==null?60:SL2.torchCharge;
SL2.torchOn=SL2.torchOn?1:0;
SL2.store=SL2.store||{};SL2.store.torch=SL2.store.torch||0;
SL2.store.battery=SL2.store.battery||0;
try{if(typeof sl25StoreKeys!=='undefined'){
 if(!sl25StoreKeys.includes('torch'))sl25StoreKeys.push('torch');
 if(!sl25StoreKeys.includes('battery'))sl25StoreKeys.push('battery');
}}catch(e){}
try{MT[0].beast=0;MT[1].beast=0}catch(e){} /* zombie flyr/väjer aldrig */
/* --- items: ficklampa + batterier (riktiga items som allt loot) --- */
SLITEMS.torch={n:'Ficklampa',icon:'🔦',use:'Tänd/släck',
 d:'Ljuskon i mörkret — men zombies ser ljuset. Batteriet tar slut'};
SLITEMS.battery={n:'Batterier',icon:'🔋',use:'Byt batteri',
 d:'Nya batterier till ficklampan'};
SLITEM_COUNTER.torch='torch';SLITEM_COUNTER.battery='battery';
SLITEM_SLOT.torch='ring';SLITEM_SLOT.battery='ring';
SLITEM_BASE.torch='Amulett';SLITEM_BASE.battery='Amulett';
try{SL28_CAT.material.push('torch','battery')}catch(e){}
try{const _dt31=slDrawThing;slDrawThing=function(q,kind){
 if(kind!=='torch'&&kind!=='battery')return _dt31(q,kind);
 const OL='#140b06';q.lineJoin='round';q.lineCap='round';
 const R=(x,y,w,h,f,r)=>{q.beginPath();q.roundRect(x,y,w,h,r||3);
  q.fillStyle=f;q.fill();q.strokeStyle=OL;q.lineWidth=2.2;q.stroke()};
 if(kind==='torch'){
  q.save();q.rotate(-.6);
  R(-7,-4,14,26,'#3a4148',4);R(-11,-16,22,13,'#565f68',3);
  q.beginPath();q.arc(0,-10,6.5,0,7);q.fillStyle='#ffe9a8';q.fill();
  q.strokeStyle=OL;q.lineWidth=2;q.stroke();
  q.fillStyle='rgba(255,233,168,.35)';q.beginPath();
  q.moveTo(-6,-16);q.lineTo(6,-16);q.lineTo(13,-30);q.lineTo(-13,-30);
  q.closePath();q.fill();
  R(-3,4,6,7,'#c94a3a',2);q.restore();
 }else{
  for(const dx of[-9,5]){
   R(dx,-14,12,30,'#2e4a3a',3);R(dx,-14,12,9,'#c9a86a',2);
   q.fillStyle='#efe3c4';q.font='900 13px system-ui';q.textAlign='center';
   q.fillText('+',dx+6,8);
  }
 }
};window.SLdrawThing=slDrawThing}catch(e){}
/* loot: ficklampa/batterier i polis/verkstad/sjukhus/villor */
try{
 RESPAWN_H.torch=48;RESPAWN_H.battery=24;
 HOUSES.forEach((h,i)=>{
  const kind=h[5],z='lindhus:'+i;
  const add=(k,n,x,y)=>LOOT.push({id:'h31_'+i+'_'+k,z,x,y,k,n});
  if(kind==='polis'){add('torch','Ta ficklampa · Polisstationen',8,9);
   add('battery','Ta batterier · Polisstationen',14,9)}
  else if(kind==='verkstad'||kind==='industri'||kind==='lager'){
   add('battery','Ta batterier · '+h[4],9,9);
   if(kind==='verkstad')add('torch','Ta ficklampa · Verkstaden',6,9)}
  else if(kind==='sjukhus'){add('battery','Ta batterier · Sjukhuset',14,9)}
  else if(kind==='mat'){add('battery','Ta batterier · Mataffären',14,9)}
  else if(kind==='villa'&&i%3===0)add('torch','Ta ficklampa · '+h[4],13,7);
  else if(kind==='villa'&&i%3===1)add('battery','Ta batterier · '+h[4],13,7);
 });
}catch(e){}
try{const _lp31=slLootPickup;slLootPickup=function(l){
 if(l&&(l.k==='torch'||l.k==='battery')){
  if(!lootReady(l))return false;
  if(l.k==='torch'){SL2.torch++;
   if(SL2.torch===1)SL2.torchCharge=Math.max(SL2.torchCharge,60);
   msg('🔦 Ficklampa i väskan (batteri '+Math.round(SL2.torchCharge)
    +'%). Tänd med 🔦-knappen, F eller väskan — zombies ser ljuset!')}
  else{SL2.battery++;msg('🔋 Batterier i väskan ×'+SL2.battery
   +' — byt i väskan när ficklampan blinkar')}
  SL2.lootTaken[l.id]=Date.now();
  try{snd('coin')}catch(e){}
  try{slItemSync()}catch(e){}
  dirty=1;try{save()}catch(e){}saveSL();drawHUD();sl31TorchBtn();
  return true;
 }
 return _lp31.apply(this,arguments)}}catch(e){}
/* --- dygn/mörker/väder --- */
let sl31WeatherOverride=null,sl31PhaseSeen=null,sl31DarkCache=0;
function sl31Phase(){return sl27Phase()}
function sl31Dark(){
 const p=sl31Phase();let d;
 if(p>=.62&&p<.97)d=1;                       /* natt */
 else if(p>=.54&&p<.62)d=(p-.54)/.08;        /* skymning */
 else if(p>=.97)d=1-(p-.97)/.03*.7;          /* gryning börjar */
 else if(p<.06)d=.3*(1-p/.06);               /* gryning klarnar */
 else d=0;
 sl31DarkCache=Math.max(0,Math.min(1,d));return sl31DarkCache;
}
const sl31Night=()=>sl31Dark()>.55;
function sl31Weather(){
 if(sl31WeatherOverride)return sl31WeatherOverride;
 try{if(sl26Raining())return 'regn'}catch(e){}
 const slot=Math.floor(Date.now()/600e3);
 const r=((slot*2654435761)>>>0)%100;
 return r<16?'dimma':r<30?'snö':'klart';
}
/* sikt: hur långt spelaren ser (px) */
function sl31Sight(){
 const w=sl31Weather(),dark=sl31Dark();
 let s=dark>.55?165:dark>.1?340:900;         /* månljus svagt */
 if(w==='dimma')s=Math.min(s,dark>.55?105:150);
 else if(w==='regn')s=Math.min(s,300);
 else if(w==='snö')s=Math.min(s,250);
 if(SL2.torchOn&&SL2.torch>0&&SL2.torchCharge>0)s=Math.max(s,430);
 return s;
}
/* hur långt zombien upptäcker spelaren */
function sl31ZombieSight(){
 const w=sl31Weather(),dark=sl31Dark();
 let s=310;
 if(dark>.55)s=SL2.torchOn&&SL2.torchCharge>0?540:185;
 else if(dark>.1)s=SL2.torchOn?420:260;
 if(w==='dimma')s=Math.min(s,175);
 else if(w==='regn')s=Math.min(s,240);
 else if(w==='snö')s=Math.min(s,230);
 return s;
}
/* --- ficklampa --- */
let sl31TorchMsgT=0;
function sl31TorchToggle(){
 if((SL2.torch||0)<1){msg('Du har ingen ficklampa — loota polisstationen, verkstaden eller villor.');return false}
 if(!SL2.torchOn&&SL2.torchCharge<=0){
  if((SL2.battery||0)>0){SL2.battery--;SL2.torchCharge=100;
   msg('🔋 Du byter batteri — ficklampan lyser starkt igen. Batterier kvar '+SL2.battery)}
  else{msg('🔦 Ficklampan är död — batteriet är slut. Leta batterier (verkstad/polis/mataffär).');return false}
 }
 SL2.torchOn=SL2.torchOn?0:1;
 msg(SL2.torchOn?'🔦 Ficklampan tänd — du ser långt, men zombies dras till ljuset.'
  :'🔦 Ficklampan släckt — mörkret döljer dig, men du ser knappt.');
 try{snd('click')}catch(e){}
 saveSL();sl31TorchBtn();return true;
}
function sl31BatterySwap(){
 if((SL2.torch||0)<1){msg('Ingen ficklampa att byta batteri i.');return false}
 if((SL2.battery||0)<1){msg('Inga batterier i väskan — loota verkstad/polis/mataffär.');return false}
 SL2.battery--;SL2.torchCharge=100;
 msg('🔋 Nytt batteri i ficklampan (100%). Batterier kvar '+SL2.battery);
 try{snd('coin')}catch(e){}
 saveSL();sl31TorchBtn();return true;
}
try{const _use31=slUseItem;slUseItem=function(k){
 if(k==='torch'){const r=sl31TorchToggle();
  try{slItemSync();drawHUD();if(typeof pnlK!=='undefined'&&pnlK==='inv')renderPnl()}catch(e){}
  return r}
 if(k==='battery'){const r=sl31BatterySwap();
  try{slItemSync();drawHUD();if(typeof pnlK!=='undefined'&&pnlK==='inv')renderPnl()}catch(e){}
  return r}
 return _use31.apply(this,arguments)}}catch(e){}
/* diskret knapp nere vänster ovanför joysticken */
function sl31TorchBtn(){
 let el=document.getElementById('sl31Torch');
 if(!el){
  el=document.createElement('button');el.id='sl31Torch';
  el.style.cssText='position:fixed;left:10px;bottom:118px;z-index:60;'
   +'min-width:52px;height:44px;border-radius:14px;'
   +'border:1px solid rgba(255,220,150,.45);'
   +'background:rgba(18,16,12,.55);color:#ffe9c4;'
   +'font:800 15px system-ui;padding:2px 8px;cursor:pointer;'
   +'touch-action:manipulation;-webkit-tap-highlight-color:transparent';
  el.addEventListener('click',e=>{e.stopPropagation();sl31TorchToggle()});
  document.body.append(el);
 }
 const has=(SL2.torch||0)>0&&document.body.classList.contains('playing');
 el.style.display=has?'block':'none';
 if(has){
  const c=Math.round(SL2.torchCharge);
  el.textContent=(SL2.torchOn?'🔦':'🔦̸')+' '+c+'%';
  el.style.opacity=SL2.torchOn?'1':'.72';
  el.style.borderColor=c<18?'rgba(255,90,70,.8)':'rgba(255,220,150,.45)';
 }
}
document.addEventListener('keydown',e=>{
 if((e.key==='f'||e.key==='F')&&document.body.classList.contains('playing')
  &&!(typeof pnlK!=='undefined'&&pnlK))sl31TorchToggle();
});
/* handkontroll: R3 (knapp 11) tänd/släck */
let sl31PadPrev=false;
setInterval(()=>{
 try{
  const gp=navigator.getGamepads?[...navigator.getGamepads()]
   .find(g=>g&&g.connected):null;
  const on=!!(gp&&gp.buttons&&gp.buttons[11]&&gp.buttons[11].pressed);
  if(on&&!sl31PadPrev&&document.body.classList.contains('playing'))
   sl31TorchToggle();
  sl31PadPrev=on;
 }catch(e){}
},80);
/* --- MJUK FYSIK: hastighet, friktion, rull, ligg, reser sig --- */
let sl31PhysFlag=false;
function sl31Impulse(m,vx,vy,hard){
 if(!m||m.dead||m.t>1)return;
 if(m.slCluster){vx*=.22;vy*=.22}            /* klustret är tungt */
 const cur=m.slVel;
 if(cur&&(cur.phase==='roll'||cur.phase==='stagger')){
  cur.vx+=vx;cur.vy+=vy;
  cur.peak=Math.max(cur.peak,Math.hypot(cur.vx,cur.vy));
  return;
 }
 const sp=Math.hypot(vx,vy);
 m.slVel={vx,vy,peak:sp,roll:0,ang:Math.atan2(vy,vx),
  phase:sp>200?'roll':'stagger',t0:Date.now(),
  lieUntil:0,riseFrom:0,hard:!!hard};
}
window.SL31impulse=sl31Impulse;
/* all knockback (slag/skott/pil/knuff) = hastighet, aldrig snap */
try{const _stag31=slStagger;slStagger=function(m,ang,power){
 if(m&&m.t<=1&&!m.dead){
  sl31Impulse(m,Math.cos(ang)*power,Math.sin(ang)*power,power>300);
  return;
 }
 return _stag31.apply(this,arguments)}}catch(e){}
/* motorns hitMob flyttar 7 px direkt — gör det till hastighet */
try{const _hm31=hitMob;hitMob=function(m,d,crit,src){
 const ox=m?m.x:0,oy=m?m.y:0;
 const r=_hm31.apply(this,arguments);
 try{if(m&&m.t<=1&&!m.dead){
  const dx=m.x-ox,dy=m.y-oy;
  if(dx||dy){m.x=ox;m.y=oy;sl31Impulse(m,dx*15,dy*15,false)}
 }}catch(e){}
 return r}}catch(e){}
/* move() kapas för zombies: ingen förflyttning >10 px i en frame
   (separation/flank/knuff blir mjuk i stället för snap) */
try{const _mv31=move;move=function(e,dx,dy,mob){
 try{
  if(e&&e!==P&&e.t!=null&&e.t<=1&&!sl31PhysFlag){
   if(typeof slInJeep!=='undefined'&&slInJeep>=0&&P
    &&Math.hypot(e.x-P.x,e.y-P.y)<42)return; /* v33: shufflar fram till jeepen och klöser den, går aldrig in i hytten */
   /* v32: hård fartgräns. Token bucket: zombie max ~62 px/s totalt
      (egen gång + separation + knuffar), kluster ~44. Spelaren går 185. */
   const nowB=performance.now();
   const rate=e.slCluster?38:50; /* v33 stramare shuffle-tak */
   if(e.slMoveT==null){e.slMoveT=nowB;e.slMoveTok=3}
   e.slMoveTok=Math.min(2,(e.slMoveTok||0)+rate*(nowB-e.slMoveT)/1000);
   e.slMoveT=nowB;
   const budget=Math.max(0,e.slMoveTok);
   const d=Math.hypot(dx,dy);
   if(d>budget){if(budget<=.01)return;dx*=budget/d;dy*=budget/d}
   e.slMoveTok-=(Math.hypot(dx,dy));
   /* trög vändning: rörelseriktningen svänger max ~2 rad/s */
   const dd=Math.hypot(dx,dy);
   if(dd>.05){
    const want=Math.atan2(dy,dx);
    if(e.slDir==null)e.slDir=want;
    let diff=want-e.slDir;
    while(diff>Math.PI)diff-=Math.PI*2;
    while(diff<-Math.PI)diff+=Math.PI*2;
    const maxTurn=2.0*Math.max(.008,Math.min(.05,(nowB-(e.slDirT||nowB))/1000||.016));
    e.slDir+=Math.max(-maxTurn,Math.min(maxTurn,diff));
    e.slDirT=nowB;
    dx=Math.cos(e.slDir)*dd;dy=Math.sin(e.slDir)*dd;
   }
  }
 }catch(err){}
 return _mv31.call(this,e,dx,dy,mob)}}catch(e){}
let sl31PhysT=performance.now(),sl31MaxJump=0;
(function sl31PhysLoop(ts){
 requestAnimationFrame(sl31PhysLoop);
 const now=performance.now();
 const dt=Math.min(.033,Math.max(.001,(now-sl31PhysT)/1000));
 sl31PhysT=now;
 try{
  if(typeof mobs==='undefined')return;
  for(const m of mobs){
   const v=m&&m.slVel;if(!v||m.dead)continue;
   const ox=m.x,oy=m.y;
   if(v.phase==='roll'||v.phase==='stagger'){
    const sp=Math.hypot(v.vx,v.vy);
    /* substeps: max ~6 px per steg, väggar stoppar mjukt */
    const steps=Math.max(1,Math.ceil(sp*dt/6));
    sl31PhysFlag=true;
    for(let i=0;i<steps;i++){
     const sx=v.vx*dt/steps,sy=v.vy*dt/steps;
     try{
      if(!blocked(m.x+sx,m.y+sy,m.r||14)){m.x+=sx;m.y+=sy}
      else if(!blocked(m.x+sx,m.y,m.r||14)){m.x+=sx;v.vy*=.35}
      else if(!blocked(m.x,m.y+sy,m.r||14)){m.y+=sy;v.vx*=.35}
      else{v.vx*=.25;v.vy*=.25;break}
     }catch(e){m.x+=sx;m.y+=sy}
    }
    sl31PhysFlag=false;
    v.roll+=sp*dt/17;                       /* rullar */
    /* friktion: marken bromsar, hårdare ju fortare */
    const dec=(v.phase==='roll'?300:520)+sp*1.15;
    const nsp=Math.max(0,sp-dec*dt);
    if(sp>0){v.vx*=nsp/sp;v.vy*=nsp/sp}
    if(nsp<52&&v.phase==='roll'){
     /* ligger kvar där den stannade, reser sig långsamt */
     v.phase='lie';v.vx=0;v.vy=0;
     const lieMs=2100+Math.min(1500,v.peak*2.2);
     v.lieUntil=Date.now()+lieMs;v.riseFrom=v.lieUntil-1250;
     m.slDown={t0:Date.now(),until:v.lieUntil,ang:v.ang};
     m.acd=Math.max(m.acd||0,1.4);
     try{pop(m.x,m.y-70,'⬇ Omkullkastad!','#ffb1a1')}catch(e){}
    }else if(nsp<14&&v.phase==='stagger'){
     m.slVel=null;
    }
   }else if(v.phase==='lie'){
    v.vx=0;v.vy=0;                          /* ligger stilla */
    if(Date.now()>=v.riseFrom)v.phase='rise';
   }else if(v.phase==='rise'){
    v.vx=0;v.vy=0;                          /* reser sig på plats */
    if(Date.now()>=v.lieUntil){
     m.slVel=null;
     if(m.slDown&&Date.now()>=m.slDown.until)m.slDown=null;
     m.acd=Math.max(m.acd||0,.9);
    }
   }
   const jump=Math.hypot(m.x-ox,m.y-oy);
   if(jump>sl31MaxJump)sl31MaxJump=jump;
  }
 }catch(e){}
})();
/* rita rull/ligg/reser sig + knockdown mjukt in/ut (aldrig snap) */
try{const _dm31=drawMob;drawMob=function(m,tm){
 try{
  if(m&&m.t<=1&&!m.dead){
   const v=m.slVel;
   let rot=0,sy=1,dy=0;
   if(v&&v.phase==='roll'){
    rot=Math.sin(v.roll)*.85;dy=-Math.abs(Math.sin(v.roll))*7;
    sy=1-.3*Math.abs(Math.sin(v.roll));
   }else if(v&&(v.phase==='lie'||v.phase==='rise')){
    const now=Date.now();
    let p; /* 0=ligger, 1=står; fall-in första 320 ms */
    const t0=m.slDown?m.slDown.t0:now;
    const fallIn=Math.min(1,Math.max(0,(now-t0)/320));
    p=v.phase==='rise'
     ?Math.min(1,Math.max(0,(now-v.riseFrom)/1250)):0;
    const lie=1-p;
    rot=(v.ang+Math.PI/2)*lie*fallIn*.92;
    sy=1-.58*lie*fallIn;dy=4*lie*fallIn;
   }else if(m.slDown&&typeof sl28Down==='function'&&sl28Down(m)){
    /* v28-knockdown: mjukt fall + långsam uppstigning */
    const now=Date.now(),t0=m.slDown.t0||now,until=m.slDown.until;
    const fallIn=Math.min(1,Math.max(0,(now-t0)/340));
    const riseP=until-now<1150?1-(until-now)/1150:0;
    const lie=fallIn*(1-riseP);
    rot=((m.slDown.ang||0)+Math.PI/2)*lie*.92;
    sy=1-.58*lie;dy=4*lie;
   }
   /* dimma: zombie tonar fram ur dimman, poppar aldrig */
   let alpha=1;
   if(sl31Weather()==='dimma'&&typeof P!=='undefined'&&P){
    const d=Math.hypot(m.x-P.x,m.y-P.y),s=sl31Sight();
    alpha=d<s*.55?1:Math.max(.06,1-(d-s*.55)/(s*.75));
   }
   if(rot||sy!==1||dy||alpha<1){
    g.save();
    if(alpha<1)g.globalAlpha=alpha;
    g.translate(m.x,m.y+dy);g.rotate(rot);g.scale(1,sy);
    g.translate(-m.x,-m.y);
    const saveDown=m.slDown;m.slDown=null; /* vi ritar ligget själva */
    const r=_dm31.apply(this,arguments);
    m.slDown=saveDown;
    g.restore();
    /* v33: ingen metatext över omkull-zombie */
    return r;
   }
  }
 }catch(e){}
 return _dm31.apply(this,arguments)}}catch(e){}
/* --- zombie-AI: minne, grupp, ljus/ljud, kluster-vandring --- */
const SL31_CENTRE={x:97*T,y:105*T},SL31_HOSP={x:153*T,y:72*T};
let sl31ClusterTarget=null,sl31ClusterIdx=0,sl31GroupMsgT=0;
function sl31BaseDoor(){
 try{
  if(SL2.baseHouse>=0&&HOUSES[SL2.baseHouse]){
   const h=HOUSES[SL2.baseHouse];
   return{x:(h[0]+Math.floor(h[2]/2)+.5)*T,y:(h[1]+h[3])*T+30};
  }
 }catch(e){}
 return null;
}
function sl31LightSources(){
 const src=[];const dark=sl31Dark();
 try{
  if(SL2.torchOn&&SL2.torch>0&&SL2.torchCharge>0&&P)
   src.push({x:P.x,y:P.y,r:dark>.1?560:260,k:'ficklampa',aggroR:270});
  if(typeof slInJeep!=='undefined'&&slInJeep>=0&&SL2.jeeps[slInJeep]){
   const j=SL2.jeeps[slInJeep];
   src.push({x:j.x,y:j.y,r:640,k:'jeep',aggroR:330});
  }
  const door=sl31BaseDoor();
  if(door){
   let leak=0;try{leak=sl27LightLeak(SL2.baseHouse)}catch(e){}
   const gen=!!SL2.gen,fire=typeof sl26FireLit==='function'&&sl26FireLit();
   if((gen||fire)&&leak>0)
    src.push({x:door.x,y:door.y,r:170+760*leak,k:gen?'generator':'eld',
     aggroR:150+260*leak,leak});
   else if(gen||fire)
    src.push({x:door.x,y:door.y,r:150,k:'ljud-bas',aggroR:90,leak:0});
  }
 }catch(e){}
 return src;
}
function sl31Steer(m,tx,ty,sp,dt){
 const dx=tx-m.x,dy=ty-m.y,d=Math.hypot(dx,dy)||1;
 if(d<26)return true;
 try{
  if(typeof mobPathStep==='function')mobPathStep(m,tx,ty,sp,dt);
  else move(m,dx/d*sp*dt,dy/d*sp*dt,1);
 }catch(e){try{move(m,dx/d*sp*dt,dy/d*sp*dt,1)}catch(err){}}
 m.wa=Math.atan2(dy,dx);
 return d<60;
}
try{const _ai31=mobAI;mobAI=function(m,dt){
 try{
  if(m&&m.t<=1&&!m.dead&&typeof P!=='undefined'&&P&&P.dead<=0){
   const v=m.slVel;
   if(v&&(v.phase==='roll'||v.phase==='lie'||v.phase==='rise')){
    m.acd=Math.max(m.acd||0,.4);m.hit-=dt;return; /* fysiken styr */
   }
   const now=Date.now();
   const dP=Math.hypot(P.x-m.x,P.y-m.y);
   const sight=sl31ZombieSight();
   let sees=false;
   try{sees=dP<sight&&losClear(m.x,m.y,P.x,P.y)
    &&!(typeof slInJeep!=='undefined'&&slInJeep>=0&&dP>120)}catch(e){}
   if(sees){
    m.slMem={x:P.x,y:P.y,t:now};
    if(dP<sight*.92&&(!m.aggro||now-(m.slGroupT||0)>4000)){
     m.aggro=1;m.slGroupT=now;
     /* gruppen drar varandra: närliggande får samma minne */
     let pulled=0;
     for(const o of mobs){
      if(o===m||o.dead||o.t>1||o.aggro)continue;
      if(Math.hypot(o.x-m.x,o.y-m.y)<270){
       o.slMem={x:P.x,y:P.y,t:now};o.hx=P.x;o.hy=P.y;
       if(Math.random()<.75)o.aggro=1;
       pulled++;
      }
     }
     if(pulled&&now-sl31GroupMsgT>9000){
      sl31GroupMsgT=now;
      msg('🧟 En zombie såg dig — stönet drar de andra i gruppen!');
     }
    }
   }
   /* ljus/ljud drar: undersök källan, aggro nära */
   if(!m.aggro){
    for(const s of sl31LightSources()){
     const d=Math.hypot(s.x-m.x,s.y-m.y);
     if(d<s.r){
      m.slMem={x:s.x,y:s.y,t:now,k:s.k};
      m.hx=s.x;m.hy=s.y;
      if(d<s.aggroR)m.aggro=1;
      break;
     }
    }
   }
   /* klustret vandrar långsamt centrum/sjukhus/bas på natten */
   if(m.slCluster&&!m.aggro&&dP>320){
    if(!sl31ClusterTarget||Math.hypot(sl31ClusterTarget.x-m.x,
        sl31ClusterTarget.y-m.y)<90){
     const spots=[SL31_CENTRE,SL31_HOSP,sl31BaseDoor()||SL31_CENTRE];
     sl31ClusterIdx=(sl31ClusterIdx+1)%spots.length;
     sl31ClusterTarget=spots[sl31ClusterIdx];
    }
    m.hx=sl31ClusterTarget.x;m.hy=sl31ClusterTarget.y;
    if(sl31Dark()>.1||dP>700){
     sl31Steer(m,sl31ClusterTarget.x,sl31ClusterTarget.y,24,dt);
     m.acd=Math.max(m.acd||0,.3);return;
    }
   }
   /* minne: gå till senast sedda platsen och leta där */
   if(!m.aggro&&m.slMem&&now-m.slMem.t<50000&&dP>sight){
    const arrived=sl31Steer(m,m.slMem.x,m.slMem.y,
     Math.min(42,(m.sp||40)*1.05),dt);
    m.hx=m.slMem.x;m.hy=m.slMem.y;
    if(arrived&&now-m.slMem.t>14000)m.slMem=null; /* letat klart */
    m.acd=Math.max(m.acd||0,.3);
    if(!arrived)return;
   }
   /* natten: fler dras mot centrum när de inget annat har */
   if(!m.aggro&&sl31Night()&&!m.slMem
    &&Math.hypot(m.x-SL31_CENTRE.x,m.y-SL31_CENTRE.y)>420
    &&Math.hypot(P.x-SL31_CENTRE.x,P.y-SL31_CENTRE.y)<1100
    &&(m.cid||'').startsWith('alv:')&&!(m.cid||'').includes('hus')){
    m.hx=SL31_CENTRE.x+((hash(m.cid+'cx')%17)-8)*T;
    m.hy=SL31_CENTRE.y+((hash(m.cid+'cy')%13)-6)*T;
   }
   const wasAggro=!!m.aggro;
   const r=_ai31.apply(this,arguments);
   /* mörker/dimma: motorn aggrar på 310 — begränsa till sikten */
   if(!wasAggro&&m.aggro&&!sees&&dP>sight
    &&!(m.slMem&&now-m.slMem.t<6000))m.aggro=0;
   /* gryning/dag lugnar: långt borta + inget minne = släpper */
   if(m.aggro&&sl31Dark()<.15&&dP>380
    &&!(m.slMem&&now-m.slMem.t<8000))m.aggro=0;
   return r;
  }
 }catch(e){}
 return _ai31.apply(this,arguments)}}catch(e){}
/* panik värre på natten/dimma */
try{const _pan31=sl28Panic;sl28Panic=function(){
 const base=_pan31.apply(this,arguments);
 if(base)return 1;
 try{
  if((sl31Night()||sl31Weather()==='dimma')&&typeof mobs!=='undefined'&&P){
   const near=mobs.filter(m=>!m.dead&&m.t<=1&&!sl28Down(m)
    &&Math.hypot(m.x-P.x,m.y-P.y)<230);
   if(near.length>=2)return 1;
   if(near.length>=1&&P.hp<42)return 1;
  }
 }catch(e){}
 return 0}}catch(e){}
/* --- natten: fler zombies i centrum, skymning/gryning, batteri --- */
let sl31Tick=0,sl31NightSpawned=[];
setInterval(()=>{
 try{
  sl31TorchBtn();
  if(typeof hero==='undefined'||!hero||!P||P.dead>0
   ||!document.body.classList.contains('playing'))return;
  sl31Tick++;
  const p=sl31Phase(),dark=sl31Dark(),w=sl31Weather();
  /* skymning/gryning-varningar (små, en gång per övergång) */
  const band=p>=.54&&p<.62?'skymning':p>=.62&&p<.97?'natt'
   :p>=.97||p<.06?'gryning':'dag';
  if(sl31PhaseSeen&&band!==sl31PhaseSeen){
   if(band==='skymning')msg('🌆 Skymning över Älvudden — snart mörkt. Loota klart eller håll basen. Ficklampa?');
   else if(band==='natt')msg('🌙 Natten faller. Zombies dras till ljus och ljud — gardiner för, eller släck.');
   else if(band==='gryning')msg('🌅 Gryning — zombies lugnar sig och släpper jakten. Dags att loota.');
  }
  sl31PhaseSeen=band;
  /* ficklampans batteri */
  if(SL2.torchOn&&SL2.torch>0){
   SL2.torchCharge=Math.max(0,SL2.torchCharge-100/(12*60));
   if(SL2.torchCharge<18&&SL2.torchCharge>0
    &&Date.now()-sl31TorchMsgT>20000){
    sl31TorchMsgT=Date.now();
    msg('🔦 Ficklampan blinkar — batteriet tar snart slut'
     +((SL2.battery||0)>0?' (byt i väskan).':'! Leta batterier.'));
   }
   if(SL2.torchCharge<=0){
    SL2.torchOn=0;
    msg('🔦 Ficklampan dog — batteriet är slut.'
     +((SL2.battery||0)>0?' Byt batteri i väskan.':' Leta batterier!'));
    saveSL();
   }
   if(sl31Tick%5===0)saveSL();
  }
  /* regn fyller tunnor (v26) — vädret är samma regn */
  if(w==='regn'&&sl31WeatherOverride==='regn'){
   for(let i=0;i<HOUSES.length;i++)
    SL2.barrels[i]=Math.min(8,(SL2.barrels[i]||0)+.02);
  }
  /* haltar/blöder: långsammare + blodspår */
  const limp=(SL2.wounds||0)>0||P.hp<36;
  if(limp&&typeof slInJeep!=='undefined'&&slInJeep<0){
   window.SLmoveMul=Math.min(window.SLmoveMul||1,
    (SL2.wounds||0)>=3?.68:.8);
   if(sl31Tick%3===0&&Math.hypot(P.x-(P.px||P.x),P.y-(P.py||P.y))>2)
    slStains.push({x:P.x+(Math.random()-.5)*10,y:P.y+8,
     r:2+Math.random()*3,t0:Date.now(),life:14000});
  }
  /* fler i centrum på natten: vandrar in från mörkret, aldrig
     synligt (<520 px), tak så det inte blir orimligt */
  if(band==='natt'&&Z&&slOutdoor()&&sl31Tick%2===0){
   const dCentre=Math.hypot(P.x-SL31_CENTRE.x,P.y-SL31_CENTRE.y);
   const inCentre=mobs.filter(m=>!m.dead&&m.t<=1
    &&Math.hypot(m.x-SL31_CENTRE.x,m.y-SL31_CENTRE.y)<520).length;
   if(dCentre<1150&&inCentre<11&&mobs.length<30){
    for(let att=0;att<14;att++){
     const a=Math.random()*6.28,dd=560+Math.random()*200;
     const sx=SL31_CENTRE.x+Math.cos(a)*dd,sy=SL31_CENTRE.y+Math.sin(a)*dd;
     if(Math.hypot(sx-P.x,sy-P.y)>540&&!blocked(sx,sy,14)){
      const m=mkMobFrom(1,3,sx,sy,{cid:''});
      if(m){m.hx=SL31_CENTRE.x;m.hy=SL31_CENTRE.y;
       m.slNight31=1;mobs.push(m);sl31NightSpawned.push(m);
       if(sl31NightSpawned.length%2===0)break;
      }
     }
    }
   }
  }
  /* gryning: nattzombies som ingen ser vandrar bort/tas bort */
  if(band!=='natt'&&sl31NightSpawned.length){
   for(const m of sl31NightSpawned){
    if(m&&!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)>900)m.gone=1;
   }
   sl31NightSpawned=sl31NightSpawned.filter(m=>m&&!m.dead&&!m.gone);
   if(typeof mobs!=='undefined')mobs=mobs.filter(m=>!m.gone);
  }
 }catch(e){}
},1000);
/* --- MÖRKER: overlay med ljushål, ficklampans kon + skuggor --- */
let sl31DarkCv=null;
function sl31ConePoly(x,y,ang,len,half){
 /* raycast: väggar/hus klipper konen = skuggor bakom hörn */
 const pts=[[x,y]],rays=26;
 for(let i=0;i<=rays;i++){
  const a=ang-half+2*half*i/rays;
  let d=len;
  for(let s=26;s<len;s+=22){
   const px=x+Math.cos(a)*s,py=y+Math.sin(a)*s;
   try{if(blocked(px,py,7)){d=s;break}}catch(e){break}
  }
  pts.push([x+Math.cos(a)*d,y+Math.sin(a)*d]);
 }
 return pts;
}
function sl31DrawDarkness(){
 try{
  if(!hero||!Z||!P||typeof W==='undefined'||!W)return;
  const dark=sl31Dark(),w=sl31Weather();
  const fogAmt=w==='dimma'?.5:w==='regn'?.16:w==='snö'?.2:0;
  if(dark<.03&&fogAmt<.05&&P.hp>=30)return;
  if(!sl31DarkCv)sl31DarkCv=document.createElement('canvas');
  const cv=sl31DarkCv;
  if(cv.width!==Math.ceil(W)||cv.height!==Math.ceil(H)){
   cv.width=Math.ceil(W);cv.height=Math.ceil(H);
  }
  const q=cv.getContext('2d');
  q.globalCompositeOperation='source-over';
  q.clearRect(0,0,cv.width,cv.height);
  const inside=inHouse()>=0;
  let alpha=dark*(inside?.88:.84);
  if(w==='dimma')alpha=Math.max(alpha,.52+dark*.3);
  else if(fogAmt)alpha=Math.max(alpha,fogAmt+dark*.55);
  q.fillStyle=w==='dimma'?'rgba(148,158,150,'+alpha+')'
   :w==='snö'?'rgba(16,22,38,'+alpha+')'
   :'rgba(4,6,16,'+alpha+')';
  q.fillRect(0,0,cv.width,cv.height);
  q.globalCompositeOperation='destination-out';
  const hole=(wx,wy,r,strength)=>{
   const sx=wx-camX,sy=wy-camY;
   if(sx<-r||sy<-r||sx>cv.width+r||sy>cv.height+r)return;
   const gr=q.createRadialGradient(sx,sy,0,sx,sy,r);
   gr.addColorStop(0,'rgba(0,0,0,'+strength+')');
   gr.addColorStop(.55,'rgba(0,0,0,'+(strength*.72)+')');
   gr.addColorStop(1,'rgba(0,0,0,0)');
   q.fillStyle=gr;q.beginPath();q.arc(sx,sy,r,0,7);q.fill();
  };
  /* månljus runt spelaren (svagt), dimma kortare */
  const moonR=w==='dimma'?105:dark>.55?168:300;
  hole(P.x,P.y-16,moonR,.82);
  /* ficklampans kon med skuggor */
  let torchI=0;
  if(SL2.torchOn&&SL2.torch>0&&SL2.torchCharge>0){
   torchI=SL2.torchCharge<18
    ?(Math.random()<.28?.25:.75+Math.random()*.25):1;
   const ang=typeof slInJeep!=='undefined'&&slInJeep>=0
    &&SL2.jeeps[slInJeep]?SL2.jeeps[slInJeep].a:P.face;
   const len=(w==='dimma'?300:455)*(.55+.45*torchI);
   const pts=sl31ConePoly(P.x,P.y-18,ang,len,.34);
   q.save();
   q.beginPath();
   pts.forEach(([px,py],i)=>i?q.lineTo(px-camX,py-camY)
    :q.moveTo(px-camX,py-camY));
   q.closePath();q.clip();
   const ex=P.x+Math.cos(ang)*len,ey=P.y-18+Math.sin(ang)*len;
   const gr=q.createLinearGradient(P.x-camX,P.y-18-camY,
    ex-camX,ey-camY);
   gr.addColorStop(0,'rgba(0,0,0,'+(.96*torchI)+')');
   gr.addColorStop(.6,'rgba(0,0,0,'+(.8*torchI)+')');
   gr.addColorStop(1,'rgba(0,0,0,0)');
   q.fillStyle=gr;
   q.fillRect(0,0,cv.width,cv.height);
   q.restore();
   hole(P.x,P.y-18,90,.9*torchI);
  }
  /* jeepens strålkastare */
  if(typeof slInJeep!=='undefined'&&slInJeep>=0&&SL2.jeeps[slInJeep]){
   const j=SL2.jeeps[slInJeep];
   const pts=sl31ConePoly(j.x,j.y-10,j.a,520,.4);
   q.save();q.beginPath();
   pts.forEach(([px,py],i)=>i?q.lineTo(px-camX,py-camY)
    :q.moveTo(px-camX,py-camY));
   q.closePath();q.clip();
   const gr=q.createRadialGradient(j.x-camX,j.y-camY,10,
    j.x-camX,j.y-camY,520);
   gr.addColorStop(0,'rgba(0,0,0,.92)');
   gr.addColorStop(1,'rgba(0,0,0,0)');
   q.fillStyle=gr;q.fillRect(0,0,cv.width,cv.height);q.restore();
  }
  /* eld/generator: varmt hål; ljus genom fönster, gardin blockerar */
  const hi=inHouse();
  const fire=typeof sl26FireLit==='function'&&sl26FireLit();
  if(hi>=0){
   if(SL2.gen&&SL2.baseHouse===hi)hole(10*T,8*T,430,.88);
   if(fire&&SL2.fire&&SL2.fire.house===hi)
    hole(10*T,8*T,300+Math.sin(Date.now()/180)*22,.9);
   const e=sl27House(hi);
   slHouseWindows(hi).forEach((win,idx)=>{
    if(e.curt[sl27WinKey(idx)])return; /* gardin blockerar månljus */
    hole(win.x*T,win.y*T,120,.55);
   });
  }else{
   /* ute: basens fönster lyser om generator/eld + otäckt */
   const door=sl31BaseDoor();
   if(door&&(SL2.gen||fire)){
    let leak=0;try{leak=sl27LightLeak(SL2.baseHouse)}catch(e){}
    if(leak>.05)hole(door.x,door.y-70,190*leak+40,.75*leak+.15);
   }
   if(fire&&SL2.fire&&SL2.fire.house===SL2.baseHouse&&door)
    hole(door.x,door.y-40,150,.6);
  }
  /* v59: insynskonen genom fönster/dörr lyser genom mörkret */
  try{
   if(hi<0&&typeof sl59Cones==='function'&&slOutdoor()){
    const[a59,b59]=sl44Range(Z.z);
    q.globalCompositeOperation='destination-out';
    q.fillStyle='rgba(0,0,0,.90)';
    for(let i59=a59;i59<b59;i59++){
     const c59=sl44Center(i59);
     if(Math.hypot(P.x-c59.x,P.y-c59.y)>700)continue;
     for(const poly of sl59Cones(i59)){
      q.beginPath();
      poly.forEach((pt,k)=>k?q.lineTo(pt.x-camX,pt.y-camY)
       :q.moveTo(pt.x-camX,pt.y-camY));
      q.closePath();q.fill();
     }
    }
   }
  }catch(e){}
  g.drawImage(cv,0,0,W,H);
  /* varmt sken i konen/elden ovanpå mörkret */
  g.save();g.globalCompositeOperation='lighter';
  if(torchI>0){
   const ang=typeof slInJeep!=='undefined'&&slInJeep>=0
    &&SL2.jeeps[slInJeep]?SL2.jeeps[slInJeep].a:P.face;
   const sx=P.x-camX,sy=P.y-18-camY;
   const gr=g.createRadialGradient(sx,sy,4,
    sx+Math.cos(ang)*210,sy+Math.sin(ang)*210,300);
   gr.addColorStop(0,'rgba(255,226,160,'+(.20*torchI)+')');
   gr.addColorStop(1,'rgba(255,226,160,0)');
   g.fillStyle=gr;g.fillRect(0,0,W,H);
  }
  g.restore();
  /* lågt liv: pulserande röd vinjett */
  if(P.hp<30&&P.dead<=0){
   const a=.16+.12*Math.sin(Date.now()/260);
   const vg=g.createRadialGradient(W/2,H/2,H*.34,W/2,H/2,W*.72);
   vg.addColorStop(0,'rgba(120,0,0,0)');
   vg.addColorStop(1,'rgba(120,0,0,'+a+')');
   g.fillStyle=vg;g.fillRect(0,0,W,H);
  }
  /* snö/regn-partiklar i mörkret */
  if(w==='snö'||w==='regn'){
   g.save();
   const t=Date.now()/1000;
   for(let i=0;i<70;i++){
    const px=((i*137+t*(w==='snö'?26:60))%(W+40))-20;
    const py=((i*89+t*(w==='snö'?55:520))%(H+40))-20;
    if(w==='snö'){g.fillStyle='rgba(235,242,250,.8)';
     g.beginPath();g.arc(px,py,1.6+(i%3),0,7);g.fill()}
    else{g.strokeStyle='rgba(170,200,230,.45)';g.lineWidth=1;
     g.beginPath();g.moveTo(px,py);g.lineTo(px-4,py-13);g.stroke()}
   }
   g.restore();
  }
 }catch(e){}
}
try{const _dw31=drawWeather;drawWeather=function(){
 const r=_dw31.apply(this,arguments);
 sl31DrawDarkness();
 return r}}catch(e){}
/* snöspår + halt/blod på spelaren */
const sl31Tracks=[];
try{const _vu31=v10Under;v10Under=function(tm){
 const r=_vu31.apply(this,arguments);
 try{
  if(sl31Weather()==='snö'&&P&&P.dead<=0){
   const last=sl31Tracks[sl31Tracks.length-1];
   if(!last||Math.hypot(P.x-last.x,P.y-last.y)>26)
    sl31Tracks.push({x:P.x,y:P.y+8,t:Date.now()});
   for(const m of mobs)if(m&&!m.dead&&m.t<=1
    &&Math.hypot(m.x-P.x,m.y-P.y)<520&&Math.random()<.06)
    sl31Tracks.push({x:m.x,y:m.y+8,t:Date.now(),z:1});
   while(sl31Tracks.length>220)sl31Tracks.shift();
   for(let i=sl31Tracks.length-1;i>=0;i--){
    const tr=sl31Tracks[i],age=(Date.now()-tr.t)/1000;
    if(age>75){sl31Tracks.splice(i,1);continue}
    g.fillStyle='rgba(210,222,238,'+(.5*(1-age/75))+')';
    g.beginPath();g.ellipse(tr.x,tr.y,7,3.4,.4,0,7);g.fill();
   }
  }
 }catch(e){}
 return r}}catch(e){}
try{const _dh31=drawHero;drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 const limp=ref===P&&((SL2.wounds||0)>0||(P&&P.hp<36))
  &&!(typeof slInJeep!=='undefined'&&slInJeep>=0);
 let r;
 if(limp&&!dead){
  g.save();g.translate(x,y);
  g.rotate(Math.sin(tm*5.6)*.075);        /* haltar */
  g.translate(0,Math.abs(Math.sin(tm*5.6))*3);
  g.translate(-x,-y);
  r=_dh31.apply(this,arguments);g.restore();
  /* v52: blod på figuren ritas av yttersta drawHero-omslaget */
  return r;
 }
 return _dh31.apply(this,arguments)}}catch(e){}
try{const _ss31=slSurvivalState;slSurvivalState=function(){
 const warn=_ss31.apply(this,arguments);
 try{if(((SL2.wounds||0)>0||(P&&P.hp<36))
   &&!(typeof slInJeep!=='undefined'&&slInJeep>=0))
  window.SLmoveMul=Math.min(window.SLmoveMul||1,
   (SL2.wounds||0)>=3?.68:.8)}catch(e){}
 return warn};window.SLsurvival=slSurvivalState}catch(e){}
window.SL31={
 dark:sl31Dark,night:sl31Night,weather:sl31Weather,
 sight:sl31Sight,zombieSight:sl31ZombieSight,
 setPhase:p=>{sl27SunOverride=p;sl31PhaseSeen=null;return sl31Dark()},
 setWeather:w=>{sl31WeatherOverride=w;
  try{sl26RainOverride=w==='regn'?true:w?false:null}catch(e){}
  return sl31Weather()},
 torchToggle:sl31TorchToggle,batterySwap:sl31BatterySwap,
 impulse:sl31Impulse,lightSources:sl31LightSources,stagger:slStagger,
 leak:hi=>{try{return sl27LightLeak(hi)}catch(e){return -1}},
 house:hi=>sl27House(hi),houses:()=>HOUSES,fireLit:()=>sl26FireLit(),
 storeKeys:()=>sl25StoreKeys.slice(),bagCat:()=>SL28_CAT.material.slice(),
 maxJump:()=>Math.round(sl31MaxJump*10)/10,
 resetMaxJump:()=>{sl31MaxJump=0},
 state:()=>({phase:Math.round(sl31Phase()*1000)/1000,
  dark:Math.round(sl31Dark()*100)/100,night:sl31Night(),
  weather:sl31Weather(),sight:sl31Sight(),
  zombieSight:sl31ZombieSight(),
  torch:SL2.torch,battery:SL2.battery,
  torchOn:!!SL2.torchOn,charge:Math.round(SL2.torchCharge),
  panic:typeof sl28Panic==='function'?sl28Panic():0,
  limp:(SL2.wounds||0)>0||(P&&P.hp<36),
  wounds:SL2.wounds||0,
  centre:mobs.filter(m=>!m.dead&&m.t<=1
   &&Math.hypot(m.x-SL31_CENTRE.x,m.y-SL31_CENTRE.y)<520).length,
  mem:mobs.filter(m=>!m.dead&&m.slMem).length,
  clusterTarget:sl31ClusterTarget
   ?{x:Math.round(sl31ClusterTarget.x/T),
     y:Math.round(sl31ClusterTarget.y/T)}:null,
  maxJump:Math.round(sl31MaxJump*10)/10})};
try{slItemSync();sl31TorchBtn()}catch(e){}



/* ================= v32: zombies klassiskt långsamma =================
   Robin: zombies springer runt väldigt snabbt när de attackerar.
   ROTORSAK (tre delar):
   1) v28-flanken flyttade zombie 2+ med 16 px var 50:e ms mot
      spelarens sida/rygg = 320 px/s cirkling (spelaren går 185).
   2) v31:s move-budget 14 px per 16 ms-fönster = upp till ~875 px/s,
      så separation/knuffar kunde shova zombies runt spelaren.
   3) Ansiktet snappade direkt mot spelaren varje frame (ingen
      vändtröghet) och gånganimationen gick fort (tm*3.4).
   FIX: flank = långsam shuffle i zombie-fart, hård fartgräns via
   token bucket i move() (62 px/s zombie, 44 kluster, totalt inkl
   separation/knuffar), basfart 38-40 (kluster 28, långsammast),
   rörelseriktning + ansikte vänder max ~2 rad/s, släpande gång.
   Spelaren går 185 px/s: ensam zombie gås ifrån, springa lätt.
   Farligheten är antal/grepp/utmattning, aldrig fart. */
let sl32LastT=performance.now();
setInterval(()=>{
 try{
  const now=performance.now();
  const dt=Math.min(.1,(now-sl32LastT)/1000);sl32LastT=now;
  if(typeof mobs==='undefined'||!P)return;
  for(const m of mobs){
   if(!m||m.dead||m.t>1)continue;
   /* farttak även om något annat skrivit sp */
   const cap=m.slCluster?28:42;
   if(m.sp>cap)m.sp=cap;
   if(m.slSp0>cap)m.slSp0=cap;
   /* ansiktet vänder trögt mot målet */
   const want=m.aggro?Math.atan2(P.y-m.y,P.x-m.x):(m.wa||0);
   if(m.slFace==null)m.slFace=want;
   let diff=want-m.slFace;
   while(diff>Math.PI)diff-=Math.PI*2;
   while(diff<-Math.PI)diff+=Math.PI*2;
   const maxTurn=1.9*dt;
   m.slFace+=Math.max(-maxTurn,Math.min(maxTurn,diff));
  }
 }catch(e){}
},50);
window.SL32={
 caps:{zombie:42,cluster:28,moveZombie:62,moveCluster:44,playerWalk:185},
 speeds:()=>mobs.filter(m=>!m.dead&&m.t<=1)
  .map(m=>({sp:m.sp,cluster:!!m.slCluster,aggro:!!m.aggro})),
};


/* ================= v33: jeep skyddar föraren + banner-ordning =================
   Robin video 2026-12-27 (v31/v32):
   1) I jeep greppar/klöser zombies spelaren genom bilen, rivsår +
      "TRYCK BLOCK" i bil. ROTORSAK: v19:s hurtP-wrapper med kommentaren
      "grepp/bett ska inte nå föraren" var en NO-OP (returnerade bara
      vidare), och grepp-intervallet (200 ms) saknade bil-koll helt —
      bettets infektion sätts dessutom FÖRE hurtP. Klusterklösning och
      motorns mobAI-klösning gick samma väg.
   2) "ZOMBIE · NV 3, 78%"-ruta uppe hela tiden = motorns målram #tgtF,
      aldrig borttagen i Sista Ljuset (regeln: aldrig namn/nivå, bar
      bara 4 s efter träff — den lilla baren över zombien finns kvar).
   3) Banners staplas: #msg (top 15%), #slGrab (top 18%), #slBreachWarn
      (top 11%), .evt och kropp-pilen hade egna platser och visades
      samtidigt; pilen kunde landa över Gå ur/BROMS.
   4) Metatext i världen ("omkull · reser sig om X s", "Din kropp · bag")
      borttagen i ritkoden ovan.
   5) Blodpölar enorma ovaler (pr upp till 42 = 84 px, sparade fläckar
      r 26-40 × 1,55) — krympta/oregelbundna ovan, kvar under figurer.
   6) Fart: videon är v31-flanken; v32-taket stramas 62->50 px/s
      (kluster 44->38) och benen går i takt med verklig sträcka. */
try{
 const st33=document.createElement('style');st33.id='sl33Css';
 st33.textContent=
  '#tgtF{display:none!important}'
  /* en bannerplats: samma slot för alla, liten, aldrig över HUD-knappar */
  +'#msg,#slGrab,#slBreachWarn,#slRaidWarn{position:fixed!important;'
  +'left:50%!important;right:auto!important;transform:translateX(-50%)!important;'
  +'top:calc(max(6px,env(safe-area-inset-top)) + 52px)!important;'
  +'max-width:min(92vw,430px)!important;width:auto!important;'
  +'white-space:normal!important;text-align:center!important;'
  +'font-size:12.5px!important;line-height:1.3!important;'
  +'padding:5px 11px!important;border-radius:10px!important;z-index:46!important}'
  +'#slGrab{font-weight:800!important}'
  +'.evt{display:none!important}';
 document.head.append(st33);
}catch(e){}
/* --- 1) Föraren nås aldrig av zombie i jeep --- */
let sl33CarHitT=0,sl33CarHits=0,sl33CarMsgT=0;
function sl33ZombieHitsJeep(d){
 const j=SL2.jeeps&&SL2.jeeps[slInJeep];if(!j)return;
 const now=Date.now();
 if(now-sl33CarHitT<850)return; /* ett slag i taget mot plåten */
 sl33CarHitT=now;sl33CarHits++;
 /* närmaste zombie avgör var slaget landar på bilen */
 let best=null,bd=1e9;
 try{for(const m of mobs){if(m.dead||m.t>1)continue;
  const dd=Math.hypot(m.x-j.x,m.y-j.y);if(dd<bd){bd=dd;best=m}}}catch(e){}
 const lx=best?Math.max(-46,Math.min(46,(best.x-j.x)*Math.cos(j.a)+(best.y-j.y)*Math.sin(j.a))):0;
 const ly=best?Math.max(-26,Math.min(26,-(best.x-j.x)*Math.sin(j.a)+(best.y-j.y)*Math.cos(j.a))):24;
 try{
  const dm=slJeepDmg(j);
  const amt=.55+Math.min(1.1,(+d||8)*.05); /* plåtskada, aldrig spelarskada */
  if(ly>6){dm.right+=amt;dm.door+=amt*.8}
  else if(ly<-6){dm.left+=amt;dm.door+=amt*.5}
  else if(lx>10){dm.front+=amt;dm.hood+=amt*.6}
  else{dm.rear+=amt;dm.trunk+=amt*.6}
  dm.glass+=amt*.22;
  for(const k in dm)dm[k]=Math.max(0,Math.min(100,dm[k]));
  slJeepHpSync(j);j.slShake33=now; /* bilen vaggar */
  slJeepCrashFx(j,lx,ly,.14);
  slCarCrashSound(.16,false,ly>6);
  saveSL();
 }catch(e){}
 if(now-sl33CarMsgT>6000){sl33CarMsgT=now;
  try{msg('🧟 Zombies slår på jeepen — du är skyddad inne i bilen, men plåten tar stryk. Kör ifrån dem!')}catch(e){}}
}
try{const _hp33=hurtP;hurtP=function(d,pvp,src,dot){
 /* zombie (icke-PvP) når aldrig föraren: slaget landar på jeepen.
    PvP är oförändrat (annan spelare kan skjuta — det är PvP-regeln). */
 if(!pvp&&typeof slInJeep!=='undefined'&&slInJeep>=0){
  window.SLlastBlocked={d,t:Date.now(),why:'v33 zombie når inte föraren i jeep'};
  sl33ZombieHitsJeep(d);
  return 0;
 }
 return _hp33.apply(this,arguments)}}catch(e){}
/* grepp byggs aldrig upp i bil (bett-infektion sätts före hurtP) */
setInterval(()=>{
 try{
  if(typeof slInJeep!=='undefined'&&slInJeep>=0){
   if(slGrabT>0)slGrabT=0;
   if(typeof slClusterGrabEnd!=='undefined'&&slClusterGrabEnd)slClusterGrabEnd=0;
   const ge=hudEl?hudEl.querySelector('#slGrab'):null;
   if(ge&&!ge.hidden)ge.hidden=true;
  }
  /* målramen ska aldrig synas (namn/nivå/health) */
  try{if(typeof TGT!=='undefined'&&TGT)TGT=null}catch(e){}
  const tf=document.getElementById('tgtF');
  if(tf&&!tf.hidden)tf.hidden=true;
 }catch(e){}
},60);
/* --- 3) En banner i taget + kropp-pilen täcker aldrig knappar --- */
let sl33BannerShown=null;
setInterval(()=>{
 try{
  const cand=[
   ['grab',hudEl?hudEl.querySelector('#slGrab'):null],
   ['breach',typeof slBreachWarnEl!=='undefined'?slBreachWarnEl:null],
   ['raid',document.getElementById('slRaidWarn')],
   ['msg',document.getElementById('msg')],
  ].filter(([,el])=>el&&!el.hidden&&
    (el.id!=='msg'||el.classList.contains('on'))&&
    (el.textContent||'').trim().length>0);
  const win=cand.length?cand[0][0]:null;
  sl33BannerShown=win;
  /* v57: stapeln (sl57WarnStack) lägger raderna under varandra —
     göm inte längre raid/inbrott/msg för varandra, alla ska läsas */
  for(const [k,el] of cand)el.style.visibility='visible';
  /* kropp-pilen: kläm in den så den aldrig ligger över bilknapparna
     (Gå ur/BROMS/GAS) eller attack/block nere till höger */
  const ar=document.getElementById('slCorpseArrow');
  if(ar&&ar.style.display!=='none'){
   const r=ar.getBoundingClientRect();
   const inCar=typeof slInJeep!=='undefined'&&slInJeep>=0;
   const maxX=innerWidth-(inCar?215:120);
   const maxY=innerHeight-(inCar?205:120);
   let x=parseFloat(ar.style.left)||r.left+r.width/2;
   let y=parseFloat(ar.style.top)||r.top+r.height/2;
   x=Math.max(90,Math.min(maxX,x));
   y=Math.max(64,Math.min(maxY,y));
   ar.style.left=x+'px';ar.style.top=y+'px';
  }
 }catch(e){window.SL46.err=String(e&&e.message||e)}
},120);
window.SL33={carHits:()=>sl33CarHits,banner:()=>sl33BannerShown,
 inCar:()=>typeof slInJeep!=='undefined'&&slInJeep>=0};



/* ================= v34: SMYGA (Robin godkände 2026-12-27) =================
   Hukad smyggång: touch-knapp 🧎 Smyg nere vänster (ovanför
   ficklampan), L3 på handkontroll, C på tangentbord. Långsammare
   gång (×0,42 ≈ 78 px/s), hukad figur i alla 18 vinklar (syns för
   andra via lk.slSneak), ljudmätaren nära noll. Zombies synradie
   mot smygande spelare: framför ansiktet ~90–120 px (upptäcks
   nära), från sidan ~68 px dag, bakifrån bara ~42 px (i princip
   beröring) — mörker/dimma krymper ytterligare, tänd ficklampa
   avslöjar som förut. Panik och tung väska försämrar smygandet
   (större synradie, högre ljudgolv). Tyst avslut: attack bakom
   omedveten zombie (ej kluster) med närstridsvapen = död direkt,
   lite ljud (under gränsen), blod, smygandet fortsätter. Vanligt
   slag/skott bryter smygandet. Smyga förbi en grupp går om man
   håller avstånd bakom/sidan. */
let sl34Sneak=false,sl34HintT=0,sl34PadPrev=false;
function sl34Quality(){ /* >1 = sämre smygande */
 let q=1;
 try{if(sl28Panic())q*=1.45}catch(e){}
 try{if(sl26Heavy())q*=1.35}catch(e){}
 return q;
}
function sl34Facing(m){
 /* ansiktet vänder trögt (v32 slFace) — vandringsriktningen wa
    kan flippa direkt och ska inte avgöra upptäckt */
 if(typeof m.slFace==='number'&&isFinite(m.slFace)
    &&Math.abs(m.slFace)>.01&&m.slFace!==1)return m.slFace;
 if(typeof m.wa==='number'&&isFinite(m.wa))return m.wa;
 if(m.hx!=null&&(m.hx!==m.x||m.hy!==m.y))return Math.atan2(m.hy-m.y,m.hx-m.x);
 return 0;
}
function sl34DetectR(m){
 const base=sl31ZombieSight();
 if(!sl34Sneak)return base;
 const a=Math.atan2(P.y-m.y,P.x-m.x);
 const diff=Math.abs(angDiff(a,sl34Facing(m)));
 let r;
 if(diff>2.2)r=42;                    /* bakifrån: bara beröring */
 else if(diff>1.2)r=base*.22;         /* sidan */
 else r=Math.max(90,base*.38);        /* framför ansiktet: nära = sedd */
 try{if(sl31Dark()>.55||sl31Weather()==='dimma')r*=.78}catch(e){}
 r*=sl34Quality();                    /* panik/tung väska avslöjar */
 return Math.min(base,Math.max(36,r));
}
function sl34Toggle(force){
 const want=force!=null?!!force:!sl34Sneak;
 if(want){
  if(!document.body.classList.contains('playing'))return false;
  if(typeof slInJeep!=='undefined'&&slInJeep>=0){
   msg('🧎 Du kan inte smyga i transportern — gå ur först.');return false}
  if(P&&P.dead>0)return false;
 }
 if(want===sl34Sneak)return sl34Sneak;
 sl34Sneak=want;
 if(sl34Sneak)msg('🤫 Du smyger hukad — långsamt och tyst. Bakifrån ser de dig knappt, framför ansiktet upptäcks du nära. Attack bakom en omedveten zombie = tyst avslut.');
 sl34Btn();
 return sl34Sneak;
}
/* långsammare gång medan man smyger */
try{const _ss34=slSurvivalState;slSurvivalState=function(){
 const warn=_ss34.apply(this,arguments);
 try{if(sl34Sneak&&!(typeof slInJeep!=='undefined'&&slInJeep>=0))
  window.SLmoveMul=Math.min(window.SLmoveMul||1,.42)}catch(e){}
 return warn};window.SLsurvival=slSurvivalState}catch(e){}
/* ljudmätaren nära noll (panik/tung väska höjer golvet lite) */
setInterval(()=>{
 try{
  if(!sl34Sneak)return;
  if(typeof slInJeep!=='undefined'&&slInJeep>=0){sl34Toggle(false);return}
  if(P&&P.dead>0){sl34Toggle(false);return}
  const floor=sl34Quality()>1?16:7;
  if(slNoiseBase>floor)slNoiseBase=floor;
  if(slNoiseLvl>floor&&Date.now()-slNoisePeakT>700)slNoiseLvl=floor;
  sl34Btn();
  /* hint när tyst avslut är möjligt */
  if(Date.now()-sl34HintT>2600&&typeof mobs!=='undefined'&&P){
   const w=SLWEAPONS[SL2.weapon.k]||SLWEAPONS.hander;
   if(!w.ammo){
    const t=mobs.find(m=>!m.dead&&m.t<=1&&!m.aggro&&!m.slCluster
     &&Math.hypot(m.x-P.x,m.y-P.y)<w.rng+26
     &&Math.abs(angDiff(Math.atan2(P.y-m.y,P.x-m.x),sl34Facing(m)))>2.0);
    if(t){sl34HintT=Date.now();
     pop(t.x,t.y-92,'🤫 Attack = tyst avslut','#cfe8ff',1)}
   }
  }
 }catch(e){}
},90);
/* synradie: ny aggro mot smygande spelare utanför radien släpps
   direkt (inkl. grupp-drag), minnet av spelaren rensas */
try{const _ai34=mobAI;mobAI=function(m,dt){
 if(!sl34Sneak||!m||m.t>1||m.dead||typeof P==='undefined'||!P)
  return _ai34.apply(this,arguments);
 const before=new Set();
 try{for(const o of mobs)if(o.aggro)before.add(o)}catch(e){}
 /* oupptäckt: inre AI (v31-sikt + motorns 310-aggro) får aldrig
    se spelaren den ticken, annars hinner zombien jaga ett steg
    innan aggro rensas. Spelaren flyttas tillfälligt långt bort
    under just det synkrona AI-anropet och återställs direkt. */
 let hide=false;
 try{
  const d0=Math.hypot(P.x-m.x,P.y-m.y);
  if(!m.aggro&&d0>sl34DetectR(m))hide=true;
 }catch(e){}
 let r;
 if(hide){
  const px=P.x,py=P.y;P.x+=100000;P.y+=100000;
  try{r=_ai34.apply(this,arguments)}finally{P.x=px;P.y=py}
 }else r=_ai34.apply(this,arguments);
 try{
  for(const o of mobs){
   if(o.dead||o.t>1||!o.aggro||before.has(o))continue;
   const d=Math.hypot(P.x-o.x,P.y-o.y);
   if(d>sl34DetectR(o)){
    o.aggro=0;
    if(o.slMem&&Math.hypot(o.slMem.x-P.x,o.slMem.y-P.y)<90)o.slMem=null;
    o.hx=o.x;o.hy=o.y;
   }
  }
 }catch(e){}
 return r}}catch(e){}
/* hukad figur i alla 18 vinklar, synlig för andra via lk.slSneak */
try{const _dh34=drawHero;drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 const crouch=!dead&&(ref===P?sl34Sneak:(lk&&lk.slSneak));
 if(!crouch)return _dh34.apply(this,arguments);
 /* v40 Robin: v37 såg ut som svamp med hatt i sidovyn, benen
    försvann (tvåpass: ben skalade 0,56 + klippta, överkropp
    sänkt 21 px med rotation). Nu EN pass: hela figuren
    komprimeras milt vertikalt (0,86) förankrad i fötterna —
    samma proportioner och huvudstorlek i praktiken, knäna
    böjda, benen synliga och stegande med gånganimationen —
    plus framåtlutning åt nosens håll (skjuvning + förskjutning)
    och liten gungning i steget. Huvudet uppe, blick framåt,
    i alla 18 vinklar. */
 const bob=Math.sin((wk||0)*2)*1.6;
 const cf=Math.cos(f||0),sf=Math.sin(f||0);
 g.save();
 g.translate(x+cf*5,y+sf*2+bob*.4);
 g.transform(1,0,-.16*cf,.82,0,0);
 g.translate(-x,-y);
 const r=_dh34.apply(this,arguments);
 g.restore();
 return r}}catch(e){}
try{const _lk34=lkFull;lkFull=function(){
 const o=_lk34.apply(this,arguments);
 try{if(o){if(sl34Sneak&&P&&P.dead<=0)o.slSneak=1;else delete o.slSneak}}catch(e){}
 return o}}catch(e){}
try{const _fl34=fixLook;fixLook=function(l){
 const o=_fl34.apply(this,arguments);
 try{if(l&&l.slSneak)o.slSneak=1}catch(e){}
 return o}}catch(e){}
/* tyst avslut bakifrån; vanligt slag/skott bryter smygandet */
try{const _atk34=attack;attack=function(tg){
 try{
  if(sl34Sneak&&hero&&Z&&(slOutdoor()||inHouse()>=0)
     &&P.cd<=0&&P.dead<=0){
   const w=SLWEAPONS[SL2.weapon.k]||SLWEAPONS.hander;
   if(!w.ammo){
    let best=null,bd=1e9;
    for(const m of sphMobs(P.x,P.y,w.rng+40)){
     if(m.dead||m.t>1||m.aggro||m.slCluster)continue;
     const d=Math.hypot(m.x-P.x,m.y-P.y);
     if(d>=w.rng+m.r+14||d>=bd)continue;
     const behind=Math.abs(angDiff(
      Math.atan2(P.y-m.y,P.x-m.x),sl34Facing(m)))>2.0;
     if(behind&&losClear(P.x,P.y,m.x,m.y)){best=m;bd=d}
    }
    if(best){
     P.face=Math.atan2(best.y-P.y,best.x-P.x);
     P.cd=w.cd;P.swing=.25;P.swc++;actBreak();
     sl28LastSwing=Date.now();
     hitMob(best,9999,{nocrit:1},'smyg'); /* src = ingen ljudspik */
     try{sl28Blood(best,P.face,22,true)}catch(e){}
     slWear(w);
     slNoiseSpike(18,false);               /* lite ljud, under gränsen */
     pop(best.x,best.y-96,'🤫 Tyst avslut','#cfe8ff');
     msg('🤫 Tyst avslut — zombien märkte aldrig något.');
     saveSL();drawHUD();
     return;                               /* smygandet fortsätter */
    }
   }
   sl34Toggle(false);                      /* vanligt slag/skott = sedd */
  }
 }catch(e){window.SL34err=String(e&&e.stack||e)}
 return _atk34.apply(this,arguments)}}catch(e){}
/* liten touch-knapp nere vänster ovanför ficklampan */
function sl34Btn(){
 let el=document.getElementById('sl34Sneak');
 if(!el){
  el=document.createElement('button');el.id='sl34Sneak';
  el.style.cssText='position:fixed;left:10px;bottom:168px;z-index:60;'
   +'min-width:52px;height:40px;border-radius:14px;'
   +'border:1px solid rgba(190,220,255,.4);'
   +'background:rgba(14,18,22,.55);color:#dceeff;'
   +'font:800 14px system-ui;padding:2px 8px;cursor:pointer;'
   +'touch-action:manipulation;-webkit-tap-highlight-color:transparent';
  el.addEventListener('click',e=>{e.stopPropagation();sl34Toggle()});
  document.body.append(el);
 }
 const show=document.body.classList.contains('playing')
  &&!(typeof slInJeep!=='undefined'&&slInJeep>=0);
 el.style.display=show?'block':'none';
 if(show){
  el.textContent=sl34Sneak?'🤫 Smyger':'🧎 Smyg';
  el.style.opacity=sl34Sneak?'1':'.78';
  el.style.borderColor=sl34Sneak?'rgba(140,255,170,.85)'
   :'rgba(190,220,255,.4)';
  el.style.background=sl34Sneak?'rgba(16,34,20,.72)'
   :'rgba(14,18,22,.55)';
 }
}
setInterval(()=>{try{sl34Btn()}catch(e){}},400);
document.addEventListener('keydown',e=>{
 if((e.key==='c'||e.key==='C')
    &&document.body.classList.contains('playing')
    &&!(typeof pnlK!=='undefined'&&pnlK))sl34Toggle();
});
/* handkontroll: L3 (knapp 10) smyg på/av */
setInterval(()=>{
 try{
  const gp=navigator.getGamepads?[...navigator.getGamepads()]
   .find(g=>g&&g.connected):null;
  const on=!!(gp&&gp.buttons&&gp.buttons[10]&&gp.buttons[10].pressed);
  if(on&&!sl34PadPrev&&document.body.classList.contains('playing'))
   sl34Toggle();
  sl34PadPrev=on;
 }catch(e){}
},80);
window.SL34={sneak:()=>sl34Sneak,toggle:sl34Toggle,
 detectR:m=>Math.round(sl34DetectR(m)),quality:sl34Quality,
 facing:sl34Facing};


/* ================= v35: REN MITTEN (Robin: för mycket text mitt på skärmen) =================
   Regel: mitten av skärmen är ren under spel. Bara livsviktig varning
   (grepp/block + död) syns centralt, kort. Allt annat är en liten
   halvtransparent rad uppe vänster under staplarna, kort text, tonar
   bort snabbt, en i taget (v33-kön kvar). Skadesiffror små vid
   träffen, ord-popupar (KÄKEN LOSSNADE/MISS/Knuff m.fl.) bort,
   eget namn över huvudet bort, interact-knappen vid attackknappen. */
try{
 const st35=document.createElement('style');st35.id='sl35Css';
 st35.textContent=
  /* meddelanden/inbrott/plundring: liten rad uppe vänster under staplarna */
  '#msg,#slBreachWarn,#slRaidWarn{position:fixed!important;'
  +'left:max(8px,env(safe-area-inset-left))!important;right:auto!important;'
  +'transform:none!important;text-align:left!important;'
  +'top:calc(max(6px,env(safe-area-inset-top)) + 114px)!important;'
  +'max-width:min(52vw,250px)!important;width:auto!important;'
  +'white-space:normal!important;overflow-wrap:anywhere!important;'
  +'font:600 11px/1.35 system-ui!important;letter-spacing:0!important;'
  +'background:rgba(10,12,10,.45)!important;border:1px solid rgba(255,255,255,.14)!important;'
  +'color:rgba(240,238,230,.92)!important;border-radius:8px!important;'
  +'padding:4px 8px!important;box-shadow:none!important;z-index:46!important}'
  +'#slBreachWarn,#slRaidWarn{border-color:rgba(255,90,77,.55)!important;'
  +'background:rgba(50,10,8,.5)!important;color:rgba(255,217,210,.95)!important}'
  /* grepp = livsviktigt: centralt men kort och litet */
  +'#slGrab{position:fixed!important;left:50%!important;transform:translateX(-50%)!important;'
  +'top:16%!important;font:800 14px system-ui!important;'
  +'padding:4px 14px!important;border-radius:999px!important;white-space:nowrap!important;z-index:47!important}'
  /* tutorial-rutan ur mitten, liten uppe vänster */
  +'#tut{left:max(8px,env(safe-area-inset-left))!important;transform:none!important;'
  +'top:calc(max(6px,env(safe-area-inset-top)) + 204px)!important;'
  +'max-width:min(52vw,250px)!important;font-size:11px!important;'
  +'background:rgba(10,12,10,.55)!important;border-color:rgba(255,255,255,.2)!important}'
  /* interact-knappen vid attackknappen nere höger, inte mitt på skärmen */
  +'#act{left:auto!important;right:104px!important;transform:none!important;'
  +'bottom:calc(max(6px,env(safe-area-inset-bottom)) + 30px)!important;'
  +'min-height:34px!important;padding:0 12px!important;font-size:12px!important;'
  +'max-width:36vw!important;background:rgba(14,16,12,.6)!important;'
  +'border-color:rgba(255,255,255,.3)!important;box-shadow:none!important}'
  /* väska-hinten ur mitten */
  +'#slBagHint{left:10px!important;transform:none!important;text-align:left!important}'
  +'#sl34Sneak{bottom:156px!important}'
  /* chatten diskretare */
  +'.chw{opacity:.7!important}';
 document.head.append(st35);
}catch(e){}
/* --- msg: kort text, snabbt bort, inga upprepningar --- */
let sl35MsgSeen={};
function sl35Short(s){
 s=String(s||'').trim();
 if(/^Plundring 20:00/.test(s))return s; /* klock-trycket = beställd info */
 if(s.length<=96)return s;
 const cut=s.slice(0,96);
 const dot=Math.max(cut.lastIndexOf('. '),cut.lastIndexOf(' — '),cut.lastIndexOf(' · '));
 return (dot>40?cut.slice(0,dot+1):cut.trim())+' …';
}
try{const _msg35=msg;msg=function(s){
 const raw=String(s||'');
 const now=Date.now();
 /* samma meddelande igen inom 9 s = tyst (stridsspam) */
 if(sl35MsgSeen[raw]&&now-sl35MsgSeen[raw]<9000)return;
 sl35MsgSeen[raw]=now;
 _msg35(sl35Short(raw));
 /* kortare visning: max ~1,7 s, kön dräneras snabbt */
 try{
  if(typeof msgCur!=='undefined'&&msgCur){
   msgCur.d=Math.min(msgCur.d||1700,1700);
   const left=msgCur.d-(performance.now()-msgCur.t0);
   if(left>0&&typeof msgShow==='function'){
    clearTimeout(msgT);msgT=setTimeout(msgShow,left)}
  }
  if(typeof msgQ!=='undefined')
   for(const q of msgQ)q.d=Math.min(q.d||1500,1500);
 }catch(e){}
}}catch(e){}
/* grepptexten kortas centralt (sätts på flera ställen) */
setInterval(()=>{
 try{
  const ge=hudEl?hudEl.querySelector('#slGrab'):null;
  if(ge&&ge.textContent.length>22)
   ge.textContent=/kluster/i.test(ge.textContent)
    ?'⚠️ GREPPAD — BLOCK!':'⚠️ Tryck BLOCK!';
  /* v57: msg-raden placeras av varningsstapeln (sl57WarnStack),
     inte här — två placeringar slogs om samma rad och överlappade */
 }catch(e){}
},150);
/* --- popupar: siffror små vid träffen, ord bort --- */
try{
 const _push35=txt.push.bind(txt);
 txt.push=function(o){
  try{
   if(o&&o.s!=null){
    const s=String(o.s);
    if(s==='🤫 Attack = tyst avslut'){sl35Hint('🤫 Attack = tyst avslut');return txt.length}
    if(/^[+-]?\d+(?:!| HP)?$/.test(s)){
     o.sm=Math.min(o.sm||1,.62);          /* ~12 px, kritisk ~15 px */
     o.t=Math.min(o.t||1,.8);             /* tonar bort snabbare */
    }else return txt.length;              /* ord/label/loot-popupar bort */
   }
  }catch(e){}
  return _push35(o);
 };
}catch(e){}
/* liten hint vid attackknappen (interact-hints hör hemma där) */
let sl35HintT=0;
function sl35Hint(s){
 let el=document.getElementById('sl35Hint');
 if(!el){
  el=document.createElement('div');el.id='sl35Hint';
  el.style.cssText='position:fixed;right:104px;'
   +'bottom:calc(max(6px,env(safe-area-inset-bottom)) + 74px);z-index:46;'
   +'pointer-events:none;padding:3px 9px;border-radius:999px;'
   +'border:1px solid rgba(190,220,255,.4);background:rgba(10,14,18,.5);'
   +'color:rgba(220,238,255,.94);font:700 11px system-ui;white-space:nowrap;'
   +'transition:opacity .5s ease';
  document.body.append(el);
 }
 el.textContent=s;el.style.opacity='1';el.style.display='block';
 sl35HintT=Date.now();
}
setInterval(()=>{
 const el=document.getElementById('sl35Hint');
 if(el&&el.style.display!=='none'&&Date.now()-sl35HintT>2400)
  el.style.opacity='0';
},300);
/* --- namn i världen: eget namn/klan bort, andras + skyltar mindre --- */
try{const _tag35=tag;tag=function(x,y,name,col,hp,font){
 try{
  const n=String(name||'');
  if(hero&&hero.name&&(n===hero.name||n.indexOf(hero.name+' ·')===0))
   return;                                   /* eget namn behövs inte */
  if(hero&&hero.guild&&n==='<'+hero.guild.n+'>')return;
  if(font)font=font.replace(/(\d+(?:\.\d+)?)px/,
   (m,v)=>Math.max(10,Math.round(+v*.75))+'px');
  else font='600 11px "Alegreya Sans",sans-serif';
 }catch(e){}
 return _tag35(x,y,name,col,hp,font);
}}catch(e){}
window.SL35={short:sl35Short,hint:sl35Hint};



/* ===== v36: SMYG MED JOYSTICK + DROPPA SAKER (Robin 2026-12-27) =====
   1) Smyga styrs av draglängden: drar man INTE joysticken hela
      vägen (touch + handkontrollens spak, analogt) smyger man
      hukad; fullt drag = normal gång. PC: håll Shift = smyg.
      Smygknappen (v34) och L3/C-togglarna är BORTA — farten styr
      ljudet, som i Zomboid. Analogt: fart och ljud mellan smyg
      och gång följer draglängden mjukt (ingen tröskel-snap i
      farten), hukad figur + liten synradie (v34) gäller i
      smygzonen. Står man stilla hukar man inte.
   2) Droppa saker: "Släpp" i väskan lägger saken på marken där
      man står. Synlig för ALLA spelare (event/sl36_drops, samma
      befintliga Firebase-regler som baser/jeepar — ingen ny
      publicering, Spark), vem som helst plockar upp med interact
      (touch + kontroll + tangentbord via findAct). Ligger kvar
      2 timmar, sedan försvinner den. Vapen släpps med skick. */

/* --- 1. analog smyg --- */
let sl36Mag=0,sl36Shift=false,sl36SneakAmt=0;
const SL36_SNEAK_MAX=.62;      /* drag <= 62% = smygzon */
function sl36InputMag(){
 /* samma inmatning som motorns update: joy (touch/pad/mus) + tangenter */
 let mx=0,my=0;
 try{if(typeof joy!=='undefined'&&joy){mx=joy.dx/56;my=joy.dy/56}}catch(e){}
 try{
  if(keys.has('a')||keys.has('arrowleft'))mx-=1;
  if(keys.has('d')||keys.has('arrowright'))mx+=1;
  if(keys.has('w')||keys.has('arrowup'))my-=1;
  if(keys.has('s')||keys.has('arrowdown'))my+=1;
 }catch(e){}
 return Math.min(1,Math.hypot(mx,my));
}
addEventListener('keydown',e=>{
 if(e.key==='Shift')sl36Shift=true;
},true);
addEventListener('keyup',e=>{
 if(e.key==='Shift')sl36Shift=false;
},true);
addEventListener('blur',()=>{sl36Shift=false});
/* varje frame före motorns update: sätt smyg-läget från draget.
   sl34Sneak driver hukad figur, synradie, tyst avslut och
   ljudgolv (v34) — nu analogt styrd i stället för knapp. */
try{const _upd36=update;update=function(dt,now){
 try{
  const playing=document.body.classList.contains('playing');
  const inJeep=typeof slInJeep!=='undefined'&&slInJeep>=0;
  const panel=typeof pnlK!=='undefined'&&!!pnlK;
  sl36Mag=playing&&!inJeep&&!panel?sl36InputMag():0;
  const moving=sl36Mag>.12;
  const sneak=playing&&!inJeep&&P&&P.dead<=0&&moving
   &&(sl36Shift||sl36Mag<=SL36_SNEAK_MAX);
  if(sneak!==sl34Sneak){
   sl34Sneak=sneak;
   if(sneak&&!sl36Hinted36){sl36Hinted36=1;
    msg('🤫 Du smyger — dra joysticken fullt för normal gång.')}
  }
  /* analog smygstyrka 0..1 för fart/ljud (mjuk övergång) */
  const target=sneak
   ?Math.max(.25,Math.min(1,(SL36_SNEAK_MAX-sl36Mag)/.5+.55)):0;
  sl36SneakAmt+=(target-sl36SneakAmt)*Math.min(1,dt*7);
  if(Math.abs(target-sl36SneakAmt)<.02)sl36SneakAmt=target;
 }catch(e){}
 return _upd36.apply(this,arguments)}}catch(e){}
let sl36Hinted36=0;
/* fart: v34:s fasta ×0,42 ersätts av analog kurva. Motorn rör
   sig med draglängd × 185 × SLmoveMul; i smygzonen kompenserar
   vi så farten går mjukt ~30→80 px/s genom zonen och vidare
   upp till 185 vid fullt drag — ingen snap vid gränsen. */
try{const _ss36=slSurvivalState;slSurvivalState=function(){
 const warn=_ss36.apply(this,arguments);
 try{
  if(sl34Sneak&&!(typeof slInJeep!=='undefined'&&slInJeep>=0)){
   const mag=Math.max(.13,sl36Mag);
   /* önskad fartfaktor av 185: smygzonen toppar ~0,43 (80 px/s) */
   const want=sl36Shift?.42:Math.min(.43,.16+.44*mag);
   window.SLmoveMul=Math.min(window.SLmoveMul||1,
    Math.max(.2,want/mag));
  }
 }catch(e){}
 return warn};window.SLsurvival=slSurvivalState}catch(e){}
/* ljudet följer farten redan (v18-mätaren); i smygzonen hålls
   golvet nära noll analogt: djupare smyg = tystare */
setInterval(()=>{
 try{
  if(!sl34Sneak)return;
  const floor=Math.round(16-9*sl36SneakAmt)
   *(typeof sl34Quality==='function'&&sl34Quality()>1?1.8:1);
  if(slNoiseBase>floor)slNoiseBase=floor;
  if(slNoiseLvl>floor&&Date.now()-slNoisePeakT>700)slNoiseLvl=floor;
 }catch(e){}
},90);
/* smygknappen + L3/C bort: knappen döljs för alltid, togglarna
   neutraliseras (sl34Toggle används internt för avbrott) */
try{
 const st36=document.createElement('style');st36.id='sl36Css';
 st36.textContent='#sl34Sneak{display:none!important}'
   +'#sl28List .sl28Row button{padding:0 10px}'
   +'#sl28List .sl28Row{gap:7px}'
   +'#sl28Bag>#sl28List{min-height:118px!important}';
 document.head.append(st36);
 const el=document.getElementById('sl34Sneak');
 if(el)el.remove();
}catch(e){}
try{const _tg36=sl34Toggle;sl34Toggle=function(force){
 /* bara internt avbrott (slag/skott/jeep/död) får stänga av;
    påslag sker enbart via joystick/Shift i update-loopen */
 if(force===false){sl34Sneak=false;return false}
 return sl34Sneak}}catch(e){}

/* --- 2. droppa saker på marken, synliga för alla --- */
const SL36_DROP_TTL=2*60*60*1000;   /* ligger kvar 2 timmar */
let sl36Drops={},sl36DropsUnsub=null,sl36DropsRev=0;
function sl36DropName(d){
 if(d.w&&SLWEAPONS[d.w])return SLWEAPONS[d.w].n;
 const def=SLITEMS[d.k];
 return def?def.n:d.k;
}
function sl36CleanDrops(map){
 const out={},now=Date.now();
 for(const id in (map||{})){
  const d=map[id];if(!d||typeof d!=='object')continue;
  if(!d.w&&!SLITEM_COUNTER[d.k])continue;
  if(d.w&&!SLWEAPONS[d.w])continue;
  if(now-(+d.t||0)>SL36_DROP_TTL)continue;      /* för gammal */
  out[id]={k:String(d.k||''),w:d.w?String(d.w):'',
   amt:Math.max(1,Math.min(999,d.amt|0||1)),
   dur:Math.max(1,Math.min(100,+d.dur||100)),
   x:+d.x||0,y:+d.y||0,z:String(d.z||'lindbyn').slice(0,24),
   t:+d.t||now,by:String(d.by||'').slice(0,16)};
 }
 /* tak: behåll de 120 nyaste så dokumentet inte växer obegränsat */
 const ids=Object.keys(out).sort((a,b)=>out[b].t-out[a].t);
 for(const id of ids.slice(120))delete out[id];
 return out;
}
async function sl36PushDrops(){
 const d=typeof sl25Db==='function'?sl25Db():null;
 sl36Drops=sl36CleanDrops(sl36Drops);
 if(!d){ /* offline/gäst utan db: spara lokalt, syns ändå för en själv */
  try{SL2.drops36=sl36Drops;saveSL()}catch(e){}
  return false}
 try{
  /* set(), inte update(): bryggans update deep-mergar objekt,
     så bortplockade drops skulle aldrig försvinna ur dokumentet */
  const rev=Date.now();sl36DropsRev=Math.max(sl36DropsRev,rev);
  await d.doc('event/sl36_drops')
   .set({drops:sl36Drops,by:uid,rev});
  return true;
 }catch(e){return false}
}
function sl36SubscribeDrops(){
 const d=typeof sl25Db==='function'?sl25Db():null;
 if(!d){
  try{if(SL2.drops36&&!Object.keys(sl36Drops).length)
   sl36Drops=sl36CleanDrops(SL2.drops36)}catch(e){}
  return;
 }
 if(sl36DropsUnsub)return;
 sl36DropsUnsub=d.doc('event/sl36_drops').onSnapshot(s=>{
  const data=s&&s.exists?s.data()||{}:{};
  if(data.rev&&data.rev<sl36DropsRev)return;
  if(data.rev)sl36DropsRev=data.rev;
  sl36Drops=sl36CleanDrops(data.drops||{});
 },()=>{});
}
setInterval(()=>{try{sl36SubscribeDrops()}catch(e){}},2500);
function sl36DropPos(){
 /* framför fötterna, lite åt sidan så den inte göms under figuren */
 const a=(P&&P.face)||0;
 return{x:Math.round(P.x+Math.cos(a)*30+(Math.random()-.5)*14),
        y:Math.round(P.y+Math.sin(a)*22+10+(Math.random()-.5)*10),
        z:(typeof Z!=='undefined'&&Z&&Z.z)||'lindbyn'};
}
function sl36AddDrop(d){
 const id='d'+Date.now().toString(36)
  +Math.random().toString(36).slice(2,8);
 sl36Drops[id]=Object.assign(sl36DropPos(),
  {t:Date.now(),by:typeof sl25Name==='function'?sl25Name():''},d);
 sl36PushDrops();
 return id;
}
/* släpp en sak-sort ur väskan (en i taget; stapeln minskar) */
function sl36DropItem(k){
 const c=SLITEM_COUNTER[k];if(!c)return false;
 if((SL2[c]|0)<=0)return false;
 if(typeof slInJeep!=='undefined'&&slInJeep>=0){
  msg('🚙 Gå ur transportern först för att släppa saker.');return false}
 SL2[c]--;
 if(k==='cloth'&&(SL2.cloth|0)<=0)SL2.clothOn=0;
 if(k==='backpack'&&(SL2.backpack|0)<=0)SL2.backpackOn=0;
 sl36AddDrop({k,amt:1});
 try{snd('coin')}catch(e){}
 msg('⬇️ '+sl36DropName({k})+' släppt på marken — alla kan se och plocka upp den.');
 try{slItemSync()}catch(e){}
 saveSL();drawHUD();
 return true;
}
/* släpp ett vapen ur väskan (med skick; equipat släpps ur handen) */
function sl36DropWeapon(id){
 let it=(hero.bag||[]).find(x=>x.id===id&&x.slW);
 const equipped=hero.eq&&hero.eq.vapen&&hero.eq.vapen.id===id;
 if(!it&&equipped)it=hero.eq.vapen;
 if(!it)return false;
 if(typeof slInJeep!=='undefined'&&slInJeep>=0){
  msg('🚙 Gå ur transportern först för att släppa saker.');return false}
 if(equipped){hero.eq.vapen=null;SL2.eqW=null;
  SL2.weapon={k:'hander',dur:100}}
 hero.bag=(hero.bag||[]).filter(x=>x.id!==id);
 SL2.weapons=(SL2.weapons||[]).filter(w=>w.id!==id);
 sl36AddDrop({k:'',w:it.slW,amt:1,
  dur:Math.round(it.dur==null?100:it.dur)});
 try{snd('coin')}catch(e){}
 msg('⬇️ '+it.n+' släppt på marken — alla kan se och plocka upp den.');
 dirty=1;try{save()}catch(e){}
 saveSL();drawHUD();try{slAtkBtnSync()}catch(e){}
 return true;
}
/* plocka upp: vem som helst, interact */
function sl36Pickup(id){
 const d=sl36Drops[id];if(!d)return false;
 if(d.w){
  if(hero.bag.length>=(typeof BAG!=='undefined'?BAG:24)){
   msg('Väskan är full — vapnet ligger kvar.');return false}
  const it=slWepItem(d.w,d.dur);
  hero.bag.push(it);
  SL2.weapons=SL2.weapons||[];
  SL2.weapons.push({id:it.id,k:it.slW,dur:it.dur});
  msg('⬆️ '+it.n+' plockat upp ('+Math.round(d.dur)+'% skick).');
  dirty=1;try{save()}catch(e){}
 }else{
  const c=SLITEM_COUNTER[d.k];if(!c)return false;
  SL2[c]=(SL2[c]|0)+(d.amt||1);
  if(d.k==='cloth')SL2.clothOn=1;
  if(d.k==='backpack')SL2.backpackOn=1;
  msg('⬆️ '+sl36DropName(d)+' plockat upp.');
 }
 delete sl36Drops[id];
 sl36PushDrops();
 try{snd('coin')}catch(e){}
 try{slItemSync()}catch(e){}
 saveSL();drawHUD();
 return true;
}
try{const _fa36=findAct;findAct=function(){
 try{
  if(hero&&P.dead<=0&&!(typeof slInJeep!=='undefined'&&slInJeep>=0)
     &&typeof Z!=='undefined'&&Z){
   let best=null,bd=86;
   for(const id in sl36Drops){
    const d=sl36Drops[id];
    if(d.z!==Z.z)continue;
    const dist=Math.hypot(d.x-P.x,d.y-P.y);
    if(dist<bd){bd=dist;best=id}
   }
   if(best){
    const d=sl36Drops[best];
    return{k:'sl',l:'Plocka upp '+sl36DropName(d)
      +(d.amt>1?' ×'+d.amt:''),f:()=>sl36Pickup(best)};
   }
  }
 }catch(e){}
 return _fa36.apply(this,arguments)}}catch(e){}
/* rita droppade saker på marken (under figurer, samma stil som loot) */
function sl36DrawDrops(){
 try{
  if(typeof Z==='undefined'||!Z||typeof P==='undefined'||!P)return;
  const tm=performance.now()/1000;
  for(const id in sl36Drops){
   const d=sl36Drops[id];
   if(d.z!==Z.z)continue;
   if(Math.abs(d.x-P.x)>780||Math.abs(d.y-P.y)>580)continue;
   const near=Math.hypot(d.x-P.x,d.y-P.y)<150;
   g.save();g.translate(d.x,d.y);
   g.fillStyle='rgba(0,0,0,.38)';
   g.beginPath();g.ellipse(0,11,22,7,0,0,7);g.fill();
   if(near){
    g.strokeStyle='rgba(255,217,122,'+(.55+.35*Math.sin(tm*5))+')';
    g.lineWidth=2.6;
    g.beginPath();g.ellipse(0,9,29,10,0,0,7);g.stroke();
   }
   if(d.w){
    g.save();g.translate(0,-6);g.rotate(-.55);g.scale(.95,.95);
    if(['pistol','hagel','gevar'].includes(d.w))slGunDraw(g,d.w);
    else if(typeof h2weapon==='function')
     h2weapon(SLW_BASE[d.w]||'Klubba',0,{},tm,null,null);
    g.restore();
   }else{
    g.save();g.translate(0,-4);g.scale(.9,.9);
    slDrawThing(g,d.k);g.restore();
   }
   if(near){
    g.font='800 12px system-ui';g.textAlign='center';
    g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=4;
    const label=sl36DropName(d)+(d.amt>1?' ×'+d.amt:'');
    g.strokeText(label,0,-44);
    g.fillStyle='#ffe9c4';g.fillText(label,0,-44);
   }
   g.restore();
  }
 }catch(e){}
}
try{const _dmi36=drawMobIcons;drawMobIcons=function(){
 const r=_dmi36.apply(this,arguments);
 sl36DrawDrops();
 return r}}catch(e){}
window.SL36={mag:()=>Math.round(sl36Mag*100)/100,
 sneak:()=>sl34Sneak,amt:()=>Math.round(sl36SneakAmt*100)/100,
 drops:()=>JSON.parse(JSON.stringify(sl36Drops)),
 dropItem:sl36DropItem,dropWeapon:sl36DropWeapon,
 pickup:sl36Pickup,subscribe:sl36SubscribeDrops};


/* ===== v37 · NORRHAMN steg 1 (Robin valde 1,1,1,1,1 2026-12-27) =====
   En stor tät zon 660x660 (~10x Älvuddens yta 210x210) som bara laddas
   runt spelaren: motorn ritar bara synliga rutor, zombie-camps spawnar
   bara 520-1250 px bort (max 32 mobs), och decor/facklor/labels byts
   till chunk-urval (3x3 chunks à 80 rutor) runt spelaren var 600 ms.
   Väg norrut från Älvudden genom skog (egen zon 'vagen') med enstaka
   hus + bensinmack, till fots eller jeep (jeepen följer med över
   zongränsen med exakt bensin/skada). Höghus/gator/torg/hamn/sjukhus/
   polisstation/köpcentrum, enterbara byggnader med loot (gevär och
   ammunition i polisstation/jaktbutik), fler zombies + kluster.
   PvP överallt utom kolonin: kolonikvarteret är uppmärkt med mur/port
   och säker zon redan nu, kolonister/maktkamp byggs steg 2-4.
   Spawn aldrig i staden: ny hjälte/död vaknar i Älvudden/basen. */
const SL37_VAGEN_HOUSES=[
 [112,96,11,6,'Bensinmacken','mack'],[88,140,8,5,'Öde hus','villa'],
 [120,52,8,5,'Jaktstugan','jakt'],[86,168,8,5,'Öde hus','villa'],
 /* v86 (Robin): grusvagar till fler byggnader i skogen, atervandsgrander */
 [34,66,8,5,'Skogsvaktarstugan','jakt'],[146,120,10,6,'Sågen','verkstad'],
 [150,158,8,5,'Jaktstugan','jakt'],[38,150,8,5,'Öde torp','villa'],
 [148,30,9,6,'Bondgården','gård'],[36,24,8,5,'Öde hus','villa']];
/* v86: grusvagar (atervandsgrander) fran skogsvagen till husen,
   punkter i rutor; vastra grenarna korsar alven pa bro.
   Alven gar vidare norrut genom skogen in mot Norrhamn och
   smalnar av pa vagen (bred i soder, smal vid staden). */
const SL86_BRANCHES=[
 [[105,72],[78,72],[52,72],[43,72]],      /* Skogsvaktarstugan (bro) */
 [[99,128],[122,128],[145,128]],         /* Sagen */
 [[112,164],[130,164],[149,164]],        /* Jaktstugan ost */
 [[110,157],[80,157],[52,157],[47,157]], /* Ode torp (bro) */
 [[114,38],[130,38],[147,38]],           /* Bondgarden */
 [[113,31],[82,31],[52,31],[45,31]]];    /* Ode hus vast (bro) */    /* Ode hus vast (bro) */
const SL86_RIVER_VAGEN=y=>58+Math.round(Math.sin(y/21)*4);
const SL86_RIVER_VAGEN_HW=y=>y>=170?3:y>=90?2.5:2;
const SL86_RIVER_NH=y=>58-Math.max(0,(660-y))*0.045;
const SL86_RIVER_NH_HW=y=>y>=520?2.5:y>=340?2:1.5;
window.SL86_BRANCHES=SL86_BRANCHES;window.SL86_RIVER_VAGEN=SL86_RIVER_VAGEN;
window.SL86_RIVER_NH=SL86_RIVER_NH;window.SL86_HOUSES=SL37_VAGEN_HOUSES;
const SL37_SPECIALS=[
 [452,116,20,12,'Sjukhuset Norrhamn','sjukhus'],
 [292,204,16,10,'Polisstationen Norrhamn','polis'],
 [204,292,24,14,'Köpcentrumet','kopcentrum'],
 [452,444,16,10,'Polisstationen Hamnen','polis'],
 [112,444,18,11,'Jaktbutiken','jakt'],
 [84,204,16,10,'Hamnhuset','hamn'],
 [516,292,18,11,'Lagret','lager'],
 [292,516,18,11,'Verkstaden','verkstad'],
 [204,116,14,9,'Apoteket','med'],
 [516,116,16,10,'Mataffären','mat']];
const SL37_FILLER=[];
const SL37_NH_HOUSES=SL37_SPECIALS.slice();
try{
 const R37=rng(37037);
 const blocked37=(x,y,w,h)=>{
  const rects=[[286,286,88,88],[382,292,68,68],[317,350,26,310],
   [0,0,72,660],[440,104,44,36],[280,192,40,34],[192,280,52,38],
   [440,432,40,34],[100,432,40,34],[72,192,40,34],[504,280,42,35],
   [280,504,42,35],[192,104,38,33],[504,104,40,34]];
  return rects.some(([rx,ry,rw,rh])=>x<rx+rw&&x+w>rx&&y<ry+rh&&y+h>ry)};
 for(let by=76;by<612;by+=60)for(let bx=76;bx<612;bx+=60){
  const spots=[[bx+8,by+8],[bx+32,by+34]];
  for(const [hx,hy] of spots){
   const w=16+(R37()*5|0),h=10+(R37()*4|0);
   if(blocked37(hx,hy,w,h))continue;
   const dc=Math.hypot(hx-330,hy-330);
   if(true){ /* v41: alla hus enterbara, inga fyllnadsblock */
    const roll=R37();
    const kind=dc<190?(roll<.45?'hoghus':roll<.7?'lagenhet':roll<.85?'affar':'mat')
     :(roll<.4?'hoghus':roll<.65?'lagenhet':roll<.8?'verkstad':roll<.9?'lager':'affar');
    const name=kind==='hoghus'?'Höghus':kind==='lagenhet'?'Lägenhetshus'
     :kind==='affar'?'Affär':kind==='mat'?'Mataffär'
     :kind==='verkstad'?'Verkstad':'Lager';
    SL37_NH_HOUSES.push([hx,hy,w,h,name,kind]);
   }else SL37_FILLER.push([hx,hy,w,h]);
  }
 }
}catch(e){}
const SL37_FIRST_NH=30+SL37_VAGEN_HOUSES.length;
try{
 Object.assign(STYLES,{
  hoghus:{wall:'#9aa0a6',roof:'#4a4e54',door:'#2e3238',acc:'#7a8894',sc:2.3,floors:3,dead:1},
  lagenhet:{wall:'#b8a894',roof:'#5e4a3a',door:'#3e2e20',acc:'#8a7a5a',sc:1.7,floors:3,dead:1},
  affar:{wall:'#a8b4b8',roof:'#3e4e56',door:'#24343c',acc:'#c9a03a',sc:1.1,dead:1},
  kopcentrum:{wall:'#c2c8cc',roof:'#46525a',door:'#2a363e',acc:'#3a9ac9',sc:1.5,floors:3,dead:1},
  jakt:{wall:'#a89878',roof:'#4e3e28',door:'#32261a',acc:'#5a7a3a',sc:1,dead:1},
  mack:{wall:'#d8d4c8',roof:'#8a3a2e',door:'#4a2a20',acc:'#c93a2e',sc:1.05,dead:1}});
 Object.assign(FURN,{
  hoghus:FURN.villa,lagenhet:FURN.villa,affar:FURN.mat,
  kopcentrum:FURN.mat,jakt:FURN.polis,mack:FURN.verkstad});
 /* v69 (Robin): kolonihusen är RIKTIGA hus i samma system som alla
    andra (dörr/fönster/insyn/möbler/barrikad), fler och mindre i
    stället för v64:s stora lådor som gjorde det trångt. 8 små hus
    (~halva fotavtrycksytan mot v64), luftigt runt tron/eld/port.
    Tält/vaktkurer kvar små (v64-sektionen). */
 SL37_NH_HOUSES.push(
  [392,301,6,5,'Sovhus','villa'],[400,301,6,5,'Sovhus','villa'],
  [408,301,6,5,'Sovhus','villa'],[417,301,7,5,'Styrandehuset','villa'],
  [431,310,8,6,'Verkstaden','verkstad'],[431,334,8,6,'Förrådet','lager'],
  [392,314,6,5,'Sjukstugan','med'],[400,314,6,5,'Matboden','mat'],
  /* v72 (Robin): tälten blir hus — inga tält kvar i kolonin */
  [394,334,7,6,'Handelsboden','affar'],[412,337,8,6,'Kokhuset','mat'],
  [408,347,4,4,'Vaktkur','villa'],[420,347,4,4,'Vaktkur','villa']);
 for(const h of SL37_VAGEN_HOUSES.concat(SL37_NH_HOUSES)){
  HOUSES.push(h);
  LIND_HOUSES.push(h.slice(0,5));
  LIND_STYLE.push(STYLES[h[5]]||STYLES.villa);
  LIND_IN.push({f:FURN[h[5]]||FURN.villa});
  try{LIND_SIGN.push(h[4])}catch(e){}
 }
 /* loot i väg- och Norrhamnshusen: gevär/ammunition där det hör hemma */
 const add37=(i,k,n,x,y,w)=>LOOT.push({id:'nh'+i+'_'+k+'_'+LOOT.length,
  z:'lindhus:'+i,x,y,k,n,w});
 for(let i=30;i<HOUSES.length;i++){
  const kind=HOUSES[i][5],nm=HOUSES[i][4];
  if(kind==='mack'){add37(i,'fuel','Ta bensindunk · '+nm,7,7);
   add37(i,'fuel','Ta bensindunk · '+nm,12,8);add37(i,'food','Plocka mat · '+nm,9,9)}
  else if(kind==='jakt'){add37(i,'weapon','Ta gevär · '+nm,12,7,'gevar');
   add37(i,'ammo','Ta ammunition · '+nm,10,8);add37(i,'arrows','Ta pilar · '+nm,8,9);
   add37(i,'weapon','Ta pilbåge · '+nm,6,7,'bage')}
  else if(kind==='polis'){add37(i,'ammo','Ta ammunition · '+nm,12,7);
   add37(i,'ammo','Ta ammunition · '+nm,13,8);
   add37(i,'weapon','Ta gevär · '+nm,10,7,'gevar');
   add37(i,'weapon','Ta hagelgevär · '+nm,11,9,'hagel');
   add37(i,'weapon','Ta pistol · '+nm,8,8,'pistol')}
  else if(kind==='sjukhus'){add37(i,'med','Ta medicin · '+nm,6,7);
   add37(i,'med','Ta antibiotika · '+nm,12,7);add37(i,'bandage','Ta bandage · '+nm,9,9);
   add37(i,'food','Plocka mat · '+nm,10,10)}
  else if(kind==='kopcentrum'||kind==='mat'){add37(i,'food','Plocka mat · '+nm,7,7);
   add37(i,'food','Plocka mat · '+nm,12,7);add37(i,'water','Ta vatten · '+nm,9,9);
   add37(i,'cloth','Ta tjocka kläder · '+nm,13,9)}
  else if(kind==='med'){add37(i,'med','Ta medicin · '+nm,7,7);
   add37(i,'bandage','Ta bandage · '+nm,12,8)}
  else if(kind==='verkstad'||kind==='lager'){add37(i,'mat','Ta material · '+nm,7,7);
   add37(i,'weapon','Ta kofot · '+nm,11,8,'kofot');
   if(i%2===0)add37(i,'fuel','Ta bensindunk · '+nm,13,9);
   if(kind==='lager')add37(i,'ammo','Ta ammunition · '+nm,9,10)}
  else if(kind==='hamn'){add37(i,'food','Plocka mat · '+nm,8,7);
   add37(i,'mat','Ta material · '+nm,12,8);add37(i,'fuel','Ta bensindunk · '+nm,10,9)}
  else if(kind==='affar'){add37(i,'food','Plocka mat · '+nm,8,7);
   add37(i,'cloth','Ta tjocka kläder · '+nm,12,8);add37(i,'mat','Ta material · '+nm,6,9)}
  else{add37(i,'food','Plocka mat · '+nm,8,7);
   if(i%3===0)add37(i,'med','Ta medicin · '+nm,12,8);
   if(i%3===1)add37(i,'bandage','Ta bandage · '+nm,6,8);
   add37(i,'weapon',i%4===0?'Ta machete · '+nm:(i%2===0?'Ta kniv · '+nm:'Ta baseballträ · '+nm),
    10,8,i%4===0?'machete':(i%2===0?'kniv':'tra'));
   if(i%4===2)add37(i,'cloth','Ta tjocka kläder · '+nm,13,9)}
 }
 /* v69: ingen loot i kolonihusen (kolonisternas hem/stationer) */
 for(let i=LOOT.length-1;i>=0;i--){
  const z=String(LOOT[i].z);
  if(z.startsWith('lindhus:')&&+z.slice(8)>=HOUSES.length-12)LOOT.splice(i,1); /* v72: 12 kolonihus */
 }
 ZN.vagen='Vägen mot Norrhamn';ZN.norrhamn='Norrhamn';
 ZLV.vagen=[1,4];ZLV.norrhamn=[3,8];
 ZMOB.vagen=[1,1,1];ZMOB.norrhamn=[1,1,1];
 RARES.vagen=[];RARES.norrhamn=[];
 PAL.vagen=PAL.lindbyn;
 PAL.norrhamn={f:['#6d7168','#686c63','#73776c','#64685f'],
  w:['#4a4d47','#454842','#4f524b','#41443e'],top:'#7d8078',
  face:'#2c2e29',fog:.12,wat:'#2a4a56'};
}catch(e){}
/* Älvudden-gen får aldrig se väg/Norrhamnshusen (koordinater utanför 210) */
try{const _gen37=GEN11.lindbyn;GEN11.lindbyn=function(Z,R,carve,P2){
 const keep=HOUSES.splice(30),keepL=LIND_HOUSES.splice(30);
 try{_gen37.apply(this,arguments)}finally{
  HOUSES.push(...keep);LIND_HOUSES.push(...keepL)}
 for(const lb of Z.labels)if(/låst/.test(lb.t))lb.t='Vägen mot Norrhamn ↑';
 Z.labels.push({x:97.5*T,y:6.5*T,t:'Till Norrhamn · norrut'});
}}catch(e){}
GEN11.vagen=(Z,R,carve,P2)=>{
 const N=Z.N,M=Z.M;M.fill(1);
 const roadX=y=>105+Math.round(Math.sin(y/23)*9*Math.min(1,Math.min(y,210-y)/34)); /* v84: rak vid gränserna, mitt 105,5 */
 for(let y=2;y<N-2;y++){const cx=roadX(y);
  for(let x=cx-4;x<=cx+4;x++)M[y*N+x]=0}
 const rect=(x0,y0,x1,y1,v=0)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)
  if(x>0&&y>0&&x<N-1&&y<N-1)M[y*N+x]=v};
 rect(96,2,114,16);rect(96,194,114,208);
 /* v86: alven vidare norrut genom skogen, smalnar av mot staden */
 for(let y=2;y<N-2;y++){const cx=SL86_RIVER_VAGEN(y),hw=SL86_RIVER_VAGEN_HW(y);
  for(let x=Math.round(cx-hw);x<=Math.round(cx+hw);x++)M[y*N+x]=3}
 /* v86: grusvagar (3 rutor breda) till skogsbyggnaderna; dar de
    korsar alven laggs bron ovanpa vattnet */
 const carve86=(x0,y0,x1,y1)=>{
  const steps=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*2;
  for(let k=0;k<=steps;k++){
   const x=Math.round(x0+(x1-x0)*k/steps),y=Math.round(y0+(y1-y0)*k/steps);
   for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)
    if(x+dx>0&&y+dy>0&&x+dx<N-1&&y+dy<N-1)M[(y+dy)*N+x+dx]=0}};
 for(const path of SL86_BRANCHES)
  for(let k=0;k<path.length-1;k++)
   carve86(path[k][0],path[k][1],path[k+1][0],path[k+1][1]);
 for(const [fx,fy] of [[64,60],[52,110],[64,180]])
  Z.fish.push({x:fx*T,y:fy*T,f:'gadda',cd:0});
 Z.labels.push({x:58*T,y:96*T,t:'Älven'});
 for(const [x0,y0,w,h,n] of SL37_VAGEN_HOUSES){
  rect(x0-4,y0-3,x0+w+4,y0+h+5);
  for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)M[y*N+x]=2;
  Z.labels.push({x:(x0+w/2)*T,y:y0*T-26,t:n})}
 Z.doors=SL37_VAGEN_HOUSES.map(([x0,y0,w,h,n],k)=>({
  x:(x0+Math.floor(w/2)+.5)*T,y:(y0+h)*T+10,to:'lindhus:'+(30+k),
  l:'Gå in · '+n,n,i:30+k}));
 Z.labels.push({x:105.5*T,y:20*T,t:'Vägen mot Norrhamn'},
  {x:105.5*T,y:186*T,t:'← Älvudden'},
  {x:105.5*T,y:8*T,t:'Norrhamn ↑'});
 for(let y=14;y<N-8;y+=16)Z.torches.push({x:(roadX(y)-5)*T,y:y*T,post:1});
 for(let k=0,tries=0;k<760&&tries<9000;tries++){
  const x=2+R()*(N-4)|0,y=2+R()*(N-4)|0;
  if(M[y*N+x]!==1)continue;
  if(Math.abs(x-roadX(y))<7&&R()<.8)continue;
  Z.decor.push({x:(x+.5)*T+(R()-.5)*20,y:(y+.5)*T,
   k:R()<.8?'barr':'pil',s:.85+R()*.6,ph:R()*6});k++}
 let cid=0;
 for(let y=26;y<N-14;y+=17){
  const cx=roadX(y)+(R()<.5?-3:3);
  if(M[y*N+cx]!==0)continue;
  Z.camps.push({id:'vag:'+(cid++),x:(cx+.5)*T,y:(y+.5)*T,t:1,lv:2+(R()<.4?1:0)})}
 Z.camps.push({id:'alv:kluster:vagmack',x:108.5*T,y:106.5*T,t:1,lv:4,slCluster:1});
 /* v86: zombies vid de nya skogsbyggnaderna */
 for(const [hx,hy] of [[44,74],[144,128],[148,166],[48,158],[146,38],[46,32]])
  Z.camps.push({id:'vag86:'+hx+'_'+hy,x:(hx+.5)*T,y:(hy+.5)*T,t:1,lv:2+(hx%3===0?1:0)});
 Z.npcs=[];Z.st=[];Z.portals=[];Z.wps=[];
 Z.sx=105.5*T;Z.sy=200.5*T;Z.safe=null;Z.gm=1;Z.pvp=1;
};
GEN11.norrhamn=(Z,R,carve,P2)=>{
 const N=Z.N,M=Z.M;M.fill(0);
 const rect=(x0,y0,x1,y1,v=0)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)
  if(x>0&&y>0&&x<N-1&&y<N-1)M[y*N+x]=v};
 /* hamn västerut: vatten + kaj */
 rect(1,1,30,N-2,3);rect(31,1,44,N-2,0);
 for(const fy of [120,300,470])Z.fish.push({x:33*T,y:fy*T,f:'gadda',cd:0});
 /* v86: alven gar vidare in mot storstaden fran soder och smalnar
    av norrut tills den rinner ut i hamnen (bred vid sydgransen) */
 for(let y=185;y<N-1;y++){const cx=SL86_RIVER_NH(y),hw=SL86_RIVER_NH_HW(y);
  for(let x=Math.round(cx-hw);x<=Math.round(cx+hw);x++)
   if(M[y*N+x]!==2)M[y*N+x]=3}
 /* broar dar avenyerna korsar alven */
 for(let a=256;a<660;a+=60)rect(40,a-5,72,a+5,0);
 for(const [fx,fy] of [[64,600],[60,470],[56,340]])
  Z.fish.push({x:fx*T,y:fy*T,f:'gadda',cd:0});
 Z.labels.push({x:60*T,y:586*T,t:'Älven'});
 /* torg i centrum + koloni-kvarter öster om torget (mur + port söder) */
 rect(292,292,368,368,0);
 rect(386,296,446,296,1);rect(386,356,446,356,1);
 rect(386,296,386,356,1);rect(446,296,446,356,1);
 rect(415,356,418,356,0); /* v64 porten smal: muren gar anda fram till porttornen */
 rect(390,300,442,352,0);
 /* byggnader: enterbara + fyllnadskvarter */
 for(const [x0,y0,w,h] of SL37_FILLER)
  for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)M[y*N+x]=2;
 for(const [x0,y0,w,h,n] of SL37_NH_HOUSES){
  for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)M[y*N+x]=2;
  Z.labels.push({x:(x0+w/2)*T,y:y0*T-26,t:n})}
 Z.doors=SL37_NH_HOUSES.map(([x0,y0,w,h,n],k)=>({
  x:(x0+Math.floor(w/2)+.5)*T,y:(y0+h)*T+10,to:'lindhus:'+(SL37_FIRST_NH+k),
  l:'Gå in · '+n,n,i:SL37_FIRST_NH+k}));
 for(const [tx,ty] of [[396,306],[436,306],[396,346],[436,346],[416,326]])
  Z.torches.push({x:tx*T,y:ty*T,post:1});
 Z.labels.push({x:330.5*T,y:288*T,t:'Norrhamn · Stortorget'},
  {x:416.5*T,y:292*T,t:'Kolonin · säker plats'},
  {x:416.5*T,y:362*T,t:'Koloniporten'},
  {x:38.5*T,y:180*T,t:'Hamnen'},
  {x:462.5*T,y:112*T,t:'Sjukhusområdet'},
  {x:330.5*T,y:640*T,t:'Vägen till Älvudden ↓'});
 for(let k=0;k<12;k++){const a=k/12*Math.PI*2;
  Z.torches.push({x:(330.5+Math.cos(a)*30)*T,y:(330.5+Math.sin(a)*30)*T,post:1})}
 /* gatlyktor längs avenyerna */
 for(let a=76;a<640;a+=60)for(let y=50;y<640;y+=34)
  Z.torches.push({x:(a-3)*T,y:y*T,post:1});
 for(let a=76;a<640;a+=60)for(let x=90;x<640;x+=34)
  Z.torches.push({x:x*T,y:(a-3)*T,post:1});
 /* parkträd på torget + spridda */
 for(let k=0;k<130;k++){
  const x=296+R()*64,y=296+R()*64;
  if(M[Math.round(y)*N+Math.round(x)]!==0)continue;
  Z.decor.push({x:x*T,y:y*T,k:R()<.6?'pil':'barr',s:.8+R()*.5,ph:R()*6})}
 for(let k=0,tries=0;k<260&&tries<4000;tries++){
  const x=46+R()*(N-56)|0,y=8+R()*(N-16)|0;
  if(M[y*N+x]!==0)continue;
  if(x>382&&x<450&&y>292&&y<360)continue;
  Z.decor.push({x:(x+.5)*T,y:(y+.5)*T,k:'dodtrad',s:.7+R()*.5,ph:R()*6});k++}
 /* zombies: tätare i centrum, glesare i utkanten; aldrig i kolonin */
 let cid=0;
 for(let gy=24;gy<N-16;gy+=18)for(let gx=52;gx<N-16;gx+=18){
  const x=gx+Math.round((R()-.5)*16),y=gy+Math.round((R()-.5)*16);
  if(x<2||y<2||x>=N-2||y>=N-2||M[y*N+x]!==0)continue;
  if(x>382&&x<450&&y>292&&y<360)continue; /* kolonin */
  const dc=Math.hypot(x-330,y-330);
  const dens=dc<170?.9:dc<300?.68:.42;
  if(R()>dens)continue;
  Z.camps.push({id:'nh:'+(cid++),x:(x+.5)*T,y:(y+.5)*T,t:1,
   lv:dc<170?4+(R()<.5?1:0):3+(R()<.4?1:0)})}
 const cluster=(id,tx,ty)=>{if(M[ty*N+tx]===0)
  Z.camps.push({id:'alv:kluster:'+id,x:(tx+.5)*T,y:(ty+.5)*T,t:1,lv:5,slCluster:1})};
 cluster('nh-torg',330,376);cluster('nh-sjukhus',462,142);
 cluster('nh-kopcentrum',208,326);cluster('nh-hamn',52,300);
 cluster('nh-polis',308,218);
 Z.npcs=[];Z.st=[];Z.portals=[];Z.wps=[];
 Z.sx=330.5*T;Z.sy=648.5*T;
 Z.safe={x:416.5,y:326.5,r:27}; /* kolonin: PvP av, zombies kommer inte in */
 Z.gm=1;Z.pvp=1;
};
/* byggnader ritas som hus i väg/Norrhamn (chunk-urval via vis) */
try{const _ve37=v6Ents;v6Ents=function(ents,vis,tm){
 const r=_ve37.apply(this,arguments);
 try{if(Z&&(Z.z==='vagen'||Z.z==='norrhamn')){
  const from=Z.z==='vagen'?30:SL37_FIRST_NH;
  const to=Z.z==='vagen'?SL37_FIRST_NH:HOUSES.length;
  for(let i=from;i<to;i++){const H0=HOUSES[i];if(!H0)continue;
   const y=(H0[1]+H0[3])*T+8;
   if(vis({x:(H0[0]+H0[2]/2)*T,y},1150))
    ents.push({y,d:(()=>{const ii=i;return()=>lindHouse(ii,tm)})()})}
 }}catch(e){}
 return r}}catch(e){}
/* chunk-strömning: decor/facklor/labels i Norrhamn/vägen byts till
   urval runt spelaren (3x3 chunks à 80 rutor), resten avlastas */
let sl37ChunkKey='';
setInterval(()=>{
 try{
  if(!Z||!P||(Z.z!=='norrhamn'&&Z.z!=='vagen'))return;
  if(!Z.sl37full)Z.sl37full={decor:Z.decor,torches:Z.torches,labels:Z.labels,camps:Z.camps};
  const cx=Math.floor(P.x/T/80),cy=Math.floor(P.y/T/80);
  const key=Z.z+':'+cx+','+cy;
  if(key===sl37ChunkKey)return;sl37ChunkKey=key;
  const near=o=>Math.abs(Math.floor(o.x/T/80)-cx)<=1
   &&Math.abs(Math.floor(o.y/T/80)-cy)<=1;
  Z.decor=Z.sl37full.decor.filter(near);
  Z.torches=Z.sl37full.torches.filter(near);
  Z.labels=Z.sl37full.labels.filter(near);
  Z.camps=Z.sl37full.camps.filter(near);
 }catch(e){}
},600);
/* zongränser: Älvudden <-> vägen <-> Norrhamn, till fots eller jeep */
let sl37CrossCd=0;
function sl37Cross(to,x,y,ang,note){
 /* v81 sömlöst: sidoläge, riktning och fart behålls exakt,
    ingen laddning/teleport-känsla — grannzonen förinladdas */
 const inJeep=typeof slInJeep!=='undefined'&&slInJeep>=0;
 const j=inJeep?SL2.jeeps[slInJeep]:null;
 const keepA=j?j.a:null,keepV=(typeof slJeepV!=='undefined')?slJeepV:0;
 travel(to,{x:x*T,y:y*T});
 if(j){j.z=to;j.x=x*T;j.y=y*T;if(keepA!=null)j.a=keepA;
  P.x=j.x;P.y=j.y;
  try{slJeepV=keepV}catch(e){}
  saveSL()}
 sl37CrossCd=Date.now()+1200;
 if(note)msg(note);
}
/* v81: förinladda grannzonen nära gränsen så övergången aldrig
   hackar; bara omgivningen strömmas som förut (chunk-urval) */
let sl81Pre='';
setInterval(()=>{
 try{
  if(!hero||!P||P.dead>0||!Z)return;
  if(!document.body.classList.contains('playing'))return;
  const ty=P.y/T;let want='';
  if(Z.z==='lindbyn'&&ty<40)want='vagen';
  else if(Z.z==='vagen'&&ty<40)want='norrhamn';
  else if(Z.z==='vagen'&&ty>170)want='lindbyn';
  else if(Z.z==='norrhamn'&&ty>620)want='vagen';
  if(want&&want!==sl81Pre){sl81Pre=want;
   try{getZone(want)}catch(e){}}
  if(!want)sl81Pre='';
 }catch(e){}
},500);
setInterval(()=>{
 try{
  if(!hero||!P||P.dead>0||!Z||Date.now()<sl37CrossCd)return;
  if(!document.body.classList.contains('playing'))return;
  const tx=P.x/T,ty=P.y/T;
  /* kantkontinuerligt: avståndet till kanten och sidoläget på
     vägen följer med över, så man kör/går rakt över gränsen */
  if(Z.z==='lindbyn'&&ty<9&&tx>90&&tx<105)
   sl37Cross('vagen',105.5+(tx-97.5),199+ty,-Math.PI/2,
    'Skogsvägen mot Norrhamn — följ skyltarna.');
  else if(Z.z==='vagen'&&ty>207&&tx>94&&tx<117)
   sl37Cross('lindbyn',97.5+(tx-105.5),ty-199,Math.PI/2,
    'Älvudden.');
  else if(Z.z==='vagen'&&ty<9&&tx>94&&tx<117)
   sl37Cross('norrhamn',330.5+(tx-105.5),647+ty,-Math.PI/2,
    'Norrhamn. Kolonin vid torget är enda säkra platsen.');
  else if(Z.z==='norrhamn'&&ty>656&&tx>314&&tx<347)
   sl37Cross('vagen',105.5+(tx-330.5),665-ty,Math.PI/2,
    'Skogsvägen mot Älvudden.');
 }catch(e){}
},120);
window.SL37={lootFor:i=>LOOT.filter(l=>l.z==='lindhus:'+i).map(l=>l.k+':'+(l.w||'')),houses:()=>HOUSES.length,nh:()=>SL37_NH_HOUSES.length,
 firstNH:SL37_FIRST_NH,cross:sl37Cross,
 chunk:()=>({key:sl37ChunkKey,
  decor:Z&&Z.decor?Z.decor.length:0,
  decorFull:Z&&Z.sl37full?Z.sl37full.decor.length:0,
  torches:Z&&Z.torches?Z.torches.length:0,
  camps:Z&&Z.camps?Z.camps.length:0,
  campsFull:Z&&Z.sl37full?Z.sl37full.camps.length:0})};


/* ===== v38 · NORRHAMN steg 2: KOLONIN FÄRDIG (Robin val 1,1,1,1,1)
   Inhägnat kvarter med mur + port söder (v37), nu färdigt inne:
   port som öppnas/stängs och vaktas, sovplatser, verkstad, delat
   koloniförråd, handelsbod-plats, eld, anslagstavla och TRONEN i
   mitten synlig. PvP av inne, zombies kommer inte in (v37 safe).
   Kolonister steg 3, maktkamp steg 4. Delat via event/sl38_colony
   inom befintliga regler (Spark, ingen kostnad). Klientstyrt som
   resten — äkta skydd kräver server. Mitten ren: all text liten
   rad uppe vänster / panel, aldrig banner i mitten. */
const SL38={x0:390,y0:300,x1:442,y1:352,gateX:416,gateY:356,
 throne:{x:416.5,y:326.5},work:{x:434,y:314},store:{x:434,y:338},
 stall:{x:398,y:338},fire:{x:416.5,y:341},board:{x:408,y:351},
 beds:[[393,303],[396,303],[401,303],[404,303],[409,303],[412,303]],
 bestBeds:[[418,303],[420,303],[422,303],[420,304]]};
let sl38Col=null,sl38ColUnsub=null,sl38ColRev=0,sl38PanelEl=null;
const sl38InColony=(x,y)=>{const tx=(x==null?P.x:x)/T,ty=(y==null?P.y:y)/T;
 return typeof Z!=='undefined'&&Z&&Z.z==='norrhamn'
  &&tx>386&&tx<447&&ty>292&&ty<360};
const sl38Near=(o,r)=>typeof Z!=='undefined'&&Z&&Z.z==='norrhamn'
 &&Math.hypot(P.x-o.x*T,P.y-o.y*T)<(r||95);
function sl38Default(){return{rev:0,by:'',gate:{open:1,mode:'alla',allow:{}},
 store:{food:6,water:6,med:2,bandage:3,ammo:8,mat:6},
 tax:{food:0,water:0,med:0,bandage:0,ammo:0,mat:0},
 ruler:null,influence:{},finalPts:{},finalWeek:'',log:[]}}
function sl38Clean(d){const o=Object.assign(sl38Default(),d||{});
 o.gate=Object.assign({open:1,mode:'alla',allow:{}},o.gate||{});
 o.store=Object.assign(sl38Default().store,o.store||{});
 o.tax=Object.assign(sl38Default().tax,o.tax||{});
 o.influence=o.influence||{};o.finalPts=o.finalPts||{};
 o.log=Array.isArray(o.log)?o.log.slice(-30):[];return o}
function sl38Get(){if(!sl38Col)sl38Col=sl38Clean(SL2.colony38);
 return sl38Col}
async function sl38Push(note){
 const d=typeof sl25Db==='function'?sl25Db():null;
 const c=sl38Get();c.rev=Date.now();sl38ColRev=c.rev;
 if(note)c.log.push({t:Date.now(),n:note});c.log=c.log.slice(-30);
 try{SL2.colony38=c;saveSL()}catch(e){}
 if(!d)return false;
 try{await d.doc('event/sl38_colony').set(JSON.parse(JSON.stringify(
  Object.assign({},c,{by:typeof uid!=='undefined'?uid:''}))));
  return true}catch(e){return false}}
function sl38Subscribe(){
 const d=typeof sl25Db==='function'?sl25Db():null;if(!d)return;
 if(sl38ColUnsub)return;
 sl38ColUnsub=d.doc('event/sl38_colony').onSnapshot(s=>{
  const data=s&&s.exists?s.data()||{}:null;if(!data)return;
  if(data.rev&&data.rev<sl38ColRev)return;
  if(data.rev)sl38ColRev=data.rev;
  sl38Col=sl38Clean(data);
  try{if(sl38PanelEl&&sl38PanelEl.style.display!=='none')sl38Render()}catch(e){}
 },()=>{})}
setInterval(()=>{try{sl38Subscribe()}catch(e){}},2500);
/* --- panel (touch + tangentbord, samma stil som lagpanelen) --- */
function sl38Panel(){
 if(sl38PanelEl)return sl38PanelEl;
 const st=document.createElement('style');st.id='sl38Css';
 st.textContent='#sl38Ov{position:fixed;inset:0;z-index:60;display:none;'
  +'align-items:center;justify-content:center;background:rgba(4,6,5,.55)}'
  +'#sl38Box{width:min(430px,94vw);max-height:88vh;overflow:auto;'
  +'background:rgba(14,17,14,.96);border:1px solid rgba(255,210,120,.45);'
  +'border-radius:16px;padding:12px;color:#ffe9c4;font:600 14px system-ui}'
  +'#sl38Box h3{margin:2px 0 8px;font-size:17px}'
  +'.sl38Row{display:block;width:100%;min-height:44px;padding:8px 10px;'
  +'margin:4px 0;border:1px solid rgba(255,210,120,.35);border-radius:12px;'
  +'background:rgba(255,240,210,.07);color:#ffe9c4;text-align:left;'
  +'font:600 14px system-ui;box-sizing:border-box;cursor:pointer}'
  +'.sl38Row:disabled{opacity:.45;cursor:default}'
  +'.sl38Info{font-size:13px;opacity:.92;margin:6px 2px;line-height:1.45}';
 document.head.append(st);
 const ov=document.createElement('div');ov.id='sl38Ov';
 ov.innerHTML='<div id="sl38Box"><h3 id="sl38Title">Kolonin</h3>'
  +'<div id="sl38Body"></div></div>';
 ov.addEventListener('pointerdown',e=>{if(e.target===ov)sl38Close()});
 document.body.append(ov);sl38PanelEl=ov;return ov}
let sl38View='main',sl38TalkTo=null;
function sl38Close(){if(sl38PanelEl)sl38PanelEl.style.display='none'}
function sl38Open(view,talk){sl38View=view||'main';sl38TalkTo=talk||null;
 sl38Panel().style.display='flex';sl38Render()}
function sl38Btn(body,label,fn,dis){const b=document.createElement('button');
 b.className='sl38Row';b.type='button';b.textContent=label;
 if(dis)b.disabled=true;b.onclick=()=>{try{fn()}catch(e){}};
 body.append(b);return b}
function sl38Info(body,txt){const d=document.createElement('div');
 d.className='sl38Info';d.textContent=txt;body.append(d);return d}
const SL38_ITEMS=[['food','🍗 Mat'],['water','🧴 Vatten'],['med','💊 Medicin'],
 ['bandage','🩹 Bandage'],['ammo','🔸 Ammunition'],['mat','🧱 Material']];
const sl38Counter=k=>({food:'food',water:'water',med:'med',
 bandage:'bandage',ammo:'ammo',mat:'mat'})[k];
function sl38Render(){
 const ov=sl38Panel(),body=ov.querySelector('#sl38Body'),
  title=ov.querySelector('#sl38Title');body.innerHTML='';
 const c=sl38Get();
 if(sl38View==='store'){
  title.textContent='📦 Kolonins förråd';
  sl38Info(body,'Delat förråd för alla i kolonin. Lägg in det du kan '
   +'avvara, ta det du behöver. Styrande lag får skatten från handeln '
   +'(maktkampen).');
  for(const [k,nm] of SL38_ITEMS){
   const have=SL2[sl38Counter(k)]|0,inStore=c.store[k]|0;
   sl38Btn(body,nm+': förråd '+inStore+' · du har '+have
    +' — lägg in 1',()=>{if(have<=0)return;
     SL2[sl38Counter(k)]--;c.store[k]=inStore+1;
     sl38Push(sl25Name()+' lade in '+nm);saveSL();drawHUD();sl38Render();
     if(typeof sl39OnDeposit==='function')sl39OnDeposit(k)},have<=0);
   sl38Btn(body,'↳ Ta 1 '+nm+' ur förrådet',()=>{
     if((c.store[k]|0)<=0)return;c.store[k]--;
     SL2[sl38Counter(k)]=(SL2[sl38Counter(k)]|0)+1;
     sl38Push(sl25Name()+' tog '+nm);saveSL();drawHUD();sl38Render()},
    inStore<=0);
  }
 }else if(sl38View==='work'){
  title.textContent='🔨 Kolonins verkstad';
  const free=typeof sl40Ruling==='function'&&sl40Ruling();
  sl38Info(body,free?'Ditt lag styr kolonin: verkstaden är gratis '
   +'och bättre för er.':'Reparera vapen och crafta med material. '
   +'Styrande lag använder verkstaden gratis.');
  const w=SL2.weapon||{k:'hander',dur:100};
  sl38Btn(body,'Reparera vapen ('+(w.dur|0)+'%) — '
   +(free?'gratis':(free?0:2)+' material'),()=>{
    if(!free&&((SL2.mat|0)<2))return;
    if(!free)SL2.mat-=2;
    SL2.weapon.dur=Math.min(100,(SL2.weapon.dur|0)+(free?60:40));
    try{const it=hero.eq&&hero.eq.vapen;
     if(it&&it.slW){it.dur=SL2.weapon.dur;
      const rec=(SL2.weapons||[]).find(x=>x.id===it.id);
      if(rec)rec.dur=it.dur}}catch(e){}
    try{dirty=1;slItemSync()}catch(e){}
    msg('🔨 Vapnet reparerat till '+SL2.weapon.dur+'%.');
    saveSL();drawHUD();sl38Render()},
   w.k==='hander'||w.dur>=100||(!free&&(SL2.mat|0)<2));
  sl38Btn(body,'Crafta bandage — '+(free?'gratis':'1 material'),()=>{
    if(!free&&((SL2.mat|0)<1))return;if(!free)SL2.mat--;
    SL2.bandage=(SL2.bandage|0)+1;msg('🩹 Bandage craftat.');
    saveSL();drawHUD();sl38Render()},!free&&(SL2.mat|0)<1);
  sl38Btn(body,'Crafta pilbåge — '+(free?'gratis':'3 pinnar + 1 material'),()=>{
    if(slCraftBow(true,free))sl38Render()},
   !free&&((SL2.stick|0)<3||(SL2.mat|0)<1));
  sl38Btn(body,'Crafta 4 träpilar (55% skada) — '+(free?'gratis':'1 pinne'),()=>{
    if(!free&&((SL2.stick|0)<1))return;
    if(!free)SL2.stick--;
    SL2.arrowsWood=(SL2.arrowsWood|0)+4;msg('🏹 4 träpilar craftade (55% skada).');
    saveSL();drawHUD();sl38Render()},
   !free&&((SL2.stick|0)<1));
  sl38Btn(body,'Crafta 4 stenpilar (100% skada) — '+(free?'gratis':'1 pinne + 1 sten'),()=>{
    if(!free&&((SL2.stick|0)<1||(SL2.stone|0)<1))return;
    if(!free){SL2.stick--;SL2.stone--}
    SL2.arrows=(SL2.arrows|0)+4;msg('🏹 4 stenpilar craftade (100% skada).');
    saveSL();drawHUD();sl38Render()},
   !free&&((SL2.stick|0)<1||(SL2.stone|0)<1));
 }else if(sl38View==='board'){
  title.textContent='📌 Anslagstavla — kolonin';
  if(typeof sl40Board==='function')sl40Board(body,sl38Btn,sl38Info);
  else sl38Info(body,'Kolonin är säker plats: PvP av, zombies kommer '
   +'inte in. Sovplatser västerut, verkstad och förråd österut, '
   +'tronen i mitten. Maktkampen om vem som styr kolonin kommer.');
  sl38Info(body,'Senaste händelser:');
  for(const l of c.log.slice(-8).reverse())
   sl38Info(body,'· '+l.n);
 }else if(sl38View==='talk'&&typeof sl39Talk==='function'){
  sl39Talk(body,sl38Btn,sl38Info,sl38TalkTo);
 }else{
  title.textContent='🏰 Kolonin i Norrhamn';
  sl38Info(body,'Enda säkra platsen i Norrhamn. Porten vaktas, '
   +'sovplatser västerut, verkstad + förråd österut, tronen i mitten.');
  sl38Btn(body,'📦 Kolonins förråd',()=>sl38Open('store'));
  sl38Btn(body,'🔨 Verkstaden',()=>sl38Open('work'));
  sl38Btn(body,'📌 Anslagstavla / maktkamp',()=>sl38Open('board'));
 }
 sl38Btn(body,'Stäng',sl38Close);
}
addEventListener('keydown',e=>{if(e.key==='Escape')sl38Close()});
/* --- handlingar --- */
function sl38Sleep(best){
 const ruling=typeof sl40Ruling==='function'&&sl40Ruling();
 if(best&&typeof sl40Ruling==='function'&&!ruling
    &&sl38Get().ruler){
  msg('🛏️ Bästa sovplatserna är styrande lagets. Vanliga sängar '
   +'finns västerut.');return false}
 P.hp=Math.min(120,P.hp+(best?45:30));
 SL2.stam=100;SL2.hunger=Math.max(5,(SL2.hunger|0)-6);
 SL2.thirst=Math.max(5,(SL2.thirst|0)-8);
 if(SL2.wounds>0&&best)SL2.wounds=Math.max(0,SL2.wounds-1);
 msg(best?'🛏️ Du sov i bästa sängen. Utsövd, såren läker.'
  :'🛏️ Du sov i kolonin. Tryggt, för en gångs skull.');
 try{snd('coin')}catch(e){}
 saveSL();drawHUD();return true}
function sl38GateToggle(){
 const c=sl38Get();
 if(typeof sl40GateAllowed==='function'&&!sl40GateAllowed()){
  msg('🚪 Porten styrs av '+((c.ruler&&c.ruler.name)||'styrande lag')
   +'. Förhandla vid anslagstavlan.');return false}
 c.gate.open=c.gate.open?0:1;
 sl38Push(sl25Name()+(c.gate.open?' öppnade porten':' stängde porten'));
 msg(c.gate.open?'🚪 Koloniporten är öppen. Vakterna håller koll.'
  :'🚪 Koloniporten stängd. Inga zombies, inga främlingar.');
 return true}
/* stängd port blockerar: knuffa tillbaka den som försöker passera */
setInterval(()=>{try{
 if(!hero||!P||P.dead>0||typeof Z==='undefined'||!Z||Z.z!=='norrhamn')
  return;
 const c=sl38Get();if(c.gate.open)return;
 const tx=P.x/T,ty=P.y/T;
 if(tx>411&&tx<422&&ty>353&&ty<360){
  /* inne eller ute? avgör av sidan man kom ifrån via förra läget */
  const inside=ty<356.5;
  P.y=(inside?353.4:359.6)*T;
  if(!sl38GateMsgT||Date.now()-sl38GateMsgT>6000){
   sl38GateMsgT=Date.now();
   msg('🚪 Porten är stängd. Vakterna släpper ingen igenom.')}}
}catch(e){}},200);
let sl38GateMsgT=0;
/* --- ritning: tronen, sängar, verkstad, förråd, bod, eld, tavla --- */
function sl38DrawObj(kind,x,y,tm){
 const q=g;q.save();q.translate(x,y);
 q.fillStyle='rgba(0,0,0,.28)';q.beginPath();
 q.ellipse(0,4,34,9,0,0,7);q.fill();
 const R=(a,b,w,h,f,r)=>{q.beginPath();q.roundRect(a,b,w,h,r||3);
  q.fillStyle=f;q.fill();q.strokeStyle='#140b06';q.lineWidth=2;q.stroke()};
 if(kind==='throne'){
  R(-46,-8,92,16,'#5a4a3a',4);R(-38,-20,76,14,'#6d5a44',4);
  R(-22,-86,44,70,'#7a2e2e',8);R(-22,-86,44,16,'#93393a',8);
  R(-30,-34,60,20,'#8a3434',6);
  q.fillStyle='#c9a03a';q.beginPath();
  q.moveTo(-16,-86);q.lineTo(-10,-104);q.lineTo(-3,-90);
  q.lineTo(4,-106);q.lineTo(11,-90);q.lineTo(17,-102);
  q.lineTo(18,-86);q.closePath();q.fill();
  q.strokeStyle='#140b06';q.lineWidth=2;q.stroke();
  q.fillStyle='#ffe9a8';q.font='700 13px system-ui';q.textAlign='center';
  q.fillText('👑',0,-58);
  const rn=sl38Get().ruler;
  q.font='700 12px system-ui';q.lineWidth=3;q.strokeStyle='#000';
  const label=rn?('Tronen · '+rn.name):'Tronen · ingen styr ännu';
  q.strokeText(label,0,26);q.fillStyle='#ffe9c4';q.fillText(label,0,26);
 }else if(kind==='bed'||kind==='bestbed'){
  R(-30,-16,60,30,'#6d5a44',4);
  R(-28,-14,56,26,kind==='bestbed'?'#7a2e3e':'#4a5a6d',4);
  R(-28,-14,18,26,'#e8e2d4',4);
  if(kind==='bestbed'){q.fillStyle='#c9a03a';q.font='700 11px system-ui';
   q.textAlign='center';q.fillText('★',18,-2)}
 }else if(kind==='work'){
  R(-42,-26,84,34,'#5e4a3a',4);R(-42,-26,84,10,'#7a6248',4);
  R(-30,-52,10,28,'#4a4e54',2);R(16,-46,18,22,'#8a3a2e',3);
  q.fillStyle='#d8d4c8';q.font='700 16px system-ui';q.textAlign='center';
  q.fillText('🔨',0,-30);
 }else if(kind==='store'){
  R(-40,-30,80,38,'#6d5a3a',4);R(-40,-30,80,9,'#8a744a',4);
  R(-34,-52,30,24,'#7a6240',3);R(2,-48,30,20,'#5e4a30',3);
  q.fillStyle='#ffe9c4';q.font='700 15px system-ui';q.textAlign='center';
  q.fillText('📦',0,-12);
 }else if(kind==='stall'){
  R(-44,-24,88,32,'#5e4a3a',4);
  q.fillStyle='#7a5a3a';q.beginPath();q.moveTo(-52,-24);
  q.lineTo(0,-58);q.lineTo(52,-24);q.closePath();q.fill();
  q.strokeStyle='#140b06';q.lineWidth=2;q.stroke();
  q.fillStyle='#c9a03a';q.font='700 15px system-ui';q.textAlign='center';
  q.fillText('⚖️',0,-8);
 }else if(kind==='fire'){
  q.fillStyle='#3a3a3a';q.beginPath();q.ellipse(0,0,30,12,0,0,7);q.fill();
  const fl=1+Math.sin(tm*9)*0.18;
  q.fillStyle='#e86a1e';q.beginPath();q.ellipse(0,-12*fl,13,20*fl,0,0,7);q.fill();
  q.fillStyle='#ffc93a';q.beginPath();q.ellipse(0,-10*fl,7,13*fl,0,0,7);q.fill();
 }else if(kind==='board'){
  R(-6,-44,12,48,'#5e4a3a',2);R(-34,-72,68,44,'#8a744a',4);
  q.fillStyle='#f2ead8';q.fillRect(-28,-66,24,32);q.fillRect(2,-66,24,32);
  q.fillStyle='#3a3226';q.font='700 13px system-ui';q.textAlign='center';
  q.fillText('📌',0,-38);
 }else if(kind==='gate'){
  const open=sl38Get().gate.open;
  R(-58,-64,14,72,'#6d7168',3);R(44,-64,14,72,'#6d7168',3);
  if(open){R(-58,-64,40,64,'rgba(90,70,50,.92)',3);
   R(18,-64,40,64,'rgba(90,70,50,.92)',3)}
  else{R(-44,-64,88,64,'#5e4a3a',3);
   q.strokeStyle='#3e2e20';q.lineWidth=5;
   q.beginPath();q.moveTo(-44,-8);q.lineTo(44,-56);
   q.moveTo(-44,-56);q.lineTo(44,-8);q.stroke()}
  q.fillStyle='#ffe9c4';q.font='700 12px system-ui';q.textAlign='center';
  q.lineWidth=3;q.strokeStyle='#000';
  const gl=open?'Koloniporten · öppen':'Koloniporten · stängd';
  q.strokeText(gl,0,-72);q.fillText(gl,0,-72);
 }
 q.restore()}
try{const _ve38=v6Ents;v6Ents=function(ents,vis,tm){
 const r=_ve38.apply(this,arguments);
 try{if(typeof Z!=='undefined'&&Z&&Z.z==='norrhamn'){
  const add=(kind,o)=>{const x=o.x*T,y=o.y*T;
   if(vis({x,y},900))ents.push({y:y+6,d:()=>sl38DrawObj(kind,x,y,tm)})};
  add('throne',SL38.throne);add('work',SL38.work);
  add('store',SL38.store);add('stall',SL38.stall);
  add('fire',SL38.fire);add('board',SL38.board);
  add('gate',{x:SL38.gateX+.5,y:SL38.gateY});
  for(const [bx,by] of SL38.beds)add('bed',{x:bx,y:by});
  for(const [bx,by] of SL38.bestBeds)add('bestbed',{x:bx,y:by});
  if(typeof sl39DrawColonists==='function')
   sl39DrawColonists(ents,vis,tm);
 }}catch(e){}
 return r}}catch(e){}
/* --- interact i kolonin --- */
try{const _fa38=findAct;findAct=function(){
 try{
  if(typeof Z!=='undefined'&&Z&&Z.z==='norrhamn'&&P&&P.dead<=0){
   if(typeof sl39FindAct==='function'){
    const a=sl39FindAct();if(a)return a}
   if(sl38Near({x:SL38.gateX+.5,y:SL38.gateY},120))
    return{k:'sl',l:sl38Get().gate.open
     ?'🚪 Stäng koloniporten':'🚪 Öppna koloniporten',
     f:()=>sl38GateToggle()};
   if(sl38Near(SL38.store,110))
    return{k:'sl',l:'📦 Kolonins förråd',f:()=>sl38Open('store')};
   if(sl38Near(SL38.work,110))
    return{k:'sl',l:'🔨 Kolonins verkstad',f:()=>sl38Open('work')};
   if(sl38Near(SL38.board,110))
    return{k:'sl',l:'📌 Anslagstavla / maktkamp',
     f:()=>sl38Open('board')};
   if(sl38Near(SL38.throne,110))
    return{k:'sl',l:'👑 Tronen — vem styr kolonin?',
     f:()=>sl38Open('board')};
   for(const [bx,by] of SL38.bestBeds)
    if(sl38Near({x:bx,y:by},85))
     return{k:'sl',l:'🛏️ Sov i bästa sängen (styrande lag)',
      f:()=>sl38Sleep(true)};
   for(const [bx,by] of SL38.beds)
    if(sl38Near({x:bx,y:by},85))
     return{k:'sl',l:'🛏️ Sov i kolonin',f:()=>sl38Sleep(false)};
  }
 }catch(e){}
 return _fa38.apply(this,arguments)}}catch(e){}
window.SL38={open:sl38Open,close:sl38Close,get:sl38Get,push:sl38Push,beds:SL38.beds,bestBeds:SL38.bestBeds,work:SL38.work,store:SL38.store,
 sleep:sl38Sleep,gate:sl38GateToggle,inColony:sl38InColony,
 state:()=>({colony:sl38Get(),inColony:sl38InColony()})};


/* ===== v39 · NORRHAMN steg 3: LEVANDE KOLONISTER (Robin val 1)
   Kolonister går runt, lagar, vaktar porten, sover på natten.
   Prata med interact: uppdrag ut i staden, handel mat mot
   ammunition, lämna medicin. Uppdrag/handel/förråd ger inflytande
   (maktkampen steg 4 räknar det per lag och vecka).
   Rörelsen är deterministisk ur klockan så alla klienter ser
   samma kolonister på samma plats utan extra nätverkstrafik. */
const SL39_COLONISTS=[
 {id:'maja',ap:[2, 1, 0, 0, 0, 0, 0, 0, 0, 1],n:'Maja',role:'vakt',dy:'#5a6d4a',home:[411,350],
  wp:[[411,350],[413,346],[411,350],[409,346]],line:'Porten håller. Håll dig innanför muren på natten.'},
 {id:'olle',ap:[1, 0, 1, 0, 0, 0, 0, 0, 0, 0],n:'Olle',role:'vakt',dy:'#4a5a6d',home:[422,350],
  wp:[[422,350],[420,346],[422,350],[424,346]],line:'Zombies vid torget igen. Klustret vandrar.'},
 {id:'sara',ap:[3, 2, 0, 0, 0, 0, 0, 0, 0, 1],n:'Sara',role:'smed',dy:'#8a5a3a',home:[433,313],
  wp:[[433,313],[435,314],[433,314],[434,312]],line:'Verkstaden lagar det mesta. Material är hårdvaluta.'},
 {id:'karim',ap:[0, 0, 2, 0, 0, 0, 0, 0, 0, 0],n:'Karim',role:'handlare',dy:'#7a6d2e',home:[398,341],
  wp:[[398,341],[400,344],[396,344],[398,341]],line:'Mat mot ammunition. Rättvist, alltid.'},
 {id:'linnea',ap:[4, 3, 0, 0, 0, 0, 0, 0, 0, 1],n:'Linnea',role:'sjukvardare',dy:'#b8b0a0',home:[395,317],
  wp:[[395,317],[396,317],[395,316],[394,317]],line:'Medicin räddar liv här. Har du burkar, lämna dem.'},
 {id:'per',ap:[1, 2, 1, 0, 0, 0, 0, 0, 0, 0],n:'Per',role:'kock',dy:'#6d4a3a',home:[414,343],
  wp:[[414,343],[419,343],[416,346],[414,343]],line:'Elden håller oss varma. Mat i förrådet håller oss levande.'},
 {id:'asta',ap:[2, 0, 0, 0, 0, 0, 0, 0, 1, 1],n:'Åsta',role:'byggare',dy:'#5e5a6d',home:[428,330],
  wp:[[428,330],[424,336],[428,342],[432,336]],line:'Muren behöver material. Varje planka räknas.'},
 {id:'gunnar',ap:[0, 3, 3, 0, 0, 0, 0, 0, 0, 0],n:'Gunnar',role:'aldste',dy:'#3e3a4a',home:[416,322],
  wp:[[416,322],[413,324],[416,322],[419,324]],line:'Tronen står tom. Kolonin behöver någon som styr — och som förtjänar det.'}];
const SL39_QUESTS=[
 {id:'med2',from:'linnea',t:'Medicin till sjukstugan',
  d:'Hämta 2 medicinburkar ur staden (sjukhuset/apoteket) och lämna till Linnea.',
  need:{k:'med',n:2},reward:{ammo:6},inf:10},
 {id:'food3',from:'per',t:'Mat till kolonin',
  d:'Hämta 3 mat ur staden och lämna till Per vid elden.',
  need:{k:'food',n:3},reward:{ammo:4,food:1},inf:10},
 {id:'mat4',from:'asta',t:'Material till muren',
  d:'Hämta 4 material (verkstad/lager) och lämna till Åsta.',
  need:{k:'mat',n:4},reward:{bandage:2},inf:10},
 {id:'kill5',from:'maja',t:'Rensa torget',
  d:'Döda 5 zombies i Norrhamn och rapportera till Maja vid porten.',
  need:{kills:5},reward:{ammo:8},inf:15},
 {id:'band3',from:'linnea',t:'Bandage till vakterna',
  d:'Hämta 3 bandage och lämna till Linnea.',
  need:{k:'bandage',n:3},reward:{med:1},inf:10}];
SL2.quest39=SL2.quest39||null;SL2.infPts=SL2.infPts||0;
SL2.kills39=SL2.kills39||0;
function sl39Phase(){try{return typeof SL31!=='undefined'
 &&SL31.state?SL31.state().phase:.3}catch(e){return .3}}
function sl39IsNight(){const p=sl39Phase();return p>.78||p<.08}
function sl39Pos(c,now){
 now=now||Date.now();
 if(sl39IsNight()&&(c.role!=='vakt')){
  const i=SL39_COLONISTS.indexOf(c)%SL38.beds.length;
  const b=SL38.beds[i];return{x:b[0]*T,y:b[1]*T,face:Math.PI/2,
   moving:0,sleeping:1}}
 const seg=14000,tt=(now/seg+c.id.length*0.37)%c.wp.length;
 const i=Math.floor(tt),f=tt-i;
 const a=c.wp[i],b=c.wp[(i+1)%c.wp.length];
 const ease=f<.55?0:(f-.55)/.45; /* står stilla, går sedan */
 const x=(a[0]+(b[0]-a[0])*ease)*T,y=(a[1]+(b[1]-a[1])*ease)*T;
 const moving=ease>0&&ease<1?1:0;
 const face=moving?Math.atan2(b[1]-a[1],b[0]-a[0])
  :(c.role==='vakt'?Math.PI/2:Math.sin(now/4000+c.id.length)*1.2);
 return{x,y,face,moving,sleeping:0}}
function sl39DrawColonists(ents,vis,tm){
 const now=Date.now();
 for(const c of SL39_COLONISTS){
  const p=sl39Pos(c,now);
  if(!vis(p,700))continue;
  ents.push({y:p.y+4,d:()=>{
   try{
    /* v66: ren kolonist-look. Förut kopierades spelarens LKF rakt av:
       slInf gav kolonisterna spelarens gröna infektionssilhuett och
       slCar (satt när spelaren sitter i transportern) dolde figuren helt —
       Karim försvann/ändrades i bil mot ute. Även vapen/blod/smyg/
       block/utrustning ärvdes. Nu bara egen dy + eget utseende. */
    const lk={dy:c.dy,ap:c.ap,nw:1};
    drawHero(p.x,p.y,(hero&&hero.cls)||'warrior',
     (hero&&hero.race)||'human',lk,p.face,p.moving?1:0,0,0,0,
     false,tm,null);
   }catch(e){}
   const q=g;q.save();q.font='700 11px system-ui';q.textAlign='center';
   q.lineWidth=3;q.strokeStyle='#000';
   const label=c.n+(p.sleeping?' 💤':'');
   q.strokeText(label,p.x,p.y-78);q.fillStyle='#ffe9c4';
   q.fillText(label,p.x,p.y-78);q.restore();
  }});
 }}
function sl39FindAct(){
 if(typeof Z==='undefined'||!Z||Z.z!=='norrhamn'||!P||P.dead>0)
  return null;
 let best=null,bd=1e9;
 for(const c of SL39_COLONISTS){
  const p=sl39Pos(c);if(p.sleeping)continue;
  const d=Math.hypot(P.x-p.x,P.y-p.y);
  if(d<95&&d<bd){bd=d;best=c}}
 if(best)return{k:'sl',l:'💬 Prata med '+best.n+' ('+best.role+')',
  f:()=>sl38Open('talk',best.id)};
 if(sl38Near(SL38.stall,110))
  return{k:'sl',l:'⚖️ Handelsboden — mat mot ammunition',
   f:()=>sl38Open('talk','karim')};
 return null}
function sl39QuestOf(id){return SL39_QUESTS.find(q=>q.id===id)}
function sl39QuestReady(){
 const q=SL2.quest39&&sl39QuestOf(SL2.quest39.id);if(!q)return false;
 if(q.need.kills)return (SL2.quest39.kills|0)>=q.need.kills;
 return (SL2[sl38Counter(q.need.k)]|0)>=q.need.n}
function sl39GiveInf(pts,why){
 SL2.infPts=(SL2.infPts|0)+pts;
 if(typeof sl40AddInfluence==='function')sl40AddInfluence(pts,why);
 saveSL()}
function sl39CompleteQuest(){
 const q=sl39QuestOf(SL2.quest39.id);if(!q||!sl39QuestReady())
  return false;
 if(q.need.k)SL2[sl38Counter(q.need.k)]-=q.need.n;
 for(const k in q.reward)
  SL2[sl38Counter(k)]=(SL2[sl38Counter(k)]|0)+q.reward[k];
 SL2.quest39=null;
 sl39GiveInf(q.inf,'uppdrag: '+q.t);
 msg('✅ Uppdrag klart: '+q.t+' · +'+q.inf+' inflytande.');
 try{snd('coin')}catch(e){}
 saveSL();drawHUD();return true}
function sl39Trade(kind){
 /* handel mat mot ammunition; skatt till styrande lag (steg 4) */
 const taxRate=(typeof sl40TaxRate==='function')?sl40TaxRate():0;
 const payTax=(k,amt)=>{const t=Math.floor(amt*taxRate);
  if(t>0){const c=sl38Get();c.tax[k]=(c.tax[k]|0)+t;sl38Push()}
  return amt-t};
 if(kind==='food2ammo'){
  if((SL2.food|0)<2){msg('⚖️ Du behöver 2 mat.');return false}
  SL2.food-=2;const got=payTax('ammo',4);SL2.ammo=(SL2.ammo|0)+got;
  msg('⚖️ 2 mat → '+got+' ammunition'
   +(got<4?' (skatt till styrande lag)':'')+'.');
 }else if(kind==='med2ammo'){
  if((SL2.med|0)<1){msg('⚖️ Du behöver 1 medicinburk.');return false}
  SL2.med--;const got=payTax('ammo',6);SL2.ammo=(SL2.ammo|0)+got;
  msg('⚖️ 1 medicin → '+got+' ammunition'
   +(got<6?' (skatt till styrande lag)':'')+'.');
 }else if(kind==='ammo2food'){
  if((SL2.ammo|0)<3){msg('⚖️ Du behöver 3 ammunition.');return false}
  SL2.ammo-=3;const got=payTax('food',2);SL2.food=(SL2.food|0)+got;
  msg('⚖️ 3 ammunition → '+got+' mat'
   +(got<2?' (skatt till styrande lag)':'')+'.');
 }else if(kind==='donateMed'){
  if((SL2.med|0)<1){msg('💊 Du har ingen medicin att lämna.');return false}
  SL2.med--;const c=sl38Get();c.store.med=(c.store.med|0)+1;
  sl38Push(sl25Name()+' lämnade medicin till kolonin');
  sl39GiveInf(3,'lämnade medicin');
  msg('💊 Medicinen lämnad till kolonin. +3 inflytande.');
 }else return false;
 sl39GiveInf(1,'handel');
 try{snd('coin')}catch(e){}
 saveSL();drawHUD();return true}
function sl39OnDeposit(k){
 if(k==='med'||k==='food')sl39GiveInf(2,'lämnade '+k+' i förrådet')}
function sl39Talk(body,btn,info,who){
 const c=SL39_COLONISTS.find(x=>x.id===who)||SL39_COLONISTS[0];
 document.querySelector('#sl38Title').textContent
  ='💬 '+c.n+' · '+c.role;
 info(body,'”'+c.line+'”');
 const active=SL2.quest39&&sl39QuestOf(SL2.quest39.id);
 if(active&&active.from===c.id){
  const prog=active.need.kills
   ?('Zombies dödade: '+(SL2.quest39.kills|0)+'/'+active.need.kills)
   :('Du har '+(SL2[sl38Counter(active.need.k)]|0)+'/'
     +active.need.n);
  info(body,'📜 '+active.t+' — '+active.d+' '+prog);
  btn(body,sl39QuestReady()?'✅ Lämna in uppdraget'
   :'⏳ Uppdraget är inte klart ännu',()=>{
    if(sl39CompleteQuest())sl38Render()},
   !sl39QuestReady());
  btn(body,'Avbryt uppdraget',()=>{SL2.quest39=null;saveSL();
   sl38Render()});
 }else if(active){
  info(body,'📜 Du har uppdraget ”'+active.t+'” åt '
   +(SL39_COLONISTS.find(x=>x.id===active.from)||{}).n+'.');
 }else{
  for(const q of SL39_QUESTS.filter(q=>q.from===c.id))
   btn(body,'📜 Uppdrag: '+q.t+' (+'+q.inf+' inflytande)',()=>{
    SL2.quest39={id:q.id,kills:0};saveSL();
    msg('📜 Uppdrag: '+q.t+' — '+q.d);sl38Render()});
 }
 if(c.role==='handlare'){
  info(body,'Handel: mat mot ammunition. Du har '
   +(SL2.food|0)+' mat · '+(SL2.med|0)+' medicin · '
   +(SL2.ammo|0)+' ammunition.');
  btn(body,'⚖️ 2 mat → 4 ammunition',()=>{
   if(sl39Trade('food2ammo'))sl38Render()},(SL2.food|0)<2);
  btn(body,'⚖️ 1 medicin → 6 ammunition',()=>{
   if(sl39Trade('med2ammo'))sl38Render()},(SL2.med|0)<1);
  btn(body,'⚖️ 3 ammunition → 2 mat',()=>{
   if(sl39Trade('ammo2food'))sl38Render()},(SL2.ammo|0)<3);
 }
 if(c.role==='sjukvardare')
  btn(body,'💊 Lämna 1 medicin till kolonin (+3 inflytande)',()=>{
   if(sl39Trade('donateMed'))sl38Render()},(SL2.med|0)<1);
 if(c.role==='aldste')
  info(body,'Inflytande denna vecka avgör vem som styr kolonin, '
   +'med stor final söndag 20:00. Se anslagstavlan. Ditt '
   +'inflytande: '+(SL2.infPts|0)+'.');
}
/* zombie-död i Norrhamn räknas till uppdraget */
let sl39DeadSeen=new WeakSet();
setInterval(()=>{try{
 if(typeof Z==='undefined'||!Z||Z.z!=='norrhamn')return;
 for(const m of (typeof mobs!=='undefined'?mobs:[])){
  if(m&&m.dead&&!sl39DeadSeen.has(m)){
   sl39DeadSeen.add(m);SL2.kills39=(SL2.kills39|0)+1;
   if(SL2.quest39&&sl39QuestOf(SL2.quest39.id)
      &&sl39QuestOf(SL2.quest39.id).need.kills){
    SL2.quest39.kills=(SL2.quest39.kills|0)+1;saveSL();
    if(sl39QuestReady())
     msg('📜 Torget rensat — rapportera till Maja vid porten.')}
  }}
}catch(e){}},700);
window.SL39={colonists:SL39_COLONISTS,quests:SL39_QUESTS,look:id=>{const c=SL39_COLONISTS.find(x=>x.id===id);return c?{dy:c.dy,ap:c.ap,nw:1}:null},
 pos:id=>sl39Pos(SL39_COLONISTS.find(c=>c.id===id)),
 trade:sl39Trade,complete:sl39CompleteQuest,ready:sl39QuestReady,
 state:()=>({quest:SL2.quest39,infPts:SL2.infPts|0,
  kills:SL2.kills39|0,night:sl39IsNight()})};


/* ===== v40 · NORRHAMN steg 4: MAKTKAMPEN (Robin val 1)
   Olika lag strävar efter att styra kolonin. Inflytande hela
   veckan (uppdrag/handel/förråd/medicin) + stor final söndag
   20:00-21:00 svensk tid: håll tronringen i kolonin. Max 3
   veckor i rad på tronen. Styrande lag får porten (öppna/stänga,
   vilka som släpps in), förrådets skatt (10% på handeln) och
   bästa sovplatserna + gratis verkstad. Andra lag förhandlar
   (betala material för porttillstånd) eller vinner finalen.
   Delat via event/sl38_colony (befintliga regler, Spark, ingen
   kostnad). Klientstyrt som resten — äkta skydd kräver server. */
let sl40FinalOverride=null,sl40LastFinalTick=0,sl40CrownChecked='';
function sl40WeekKey(d){
 d=d||new Date();const t=new Date(Date.UTC(d.getFullYear(),
  d.getMonth(),d.getDate()));
 const day=(t.getUTCDay()+6)%7;t.setUTCDate(t.getUTCDate()-day+3);
 const first=new Date(Date.UTC(t.getUTCFullYear(),0,4));
 const wk=1+Math.round(((t-first)/864e5-3
  +((first.getUTCDay()+6)%7))/7);
 return t.getUTCFullYear()+'-v'+String(wk).padStart(2,'0')}
function sl40Identity(){
 if(SL2.teamCode)return{code:SL2.teamCode,
  name:SL2.teamName||'Lag '+SL2.teamCode};
 return{code:'solo:'+(typeof uid!=='undefined'?uid:'gast'),
  name:(typeof sl25Name==='function'?sl25Name():'Överlevare')
   +' (solo)'}}
function sl40Ruling(){
 const c=sl38Get();if(!c.ruler)return false;
 return c.ruler.code===sl40Identity().code}
function sl40TaxRate(){const c=sl38Get();
 return c.ruler&&!sl40Ruling()?.1:0}
function sl40GateAllowed(){
 const c=sl38Get();if(!c.ruler)return true; /* ingen styr: alla */
 if(sl40Ruling())return true;
 if(c.gate.mode!=='lag')return true;
 return !!(c.gate.allow&&c.gate.allow[sl40Identity().code])}
function sl40AddInfluence(pts,why){
 const c=sl38Get(),me=sl40Identity(),wk=sl40WeekKey();
 const cur=c.influence[me.code]||{name:me.name,pts:0,week:wk};
 if(cur.week!==wk){cur.pts=0;cur.week=wk}
 cur.name=me.name;cur.pts=(cur.pts|0)+pts;
 c.influence[me.code]=cur;
 sl38Push(me.name+' +'+pts+' inflytande ('+why+')')}
function sl40FinalActive(now){
 if(sl40FinalOverride!=null)return !!sl40FinalOverride;
 now=now||new Date();
 return now.getDay()===0&&now.getHours()===20}
function sl40Standings(){
 const c=sl38Get(),wk=sl40WeekKey(),rows={};
 for(const code in c.influence){
  const e=c.influence[code];if(!e||e.week!==wk)continue;
  rows[code]={code,name:e.name||code,inf:e.pts|0,fin:0}}
 for(const code in c.finalPts){
  if(c.finalWeek!==wk)break;
  rows[code]=rows[code]||{code,name:code,inf:0,fin:0};
  rows[code].fin=c.finalPts[code]|0}
 return Object.values(rows)
  .map(r=>Object.assign(r,{total:r.inf+r.fin*2}))
  .sort((a,b)=>b.total-a.total)}
function sl40Crown(winner,why){
 const c=sl38Get(),wk=sl40WeekKey();
 const prev=c.ruler;
 let weeks=1;
 if(prev&&prev.code===winner.code)weeks=(prev.weeks|0)+1;
 if(weeks>3){
  /* max 3 veckor i rad: tronen går till nästa lag eller står tom */
  const rows=sl40Standings().filter(r=>r.code!==winner.code);
  if(rows.length){winner=rows[0];weeks=1;
   why='max 3 veckor — tronen går vidare'}
  else{c.ruler=null;c.finalPts={};c.finalWeek=wk;
   sl38Push('Tronen står tom efter 3 veckor ('+why+')');
   msg('👑 Tre veckor på tronen är max. Kolonin står utan styrande.');
   return null}}
 c.ruler={code:winner.code,name:winner.name,since:Date.now(),
  week:wk,weeks};
 c.finalPts={};c.finalWeek=wk;
 c.gate.mode='alla';
 sl38Push('👑 '+winner.name+' styr nu kolonin ('+why
  +', vecka '+weeks+'/3)');
 msg('👑 '+winner.name+' styr nu kolonin! Porten, förrådsskatten '
  +'och bästa sovplatserna är deras.');
 return c.ruler}
function sl40CheckCrown(){
 /* efter finalen (söndag 21:00) kröns veckans vinnare; om ingen
    spelade finalen vinner högst inflytande. Körs av första klient
    som ser att veckan rullat — delat dokument, ingen server. */
 const c=sl38Get(),wk=sl40WeekKey(),now=new Date();
 const pastFinal=now.getDay()===0&&now.getHours()>=21
  ||now.getDay()===1;
 const key=wk+':'+(pastFinal?1:0);
 if(sl40CrownChecked===key)return;sl40CrownChecked=key;
 if(!pastFinal)return;
 if(c.ruler&&c.ruler.week===wk)return;
 const rows=sl40Standings();
 if(rows.length&&rows[0].total>0)
  sl40Crown(rows[0],'veckoinflytande + final');
}
/* finalen: håll tronringen söndag 20-21, poäng var 5:e sekund;
   rival i ringen blockerar poäng (stå ensam med laget) */
setInterval(()=>{try{
 sl40CheckCrown();
 if(!sl40FinalActive())return;
 if(!hero||!P||P.dead>0||typeof Z==='undefined'||!Z
    ||Z.z!=='norrhamn')return;
 if(Date.now()-sl40LastFinalTick<5000)return;
 const d=Math.hypot(P.x-SL38.throne.x*T,P.y-SL38.throne.y*T);
 if(d>150)return;
 let rival=false;
 try{for(const q of peers.values()){
  if(!q||performance.now()-q.seenAt>20000)continue;
  if(q.z&&q.z!=='norrhamn')continue;
  const sameTeam=SL2.teamCode&&q.lk&&q.lk.slTeam===SL2.teamCode;
  if(!sameTeam&&Math.hypot(q.x-SL38.throne.x*T,
     q.y-SL38.throne.y*T)<150)rival=true;
 }}catch(e){}
 sl40LastFinalTick=Date.now();
 if(rival){msg('👑 Final: rival i tronringen — inga poäng. '
  +'Knuffa ut dem eller vänta ut dem.');return}
 const c=sl38Get(),me=sl40Identity(),wk=sl40WeekKey();
 if(c.finalWeek!==wk){c.finalPts={};c.finalWeek=wk}
 c.finalPts[me.code]=(c.finalPts[me.code]|0)+1;
 if(!c.influence[me.code])
  c.influence[me.code]={name:me.name,pts:0,week:wk};
 else c.influence[me.code].name=me.name;
 sl38Push(me.name+' håller tronen i finalen');
 msg('👑 Final: du håller tronringen! '
  +c.finalPts[me.code]+' finalpoäng.');
}catch(e){}},1000);
function sl40Board(body,btn,info){
 const c=sl38Get(),me=sl40Identity();
 info(body,'👑 Maktkampen: inflytande hela veckan (uppdrag, '
  +'handel, förråd, medicin) + stor final söndag 20:00–21:00 '
  +'vid tronen. Max 3 veckor i rad på tronen.');
 info(body,c.ruler
  ?('Styr kolonin: '+c.ruler.name+' (vecka '+(c.ruler.weeks|0)
    +'/3) — porten, 10% skatt på handeln, bästa sovplatserna, '
    +'gratis verkstad.')
  :'Ingen styr kolonin ännu. Vinn veckan och finalen!');
 info(body,sl40FinalActive()
  ?'🔥 FINALEN PÅGÅR NU: stå i tronringen, rivaler blockerar.'
  :'Final: söndag 20:00–21:00. Stå i tronringen för poäng.');
 const rows=sl40Standings();
 info(body,'Ställning '+sl40WeekKey()+':');
 if(!rows.length)info(body,'· Inga poäng ännu — gör uppdrag!');
 for(const r of rows.slice(0,8))
  info(body,'· '+r.name+': '+r.total+' (inflytande '+r.inf
   +' + final '+r.fin+'×2)'
   +(r.code===me.code?' ← du/ditt lag':''));
 if(sl40Ruling()){
  info(body,'Du styr: porten är '+(c.gate.open?'öppen':'stängd')
   +', läge: '+(c.gate.mode==='lag'
     ?'bara tillåtna lag släpps in':'alla släpps in')+'.');
  btn(body,c.gate.mode==='lag'
   ?'🚪 Släpp in alla lag':'🚪 Bara tillåtna lag i porten',()=>{
    c.gate.mode=c.gate.mode==='lag'?'alla':'lag';
    sl38Push(me.name+' ändrade portläget');sl38Render()});
  const taxTotal=Object.values(c.tax).reduce((a,b)=>a+(b|0),0);
  btn(body,'💰 Ta ut skatten ur förrådet ('+taxTotal+' saker)',()=>{
   let got=0;for(const k in c.tax){
    const n=c.tax[k]|0;if(n>0){
     SL2[sl38Counter(k)]=(SL2[sl38Counter(k)]|0)+n;
     c.tax[k]=0;got+=n}}
   sl38Push(me.name+' tog ut skatten ('+got+' saker)');
   msg('💰 Skatt uttagen: '+got+' saker.');saveSL();drawHUD();
   sl38Render()},taxTotal<=0);
 }else if(c.ruler){
  info(body,'Förhandla: betala 3 material för porttillstånd '
   +'och skydd, eller vinn finalen på söndag.');
  btn(body,'🤝 Förhandla: 3 material → porttillstånd',()=>{
   if((SL2.mat|0)<3){msg('Du behöver 3 material.');return}
   SL2.mat-=3;c.tax.mat=(c.tax.mat|0)+3;
   c.gate.allow=c.gate.allow||{};c.gate.allow[me.code]=1;
   sl38Push(me.name+' förhandlade porttillstånd (3 material)');
   msg('🤝 Porttillstånd klart. Vakterna släpper in dig.');
   saveSL();drawHUD();sl38Render()},(SL2.mat|0)<3);
 }
}
window.SL40={week:sl40WeekKey,standings:sl40Standings,
 ruling:sl40Ruling,taxRate:sl40TaxRate,gateAllowed:sl40GateAllowed,
 addInfluence:sl40AddInfluence,finalActive:sl40FinalActive,
 setFinalOverride:v=>{sl40FinalOverride=v;return sl40FinalActive()},
 crown:sl40Crown,checkCrown:sl40CheckCrown,
 state:()=>({ruler:sl38Get().ruler,standings:sl40Standings(),
  final:sl40FinalActive(),me:sl40Identity(),ruling:sl40Ruling()})};


/* ===== v41 · HUS PÅ VÄGAR + PROVHUS UTAN EGEN ZON (Robin 2026-12-27) =====
   1) Inga hus på bilvägar: Norrhamns hus står i kvarter mellan avenyerna
      (aveny var 60:e ruta, husplatserna flyttade in i kvarteren, special-
      byggnaderna flyttade av avenyerna), Älvuddens centrumhus flyttade ur
      korsvägen, jaktstugan på vägen flyttad ur skogsvägen, lindRoads ritar
      inte längre uppfarter till Norrhamnshus tvärs över Älvudden.
      Avenyerna i Norrhamn + skogsvägen ritas nu som asfalt så vägarna syns.
   2) Alla hus enterbara: Norrhamns fyllnadskvarter (förut oenterbara
      block) är nu riktiga hus med dörr + loot. Svep i SL41.sweep().
   3) PROVHUS (Villa, hus 0 i villaområdet): inomhus är INTE egen zon.
      Gå in genom dörren i världen; tak + väggar mot kameran blir
      genomskinliga när man är inne, rum/möbler/loot på plats i huset,
      zombies utanför syns vid knackning och slår på barrikaderna,
      barrikader/gardiner på riktiga dörr/fönster. Robin godkänner
      provhuset innan alla hus byggs om. Mitten ren som förut. */
const SL41_HOUSE=0;
const SL41=(()=>{const h=HOUSES[SL41_HOUSE];
 return{x0:h[0],y0:h[1],w:h[2],h:h[3],
  door:{tx:h[0]+Math.floor(h[2]/2),ty:h[1]+h[3]-1},
  wins:[{tx:h[0]+1,ty:h[1]+h[3]-1,key:'w0',label:'söderfönstret'},
        {tx:h[0],ty:h[1]+2,key:'w1',label:'västerfönstret'},
        {tx:h[0]+h[2]-1,ty:h[1]+2,key:'w2',label:'österfönstret'}],
  open:1,alpha:1,knock:0,knockAt:0}})();
const sl41Inside=(x,y)=>{const tx=Math.floor((x==null?P.x:x)/T),
 ty=Math.floor((y==null?P.y:y)/T);
 return Z&&Z.z==='lindbyn'&&tx>=SL41.x0&&tx<SL41.x0+SL41.w
  &&ty>=SL41.y0&&ty<SL41.y0+SL41.h};
const sl41DoorPx=()=>({x:(SL41.door.tx+.5)*T,y:(SL41.door.ty+.5)*T});
function sl41ApplyTiles(Zn){
 const N=Zn.N;Zn.fb=Zn.fb||new Set();
 for(let y=SL41.y0;y<SL41.y0+SL41.h;y++)
  for(let x=SL41.x0;x<SL41.x0+SL41.w;x++){
   Zn.M[y*N+x]=0;
   const edge=x===SL41.x0||y===SL41.y0
    ||x===SL41.x0+SL41.w-1||y===SL41.y0+SL41.h-1;
   const isDoor=x===SL41.door.tx&&y===SL41.door.ty;
   if(edge&&!isDoor)Zn.fb.add(y*N+x);else Zn.fb.delete(y*N+x);
  }
 /* v47 Robin: möbler ingen kollision, gå rakt igenom */
 if(!SL41.open||sl27House(SL41_HOUSE).barr.door>0)
  Zn.fb.add(SL41.door.ty*N+SL41.door.tx);
 Zn.doors=(Zn.doors||[]).filter(d=>d.i!==SL41_HOUSE);
 Zn.labels=Zn.labels.filter(l=>!(Math.abs(l.x-(SL41.x0+SL41.w/2)*T)<2
  &&Math.abs(l.y-(SL41.y0*T-26))<2));
 Zn.labels.push({x:(SL41.x0+SL41.w/2)*T,y:SL41.y0*T-26,
  t:'Villa'}); /* v45 */
}
try{const _gen41=GEN11.lindbyn;GEN11.lindbyn=function(Zn,R,carve,P2){
 const r=_gen41.apply(this,arguments);
 try{sl41ApplyTiles(Zn)}catch(e){}
 return r}}catch(e){}
/* loot på plats i provhuset (samma id som interiör-looten = samma sak) */
try{
 const spots={food:[53.4,54.6],weapon:[56.6,54.4],med:[57.6,53.4],
  mat:[57.6,55.4],cloth:[54.4,55.5],sheet:[53.4,53.4],
  torch:[55.5,53.4],battery:[55.5,55.5]};
 for(const l of LOOT.filter(l=>l.z==='lindhus:'+SL41_HOUSE)){
  const sp=spots[l.k]||[55.5,54.5];
  LOOT.push(Object.assign({},l,{z:'lindbyn',x:sp[0],y:sp[1]}));
 }
}catch(e){}
/* fasaden genomskinlig när spelaren är inne */
try{const _lh41=lindHouse;lindHouse=function(i,tm){
 if(i===SL41_HOUSE&&Z&&Z.z==='lindbyn'&&!window.SL44){ /* v44 generisk motor */
  const target=sl41Inside()?0.16:1;
  SL41.alpha+=(target-SL41.alpha)*0.18;
  if(SL41.alpha<0.98){
   g.save();g.globalAlpha=SL41.alpha;
   const r=_lh41.apply(this,arguments);g.restore();return r;
  }
 }
 return _lh41.apply(this,arguments)}}catch(e){}
/* interiör + vägar ritas på golvet */
function sl41DrawInterior(tm){
 const{x0,y0,w,h}=SL41,X=x0*T,Y=y0*T,Wd=w*T,Hd=h*T;
 /* trägolv */
 g.fillStyle='#8a6a48';g.fillRect(X,Y,Wd,Hd);
 g.strokeStyle='rgba(46,30,18,.55)';g.lineWidth=1.5;
 for(let k=1;k<h*2;k++){g.beginPath();g.moveTo(X,Y+k*T/2);
  g.lineTo(X+Wd,Y+k*T/2);g.stroke()}
 /* matta */
 g.fillStyle='#7a3a34';g.fillRect(X+2.2*T,Y+2.4*T,2.6*T,1.7*T);
 g.strokeStyle='#c9a86a';g.strokeRect(X+2.2*T,Y+2.4*T,2.6*T,1.7*T);
 const inside=sl41Inside();
 if(!inside&&!(SL41.open&&Math.hypot(P.x-sl41DoorPx().x,
   P.y-sl41DoorPx().y)<220))return;
 /* möbler: säng, bord, hylla, låda */
 const furn=(tx,ty,ww,hh,col,top)=>{g.fillStyle='rgba(0,0,0,.3)';
   g.fillRect(tx*T+3,ty*T+hh*T-4,ww*T,7);
   g.fillStyle=col;g.fillRect(tx*T,ty*T,ww*T,hh*T);
   g.fillStyle=top;g.fillRect(tx*T,ty*T,ww*T,7);
   g.strokeStyle='rgba(20,11,6,.7)';g.lineWidth=1.6;
   g.strokeRect(tx*T,ty*T,ww*T,hh*T)};
 furn(52.15,52.15,1.7,.8,'#5a6e8a','#e8e2d2'); /* säng */
 furn(56.15,52.15,1.7,.8,'#6e5234','#8a6a44'); /* hylla */
 furn(52.15,54.15,.8,.8,'#7a5a38','#96754c');  /* låda */
 furn(54.6,53.4,1.8,.7,'#6e5234','#96754c');   /* bord */
 g.fillStyle='#f2ead8';g.fillRect(52.25*T,52.25*T,.55*T,.6*T); /* kudde */
 g.fillStyle='#8a4a3a';g.fillRect(52.9*T,52.2*T,.85*T,.7*T); /* filt */
 for(let k=0;k<6;k++){g.fillStyle=['#a83a2e','#3a6a8a','#c9a03a','#5a7a3a','#7a4a8a','#b8b0a0'][k];
  g.fillRect((56.3+k*.24)*T,52.35*T,.18*T,.5*T)} /* böcker i hyllan */
 /* nordväggen solid, övriga väggar genomskinliga mot kameran */
 g.fillStyle='#e8dcc0';g.fillRect(X,Y-14,Wd,14);
 g.fillStyle='rgba(107,74,46,.9)';g.fillRect(X,Y-14,Wd,4);
 g.fillStyle='rgba(232,220,192,.28)';
 g.fillRect(X,Y+Hd-10,Wd,10);g.fillRect(X,Y,10,Hd);
 g.fillRect(X+Wd-10,Y,10,Hd);
 /* fönster med gardin/barrikad på riktiga väggen */
 const e=sl27House(SL41_HOUSE);
 for(const win of SL41.wins){
  const wx=(win.tx+.5)*T,wy=(win.ty+.5)*T;
  g.fillStyle='#3a4450';g.fillRect(wx-17,wy-21,34,42);
  g.strokeStyle='#6b4a2e';g.lineWidth=3;g.strokeRect(wx-17,wy-21,34,42);
  g.beginPath();g.moveTo(wx,wy-21);g.lineTo(wx,wy+21);g.stroke();
  if(e.curt[win.key]){g.fillStyle='rgba(207,196,174,.92)';
   g.fillRect(wx-16,wy-20,32,40);
   g.strokeStyle='rgba(90,80,60,.6)';g.lineWidth=2;
   for(let k=-1;k<=1;k++){g.beginPath();g.moveTo(wx+k*10,wy-20);
    g.lineTo(wx+k*10,wy+20);g.stroke()}}
  const pl=e.barr[win.key]|0;
  for(let k=0;k<pl;k++){g.fillStyle='#8a6a44';
   g.fillRect(wx-22,wy-16+k*13,44,9);
   g.strokeStyle='rgba(20,11,6,.7)';g.lineWidth=1.4;
   g.strokeRect(wx-22,wy-16+k*13,44,9)}
 }
 /* dörren: öppen/stängd + plankor */
 const dp=sl41DoorPx();
 if(SL41.open&&!(e.barr.door>0)){
  g.fillStyle='#2a1c10';g.fillRect(dp.x-19,dp.y-24,38,48);
  g.save();g.translate(dp.x-19,dp.y+24);g.rotate(-.9);
  g.fillStyle='#5a3a26';g.fillRect(0,-48,36,48);g.restore();
 }else{
  g.fillStyle='#5a3a26';g.fillRect(dp.x-19,dp.y-24,38,48);
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;
  for(let k=1;k<3;k++){g.beginPath();g.moveTo(dp.x-19+k*13,dp.y-24);
   g.lineTo(dp.x-19+k*13,dp.y+24);g.stroke()}
  g.fillStyle='#ffd34d';g.beginPath();
  g.arc(dp.x+12,dp.y,3.5,0,7);g.fill();
 }
 for(let k=0;k<(e.barr.door|0);k++){g.fillStyle='#8a6a44';
  g.fillRect(dp.x-24,dp.y-17+k*14,48,9);
  g.strokeStyle='rgba(20,11,6,.7)';g.lineWidth=1.4;
  g.strokeRect(dp.x-24,dp.y-17+k*14,48,9)}
 /* knackning syns vid öppningen */
 if(SL41.knock>0&&performance.now()-SL41.knockAt<700){
  g.font='800 20px system-ui';g.textAlign='center';
  g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=4;
  g.strokeText('💥',SL41.knockX,SL41.knockY-34);
  g.fillStyle='#fff';g.fillText('💥',SL41.knockX,SL41.knockY-34);
 }
}
function sl41DrawRoads(){
 if(!Z)return;
 if(Z.z==='norrhamn'){
  g.fillStyle='#3c3f3d';
  for(let a=76;a<660;a+=60){
   g.fillRect((a-5)*T,0,10*T,660*T);
   g.fillRect(44*T,(a-5)*T,616*T,10*T);
  }
  g.strokeStyle='rgba(230,220,180,.5)';g.lineWidth=3;
  g.setLineDash([26,30]);
  for(let a=76;a<660;a+=60){
   g.beginPath();g.moveTo(a*T,0);g.lineTo(a*T,660*T);g.stroke();
   g.beginPath();g.moveTo(44*T,a*T);g.lineTo(660*T,a*T);g.stroke();
  }
  /* v84 Storgatan: riktig aveny fran torget till sodra gransen,
     mitt 330,5 dar zonovergangen landar (forut ingen vag dar) */
  g.fillStyle='#3c3f3d';g.fillRect(325.5*T,360*T,10*T,300*T);
  g.strokeStyle='rgba(230,220,180,.5)';g.lineWidth=3;g.setLineDash([26,30]);
  g.beginPath();g.moveTo(330.5*T,360*T);g.lineTo(330.5*T,660*T);g.stroke();
  g.setLineDash([]);
  g.fillStyle='#3c3f3d';g.fillRect(411.5*T,352*T,10*T,29*T); /* Kolonigatan port->Portgatan */
  /* v86: brodack dar avenyerna korsar alven */
  for(let a=256;a<660;a+=60){
   g.fillStyle='#5e5648';g.fillRect(40*T,(a-5)*T,32*T,10*T);
   g.strokeStyle='rgba(230,220,180,.5)';g.lineWidth=3;g.setLineDash([26,30]);
   g.beginPath();g.moveTo(40*T,a*T);g.lineTo(72*T,a*T);g.stroke();g.setLineDash([])}
 }else if(Z.z==='lindbyn'){
  /* v84 Norrvagen asfalt till norra kanten, mitt 97,5 */
  g.fillStyle='#4a4238';
  g.fillRect(94*T,0,7*T,150*T);          /* Norrvagen hela */
  g.fillRect(30*T,102*T,166*T,7*T);      /* Alvvagen */
  g.fillRect(156*T,44*T,7*T,106*T);      /* Hamnvagen */
  g.fillRect(56*T,140*T,7*T,38*T);       /* Bjorkvagen */
  g.fillRect(30*T,172*T,31*T,7*T);
  g.strokeStyle='rgba(230,220,180,.45)';g.lineWidth=3;g.setLineDash([24,28]);
  g.beginPath();g.moveTo(97.5*T,0);g.lineTo(97.5*T,150*T);g.stroke();
  g.beginPath();g.moveTo(30*T,105.5*T);g.lineTo(196*T,105.5*T);g.stroke();
  g.beginPath();g.moveTo(159.5*T,44*T);g.lineTo(159.5*T,150*T);g.stroke();
  g.setLineDash([]);
 }else if(Z.z==='vagen'){
  /* v86: grusvagar till skogsbyggnaderna + broar over alven */
  for(const path of SL86_BRANCHES){
   g.strokeStyle='#65553d';g.lineWidth=3.6*T;g.lineCap='round';g.lineJoin='round';
   g.beginPath();
   path.forEach(([px,py],k)=>k?g.lineTo((px+.5)*T,(py+.5)*T):g.moveTo((px+.5)*T,(py+.5)*T));
   g.stroke();
   g.strokeStyle='rgba(70,58,40,.55)';g.lineWidth=2;g.setLineDash([10,14]);
   g.beginPath();
   path.forEach(([px,py],k)=>k?g.lineTo((px+.5)*T,(py+.5)*T):g.moveTo((px+.5)*T,(py+.5)*T));
   g.stroke();g.setLineDash([]);
   /* brodack dar grenen korsar alven */
   {
    const by=path[0][1],cx=SL86_RIVER_VAGEN(by),hw=SL86_RIVER_VAGEN_HW(by);
    if(path.some(([px])=>px<cx-hw)&&path.some(([px])=>px>cx+hw)){
     g.fillStyle='#7a5c38';
     g.fillRect((cx-hw-1.2)*T,(by-1.3)*T,(2*hw+2.4)*T,2.6*T);
     g.strokeStyle='rgba(40,26,12,.65)';g.lineWidth=2;
     for(let px=cx-hw-1.2;px<=cx+hw+1.2;px+=.62){
      g.beginPath();g.moveTo(px*T,(by-1.3)*T);g.lineTo(px*T,(by+1.3)*T);g.stroke()}
     g.strokeStyle='#5e452a';g.lineWidth=5;
     g.beginPath();g.moveTo((cx-hw-1.2)*T,(by-1.3)*T);g.lineTo((cx+hw+1.2)*T,(by-1.3)*T);g.stroke();
     g.beginPath();g.moveTo((cx-hw-1.2)*T,(by+1.3)*T);g.lineTo((cx+hw+1.2)*T,(by+1.3)*T);g.stroke();
    }
   }
  }
  const roadX=y=>105+Math.round(Math.sin(y/23)*9*Math.min(1,Math.min(y,210-y)/34)); /* v84: rak vid gränserna, mitt 105,5 */
  g.strokeStyle='#4a4238';g.lineWidth=9*T;g.lineCap='round';
  g.beginPath();
  for(let y=2;y<208;y+=4){const px=(roadX(y)+.5)*T,py=y*T;
   y===2?g.moveTo(px,py):g.lineTo(px,py)}
  g.stroke();
  g.strokeStyle='rgba(230,220,180,.45)';g.lineWidth=3;
  g.setLineDash([24,28]);g.beginPath();
  for(let y=2;y<208;y+=4){const px=(roadX(y)+.5)*T,py=y*T;
   y===2?g.moveTo(px,py):g.lineTo(px,py)}
  g.stroke();g.setLineDash([]);
 }
}
try{const _vf41=v5Floor;v5Floor=function(){
 const r=_vf41.apply(this,arguments);
 try{
  sl41DrawRoads();
  if(Z&&Z.z==='lindbyn'&&!window.SL44
   &&Math.hypot(P.x-(SL41.x0+3.5)*T,P.y-(SL41.y0+2.5)*T)<900)
   sl41DrawInterior(performance.now()/1000);
 }catch(e){}
 return r}}catch(e){}
/* interact: dörr + barrikad/gardin på riktiga öppningar */
try{const _fa41=findAct;findAct=function(){
 try{
  if(hero&&P.dead<=0&&Z&&Z.z==='lindbyn'&&!window.SL44){ /* v44 generisk motor */
   const e=sl27House(SL41_HOUSE),dp=sl41DoorPx();
   const nl=typeof nearLoot==='function'?nearLoot():null;
   const dLoot=nl?Math.hypot(nl.x*T-P.x,nl.y*T-P.y):1e9;
   const dOpen=Math.min(Math.hypot(P.x-dp.x,P.y-dp.y),
    ...SL41.wins.map(w=>Math.hypot(P.x-(w.tx+.5)*T,P.y-(w.ty+.5)*T)));
   if(nl&&dLoot<58&&dLoot<dOpen-12)
    return _fa41.apply(this,arguments);
   const dDoor=Math.hypot(P.x-dp.x,P.y-dp.y);
   if(dDoor<92){
    if(e.barr.door>0)return{k:'sl',
     l:'Ta bort dörrplanka ('+e.barr.door+'/3)',f:()=>{
      e.barr.door--;sl41ApplyTiles(Z);
      msg('🪵 Dörrplanka borttagen ('+e.barr.door+'/3 kvar).');
      sl27Changed(SL41_HOUSE)}};
    if(sl41Inside()&&SL41.open
     &&((SL2.mat||0)>=1||(SL2.stick||0)>=2))
     return{k:'sl',l:'Barrikadera dörren (planka)',f:()=>{
      if(sl27BuildPlank(SL41_HOUSE,'door','dörren'))sl41ApplyTiles(Z)}};
    return{k:'sl',l:(SL41.open?'Stäng':'Öppna')+' dörren · Provhuset',
     f:()=>{SL41.open=SL41.open?0:1;sl41ApplyTiles(Z);
      try{snd('creak')}catch(err){}
      msg(SL41.open?'Dörren är öppen.':'Dörren är stängd.')}};
   }
   if(sl41Inside()){
    for(const win of SL41.wins){
     const wx=(win.tx+.5)*T,wy=(win.ty+.5)*T;
     if(Math.hypot(P.x-wx,P.y-wy)<92){
      if(!e.curt[win.key]&&(SL2.sheet||0)>=1)
       return{k:'sl',l:'Häng gardin för '+win.label,f:()=>{
        sl27Curtain(SL41_HOUSE,SL41.wins.indexOf(win))}};
      if((e.barr[win.key]|0)<3
       &&((SL2.mat||0)>=1||(SL2.stick||0)>=2))
       return{k:'sl',l:'Barrikadera '+win.label+' (planka)',f:()=>{
        sl27BuildPlank(SL41_HOUSE,win.key,win.label)}};
      if(e.curt[win.key])
       return{k:'sl',l:'Ta ner gardinen · '+win.label,f:()=>{
        sl27Curtain(SL41_HOUSE,SL41.wins.indexOf(win))}};
     }
    }
   }
  }
 }catch(e){}
 return _fa41.apply(this,arguments)}}catch(e){}
/* zombies knackar/slår på provhusets öppningar; gardiner + stängd dörr
   och tystnad = de tappar intresset. Jeep kör inte in i huset. */
setInterval(()=>{
 try{
  if(window.SL44)return; /* v44 generisk motor */
  if(!Z||Z.z!=='lindbyn'||!hero||P.dead>0)return;
  if(typeof slInJeep!=='undefined'&&slInJeep>=0&&sl41Inside()){
   const dp=sl41DoorPx();P.x=dp.x;P.y=dp.y+2.2*T;
   msg('Jeepen får inte plats i huset.');return;
  }
  if(!sl41Inside())return;
  const e=sl27House(SL41_HOUSE);
  const curtained=SL41.wins.every(w=>e.curt[w.key]);
  const quiet=(typeof slNoiseLvl==='undefined'||slNoiseLvl<42);
  const openings=[{x:sl41DoorPx().x,y:sl41DoorPx().y,key:'door',
    label:'dörren'}].concat(SL41.wins.map(w=>({
    x:(w.tx+.5)*T,y:(w.ty+.5)*T,key:w.key,label:w.label})));
  for(const m of (typeof mobs!=='undefined'?mobs:[])){
   if(!m||m.dead||m.t>1)continue;
   if(sl41Inside(m.x,m.y))continue;
   const near=openings.find(o=>Math.hypot(m.x-o.x,m.y-o.y)<95);
   if(!near)continue;
   if(curtained&&!SL41.open&&quiet){m.aggro=0;continue}
   if(!m.aggro)continue;
   const now=performance.now();
   if(now-(m.sl41Hit||0)<1400)continue;
   m.sl41Hit=now;
   SL41.knock=1;SL41.knockAt=now;
   SL41.knockX=near.x;SL41.knockY=near.y;
   try{snd('thud')}catch(err){}
   if(now-(SL41.knockMsg||0)>6000){SL41.knockMsg=now;
    msg('🧟 Zombie slår på '+near.label+' utanför!')}
   const pl=e.barr[near.key]|0;
   if(pl>0){
    m.sl41Plank=(m.sl41Plank||0)+1;
    if(m.sl41Plank>=6){m.sl41Plank=0;e.barr[near.key]=pl-1;
     sl41ApplyTiles(Z);sl27Changed(SL41_HOUSE);
     msg('🪵 En planka för '+near.label+' gick sönder ('
      +e.barr[near.key]+'/3 kvar)!')}
   }else if(near.key==='door'&&!SL41.open){
    m.sl41Door=(m.sl41Door||0)+1;
    if(m.sl41Door>=6){m.sl41Door=0;SL41.open=1;sl41ApplyTiles(Z);
     msg('🚪 Zombien bröt upp dörren!')}
   }else if(near.key!=='door'){
    m.sl41Win=(m.sl41Win||0)+1;
    if(m.sl41Win>=6){m.sl41Win=0;
     Z.fb.delete(Math.floor(near.y/T)*Z.N+Math.floor(near.x/T));
     msg('🪟 Zombien bröt sig in genom '+near.label+'!')}
   }
  }
 }catch(e){}
},500);
/* inget grepp/bett genom provhusets vägg */
setInterval(()=>{
 try{
  if(window.SL44)return; /* v44 generisk motor */
  if(!Z||Z.z!=='lindbyn'||!sl41Inside())return;
  const e=sl27House(SL41_HOUSE);
  if(SL41.open&&!(e.barr.door>0))return; /* öppen dörr = zombie kan nå in */
  const anyInside=(typeof mobs!=='undefined'?mobs:[]).some(m=>{
   if(!m||m.dead||m.t>1)return false;
   const tx=Math.floor(m.x/T),ty=Math.floor(m.y/T);
   return tx>SL41.x0&&tx<SL41.x0+SL41.w-1
    &&ty>SL41.y0&&ty<SL41.y0+SL41.h-1});
  if(!anyInside&&typeof slGrabT!=='undefined')slGrabT=0;
 }catch(e){window.SL46.err=String(e&&e.message||e)}
},120);
/* svep: hus på vägar + enterbara, alla zoner */
function sl41Sweep(){
 const out={houses:HOUSES.length,onRoad:[],doors:{}};
 const hit=(x,y,w,h,rx,ry,rw,rh)=>x<rx+rw&&x+w>rx&&y<ry+rh&&y+h>ry;
 HOUSES.forEach((hh,i)=>{
  const[x,y,w,h,n]=hh,zone=slHouseZone(i);
  if(zone==='lindbyn'){
   if(hit(x,y,w,h,104.2,76,2.6,58)||hit(x,y,w,h,76,104.2,58,2.6))
    out.onRoad.push(i+':'+n+' Älvudden korsväg');
  }else if(zone==='vagen'){
   for(let yy=y;yy<y+h;yy++){
    const cx=105+Math.round(Math.sin(yy/23)*9);
    if(hit(x,y,w,h,cx-4,yy,9,1)){out.onRoad.push(i+':'+n+' skogsvägen');break}
   }
  }else{
   for(let a=76;a<660;a+=60){
    if(hit(x,y,w,h,a-5,0,10,660)||hit(x,y,w,h,44,a-5,616,10)){
     out.onRoad.push(i+':'+n+' Norrhamn aveny '+a);break}
   }
  }
 });
 for(const zn of['lindbyn','vagen','norrhamn']){
  const zz=typeof ZONES!=='undefined'?ZONES[zn]:null;
  out.doors[zn]=zz&&zz.doors?zz.doors.length:null;
 }
 out.nhHouses=typeof SL37_NH_HOUSES!=='undefined'?SL37_NH_HOUSES.length:null;
 out.filler=typeof SL37_FILLER!=='undefined'?SL37_FILLER.length:null;
 return out;
}
window.SL41={house:SL41_HOUSE,inside:()=>sl41Inside(),
 alpha:()=>Math.round(SL41.alpha*100)/100,
 open:()=>!!SL41.open,
 setOpen:v=>{SL41.open=v?1:0;if(Z&&Z.z==='lindbyn')sl41ApplyTiles(Z);
  return!!SL41.open},
 apply:()=>{if(Z&&Z.z==='lindbyn')sl41ApplyTiles(Z)},
 sweep:sl41Sweep,
 state:()=>({inside:sl41Inside(),open:!!SL41.open,
  alpha:Math.round(SL41.alpha*100)/100,
  barr:sl27House(SL41_HOUSE).barr,curt:sl27House(SL41_HOUSE).curt})};

/* ===== v44 · ALLA HUS UTAN EGEN ZON (Robin godkände provhuset v41:
   "gör ALLA hus så") =====
   Provhusets mönster generellt för alla 182 hus (Älvudden 30, vägen 4,
   Norrhamn 148 inkl specialbyggnader): inomhus är INTE egen zon — gå
   in genom dörren i världen, tak/fasad mot kameran tonar genomskinligt
   när man är inne, golv/möbler/loot på plats i huset (samma loot-id
   och återkomsttider som interiören hade), dörr/fönster/barrikad/
   gardin på riktiga öppningar, zombies utanför syns och knackar/slår
   sönder plankor, bryter upp dörr/fönster, inget grepp/skada genom
   vägg (siktlinje krävs), jeep kör inte in, zombies kan finnas inne,
   PvP inne som ute (utom kolonin), minimap visar husen.
   Bas/förråd/eld/verkstad/generator kopplas till riktiga huset:
   stationerna står i basens hörn, förrådslådan vid norrväggen,
   övertagande/generator/förråd/eld via interact inne i huset.
   Gamla lindhus:-resor (sparning/respawn/sovdöd) landar i riktiga
   huset. Fejk-inbrottet (osynliga zombies vid interiördörren) ersätts
   av riktiga zombies utanför. Mitten ren: loot-etikett bara närmaste,
   meddelanden liten rad uppe vänster som förut. */
SL2.door44=SL2.door44||{};      /* husindex -> 1 öppen / 0 stängd */
SL2.winBroken44=SL2.winBroken44||{}; /* "i:w0" -> krossat fönster */
SL2.houseZom44=SL2.houseZom44||{};   /* husindex -> rensad-tid */
const SL44_H=HOUSES.map((h,i)=>({i,x0:h[0],y0:h[1],w:h[2],h:h[3],
 name:h[4],kind:h[5],zone:slHouseZone(i),
 door:{tx:h[0]+Math.floor(h[2]/2),ty:h[1]+h[3]-1},
 wins:[{tx:h[0]+1,ty:h[1]+h[3]-1,key:'w0',label:'söderfönstret'},
       {tx:h[0],ty:h[1]+Math.floor(h[3]/2),key:'w1',label:'västerfönstret'},
       {tx:h[0]+h[2]-1,ty:h[1]+Math.floor(h[3]/2),key:'w2',label:'österfönstret'}]}));
const sl44Range=z=>z==='lindbyn'?[0,30]:z==='vagen'?[30,40]:[40,HOUSES.length];
const sl44At=(x,y)=>{try{
 if(!Z||!slOutdoor())return -1;
 const tx=Math.floor((x==null?P.x:x)/T),ty=Math.floor((y==null?P.y:y)/T);
 const[a,b]=sl44Range(Z.z);
 for(let i=a;i<b;i++){const H=SL44_H[i];
  if(tx>=H.x0&&tx<H.x0+H.w&&ty>=H.y0&&ty<H.y0+H.h)return i}
 return -1}catch(e){return -1}};
window.SL91H={range:sl44Range,at:sl44At,H:SL44_H};
const sl44Open=i=>SL2.door44[i]!=null?!!SL2.door44[i]:(i===0);
function sl44SetOpen(i,v){
 SL2.door44[i]=v?1:0;
 if(i===0&&typeof SL41!=='undefined')SL41.open=v?1:0;
 saveSL();
 if(Z&&Z.z===SL44_H[i].zone)sl44ApplyHouse(Z,i);
}
const sl44DoorPx=i=>({x:(SL44_H[i].door.tx+.5)*T,y:(SL44_H[i].door.ty+.5)*T});
const sl44Center=i=>({x:(SL44_H[i].x0+SL44_H[i].w/2)*T,
 y:(SL44_H[i].y0+SL44_H[i].h/2)*T});
/* möbler: interiörens FURN (20x12-rum) mappas in i husets rektangel */
function sl44Furn(i){
 const H=SL44_H[i],list=FURN[H.kind]||FURN.villa;
 return list.map(([k,fx,fy,fw])=>{
  const x=H.x0+1.15+(fx-3)/14*(H.w-2.3);
  const y=H.y0+1.05+(fy-4)/8*(H.h-2.1);
  const w=Math.max(.8,(fw||1)/14*(H.w-2.3));
  return{k,x,y,w:Math.min(w,H.w-2.2),h:.72};
 });
}
function sl44ApplyHouse(Zn,i){
 const H=SL44_H[i];if(!Zn||Zn.z!==H.zone)return;
 const N=Zn.N;Zn.fb=Zn.fb||new Set();
 const e=sl27House(i);
 for(let y=H.y0;y<H.y0+H.h;y++)for(let x=H.x0;x<H.x0+H.w;x++){
  Zn.M[y*N+x]=0;Zn.fb.delete(y*N+x);
  const edge=x===H.x0||y===H.y0||x===H.x0+H.w-1||y===H.y0+H.h-1;
  if(edge)Zn.fb.add(y*N+x);
 }
 /* dörr: öppen och obarrikaderad = gångbar */
 if(sl44Open(i)&&!(e.barr.door>0))
  Zn.fb.delete(H.door.ty*N+H.door.tx);
 /* fönster: krossat och obarrikaderat = klättringsöppning */
 for(const win of H.wins)
  if(SL2.winBroken44[i+':'+win.key]&&!(e.barr[win.key]>0))
   Zn.fb.delete(win.ty*N+win.tx);
 /* v47 Robin: möbler/hyllor/bord/sängar ingen kollision inne,
    gå rakt igenom; väggar/dörr/barrikad stoppar fortfarande */
 Zn.doors=(Zn.doors||[]).filter(d=>d.i!==i);
}
function sl44ApplyZone(Zn){
 if(!Zn||!['lindbyn','vagen','norrhamn'].includes(Zn.z))return;
 const[a,b]=sl44Range(Zn.z);
 for(let i=a;i<b;i++)sl44ApplyHouse(Zn,i);
 Zn.sl44=1;
}
for(const zn of['lindbyn','vagen','norrhamn']){
 try{const _g44=GEN11[zn];if(_g44)GEN11[zn]=function(Zn,R,carve,P2){
  const r=_g44.apply(this,arguments);
  try{sl44ApplyZone(Zn)}catch(e){}
  return r}}catch(e){}
 try{if(typeof ZONES!=='undefined'&&ZONES[zn])sl44ApplyZone(ZONES[zn])}catch(e){}
}
/* loot på plats i huset: samma id/återkomst som interiör-looten.
   Provhuset (0) behåller sina handplacerade punkter från v41. */
try{
 const perHouse={};
 for(const l of LOOT.slice()){
  if(!String(l.z).startsWith('lindhus:'))continue;
  const i=+String(l.z).slice(8);if(i===0||!HOUSES[i])continue;
  const H=SL44_H[i],k=perHouse[i]=(perHouse[i]||0)+1;
  let x=H.x0+1.35+(l.x-3)/14*(H.w-2.7)+((k%3)-1)*.32;
  let y=H.y0+1.35+(l.y-4)/8*(H.h-2.7)+(((k/3|0)%3)-1)*.28;
  x=Math.max(H.x0+1.25,Math.min(H.x0+H.w-1.25,x));
  y=Math.max(H.y0+1.3,Math.min(H.y0+H.h-1.3,y));
  LOOT.push(Object.assign({},l,{z:H.zone,x,y,sl44House:i}));
 }
}catch(e){}
/* gamla lindhus-resor landar i riktiga huset (sparning/respawn/sovdöd) */
try{const _tr44=travel;travel=function(to,o){
 if(typeof to==='string'&&to.startsWith('lindhus:')){
  const i=+to.slice(8),H=SL44_H[i];
  if(H){
   const interior=!o||o.x==null||(o.x<20*T&&o.y<14*T);
   const c=sl44Center(i),d=sl44DoorPx(i);
   return _tr44.call(this,H.zone,interior
    ?{x:c.x,y:(H.y0+H.h-1.6)*T}:{x:d.x,y:d.y+1.2*T});
  }
 }
 return _tr44.apply(this,arguments)}}catch(e){}
/* fejk-inbrottet bort: riktiga zombies utanför gör jobbet */
try{slBreachStart=function(house,attackers){
 try{
  if(typeof slBreach!=='undefined'){slBreach.active=0;slBreach.breached=0}
  const d=sl44DoorPx(house);
  let n=0;
  for(const m of (typeof mobs!=='undefined'?mobs:[])){
   if(!m||m.dead||m.t>1)continue;
   if(Math.hypot(m.x-d.x,m.y-d.y)<620){m.aggro=1;m.hx=d.x;m.hy=d.y;n++}
  }
  if(n)msg('🧟 Något rör sig mot huset — håll dörren stängd och '
   +'barrikaderad, gardiner för fönstren.');
 }catch(e){}
}}catch(e){}
/* basstationer i riktiga husets hörn (ritning+interact följer med) */
function sl44Stations(i){
 const H=SL44_H[i];if(!H)return null;
 return{
  gen:{x:H.x0+H.w-1.7,y:H.y0+1.7},
  wep:{x:H.x0+H.w-1.7,y:H.y0+H.h-1.7},
  med:{x:H.x0+1.7,y:H.y0+1.7},
  fire:{x:H.x0+Math.min(2.6,H.w/2-.6),y:H.y0+H.h-1.7}, /* öster om söderfönstret */
  store:{x:H.x0+H.w/2,y:H.y0+1.55}};
}
function sl44SyncStations(){
 try{
  if(SL2.baseHouse<0||!HOUSES[SL2.baseHouse])return;
  const s=sl44Stations(SL2.baseHouse);
  if(typeof SL27_GEN!=='undefined'){SL27_GEN.x=s.gen.x;SL27_GEN.y=s.gen.y}
  if(typeof SL27_WEP!=='undefined'){SL27_WEP.x=s.wep.x;SL27_WEP.y=s.wep.y}
  if(typeof SL27_MED!=='undefined'){SL27_MED.x=s.med.x;SL27_MED.y=s.med.y}
  if(typeof SL26_FIRE!=='undefined'){SL26_FIRE.x=s.fire.x;SL26_FIRE.y=s.fire.y}
 }catch(e){}
}
sl44SyncStations();setInterval(sl44SyncStations,1000);
/* fasaden genomskinlig när spelaren är inne i huset.
   v47 (Robin: affärens väggar inte transparenta): bara egna huset
   tonades, grannhusens fasader (skola/apotek tätt intill mataffären)
   ritades opaka över interiören. Nu tonas egna huset + grannar nära
   när man är inne, och hus som skymmer spelaren ute. */
const sl44Alpha={};
try{const _lh44=lindHouse;lindHouse=function(i,tm){
 try{
  /* v47 rotorsak: lindbyn-ents ritar ALLA 182 hus, sa Norrhamnshus
     pa samma koordinater ritades opaka over Alvuddens interioer
     (affarens vaggar/tak). Rita bara hus i aktuell zon. */
  if(Z&&slOutdoor()&&HOUSES[i]&&slHouseZone(i)!==Z.z)return;
  if(Z&&slOutdoor()&&HOUSES[i]&&slHouseZone(i)===Z.z){
   const hi=sl44At(),H=SL44_H[i],c=sl44Center(i);
   const sc=(STYLES[H.kind]||STYLES.villa).sc||1;
   const base=(H.y0+H.h)*T+8,roofTop=base-340*sc;
   const occludes=P.x>H.x0*T-170&&P.x<(H.x0+H.w)*T+170
    &&P.y<base&&P.y>roofTop-110; /* v70: bredare marginal, tonar även vid hörnen */
   /* v59: fasad genomskinlig inne i egna huset, ute opakt (ingen
      insyn — interiören ritas ändå bara inne/i konen).
      v67 (Robin: osynliga väggar bakom hus med jeepen): bakom huset
      gömdes jeepen/spelaren helt av den opaka fasaden, så kollision
      med husets sida/dekor kändes som osynlig vägg. Nu tonar fasaden
      när man är bakom huset så man ser jeepen och exakt var väggen
      är — interiören avslöjas inte (reveal=false ute). */
   const target=(hi===i)?0.05:(occludes?0.32:1);
   const cur=sl44Alpha[i]==null?1:sl44Alpha[i];
   sl44Alpha[i]=cur+(target-cur)*0.18;
   if(sl44Alpha[i]<0.98){
    g.save();g.globalAlpha=sl44Alpha[i];
    const r=_lh44.apply(this,arguments);g.restore();return r;
   }
  }
 }catch(e){}
 return _lh44.apply(this,arguments)}}catch(e){}
/* interiör på golvet: trägolv, matta, möbler, väggar mot kameran
   genomskinliga, fönster/gardin/plankor, dörr, knackning, förråd */
let sl44Knock={i:-1,x:0,y:0,at:0};
function sl44DrawHouse(i,tm){
 const H=SL44_H[i],X=H.x0*T,Y=H.y0*T,Wd=H.w*T,Hd=H.h*T;
 const inside=sl44At()===i;
 const dp=sl44DoorPx(i);
 /* v59 (Robin): ute ser man INTE in. Interiören ritas bara inne,
    eller i konformat synfält genom fönster/öppen dörr man står vid
    (gardin/barrikad = ingen insyn genom den öppningen). */
 const cones=inside?[]:sl59Cones(i);
 const reveal=inside||cones.length>0;
 /* v60: interiören bara inne/i konen; fönster/dörr/plankor nedan
    ritas alltid så öppen dörr/barrikad syns utifrån utan insyn */
 if(reveal){
 g.save();
 if(cones.length){
  g.beginPath();
  for(const poly of cones){
   g.moveTo(poly[0].x,poly[0].y);
   for(let k=1;k<poly.length;k++)g.lineTo(poly[k].x,poly[k].y);
   g.closePath();
  }
  g.clip();
 }
 /* golv: trä i bostäder, betong/kakel i specialbyggnader */
 const concrete=['mat','med','sjukhus','polis','industri','lager',
  'kopcentrum','hoghus','lagenhet','affar','verkstad','mack'].includes(H.kind);
 g.fillStyle=concrete?'#7d7f78':'#8a6a48';g.fillRect(X,Y,Wd,Hd);
 g.strokeStyle=concrete?'rgba(40,42,40,.5)':'rgba(46,30,18,.55)';
 g.lineWidth=1.5;
 for(let k=1;k<H.h*2;k++){g.beginPath();g.moveTo(X,Y+k*T/2);
  g.lineTo(X+Wd,Y+k*T/2);g.stroke()}
 for(let k=1;k<H.w;k++){g.beginPath();g.moveTo(X+k*T,Y);
  g.lineTo(X+k*T,Y+Hd);g.stroke()}
 /* matta i bostäder */
 if(!concrete){
  g.fillStyle='#7a3a34';
  g.fillRect(X+Wd*.3,Y+Hd*.42,Wd*.4,Hd*.34);
  g.strokeStyle='#c9a86a';g.strokeRect(X+Wd*.3,Y+Hd*.42,Wd*.4,Hd*.34);
 }
 const furnBox=(x,y,w,h,col,top)=>{
  g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x+3,y+h-4,w,7);
  g.fillStyle=col;g.fillRect(x,y,w,h);
  g.fillStyle=top;g.fillRect(x,y,w,7);
  g.strokeStyle='rgba(20,11,6,.7)';g.lineWidth=1.6;
  g.strokeRect(x,y,w,h)};
 const FC={bed:['#5a6e8a','#e8e2d2'],table:['#6e5234','#96754c'],
  shelf:['#6e5234','#8a6a44'],crate:['#7a5a38','#96754c'],
  counter:['#8a929c','#c8ccd0'],rack:['#5e4a34','#8a6a44'],
  forge:['#4a3a34','#c96a2e'],anvil:['#3c4046','#8d949c'],
  barrel:['#6e4f30','#8a6a44'],sack:['#9a8a68','#b8a67e'],
  chair:['#6e5234','#96754c'],fire:['#4a4238','#ff7a26']};
 for(const f of sl44Furn(i)){
  if(f.k==='rug')continue;
  const[x,y,w,h]=[f.x*T,f.y*T,Math.max(30,f.w*T),f.h*T];
  const[col,top]=FC[f.k]||FC.crate;
  furnBox(x,y,w,h,col,top);
  if(f.k==='bed'){g.fillStyle='#f2ead8';g.fillRect(x+4,y+4,20,18);
   g.fillStyle='#8a4a3a';g.fillRect(x+w*.45,y+3,w*.5,h-6)}
  if(f.k==='shelf')for(let k=0;k<6;k++){
   g.fillStyle=['#a83a2e','#3a6a8a','#c9a03a','#5a7a3a','#7a4a8a','#b8b0a0'][k];
   g.fillRect(x+6+k*(w-12)/6,y+9,Math.max(5,(w-12)/6-3),h-14)}
  if(f.k==='forge'){g.fillStyle='rgba(255,122,38,.85)';
   g.beginPath();g.ellipse(x+w/2,y+h/2,w*.28,h*.3,0,0,7);g.fill()}
  if(f.k==='counter'){g.fillStyle='rgba(255,255,255,.25)';
   g.fillRect(x+4,y+10,w-8,4)}
 }
 /* norrväggen solid, övriga genomskinliga mot kameran */
 const wall=(STYLES[H.kind]||STYLES.villa).wall;
 g.fillStyle=wall;g.fillRect(X,Y-14,Wd,14);
 g.fillStyle='rgba(107,74,46,.9)';g.fillRect(X,Y-14,Wd,4);
 g.fillStyle='rgba(232,220,192,.26)';
 g.fillRect(X,Y+Hd-10,Wd,10);g.fillRect(X,Y,10,Hd);
 g.fillRect(X+Wd-10,Y,10,Hd);
 g.restore(); /* v59: kon-klipp slut */
 } /* reveal slut; fönster/dörr/plankor ritas alltid */
 /* v70 (Robin: osynlig vägg bakom huset): norr-/sidoväggarna ritades
    aldrig — bara sydfasaden — så kollisionens nordkant saknade synlig
    vägg, särskilt när fasaden tonades bakom huset. Nu ritas grundmur/
    väggkant exakt på fotavtryckets kant mot spelaren (norr/väster/
    öster), så jeepen alltid stoppas av en synlig vägg. */
 if(!inside){
  const wall70=(STYLES[H.kind]||STYLES.villa).wall;
  const band=(x,y,w,h)=>{g.fillStyle=wall70;g.fillRect(x,y,w,h);
   g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x,y+h-5,w,5);
   g.strokeStyle='rgba(20,14,8,.85)';g.lineWidth=2.4;g.strokeRect(x,y,w,h);
   g.fillStyle='rgba(255,240,210,.5)';g.fillRect(x,y,w,3)};
  if(P.y<Y+Hd)band(X,Y,Wd,26);              /* norrväggen */
  if(P.x<X+Wd*.5)band(X,Y,14,Hd);           /* västerväggen */
  if(P.x>X+Wd*.5)band(X+Wd-14,Y,14,Hd);     /* österväggen */
 }
 const e=sl27House(i);
 /* v61: fönster/gardin/plankor exakt på fasadens ritade fönster
    (slWinRect i 11-start.js, samma plats/storlek som lindWin) */
 const sc61=(STYLES[H.kind]||STYLES.villa).sc||1;
 for(const win of H.wins){
  const wr=slWinRect(H.x0,H.y0,H.w,H.h,sc61,win.key);
  const wx=wr.x+wr.w/2,wy=wr.y+wr.h/2;
  const broken=!!SL2.winBroken44[i+':'+win.key];
  /* v63 (Robin): aktiv kon = glas/ram tonar bort, ren insyn */
  const fade63=cones.some(c=>c.key===win.key);
  if(fade63){g.save();g.globalAlpha*=.12}
  g.fillStyle=broken?'#14100c':'#3a4450';
  g.fillRect(wr.x,wr.y,wr.w,wr.h);
  g.strokeStyle='#6b4a2e';g.lineWidth=3;g.strokeRect(wr.x,wr.y,wr.w,wr.h);
  if(!broken){g.beginPath();g.moveTo(wx,wr.y);
   g.lineTo(wx,wr.y+wr.h);g.stroke();
   g.beginPath();g.moveTo(wr.x,wy);g.lineTo(wr.x+wr.w,wy);g.stroke();
   g.strokeStyle='rgba(210,235,255,.5)';g.lineWidth=2;
   g.beginPath();g.moveTo(wx-12,wy+14);g.lineTo(wx+4,wy-16);g.stroke()}
  else{g.strokeStyle='rgba(210,235,255,.8)';g.lineWidth=1.6;
   for(let k=0;k<5;k++){const a=k*1.26;
    g.beginPath();g.moveTo(wx,wy);
    g.lineTo(wx+Math.cos(a)*15,wy+Math.sin(a)*19);g.stroke()}}
  if(fade63)g.restore();
  if(e.curt[win.key]){g.fillStyle='rgba(207,196,174,.92)';
   g.fillRect(wr.x+2,wr.y+2,wr.w-4,wr.h-4);
   g.strokeStyle='rgba(90,80,60,.6)';g.lineWidth=2;
   for(let k=-1;k<=1;k++){g.beginPath();g.moveTo(wx+k*10,wr.y+2);
    g.lineTo(wx+k*10,wr.y+wr.h-2);g.stroke()}}
  const pl=e.barr[win.key]|0;
  for(let k=0;k<pl;k++){g.fillStyle='#8a6a44';
   g.fillRect(wr.x-5,wr.y+6+k*13,wr.w+10,9);
   g.strokeStyle='rgba(20,11,6,.7)';g.lineWidth=1.4;
   g.strokeRect(wr.x-5,wr.y+6+k*13,wr.w+10,9)}
 }
 /* dörren: exakt på fasadens ritade dörr, centrerad i öppningen
    (v62 slDoorRect, samma rektangel som fasaden ritar) */
 const dr62=slDoorRect(H.x0,H.y0,H.w,H.h);
 const dcx=dr62.cx,dbase=dr62.base;
 const ddx=dr62.x,ddy=dr62.y;
 if(sl44Open(i)&&!(e.barr.door>0)){
  g.fillStyle='#2a1c10';g.fillRect(ddx,ddy,48,86);
  g.save();g.translate(ddx,dbase);g.rotate(-.9);
  g.fillStyle=(STYLES[H.kind]||STYLES.villa).door;
  g.fillRect(0,-86,46,86);g.restore();
 }else{
  g.fillStyle=(STYLES[H.kind]||STYLES.villa).door;
  g.fillRect(ddx,ddy,48,86);
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;
  for(let k=1;k<4;k++){g.beginPath();g.moveTo(ddx+k*12,ddy);
   g.lineTo(ddx+k*12,dbase);g.stroke()}
  g.fillStyle='#ffd34d';g.beginPath();
  g.arc(ddx+38,dbase-42,4,0,7);g.fill();
 }
 for(let k=0;k<(e.barr.door|0);k++){g.fillStyle='#8a6a44';
  g.fillRect(ddx-4,ddy+12+k*22,56,10);
  g.strokeStyle='rgba(20,11,6,.7)';g.lineWidth=1.4;
  g.strokeRect(ddx-4,ddy+12+k*22,56,10)}
 /* förrådslådan vid norrväggen i baser (v59: bara inne/i konen) */
 try{
  if(!inside&&!sl59PointVisible(sl44Stations(i).store.x*T,sl44Stations(i).store.y*T))throw 0;
  const entry=typeof sl25HouseBase==='function'?sl25HouseBase(i):null;
  if(entry||SL2.baseHouse===i){
   const s=sl44Stations(i).store,sx=s.x*T,sy=s.y*T;
   const own=typeof sl25IsOwnBase==='function'&&sl25IsOwnBase(i);
   const total=own&&typeof sl29Total==='function'?sl29Total(SL2.store):null;
   g.fillStyle='rgba(0,0,0,.42)';
   g.beginPath();g.ellipse(sx,sy+16,52,13,0,0,7);g.fill();
   g.fillStyle='#4a3421';g.fillRect(sx-46,sy-58,92,72);
   g.fillStyle='#5d4229';g.fillRect(sx-46,sy-58,92,8);
   g.strokeStyle='rgba(20,11,6,.85)';g.lineWidth=2.4;
   g.strokeRect(sx-46,sy-58,92,72);
   for(let sh=0;sh<3;sh++){g.fillStyle='#6e4f30';
    g.fillRect(sx-42,sy-30+sh*24,84,6)}
   g.fillStyle='#7a5a34';g.fillRect(sx-30,sy-2,60,18);
   g.strokeRect(sx-30,sy-2,60,18);
   const locked=!own&&typeof raidOpen==='function'&&!raidOpen();
   const label='📦 Förråd'+(total!=null?' · '+total+' saker':'')
    +(locked?' · 🔒 skyddat till 20:00':(!own?' · PLUNDRA!':''));
   g.font='800 12.5px system-ui';g.textAlign='center';
   const wdt=g.measureText(label).width+16;
   g.fillStyle='rgba(12,10,7,.82)';
   g.beginPath();
   if(g.roundRect)g.roundRect(sx-wdt/2,sy-88,wdt,20,9);
   else g.rect(sx-wdt/2,sy-88,wdt,20);
   g.fill();g.fillStyle='#ffe9c4';g.fillText(label,sx,sy-74);
  }
 }catch(err){}
 if(sl44Knock.i===i&&performance.now()-sl44Knock.at<700){
  g.font='800 20px system-ui';g.textAlign='center';
  g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=4;
  g.strokeText('💥',sl44Knock.x,sl44Knock.y-34);
  g.fillStyle='#fff';g.fillText('💥',sl44Knock.x,sl44Knock.y-34);
 }
}
try{const _vf44=v5Floor;v5Floor=function(){
 const r=_vf44.apply(this,arguments);
 try{
  if(Z&&slOutdoor()&&P){
   const[a,b]=sl44Range(Z.z),tm=performance.now()/1000;
   for(let i=a;i<b;i++){const c=sl44Center(i);
    if(Math.hypot(P.x-c.x,P.y-c.y)<1150)sl44DrawHouse(i,tm)}
  }
 }catch(e){}
 return r}}catch(e){}
/* minimap: hus som rektanglar, basen guldmarkerad */
try{const _mini44=mini;mini=function(){
 _mini44.apply(this,arguments);
 try{
  if(!Z||!slOutdoor()||typeof mc==='undefined')return;
  const s=208,span=40,k=s/span,tx=P.x/T,ty=P.y/T;
  const[a,b]=sl44Range(Z.z),hi=sl44At();
  for(let i=a;i<b;i++){const H=SL44_H[i];
   const rx=(H.x0-tx)*k+s/2,ry=(H.y0-ty)*k+s/2;
   const rw=H.w*k,rh=H.h*k;
   if(rx+rw<0||ry+rh<0||rx>s||ry>s)continue;
   mc.fillStyle=i===SL2.baseHouse?'#ffd34d'
    :i===hi?'#ffe9c4':'rgba(240,220,180,.88)';
   mc.fillRect(rx,ry,rw,rh);
   mc.strokeStyle='rgba(40,26,14,.9)';mc.lineWidth=1.4;
   mc.strokeRect(rx,ry,rw,rh);
   if(i===SL2.baseHouse){mc.font='13px sans-serif';
    mc.textAlign='center';mc.textBaseline='middle';
    mc.fillText('🏠',rx+rw/2,ry+rh/2);mc.textBaseline='alphabetic'}
  }
 }catch(e){}
}}catch(e){}
/* interact i riktiga huset: dörr/fönster/loot/basstationer/övertagande.
   Närmaste vinner; loot genom vägg erbjuds aldrig. */
try{const _fa44=findAct;findAct=function(){
 try{
  if(hero&&P.dead<=0&&Z&&slOutdoor()
   &&!(typeof slInJeep!=='undefined'&&slInJeep>=0)){
   const hi=sl44At();
   const cand=[];
   const add=(d,act)=>{if(act){act.show=1;cand.push({d,act})}};
   /* loot: bara i samma hus som spelaren (eller utomhus-loot ute) */
   const nl=typeof nearLoot==='function'?nearLoot():null;
   if(nl){
    const lh=nl.sl44House!=null?nl.sl44House
     :(String(nl.z).startsWith('lindhus:')?+String(nl.z).slice(8):-1);
    if(lh<0||lh===hi)
     add((d=>d<44?d-34:d+6)(Math.hypot(nl.x*T-P.x,nl.y*T-P.y)),
      {k:'sl',l:'Sök: '+nl.n.replace(/^Ta |^Plocka |^Fyll /,''),
       f:()=>slLootOpen('loot',{},
        'Loot — '+nl.n.replace(/^Ta |^Plocka |^Fyll /,''))});
   }
   /* dörr till närmaste hus */
   const[a,b]=sl44Range(Z.z);
   let doorI=-1,doorD=1e9;
   for(let i=a;i<b;i++){const d=sl44DoorPx(i);
    const dd=Math.hypot(P.x-d.x,P.y-d.y);
    if(dd<doorD){doorD=dd;doorI=i}}
   if(doorI>=0&&doorD<96){
    const i=doorI,H=SL44_H[i],e=sl27House(i);
    const entry=typeof sl25HouseBase==='function'?sl25HouseBase(i):null;
    const own=!entry||(typeof sl25IsOwnBase==='function'
     &&sl25IsOwnBase(i));
    if(e.barr.door>0&&own)
     add(doorD-18,{k:'sl',l:'Ta bort dörrplanka ('+e.barr.door+'/3)',
      f:()=>{e.barr.door--;sl44ApplyHouse(Z,i);
       msg('🪵 Dörrplanka borttagen ('+e.barr.door+'/3 kvar).');
       sl27Changed(i)}});
    else if(hi===i&&sl44Open(i)
     &&((SL2.mat||0)>=1||(SL2.stick||0)>=2)&&own)
     add(doorD-18,{k:'sl',l:'Barrikadera dörren (planka)',
      f:()=>{if(sl27BuildPlank(i,'door','dörren'))
       sl44ApplyHouse(Z,i)}});
    else
     add(doorD-18,{k:'sl',
      l:(sl44Open(i)?'Stäng':'Öppna')+' dörren · '+H.name,
      f:()=>{sl44SetOpen(i,!sl44Open(i));
       try{snd('creak')}catch(err){}
       msg(sl44Open(i)?'Dörren är öppen.':'Dörren är stängd.')}});
   }
   if(hi>=0){
    const H=SL44_H[hi],e=sl27House(hi);
    /* fönster inne */
    for(const win of H.wins){
     const wx=(win.tx+.5)*T,wy=(win.ty+.5)*T;
     const dd=Math.hypot(P.x-wx,P.y-wy);
     if(dd>=72)continue;
     if(!e.curt[win.key]&&(SL2.sheet||0)>=1)
      add(dd+(dd<60?-34:20),{k:'sl',l:'Häng gardin för '+win.label,
       f:()=>sl27Curtain(hi,H.wins.indexOf(win))});
     else if((e.barr[win.key]|0)<3
      &&((SL2.mat||0)>=1||(SL2.stick||0)>=2))
      add(dd+(dd<60?-34:20),{k:'sl',l:'Barrikadera '+win.label+' (planka)',
       f:()=>{if(sl27BuildPlank(hi,win.key,win.label)){
        delete SL2.winBroken44[hi+':'+win.key];saveSL();
        sl44ApplyHouse(Z,hi)}}});
     else if(e.curt[win.key])
      add(dd+(dd<60?-34:20),{k:'sl',l:'Ta ner gardinen · '+win.label,
       f:()=>sl27Curtain(hi,H.wins.indexOf(win))});
     else
      add(dd+(dd<60?-34:20),{k:'sl',l:'🪟 '+win.label+' · barrikad '
       +(e.barr[win.key]|0)+'/3',
       f:()=>msg('Fönstret: häng lakan/gardin (loota i villor) '
        +'eller spika planka (1 material / 2 pinnar).')});
    }
    const entry=typeof sl25HouseBase==='function'
     ?sl25HouseBase(hi):null;
    const own=typeof sl25IsOwnBase==='function'&&sl25IsOwnBase(hi);
    /* ta över som bas (v69: aldrig kolonihusen) */
    if(!entry&&SL2.baseHouse!==hi&&hi<HOUSES.length-8){
     const c=sl44Center(hi);
     const dd=Math.hypot(P.x-c.x,P.y-c.y);
     if(dd<76)
      add(dd+55,{k:'sl',
       l:'Ta över '+H.name+' som bas (lagets enda bas)',
       f:()=>{
        if(typeof sl25Code!=='undefined'&&sl25Code
         &&typeof sl25Team!=='undefined'&&sl25Team
         &&sl25Team.base&&sl25Team.base.house>=0
         &&sl25Team.base.house!==hi){
         msg('👥 Lagets bas är redan i '
          +HOUSES[sl25Team.base.house][4]+'.');return}
        SL2.baseHouse=hi;SL2.baseLocked=0;SL2.gen=0;
        sl44SyncStations();
        msg(H.name+' är lagets bas. Generatorn står i hörnet, '
         +'förrådet vid norrväggen — plundring 20:00–22:30.');
        try{snd('coin')}catch(err){}
        saveSL();drawHUD();
        try{sl25PushBaseSoon()}catch(err){}}});
    }
    /* basstationer i riktiga huset */
    if(entry||SL2.baseHouse===hi){
     const s=sl44Stations(hi);
     const near=(p,r)=>Math.hypot(p.x*T-P.x,p.y*T-P.y);
     if(own){
      if(near(s.store)<118)
       add(near(s.store)-12,SL2.baseLocked
        ?{k:'sl',l:'🔒 Förrådet — basen är låst',
          f:()=>msg('🔒 Basen är låst (hela laget dog). Rensa '
           +'huset på zombies och starta generatorn.')}
        :{k:'sl',l:'📦 Öppna förrådet (delat med laget · '
           +(typeof sl29Total==='function'?sl29Total(SL2.store):0)
           +' saker)',f:()=>sl29Open('own',hi)});
      if(near(s.gen)<108)
       add(near(s.gen)-12,{k:'sl',
        l:'⚡ Generator '+(SL2.gen?'PÅ':'av')+' · bensin '
         +Math.round(e.genFuel)+'%',
        f:()=>slLootOpen('gen27',{},'Generator & eldstad')});
      if(near(s.wep)<100)
       add(near(s.wep)-12,{k:'sl',
        l:'🔨 Vapenverkstad · reparera/crafta',
        f:()=>slLootOpen('wep27',{},'Vapenverkstad i basen')});
      if(near(s.med)<100)
       add(near(s.med)-12,{k:'sl',
        l:'🩹 Sjukvårdshörna · bandage/medicin',
        f:()=>slLootOpen('med27',{},'Sjukvårdshörna i basen')});
      if(near(s.fire)<118){
       const lit=typeof sl26FireLit==='function'&&sl26FireLit();
       add(near(s.fire)-12,!lit
        ?{k:'sl',l:'🔥 Tänd eld i basen (2 pinnar / 1 material)',
          f:()=>sl26LightFire()}
        :(SL2.rawWater||0)>0
         ?{k:'sl',l:'💧 Koka vatten vid elden (säkert vatten)',
           f:()=>sl26Boil()}
         :((SL2.fish||0)>0||(SL2.rawFood||0)>0)
          ?{k:'sl',l:'🍲 Laga mat vid elden',f:()=>sl26Cook()}
          :{k:'sl',l:'🔥 Eldplats · lägg på pinnar',
            f:()=>sl26LightFire()});
      }
     }else if(entry){
      /* andras bas: förrådet syns, plundring bara i tid + utan plankor */
      if(near(s.store)<118){
       const barr=typeof sl25RaidBarr==='function'
        ?sl25RaidBarr(entry):0;
       add(near(s.store)-12,!raidOpen()
        ?{k:'sl',l:'🛡️ '+entry.name+'s förråd — skyddat till 20:00',
          f:()=>msg('🛡️ Förrådet kan bara plundras 20:00–22:30 '
           +'(och barrikaderna måste brytas först).')}
        :barr>0
         ?{k:'sl',l:'🪓 Bryta barrikad ('+barr+' kvar) · plundringstid',
           f:()=>{if(typeof sl25RaidAction==='function'){
            const act=sl25RaidAction(hi,entry);
            if(act)act.f()}}}
         :{k:'sl',l:'🏴‍☠️ Plundra förrådet · plundringstid',
           f:()=>sl29Open('raid',hi)});
      }
     }
    }
   }
   if(cand.length){
    cand.sort((p,q)=>p.d-q.d);
    return cand[0].act;
   }
  }
 }catch(e){}
 const inner=_fa44.apply(this,arguments);
 /* loot genom vägg från gamla flödet erbjuds aldrig */
 try{
  if(inner&&/^Sök:/.test(inner.l||'')&&Z&&slOutdoor()){
   const nl=typeof nearLoot==='function'?nearLoot():null;
   const lh=nl&&nl.sl44House!=null?nl.sl44House:-1;
   if(lh>=0&&lh!==sl44At())return null;
  }
 }catch(e){}
 return inner}}catch(e){}
/* zombies knackar/slår på riktiga öppningar; gardiner + stängd dörr
   + tystnad = tappar intresset. Jeep kör inte in. */
setInterval(()=>{
 try{
  if(!Z||!slOutdoor()||!hero||P.dead>0)return;
  const hi=sl44At();
  if(typeof slInJeep!=='undefined'&&slInJeep>=0&&hi>=0){
   const d=sl44DoorPx(hi);P.x=d.x;P.y=d.y+2.2*T;
   const j=SL2.jeeps[slInJeep];if(j){j.x=P.x;j.y=P.y}
   msg('Jeepen får inte plats i huset.');return;
  }
  if(hi<0)return;
  const H=SL44_H[hi],e=sl27House(hi);
  const curtained=H.wins.every(w=>e.curt[w.key]);
  const quiet=(typeof slNoiseLvl==='undefined'||slNoiseLvl<42);
  const openings=[{x:sl44DoorPx(hi).x,y:sl44DoorPx(hi).y,
    key:'door',label:'dörren'}].concat(H.wins.map(w=>({
    x:(w.tx+.5)*T,y:(w.ty+.5)*T,key:w.key,label:w.label})));
  for(const m of (typeof mobs!=='undefined'?mobs:[])){
   if(!m||m.dead||m.t>1)continue;
   if(sl44At(m.x,m.y)===hi)continue;
   const near=openings.find(o=>Math.hypot(m.x-o.x,m.y-o.y)<95);
   if(!near)continue;
   if(curtained&&!sl44Open(hi)&&quiet){m.aggro=0;continue}
   if(!m.aggro)continue;
   const now=performance.now();
   if(now-(m.sl44Hit||0)<1400)continue;
   m.sl44Hit=now;
   sl44Knock={i:hi,x:near.x,y:near.y,at:now};
   try{snd('thud')}catch(err){}
   if(now-(sl44Knock.msg||0)>6000){sl44Knock.msg=now;
    msg('🧟 Zombie slår på '+near.label+' utanför!')}
   const pl=e.barr[near.key]|0;
   if(pl>0){
    m.sl44Plank=(m.sl44Plank||0)+1;
    if(m.sl44Plank>=6){m.sl44Plank=0;e.barr[near.key]=pl-1;
     sl44ApplyHouse(Z,hi);sl27Changed(hi);
     msg('🪵 En planka för '+near.label+' gick sönder ('
      +e.barr[near.key]+'/3 kvar)!')}
   }else if(near.key==='door'&&!sl44Open(hi)){
    m.sl44Door=(m.sl44Door||0)+1;
    if(m.sl44Door>=6){m.sl44Door=0;sl44SetOpen(hi,true);
     msg('🚪 Zombien bröt upp dörren!')}
   }else if(near.key!=='door'
    &&!SL2.winBroken44[hi+':'+near.key]){
    m.sl44Win=(m.sl44Win||0)+1;
    if(m.sl44Win>=6){m.sl44Win=0;
     SL2.winBroken44[hi+':'+near.key]=1;saveSL();
     sl44ApplyHouse(Z,hi);
     msg('🪟 Zombien bröt sig in genom '+near.label+'!')}
   }
  }
 }catch(e){}
},500);
/* inget grepp genom väggen (siktlinje i greppfiltret + nollställning) */
setInterval(()=>{
 try{
  if(!Z||!slOutdoor())return;
  const hi=sl44At();if(hi<0)return;
  const e=sl27House(hi);
  if(sl44Open(hi)&&!(e.barr.door>0))return;
  const anyInside=(typeof mobs!=='undefined'?mobs:[]).some(m=>
   m&&!m.dead&&m.t<=1&&sl44At(m.x,m.y)===hi);
  if(!anyInside&&typeof slGrabT!=='undefined')slGrabT=0;
 }catch(e){window.SL46.err=String(e&&e.message||e)}
},120);
/* zombies inne i hus: spawnar när man närmar sig, rensat hus förblir
   lugnt en stund, säkrad bas får inga nya inne */
const sl44Spawned={};
setInterval(()=>{
 try{
  if(!Z||!slOutdoor()||!hero||P.dead>0
   ||!document.body.classList.contains('playing'))return;
  const[a,b]=sl44Range(Z.z);
  for(let i=a;i<b;i++){
   const c=sl44Center(i);
   if(Math.hypot(P.x-c.x,P.y-c.y)>680)continue;
   const alive=(typeof mobs!=='undefined'?mobs:[])
    .filter(m=>m&&!m.dead&&m.sl44House===i);
   if(alive.length){sl44Spawned[i]=Date.now();continue}
   if(sl44Spawned[i]&&Date.now()-sl44Spawned[i]<1500)continue;
   if(SL2.houseZom44[i]
    &&Date.now()-SL2.houseZom44[i]<20*60e3)continue;
   if(SL2.baseHouse===i&&!SL2.baseLocked)continue;
   const H=SL44_H[i];
   /* v72 (Robin): absolut inga zombies i kolonin eller kolonihusen */
   if(H.zone==='norrhamn'&&H.x0>386&&H.x0<447&&H.y0>292&&H.y0<360)continue;
   const nz=(H.kind==='sjukhus'||H.kind==='mat'
    ||H.kind==='kopcentrum'||H.kind==='polis')?2:(i%2===0?1:0);
   if(!nz){SL2.houseZom44[i]=Date.now();continue}
   if(typeof mkMobFrom!=='function')continue;
   const lv=H.zone==='norrhamn'?4:H.zone==='vagen'?3:2;
   for(let k=0;k<nz;k++){
    const x=(H.x0+1.6+((i*7+k*3)%Math.max(2,H.w-3)))*T;
    const y=(H.y0+1.6+((i*5+k*2)%Math.max(2,H.h-3)))*T;
    const m=mkMobFrom(1,lv,x,y);
    if(m){m.sl44House=i;m.aggro=0;m.hx=x;m.hy=y;mobs.push(m)}
   }
   sl44Spawned[i]=Date.now();
  }
  /* rensat: alla inne-zombies döda och spelaren var där */
  for(const i in sl44Spawned){
   const alive=(typeof mobs!=='undefined'?mobs:[])
    .some(m=>m&&!m.dead&&m.sl44House===+i);
   if(!alive&&sl44At()===+i){
    SL2.houseZom44[i]=Date.now();saveSL();
    delete sl44Spawned[i];
   }
  }
 }catch(e){}
},900);
function sl44Sweep(){
 const out={houses:HOUSES.length,zones:{},doors:{},
  lootMapped:0,housesWithLoot:0,sealed:[],onRoad:[]};
 for(const zn of['lindbyn','vagen','norrhamn']){
  const[a,b]=sl44Range(zn);out.zones[zn]=b-a;
  const zz=typeof ZONES!=='undefined'?ZONES[zn]:null;
  out.doors[zn]=zz&&zz.doors?zz.doors.length:null;
 }
 const lootHouses=new Set();
 for(const l of LOOT)if(l.sl44House!=null||l.z==='lindbyn'
  &&String(l.id).startsWith('h0_')){out.lootMapped++;
  if(l.sl44House!=null)lootHouses.add(l.sl44House)}
 out.housesWithLoot=lootHouses.size+1; /* + provhuset */
 try{out.onRoad=SL41.sweep().onRoad}catch(e){}
 /* förseglade hus: BFS från dörren ute till rummets mitt */
 for(const zn of['lindbyn','vagen','norrhamn']){
  const zz=typeof ZONES!=='undefined'?ZONES[zn]:null;
  if(!zz)continue;
  const[a,b]=sl44Range(zn),N=zz.N;
  for(let i=a;i<b;i++){
   const H=SL44_H[i];
   const wasOpen=sl44Open(i),barr=sl27House(i).barr.door;
   sl27House(i).barr.door=0;SL2.door44[i]=1;sl44ApplyHouse(zz,i);
   const sx=H.door.tx,sy=H.y0+H.h; /* söder om dörren */
   const gx=Math.floor(H.x0+H.w/2),gy=Math.floor(H.y0+H.h/2);
   const seen=new Uint8Array(N*N),q=[[sx,sy]];seen[sy*N+sx]=1;
   let ok=false;
   while(q.length){const[x,y]=q.pop();
    if(x===gx&&y===gy){ok=true;break}
    for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){
     const nx=x+dx,ny=y+dy;
     if(nx<0||ny<0||nx>=N||ny>=N||seen[ny*N+nx])continue;
     if(zz.M[ny*N+nx]===1||zz.M[ny*N+nx]===2)continue;
     if(zz.fb&&zz.fb.has(ny*N+nx))continue;
     /* håll BFS i husets närhet */
     if(Math.abs(nx-gx)>H.w||Math.abs(ny-gy)>H.h+2)continue;
     seen[ny*N+nx]=1;q.push([nx,ny])}}
   if(!ok)out.sealed.push(i+':'+H.name+' '+zn);
   SL2.door44[i]=wasOpen?1:0;sl27House(i).barr.door=barr;
   sl44ApplyHouse(zz,i);
  }
 }
 return out;
}
window.SL44={houses:()=>HOUSES.length,at:()=>sl44At(),
 inside:i=>i==null?sl44At()>=0:sl44At()===i,
 open:i=>sl44Open(i==null?sl44At():i),
 setOpen:(i,v)=>{sl44SetOpen(i,v);return sl44Open(i)},
 alpha:i=>Math.round((sl44Alpha[i==null?sl44At():i]??1)*100)/100,
 center:i=>sl44Center(i),door:i=>sl44DoorPx(i),
 stations:i=>sl44Stations(i),syncStations:sl44SyncStations,
 info:i=>SL44_H[i]?{...SL44_H[i]}:null,
 findKind:k=>HOUSES.findIndex(h=>h[5]===k),
 apply:()=>{if(Z)sl44ApplyZone(Z)},
 sweep:sl44Sweep,
 state:i=>{i=i==null?sl44At():i;return{house:i,
  name:i>=0?HOUSES[i][4]:null,zone:Z?Z.z:null,
  inside:sl44At()===i,open:i>=0?sl44Open(i):null,
  alpha:i>=0?Math.round((sl44Alpha[i]??1)*100)/100:null,
  barr:i>=0?sl27House(i).barr:null,
  curt:i>=0?sl27House(i).curt:null,
  knock:sl44Knock}}};

/* ===== v59 · INGEN INSYN UTIFRÅN + TITTA GENOM FÖNSTER (Robin
   2026-12-27 skärmbild: interiören syntes utifrån) =====
   Ute: fasaden opakt, golv/möbler/loot/zombies/spelare inne dolda.
   Står man nära ett fönster (~1 ruta, v60) ser man in i ett
   konformat synfält genom fönstret — bara konen, klippt till
   interiören, resten dolt. Dörren ger ingen kon (v60).
   Gardin eller barrikad på öppningen = ingen insyn alls genom den.
   Inne: fasaden genomskinlig som förut (v44/v47). */
function sl59Openings(i){
 const H=SL44_H[i],e=sl27House(i),out=[];
 for(const win of H.wins){
  if(e.curt[win.key])continue;              /* gardin blockerar */
  if((e.barr[win.key]|0)>0)continue;        /* barrikad blockerar */
  const side=win.key==='w1'?'vast':win.key==='w2'?'ost':'soder';
  const sc=(STYLES[H.kind]||STYLES.villa).sc||1;
  const rect=typeof slWinRect==='function'
   ?slWinRect(H.x0,H.y0,H.w,H.h,sc,win.key):null;
  out.push({x:(win.tx+.5)*T,y:(win.ty+.5)*T,side,key:win.key,half:17,rect,
   gx:rect?rect.x+rect.w/2:(win.tx+.5)*T,gy:(H.y0+H.h)*T}); /* v63 fasadens markpunkt */
 }
 /* v60 (Robin): dörren ger INGEN insynskon, bara fönster.
    Öppen dörr visar bara dörröppningen som vanligt. */
 return out;
}
/* klipp polygon mot rektangel (Sutherland-Hodgman) */
function sl59ClipRect(poly,x0,y0,x1,y1){
 const edges=[
  [pt=>pt.x>=x0,(a,b)=>{const t=(x0-a.x)/((b.x-a.x)||1e-9);
   return{x:x0,y:a.y+(b.y-a.y)*t}}],
  [pt=>pt.x<=x1,(a,b)=>{const t=(x1-a.x)/((b.x-a.x)||1e-9);
   return{x:x1,y:a.y+(b.y-a.y)*t}}],
  [pt=>pt.y>=y0,(a,b)=>{const t=(y0-a.y)/((b.y-a.y)||1e-9);
   return{x:a.x+(b.x-a.x)*t,y:y0}}],
  [pt=>pt.y<=y1,(a,b)=>{const t=(y1-a.y)/((b.y-a.y)||1e-9);
   return{x:a.x+(b.x-a.x)*t,y:y1}}]];
 let out=poly;
 for(const[inside,isect]of edges){
  const inp=out;out=[];
  for(let k=0;k<inp.length;k++){
   const cur=inp[k],prev=inp[(k+inp.length-1)%inp.length];
   if(inside(cur)){if(!inside(prev))out.push(isect(prev,cur));out.push(cur)}
   else if(inside(prev))out.push(isect(prev,cur));
  }
  if(!out.length)break;
 }
 return out;
}
/* koner (polygoner) från spelaren genom fönster han står nära */
function sl59Cones(i){
 try{
  if(!Z||!slOutdoor()||!P||sl44At()>=0)return[];
  const H=SL44_H[i];if(!H||H.zone!==Z.z)return[];
  const cones=[];
  for(const o of sl59Openings(i)){
   /* v63 (Robin): två fönster bredvid varandra på fasaden (w1+w0)
      ska BÅDA ge kon när man står nära båda söder om huset.
      Nära mäts mot fönstrets tile ELLER fasadens markpunkt, och
      söder om huset räknas som utsida för alla fasadfönster. */
   const d=Math.min(Math.hypot(P.x-o.x,P.y-o.y),
    Math.hypot(P.x-o.gx,P.y-o.gy));
   if(d>1.35*T)continue;                     /* v60: måste stå nära fönstret (~1 ruta), inte långt ifrån */
   const southPass=P.y>=(H.y0+H.h)*T-6;      /* v63: framför fasaden */
   /* spelaren på utsidan av väggen */
   if(!southPass){
    if(o.side==='soder'&&P.y<o.y+6)continue;
    if(o.side==='vast'&&P.x>o.x-6)continue;
    if(o.side==='ost'&&P.x<o.x+6)continue;
   }
   /* v61: konens öppning exakt på fasadens ritade fönster —
      kanten mot spelaren (söder=underkant, väster=vänsterkant,
      öster=högerkant), samma plats/storlek som lindWin ritar */
   let a,b;
   if(o.rect){const r=o.rect;
    if(o.side==='soder'||southPass){a={x:r.x,y:r.y+r.h};b={x:r.x+r.w,y:r.y+r.h}}
    else if(o.side==='vast'){a={x:r.x,y:r.y};b={x:r.x,y:r.y+r.h}}
    else{a={x:r.x+r.w,y:r.y};b={x:r.x+r.w,y:r.y+r.h}}
   }else{
    const ex=o.side==='soder'?o.half:0,ey=o.side==='soder'?0:o.half;
    a={x:o.x-ex,y:o.y-ey};b={x:o.x+ex,y:o.y+ey};
   }
   /* strålar spelare->kant förlängda långt in i huset */
   /* v61: konen når ~2 rutor in, så skenet stannar på väggen
      och klättrar inte upp över taket i fasadvyn */
   const ext=pt=>{
    const vx=pt.x-P.x,vy=pt.y-P.y,L=Math.hypot(vx,vy)||1;
    return{x:pt.x+vx/L*2*T,y:pt.y+vy/L*2*T}};
   /* v60: skenet/konen klipps till husets interiör, aldrig utanför väggarna */
   const clipped=sl59ClipRect([a,b,ext(b),ext(a)],
    H.x0*T,H.y0*T,(H.x0+H.w)*T,(H.y0+H.h)*T);
   if(clipped.length>=3){clipped.key=o.key;cones.push(clipped);
    /* v63: registrera aktivt fönster så glas/ram tonar bort
       (fasaden i 11-start.js + overlayn nedan läser detta) */
    try{const reg=window.__sl63rects=window.__sl63rects||{};
     if(o.rect){const k=Math.round(o.rect.x)+','+Math.round(o.rect.y);
      const e=reg[k]=reg[k]||{x:o.rect.x,y:o.rect.y,w:o.rect.w,h:o.rect.h,a:1};
      e.t=Date.now()}}catch(e){}}
  }
  return cones;
 }catch(e){return[]}
}
function sl59InPoly(x,y,poly){
 let inside=false;
 for(let a=0,b=poly.length-1;a<poly.length;b=a++){
  const xi=poly[a].x,yi=poly[a].y,xj=poly[b].x,yj=poly[b].y;
  if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))inside=!inside;
 }
 return inside;
}
/* syns punkten för spelaren? Ute i det fria: ja. Inne i hus:
   bara om spelaren är i samma hus eller punkten ligger i en kon. */
function sl59PointVisible(x,y){
 try{
  if(!Z||!slOutdoor())return true;
  const hi=sl44At(x,y);
  if(hi<0)return true;
  if(sl44At()===hi)return true;
  return sl59Cones(hi).some(poly=>sl59InPoly(x,y,poly));
 }catch(e){return true}
}
window.SL59={cones:i=>sl59Cones(i).length,polys:i=>sl59Cones(i),
 visible:(x,y)=>sl59PointVisible(x,y),
 openings:i=>sl59Openings(i).map(o=>o.key),
 rects:i=>sl59Openings(i).map(o=>({key:o.key,rect:o.rect})),
 doorRect:i=>{const H=SL44_H[i];return slDoorRect(H.x0,H.y0,H.w,H.h)}};
try{const _dc59=slzDrawCorpse;slzDrawCorpse=function(c,now){
 if(c&&!sl59PointVisible(c.x,c.y))return;
 return _dc59.apply(this,arguments)}}catch(e){}
/* interiörkonen + det som syns i den ritas EFTER fasaden (drawMobIcons
   körs i over-lagret), annars täcker den opaka fasaden konen. */
try{const _dmi59=drawMobIcons;drawMobIcons=function(){
 const r=_dmi59.apply(this,arguments);
 try{
  if(Z&&slOutdoor()&&P&&sl44At()<0){
   const[a,b]=sl44Range(Z.z),tm=performance.now()/1000;
   for(let i=a;i<b;i++){
    const c=sl44Center(i);
    if(Math.hypot(P.x-c.x,P.y-c.y)>700)continue;
    sl44DrawHouse(i,tm); /* interiör bara i konen; fönster/dörr/plankor alltid */
    /* varm ljuskon sa insynen syns tydligt aven pa natten */
    g.save();
    for(const poly of sl59Cones(i)){
     g.beginPath();g.moveTo(poly[0].x,poly[0].y);
     for(let k=1;k<poly.length;k++)g.lineTo(poly[k].x,poly[k].y);
     g.closePath();
     g.fillStyle='rgba(255,214,140,.30)';g.fill();
     g.strokeStyle='rgba(255,224,160,.65)';g.lineWidth=2;g.stroke();
    }
    g.restore();
    /* zombies/spelare som står i konen syns genom fönstret */
    for(const m of (typeof mobs!=='undefined'?mobs:[]))
     if(m&&!m.dead&&sl44At(m.x,m.y)===i&&sl59PointVisible(m.x,m.y))
      drawMob(m,tm);
    if(typeof peers!=='undefined'&&typeof drawPeerHero==='function')
     for(const q of peers.values())
      if(q&&q.z===Z.z&&sl44At(q.x,q.y)===i&&sl59PointVisible(q.x,q.y))
       drawPeerHero(q,tm);
   }
  }
 }catch(e){}
 return r}}catch(e){}
/* loot/droppade saker inne dolda utifrån (utom i konen) */
try{const _lp59=slDrawLootPoint;slDrawLootPoint=function(l,tm){
 if(l&&!sl59PointVisible(l.x*T,l.y*T))return;
 return _lp59.apply(this,arguments)}}catch(e){}
try{const _dd59=sl36DrawDrops;sl36DrawDrops=function(){
 /* filtrera bort droppar inne i hus man inte ser in i */
 const keep={};
 for(const id in sl36Drops){
  const d=sl36Drops[id];
  if(d&&d.z===Z.z&&!sl59PointVisible(d.x,d.y))continue;
  keep[id]=d;
 }
 const all=Object.assign({},sl36Drops);
 for(const id in sl36Drops)delete sl36Drops[id];
 Object.assign(sl36Drops,keep);
 try{return _dd59.apply(this,arguments)}
 finally{
  for(const id in sl36Drops)delete sl36Drops[id];
  Object.assign(sl36Drops,all);
 }
}}catch(e){}
/* zombies/spelare inne dolda utifrån (fasaden täcker dem i ents-
   lagret, men namn/health bar/ikoner ritas i over-lagret) */
try{const _dm59=drawMob;drawMob=function(m,tm){
 if(m&&!sl59PointVisible(m.x,m.y))return;
 return _dm59.apply(this,arguments)}}catch(e){}
try{const _dp59=drawPeerHero;drawPeerHero=function(q,tm){
 if(q&&!sl59PointVisible(q.x,q.y))return;
 return _dp59.apply(this,arguments)}}catch(e){}

/* ===== v45 · ALLA HUS steg 2: plundring/sovande/respawn i riktiga
   huset + polish (Robin godkände provhuset, alla hus så) =====
   - Andras bas i riktiga huset: sovande kroppar ligger i huset
     (synliga, kan slås bara plundringstid, barrikad i vägen),
     barrikad bryts vid förrådet/dörren, förrådet plundras på plats.
   - Egen sovposition sparas i riktiga basen; respawn i basen sker
     inne i huset i världen.
   - Provhuset är nu ett vanligt hus: markören/📍 från v43 tas bort
     och huset heter Villa igen (alla hus är så nu).
   - Stationsetiketter i basen bara när man är nära (mitten ren i
     små villor), tätare möblering i stora byggnader. */
const sl45SleepSpot=(hi,idx)=>{
 const H=SL44_H[hi];if(!H)return{x:0,y:0};
 const fx=[.22,.42,.62,.82][(idx||0)%4];
 return{x:(H.x0+H.w*fx)*T,y:(H.y0+Math.min(2.2,H.h*.34))*T};
};
const sl45MapSleeper=(hi,s,idx)=>{
 if(s&&s.x<20*T&&s.y<14*T){const p=sl45SleepSpot(hi,idx);
  return Object.assign({},s,{x:p.x,y:p.y})}
 return s;
};
/* egen sovposition i riktiga basen */
try{const _so45=sl25SleepObj;sl25SleepObj=function(){
 const o=_so45.apply(this,arguments);
 try{if(o&&SL2.baseHouse>=0){
  const idx=typeof sl25Team!=='undefined'&&sl25Team
   ?Math.max(0,sl25Members(sl25Team).findIndex(m=>m.uid===uid)):0;
  const p=sl45SleepSpot(SL2.baseHouse,idx);o.x=p.x;o.y=p.y;
 }}catch(e){}
 return o}}catch(e){}
/* sovande kroppar i riktiga huset */
try{const _dmi45=drawMobIcons;drawMobIcons=function(){
 const r=_dmi45.apply(this,arguments);
 try{
  const hi=sl44At();
  if(hi>=0&&typeof sl25Sleepers==='function'
   &&typeof sl25DrawSleeper==='function')
   sl25Sleepers(hi).forEach((s,idx)=>
    sl25DrawSleeper(sl45MapSleeper(hi,s,idx),
     performance.now()/1000));
 }catch(e){}
 return r}}catch(e){}
/* interact: sovande + bryta barrikad vid andras förråd i huset */
try{const _fa45=findAct;findAct=function(){
 try{
  if(hero&&P.dead<=0&&Z&&slOutdoor()
   &&!(typeof slInJeep!=='undefined'&&slInJeep>=0)){
   const hi=sl44At();
   if(hi>=0&&typeof sl25HouseBase==='function'){
    const entry=sl25HouseBase(hi);
    const own=typeof sl25IsOwnBase==='function'&&sl25IsOwnBase(hi);
    if(entry&&!own){
     const sleepers=(typeof sl25Sleepers==='function'
      ?sl25Sleepers(hi):[]).map((s,idx)=>sl45MapSleeper(hi,s,idx));
     const sleeper=sleepers.find(s=>!s.dead
      &&Math.hypot(s.x-P.x,s.y-P.y)<95);
     if(sleeper){
      const barr=typeof sl25RaidBarr==='function'
       ?sl25RaidBarr(entry):0;
      return{k:'sl',
       l:raidOpen()?'Slå sovande '+sleeper.n+' · plundringstid'
        :'Sovande '+sleeper.n+' — skyddad till 20:00',
       f:()=>{
        if(!raidOpen()){msg('🛡️ '+sleeper.n
         +' sover skyddad i basen — sovande kan bara skadas '
         +'under plundringstid 20:00–22:30.');return}
        if(barr>0){msg('🪵 Barrikaden ('+barr
         +' st) står i vägen — bryt den först vid förrådet.');return}
        const hp=Math.max(0,sleeper.hp-25),dead=hp<=0;
        if(entry.code){
         if(typeof sl25RaidDoc!=='undefined'&&sl25RaidDoc
          &&sl25RaidDoc.members
          &&sl25RaidDoc.members[sleeper.uid]){
          const m=sl25RaidDoc.members[sleeper.uid];
          m.sleep=Object.assign({},m.sleep,{hp,dead:dead?1:0});
          if(dead)m.dead=1;
         }
         sl25RaidWrite(entry,hi,{members:{[sleeper.uid]:
          {sleep:{hp,dead:dead?1:0},dead:dead?1:0}}},null);
        }else{
         if(entry.sleep){entry.sleep.hp=hp;
          entry.sleep.dead=dead?1:0}
         sl25RaidWrite(entry,hi,null,
          {sleep:Object.assign({},entry.sleep),t:Date.now()});
        }
        try{snd('swing')}catch(e){}
        try{pop(sleeper.x,sleeper.y-50,
         dead?'💀 Död i sömnen':'-25','#ff5a4d')}catch(e){}
        msg(dead?'💀 '+sleeper.n+' dog i sömnen!'
         :'Du slog sovande '+sleeper.n+' — '+hp+' liv kvar.');
       }};
     }
     /* bryta barrikad vid förrådet (plundringstid) */
     const s=sl44Stations(hi).store;
     if(raidOpen()&&Math.hypot(s.x*T-P.x,s.y*T-P.y)<118){
      const barr=typeof sl25RaidBarr==='function'
       ?sl25RaidBarr(entry):0;
      if(barr>0)return{k:'sl',
       l:'🪓 Bryta barrikad ('+barr+' kvar) · plundringstid',
       f:()=>{
        const left=Math.max(0,barr-1);
        const b27=typeof sl25RaidBreakPlank==='function'
         ?sl25RaidBreakPlank(entry):null;
        if(entry.code){
         if(typeof sl25RaidDoc!=='undefined'&&sl25RaidDoc
          &&sl25RaidDoc.base){sl25RaidDoc.base.barr=left;
          if(b27)sl25RaidDoc.base.b27=b27}
         if(b27)entry.b27=b27;
         sl25RaidWrite(entry,hi,
          {base:{barr:left,b27:b27||null,rev:Date.now(),by:uid}},
          {barr:left,b27:b27||null,t:Date.now()});
        }else{
         entry.barr=left;if(b27)entry.b27=b27;
         sl25RaidWrite(entry,hi,null,
          {barr:left,b27:b27||null,t:Date.now()});
        }
        try{snd('creak')}catch(e){}
        try{slNoise(70)}catch(e){}
        msg(left>0?'🪵 Barrikadplanka bruten — '+left+' kvar!'
         :'🪵 Sista barrikaden bruten — förrådet är öppet!');
       }};
     }
    }
   }
  }
 }catch(e){}
 return _fa45.apply(this,arguments)}}catch(e){}
/* tätare möblering i stora byggnader (sjukhus/köpcentrum/höghus) */
try{const _furn45=sl44Furn;sl44Furn=function(i){
 const base=_furn45(i),H=SL44_H[i];
 if(!H||(H.w<14&&H.h<9))return base;
 const extra=[],kind=H.kind;
 const rowKind=kind==='sjukhus'?'bed':kind==='polis'?'rack'
  :(kind==='mat'||kind==='kopcentrum'||kind==='affar')?'shelf'
  :(kind==='verkstad'||kind==='lager'||kind==='industri')?'crate'
  :'table';
 for(let ry=H.y0+2.6;ry<H.y0+H.h-1.6;ry+=2.4)
  for(let rx=H.x0+1.6;rx<H.x0+H.w-2.2;rx+=3.1){
   if(Math.abs(rx+H.w*0-(H.x0+H.w/2))<1.2)continue; /* mittgång */
   extra.push({k:rowKind,x:rx,y:ry,w:1.9,h:.72});
  }
 return base.concat(extra);
}}catch(e){}
window.SL45={sleepSpot:sl45SleepSpot,
 sleepers:hi=>{hi=hi==null?sl44At():hi;
  return (typeof sl25Sleepers==='function'?sl25Sleepers(hi):[])
   .map((s,idx)=>sl45MapSleeper(hi,s,idx))}};

/* ===== v51 · PASSAGERARE I JEEPN (Robin godkände 2026-12-27) =====
   Förare + 3 passagerare = hela laget (max 4). Första i transportern
   kör (plats 0), nästa tar ledig passagerarplats 1-3, femte får
   "Jeepen är full (4/4)". I/ur med interact (pil upp/touch),
   Triangel/Y och touch Gå ur — samma vägar som förut, alla går
   genom sl51Enter/sl51Exit. Bara föraren styr/gasar/bromsar;
   passagerare ser Gå ur men inga GAS/BROMS. Ingen strid i bil
   för någon (attack/block/aim av, knappar dolda som förut).
   Zombies når ingen inne (v33-skyddet gäller alla platser,
   slagen landar på plåten). Ingen förare/passagerare syns i
   hytten (lk.slCar döljer alla figurer), namn visas över jeepen.
   Platser delas via lk.slSeat/slCarJeep + jeep-dokumentets
   seats[] (event/sl25_jeeps, Spark, inga nya regler). Passagerare
   följer jeepens läge och zonbyten Älvudden<->vägen<->Norrhamn
   automatiskt. Gå ur bara under låg fart, alla platser. */
let sl51Seat=-1,sl51LastPos=null,sl51Speed=0,sl51MsgT=0;
function sl51Occupants(idx){
 const out=[];
 try{
  if(typeof slInJeep!=='undefined'&&slInJeep===idx)
   out.push({uid:(typeof uid!=='undefined'?uid:''),
    n:(hero&&hero.name)||'Du',seat:sl51Seat<0?0:sl51Seat,me:1});
  if(typeof peers!=='undefined')for(const q of peers.values()){
   if(!q||!q.lk||q.lk.slCarJeep!==idx)continue;
   if(performance.now()-(q.seenAt||0)>20000)continue;
   out.push({uid:q.by||'',n:q.n||'Överlevare',
    seat:typeof q.lk.slSeat==='number'?q.lk.slSeat:1});
  }
  const j=SL2.jeeps&&SL2.jeeps[idx];
  for(const x of (j&&j.seats)||[]){
   if(!x||Date.now()-(x.t||0)>15000)continue;
   if(out.some(o=>o.uid&&o.uid===x.uid))continue;
   if(out.some(o=>o.seat===x.seat))continue;
   out.push({uid:x.uid,n:x.n||'Överlevare',seat:x.seat});
  }
 }catch(e){}
 return out.sort((a,b)=>a.seat-b.seat);
}
function sl51FreeSeat(idx){
 const taken=new Set(sl51Occupants(idx).map(o=>o.seat));
 for(let s=0;s<4;s++)if(!taken.has(s))return s;
 return -1;
}
function sl51NearJeep(){
 try{
  if(!hero||P.dead>0||!Z||!slOutdoor())return -1;
  let best=-1,bd=1e9;
  SL2.jeeps.forEach((j,i)=>{if((j.z||'lindbyn')!==Z.z)return;
   const d=Math.hypot(j.x-P.x,j.y-P.y);if(d<bd){bd=d;best=i}});
  return bd<95?best:-1;
 }catch(e){return -1}
}
function sl51Enter(idx){
 const j=SL2.jeeps&&SL2.jeeps[idx];if(!j)return false;
 const seat=sl51FreeSeat(idx);
 if(seat<0){msg('🚙 Jeepen är full (4/4) — förare + 3 passagerare. '
   +'Någon måste gå ur först.');return true}
 slInJeep=idx;sl51Seat=seat;slJeepV=0;slJeepLat=0;P.x=j.x;P.y=j.y;P.face=j.a;
 sl51LastPos={x:j.x,y:j.y,t:Date.now()};sl51Speed=0;
 const occ=sl51Occupants(idx);
 if(seat===0){
  const n=typeof slPadNames==='function'?slPadNames():null;
  msg(j.fuel>0?'🚙 Du kör jeepen ('+occ.length+'/4 i bilen) — '
    +'vänster spak styr, '+(n?'R2 gasar analogt, L2 bromsar analogt, '+n.attack+' handbroms/drift, '+n.takeAll+' går ur':'GAS/BROMS/HANDBROMS på touch')
    +'. Laget kan sitta med som passagerare. Den låter mycket, zombies hör den!'
   :'Tanken är tom! Hämta en bensindunk i verkstad/industri/hamn/bondgård eller vid macken.');
 }else{
  const driver=occ.find(o=>o.seat===0);
  msg('🚙 Du sitter som passagerare (plats '+(seat+1)+'/4, '
   +occ.length+'/4 i transportern)'
   +(driver?' — '+driver.n+' kör.':' — väntar på förare.')
   +' Ingen strid i bilen, zombies når dig inte här inne. '
   +'Gå ur med interact/Triangel/Gå ur när bilen står stilla.');
 }
 try{if(typeof sl25PushJeeps==='function')sl25PushJeeps()}catch(e){}
 try{sl25RefreshLook()}catch(e){}
 saveSL();drawHUD();return true;
}
function sl51Exit(force){
 if(typeof slInJeep==='undefined'||slInJeep<0)return false;
 const j=SL2.jeeps[slInJeep];if(!j){slInJeep=-1;sl51Seat=-1;return true}
 const spd=sl51Seat===0?Math.hypot(slJeepV||0,slJeepLat||0):sl51Speed;
 if(!force&&spd>60){
  if(Date.now()-sl51MsgT>1500){sl51MsgT=Date.now();
   msg('Bromsa först — du kan inte gå ur i fart.')}
  return true;
 }
 const seat=sl51Seat<0?0:sl51Seat;
 const off=[[0,54],[0,-54],[-54,54],[-54,-54]][seat]||[0,54];
 const ca=Math.cos(j.a),sa=Math.sin(j.a);
 P.x=j.x+off[0]*ca-off[1]*sa;P.y=j.y+off[0]*sa+off[1]*ca;
 slInJeep=-1;sl51Seat=-1;slJeepV=0;slJeepLat=0;sl51Speed=0;
 msg('Du gick ur transportern'+(seat>0?' (passagerare)':'')
  +'. Den står kvar här med '+Math.round(j.fuel)
  +'% bensin · skick '+Math.round(j.hp)+'%.');
 try{if(typeof sl25PushJeeps==='function')sl25PushJeeps()}catch(e){}
 try{sl25RefreshLook()}catch(e){}
 saveSL();drawHUD();return true;
}
window.SL51={seat:()=>sl51Seat,enter:sl51Enter,exit:sl51Exit,
 occupants:sl51Occupants,freeSeat:sl51FreeSeat,near:sl51NearJeep,
 speed:()=>Math.round(sl51Seat===0?Math.abs(slJeepV||0):sl51Speed)};
/* interact: i/ur jeep med platsinfo (bensindunk-fyllning behåller
   företräde som förut när den erbjuds) */
try{const _fa51=findAct;findAct=function(){
 try{
  if(hero&&P&&P.dead<=0&&Z&&slOutdoor()){
   if(typeof slInJeep!=='undefined'&&slInJeep>=0){
    const j=SL2.jeeps[slInJeep],occ=sl51Occupants(slInJeep);
    return{k:'sl',show:1,
     l:'Gå ur transportern ('+(sl51Seat===0?'förare':'passagerare plats '
       +(sl51Seat+1))+', '+occ.length+'/4) · ⛽ '+Math.round(j.fuel)+'%',
     f:()=>sl51Exit()};
   }
   const best=sl51NearJeep();
   if(best>=0){
    const j=SL2.jeeps[best];
    if(!((SL2.fuelCan||0)>0&&j.fuel<85)){
     const occ=sl51Occupants(best),free=sl51FreeSeat(best);
     return{k:'sl',show:1,
      l:free<0?'🚙 Jeepen är full (4/4)'
       :free===0?'Sätt dig i transportern och kör ('+SLJEEP_COLS[j.col][0]
         +', '+occ.length+'/4) · ⛽ '+Math.round(j.fuel)+'%'
       :'Sitt med som passagerare ('+occ.length+'/4 i transportern) · ⛽ '
         +Math.round(j.fuel)+'%',
      f:()=>sl51Enter(best)};
    }
   }
  }
 }catch(e){}
 return _fa51.apply(this,arguments)}}catch(e){}
/* Triangel/Y samma väg */
try{const _tg51=slCarToggle20;slCarToggle20=function(){
 const lootOpen=typeof slLootEl!=='undefined'&&!!slLootEl;
 const bagOpen=typeof pnlK!=='undefined'&&pnlK==='inv';
 if(lootOpen||bagOpen)return false;
 if(typeof slInJeep!=='undefined'&&slInJeep>=0)return sl51Exit();
 const best=sl51NearJeep();if(best<0)return false;
 return sl51Enter(best);
};window.SLcarToggle20=slCarToggle20}catch(e){}
/* ingen strid i bil, alla platser */
try{const _atk51=attack;attack=function(){
 if(typeof slInJeep!=='undefined'&&slInJeep>=0)return;
 return _atk51.apply(this,arguments)}}catch(e){}
/* passagerare följer jeepen + zonbyten; död = platsen släpps;
   GAS/BROMS bara för föraren */
setInterval(()=>{
 try{
  const inCar=typeof slInJeep!=='undefined'&&slInJeep>=0;
  const gas=document.getElementById('slGasBtn');
  const brake=document.getElementById('slBrakeBtn');
  if(gas)gas.style.display=(inCar&&sl51Seat>0)?'none':'';
  if(brake)brake.style.display=(inCar&&sl51Seat>0)?'none':'';
  const handB=document.getElementById('slHandBtn');
  if(handB)handB.style.display=(inCar&&sl51Seat>0)?'none':'';
  if(!inCar||!hero||!P||!Z)return;
  if(P.dead>0){slInJeep=-1;sl51Seat=-1;return}
  const j=SL2.jeeps[slInJeep];if(!j)return;
  /* förarens peer-position driver jeepen lokalt även för passagerare */
  try{if(sl51Seat>0&&typeof peers!=='undefined')
   for(const q of peers.values()){
    if(q&&q.lk&&q.lk.slCarJeep===slInJeep&&q.lk.slSeat===0
       &&['lindbyn','vagen','norrhamn'].includes(q.z)){
     j.x=q.x;j.y=q.y;if(q.z)j.z=q.z;
    }
   }}catch(e){}
  const now=Date.now();
  if(sl51LastPos){
   const dt=Math.max(.05,(now-sl51LastPos.t)/1000);
   const v=Math.hypot(j.x-sl51LastPos.x,j.y-sl51LastPos.y)/dt;
   if((j.z||Z.z)===Z.z)sl51Speed=sl51Speed*.6+v*.4;
  }
  sl51LastPos={x:j.x,y:j.y,t:now};
  if(sl51Seat>0){
   if(j.z&&j.z!==Z.z&&['lindbyn','vagen','norrhamn'].includes(j.z)){
    travel(j.z,{x:j.x,y:j.y});
    sl51LastPos={x:j.x,y:j.y,t:Date.now()};sl51Speed=0;
    msg('🚙 Du åkte med jeepen till '
     +({lindbyn:'Älvudden',vagen:'vägen mot Norrhamn',
        norrhamn:'Norrhamn'}[j.z]||j.z)+'.');
   }
   P.x=j.x;P.y=j.y;P.face=j.a;P.px=P.x;P.py=P.y;
  }
 }catch(e){}
},120);
/* namn över jeepen, ingen figur i hytten */
try{const _dj51=drawJeep;drawJeep=function(j){
 const r=_dj51.apply(this,arguments);
 try{
  const idx=SL2.jeeps.indexOf(j);if(idx<0)return r;
  const occ=sl51Occupants(idx);if(!occ.length)return r;
  const x=Math.round(j.x),y=Math.round(j.y); /* världskoordinater som drawJeep */
  g.save();g.font='700 10px system-ui';g.textAlign='center';
  occ.forEach((o,i)=>{
   const label=(o.seat===0?'🚙 ':'')+o.n;
   const w=g.measureText(label).width+10;
   const yy=y-134-i*14;
   g.fillStyle='rgba(10,12,10,.55)';
   g.beginPath();g.roundRect(x-w/2,yy-9,w,13,6);g.fill();
   g.fillStyle=o.me?'#ffd66a':'#fff';
   g.fillText(label,x,yy+1);
  });
  g.restore();
 }catch(e){}
 return r}}catch(e){}

/* ===== v56 · PILBÅGE HEADSHOT (Robin 2026-12-27) =====
   "Skjuter man med pilbåge och gör headshot så dör zombien på
   ett skott." Aim-linjen (v21) mitt genom huvudet = headshot:
   linjen passerar inom 8 px från zombiens mittpunkt (huvudzonen,
   mot träffradien ~20 px för kroppen). Då dör zombien direkt av
   den pilen, oavsett liv. Träff vid sidan om mitten = kroppsträff
   med vanlig pilskada som förut. Kluster: headshot fäller EN
   medlem (livet sänks precis under nästa åttondel), hela klustret
   dör bara om en medlem återstår. Guldmarkör på huvudet när
   headshot är inriktad, så man ser skillnaden före skottet.
   Bara pilbåge (bage) och bara zombies — PvP/armborst oförändrat. */
(function(){
'use strict';
const HEAD_R=8;
let lastHead=null;
function perp56(ang,m){
 const ox=P.x,oy=P.y-18,cx=m.x,cy=m.y-18;
 return Math.abs(Math.cos(ang)*(cy-oy)-Math.sin(ang)*(cx-ox));
}
function headTarget56(ang){
 try{
  if(SL2.weapon.k!=='bage')return null;
  const tr=typeof slTrace21==='function'?slTrace21(ang):null;
  if(!tr||tr.hit!=='zombie'||!tr.mob||tr.mob.dead||tr.mob.t>1)return null;
  const p=perp56(ang,tr.mob);
  return p<=HEAD_R?{mob:tr.mob,perp:p}:null;
 }catch(e){return null}
}
/* märk pilen vid avfyrning: aim-linjens läge då avgör headshot */
try{const _atk56=attack;attack=function(){
 const before=(typeof shots!=='undefined')?shots.length:0;
 const r=_atk56.apply(this,arguments);
 try{
  if(SL2.weapon.k==='bage'&&typeof shots!=='undefined'&&shots.length>before){
   const ang=(window.SLAim&&window.SLAim.on)?window.SLAim.ang:P.face;
   const ht=headTarget56(ang);
   const s=shots[shots.length-1];
   if(s&&s.slArrow){s.slHead56=ht?ht.mob:null;
    if(ht)lastHead={perp:Math.round(ht.perp*10)/10,cluster:!!ht.mob.slCluster,t:Date.now()}}
  }
 }catch(e){}
 return r}}catch(e){}
/* träffen: headshot-pil mot rätt zombie = direkt död / en klustermedlem */
try{const _hm56=hitMob;hitMob=function(m,d,o){
 let head=false;
 try{
  if(m&&m.t<=1&&!m.dead&&typeof shots!=='undefined')
   head=shots.some(s=>s.slArrow&&s.slHead56===m
    &&Math.hypot(m.x-s.x,m.y-12-s.y)<(m.r||16)+46);
 }catch(e){}
 if(!head)return _hm56.apply(this,arguments);
 const ang=Math.atan2(m.y-P.y,m.x-P.x);
 let dmg;
 if(m.slCluster){
  const cnt=(typeof slzCount==='function')?slzCount(m):8;
  if(cnt<=1)dmg=m.hp+999;
  else{const target=(cnt-1)/8*m.mhp-1;dmg=Math.max(1,m.hp-target)}
 }else dmg=m.hp+999;
 const hp0=m.hp;
 const r=_hm56.call(this,m,dmg,Object.assign({},o,{nocrit:1}));
 try{
  /* misschans/slump får aldrig rädda en headshot */
  if(m.slCluster&&(typeof slzCount==='function')&&slzCount(m)>1){
   const cnt0=Math.max(1,Math.min(8,Math.ceil(hp0/m.mhp*8)));
   const target=(cnt0-1)/8*m.mhp-1;
   if(!m.dead)m.hp=target; /* exakt en medlem, slumpen får inte fälla två */
  }else if(!m.dead){m.hp=0;if(typeof kill==='function')kill(m)}
  /* synlig huvudträff: blodstänk från huvudet, pilen i huvudet, liten text vid träffen */
  if(typeof slBloodSpray==='function')slBloodSpray(m,ang,26,true);
  try{pop(m.x,m.y-96,'💥 HEADSHOT!','#ffdf6b')}catch(e){}
  try{const a=[...slStuckArrows].reverse().find(x=>x.mob===m);
   if(a){a.dy=-26;a.dx=Math.max(-10,Math.min(10,a.dx))}}catch(e){}
  try{if(typeof slNoiseBurst==='function')slNoiseBurst(.1,700,'lowpass',.2,160)}catch(e){}
  lastHead=Object.assign({},lastHead,{hit:true,dead:!!m.dead,
   hpAfter:Math.round(m.hp),t:Date.now()});
 }catch(e){}
 return r}}catch(e){}
/* guldmarkör på huvudet när headshot är inriktad med pilbåge */
try{const _dmi56=drawMobIcons;drawMobIcons=function(){
 const r=_dmi56.apply(this,arguments);
 try{
  if(window.SLAim&&window.SLAim.on&&SL2.weapon.k==='bage'){
   const ht=headTarget56(window.SLAim.ang);
   if(ht){const m=ht.mob;
    g.save();g.strokeStyle='#ffd34d';g.lineWidth=3;
    g.shadowColor='rgba(255,180,0,.9)';g.shadowBlur=8;
    g.beginPath();g.arc(m.x,m.y-44,13,0,7);g.stroke();
    g.beginPath();g.moveTo(m.x-19,m.y-44);g.lineTo(m.x-8,m.y-44);
    g.moveTo(m.x+8,m.y-44);g.lineTo(m.x+19,m.y-44);
    g.moveTo(m.x,m.y-63);g.lineTo(m.x,m.y-52);g.stroke();
    g.restore()}
  }
 }catch(e){}
 return r}}catch(e){}
window.SL56={headR:HEAD_R,last:()=>lastHead,
 perp:(ang,m)=>Math.round(perp56(ang,m)*10)/10,
 lined:ang=>{const h=headTarget56(ang==null?(window.SLAim?window.SLAim.ang:0):ang);
  return h?{perp:Math.round(h.perp*10)/10,cluster:!!h.mob.slCluster}:null}};
})();


/* ===== v57 · ZOMBIE ÖVER BILEN ELLER MOSAD (Robin 2026-12-27) =====
   Full fart: mitt på fronten = rullar över huv/tak, landar bakom
   knockad, överlever oftast. Hjullinjen = mosad platt under
   hjulen, dör, mos/blod under bilen. Se jeep-loopen för utfallen. */
let sl57Last=null;
function sl57RollOver(m,j,ly){
 m.slRoll57={t0:Date.now(),dur:950,jeep:j,ly:ly||0,h:0,p:0};
 m.acd=Math.max(m.acd||0,1.6);m.aggro=1;
 m.slMem={x:j.x,y:j.y,t:Date.now(),k:'jeep'};
 sl57Last={outcome:'over',ly:Math.round(ly||0),t:Date.now()};
 try{slBloodSpray(m,j.a,10,false)}catch(e){}
}
function sl57Crushed(m,j,ly){
 sl57Last={outcome:'mosad',ly:Math.round(ly||0),t:Date.now()};
 /* platt lik under hjullinjen + mos/blod under bilen */
 try{
  const c=[...slCorpses].reverse().find(x=>Math.hypot(x.x-m.x,x.y-m.y)<90);
  if(c){c.flat57=1;c.ang=j.a;c.f=j.a}
  else if(m.dead)slCorpses.push({x:m.x,y:m.y,ang:j.a,f:j.a,
   t0:Date.now(),seed:Math.random(),flat57:1,
   slVar:(typeof slzVariantFor==='function')?slzVariantFor(m):'vanlig_man'});
  const ca=Math.cos(j.a),sa=Math.sin(j.a);
  for(let i=0;i<7;i++){
   const lx=34-i*13,px=j.x+lx*ca-(ly||18)*sa,py=j.y+lx*sa+(ly||18)*ca;
   slStains.push({x:px,y:py+4,r:7+Math.random()*9,t0:Date.now(),life:24000});
  }
  while(slStains.length>90)slStains.shift();
  if(typeof slBloodSpray==='function')slBloodSpray(m,j.a,20,true);
 }catch(e){}
}
setInterval(()=>{
 try{
  if(typeof mobs==='undefined')return;
  const now=Date.now();
  for(const m of mobs){
   const r=m&&m.slRoll57;if(!r)continue;
   const p=Math.min(1,(now-r.t0)/r.dur);r.p=p;
   const j=r.jeep,ca=Math.cos(j.a),sa=Math.sin(j.a);
   const lx=58-(58+95)*p; /* front -> över taket -> bakom */
   m.x=j.x+lx*ca-r.ly*sa;m.y=j.y+lx*sa+r.ly*ca;
   r.h=Math.sin(p*Math.PI)*66; /* båge över taket */
   m.acd=Math.max(m.acd||0,.4);
   if(p>=1){
    delete m.slRoll57;
    if(!m.dead){
     m.slDown={until:now+2600,ang:j.a,t0:now}; /* knockad bakom bilen */
     m.aggro=1;
     try{slBloodSpray(m,j.a,12,false)}catch(e){}
     try{slNoiseBurst(.14,220,'lowpass',.3,70)}catch(e){}
     try{pop(m.x,m.y-88,'⬇ Knockad bakom bilen!','#ffe38a')}catch(e){}
    }
   }
  }
 }catch(e){}
},30);
/* rullande zombie: figuren lyfts i båge och roterar över taket */
try{const _dm57=drawMob;drawMob=function(m,tm){
 const r=m&&m.slRoll57;
 if(!r)return _dm57.apply(this,arguments);
 g.save();
 /* skugga på taket/mark under den rullande kroppen */
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();
 g.ellipse(m.x,m.y+4,26,9,0,0,7);g.fill();
 g.translate(m.x,m.y-34-(r.h||0));
 g.rotate((r.p||0)*5.6);
 g.translate(-m.x,-(m.y-34));
 const out=_dm57.apply(this,arguments);
 g.restore();return out}}catch(e){}
/* mosat lik: platt figur + mos under hjullinjen, ovanpå vanliga liket */
try{const _dmi57=drawMobIcons;drawMobIcons=function(){
 const out=_dmi57.apply(this,arguments);
 try{
  const now=Date.now();
  for(const c of slCorpses){
   if(!c.flat57)continue;
   const age=(now-c.t0)/1000;
   const fade=age>9?Math.max(0,1-(age-9)/3):1;
   g.save();g.globalAlpha=fade;
   g.fillStyle='rgba(70,4,10,.72)';g.beginPath();
   g.ellipse(c.x,c.y+5,44,15,c.ang||0,0,7);g.fill();
   g.fillStyle='rgba(96,6,14,.6)';g.beginPath();
   g.ellipse(c.x+Math.cos(c.ang||0)*30,c.y+Math.sin(c.ang||0)*30+5,26,10,c.ang||0,0,7);g.fill();
   g.translate(c.x,c.y);g.rotate((c.ang||0)+Math.PI/2);
   g.scale(1.15,.16); /* platt */
   const idx=((9-Math.round((c.f||0)/(Math.PI/9)))%18+18)%18;
   g.drawImage(slzZombieSprite(c.slVar||'vanlig_man',idx,2,false),-72,-122);
   g.restore();
  }
 }catch(e){}
 return out}}catch(e){}
window.SL57={last:()=>sl57Last,
 rolling:()=>typeof mobs!=='undefined'?mobs.filter(m=>m.slRoll57).length:0};



/* ===== v57b · VARNINGSRADER UTAN ÖVERLAPP (Robin skärmbild) =====
   Rotorsak: #slWarn (top 112), #msg/#slBreachWarn/#slRaidWarn
   (alla top 114 sedan v35) och statusikonerna (top 96) delade
   samma plats uppe vänster — rivsår/plundring/törst/infektion/
   tung väska låg på varandra oläsligt. Nu: prydlig stapel under
   staplarna, en rad i taget i prioritetsordning, liten
   halvtransparent, ren mitten kvar (bara BLOCK centralt). */
try{
 const st57=document.createElement('style');st57.id='sl57WarnCss';
 st57.textContent=
  '#slWarn,#slStatus26,#msg,#slBreachWarn,#slRaidWarn{position:fixed!important;'
  +'left:max(8px,env(safe-area-inset-left))!important;right:auto!important;'
  +'transform:none!important;text-align:left!important;'
  +'max-width:min(60vw,262px)!important;width:auto!important;'
  +'white-space:normal!important;overflow-wrap:anywhere!important;'
  +'font:600 11px/1.35 system-ui!important;letter-spacing:0!important;'
  +'background:rgba(10,12,10,.48)!important;border:1px solid rgba(255,255,255,.15)!important;'
  +'color:rgba(240,238,230,.94)!important;border-radius:8px!important;'
  +'padding:4px 8px!important;box-shadow:none!important;z-index:46!important;'
  +'pointer-events:none!important}'
  +'#slWarn .slWarnRow{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
  +'#slWarn .slWarnRow+.slWarnRow{margin-top:2px}'
  +'#slBreachWarn,#slRaidWarn{border-color:rgba(255,90,77,.55)!important;'
  +'background:rgba(50,10,8,.52)!important;color:rgba(255,217,210,.96)!important}'
  +'#slStatus26{font-size:12px!important;line-height:1.4!important;padding:2px 7px!important}';
 document.head.append(st57);
}catch(e){}
function sl57WarnStack(){
 try{
  if(!document.body.classList.contains('playing'))return;
  const ids=['slStatus26','slWarn','slRaidWarn','slBreachWarn','msg','tut'];
  let y=112; /* direkt under hunger/törst-staplarna */
  for(const id of ids){
   const el=document.getElementById(id);
   if(!el)continue;
   const cs=getComputedStyle(el);
   const vis=cs.display!=='none'&&cs.visibility!=='hidden'
    &&!el.hidden&&el.textContent.trim()
    &&(id!=='msg'||el.classList.contains('on'));
   if(!vis)continue;
   el.style.setProperty('top',y+'px','important');
   const h=el.getBoundingClientRect().height;
   if(h>0)y+=h+4;
  }
  window.SL57warnBottom=y;
 }catch(e){}
}
setInterval(sl57WarnStack,120);
window.SL57stack=sl57WarnStack;


/* ===== v77 · MARKBLOD UNDER BILEN (Robin skärmbild v76) =====
   ROTORSAK: fläckar/pölar/spår (slStains, blood27, droppar,
   knockdown-pöl) ritas redan i marklagret v10Under före figurer
   och fordon, men likpölen + likkroppen (slzDrawCorpse) och det
   mosade liket med mos/blod (flat57) ritades i drawMobIcons =
   v10Over, EFTER alla ents. Ett lik/mos under transportern
   målades därför tvärs över karossen som overlay.
   FIX: lik, likpöl och mos ritas nu i marklagret under figurer
   och fordon. Bara flygande blodpartiklar och flygande delar
   ritas kort över, som förut. Gamla dubbelritningen av lik i
   sl29GroundBlood tas bort (samma lik ritades två gånger). */
(function(){
 let ground77=false;
 try{const _dc77=slzDrawCorpse;slzDrawCorpse=function(c,now){
  if(!ground77)return; /* over-lagret: aldrig markblod över bil/figurer */
  return _dc77.apply(this,arguments)}}catch(e){}
 function flat77(c,now){
  const age=(now-c.t0)/1000;
  const fade=age>9?Math.max(0,1-(age-9)/3):1;
  if(fade<=0)return;
  g.save();g.globalAlpha=fade;
  g.fillStyle='rgba(70,4,10,.72)';g.beginPath();
  g.ellipse(c.x,c.y+5,44,15,c.ang||0,0,7);g.fill();
  g.fillStyle='rgba(96,6,14,.6)';g.beginPath();
  g.ellipse(c.x+Math.cos(c.ang||0)*30,c.y+Math.sin(c.ang||0)*30+5,26,10,c.ang||0,0,7);g.fill();
  g.translate(c.x,c.y);g.rotate((c.ang||0)+Math.PI/2);
  g.scale(1.15,.16);
  const idx=((9-Math.round((c.f||0)/(Math.PI/9)))%18+18)%18;
  try{g.drawImage(slzZombieSprite(c.slVar||'vanlig_man',idx,2,false),-72,-122)}catch(e){}
  g.restore();
 }
 /* gamla likritningen i marklagret av: liken ritas en gång, här */
 try{const _gb77=sl29GroundBlood;sl29GroundBlood=function(){
  const saved=slCorpses.slice();slCorpses.length=0;
  try{_gb77.apply(this,arguments)}finally{
   for(const c of saved)slCorpses.push(c)}
  try{
   const now=Date.now();ground77=true;
   for(const c of slCorpses){
    if(c.flat57)flat77(c,now);else slzDrawCorpse(c,now)}
  }catch(e){}finally{ground77=false}
 }}catch(e){}
 /* moset i over-lagret av: flat57-flaggan göms under drawMobIcons */
 try{const _dmi77=drawMobIcons;drawMobIcons=function(){
  const flats=[];
  try{for(const c of slCorpses)if(c.flat57){flats.push(c);c.flat57=0}}catch(e){}
  let r;try{r=_dmi77.apply(this,arguments)}finally{
   for(const c of flats)c.flat57=1}
  return r}}catch(e){}
 window.SL77={groundBloodUnderVehicle:true,
  corpses:()=>slCorpses.length};
})();
})();

/* v42 (Robin bugg 2026-12-27: "Jag kan inte skapa en ny karaktör"):
   rotorsak renderRoster() satte alltid #bNew.hidden=true och tomma
   platser ritades bara upp till 3 hjältar — med 3+ karaktärer fanns
   ingen skapa-knapp alls på startskärmen. Dessutom låg formulärets
   startknapp under vecket i liggande mobilvy. Fix: tydlig
   "Skapa ny karaktär"-knapp under listan så länge det finns plats
   (max 8), formuläret kompakt så namn/utseende/startknapp syns
   utan scroll, texter karaktär i stället för hjälte. */
(function(){
'use strict';
const st=document.createElement('style');
st.textContent=
 '#bNew.sl42{display:block!important;width:100%;min-height:52px;margin-top:10px;font-size:17px;flex:none}'
 +'#warn{color:#ffb3a0}'
 +'#newF button.go{display:block!important}'
 +'@media (orientation:landscape) and (max-height:520px){'
 +'#start:not(.mk) #cont{overflow-y:auto;min-height:0;max-height:56vh}'
 +'#start .rc{min-height:52px;padding:6px 12px}'
 +'#start.mk{overflow:hidden}'
 +'#start.mk .wrap{height:100%}'
 +'#newF .mkStage{max-height:150px;overflow:hidden}'
 +'#prev{width:min(100%,180px)!important;height:auto}'
 +'#newF h2{font-size:22px;margin:0}'
 +'#sfMkSteps{margin:2px 0}'
 +'#newF .go{position:sticky;bottom:0;min-height:50px}'
 +'}';
document.head.appendChild(st);
function sl42Sync(){
 try{
  const b=document.querySelector('#bNew');if(!b)return;
  const n=(typeof roster!=='undefined'&&Array.isArray(roster))?roster.length:0;
  const warn=document.querySelector('#warn');
  if(n===0){b.hidden=true;b.classList.remove('sl42');return} /* sfCta är huvudhandlingen */
  if(n>=8){b.hidden=true;b.classList.remove('sl42');
   if(warn){warn.hidden=false;warn.textContent='Du har 8 karaktärer (max). Radera en med ✕ för att skapa en ny.'}
   return}
  b.hidden=false;b.classList.add('sl42');
  b.textContent='➕ Skapa ny karaktär ('+n+'/8)';
  if(warn)warn.hidden=true;
 }catch(e){}
}
try{
 if(typeof renderRoster==='function'){const _rr42=renderRoster;
  renderRoster=function(){const r=_rr42.apply(this,arguments);sl42Sync();return r}}
}catch(e){}
setInterval(()=>{
 sl42Sync();
 try{
  document.querySelectorAll('#start h2,#start h3').forEach(e=>{
   if(e.textContent.trim()==='Skapa hjälte')e.textContent='Skapa karaktär';
   if(e.textContent.trim()==='Dina hjältar')e.textContent='Dina karaktärer';});
  const nm=document.querySelector('#nm');
  if(nm&&nm.placeholder==='Hjältens namn')nm.placeholder='Karaktärens namn';
  /* startflode döper knappen "Börja i Lindbyn" och Mörkervalv-svepet
     (SL_BAD24 innehåller lindbyn) döljer den — race mot omdöpningen.
     Håll texten Älvudden och knappen synlig. */
  const go=document.querySelector('#newF button.go');
  if(go){if(/Lindbyn|Skapa hjälte/.test(go.textContent))go.textContent='Börja i Älvudden ▸';
   if(go.style.display==='none')go.style.display='';}
 }catch(e){}
},300);
sl42Sync();
window.SL42={sync:sl42Sync};
})();


/* ===== v43 · PROVHUS-MARKÖR (Robin 2026-12-27: "Kan inte se huset") =====
   Provhuset (hus 0, ruta 52,52 i villaområdet nordväst i Älvudden,
   långt norr om spawn 34,176 i sydväst) hade skylten "Villa" i världen
   (HOUSES-namnet) med "Provhus"-etiketten på exakt samma plats, och
   ingen markör på minimappen (span 40 rutor — huset syns inte ens som
   golv förrän man är nära). Nu: huset heter Provhus överallt (skylt,
   dörr, loot), tydlig pulserande 🏠-markör på minimappen som kläms
   till kanten med pilriktning + avstånd i meter när huset är utanför
   vyn, och en studsande 📍 över taket i världen. Mitten ren. */
(function(){
'use strict';
const SL43H={x0:52,y0:52,w:7,h:5}; /* hus 0 — SL41 här är window-objektet */
const sl43Pos=()=>({x:(SL43H.x0+SL43H.w/2)*T,y:(SL43H.y0+SL43H.h/2)*T});
const sl43Dist=()=>Math.round(Math.hypot(sl43Pos().x-P.x,sl43Pos().y-P.y)/T*4);
try{const _mini43=mini;mini=function(){_mini43.apply(this,arguments);if(window.SL45)return; /* v45 markor bort */
 try{if(!Z||Z.z!=='lindbyn'||typeof mc==='undefined')return;
  const s=208,tx=P.x/T,ty=P.y/T,span=40,k=s/span,hp=sl43Pos();
  const rx=(hp.x/T-tx)*k+s/2,ry=(hp.y/T-ty)*k+s/2;
  const bx=Math.max(24,Math.min(s-24,rx)),by=Math.max(30,Math.min(s-24,ry));
  const off=bx!==rx||by!==ry;
  const pulse=1+Math.sin(performance.now()/280)*.12;
  mc.save();
  mc.beginPath();mc.arc(bx,by,20*pulse,0,7);
  mc.fillStyle='rgba(255,214,90,.95)';mc.fill();
  mc.strokeStyle='#7a4a12';mc.lineWidth=3;mc.stroke();
  mc.font='21px sans-serif';mc.textAlign='center';mc.textBaseline='middle';
  mc.fillText('🏠',bx,by+1);
  /* etikett + avstånd, hålls innanför minimappen */
  const txt='Provhus'+(off?' · '+sl43Dist()+' m':'');
  mc.font='800 14px system-ui';
  const tw=mc.measureText(txt).width+10;
  const lx=Math.max(tw/2+2,Math.min(s-tw/2-2,bx));
  const ly=by>s-52?by-32:by+32;
  mc.fillStyle='rgba(20,12,8,.85)';
  mc.beginPath();mc.roundRect(lx-tw/2,ly-11,tw,22,11);mc.fill();
  mc.fillStyle='#ffd97a';mc.fillText(txt,lx,ly+1);
  mc.restore();mc.textBaseline='alphabetic';
 }catch(e){}}}catch(e){}
/* studsande 📍 över taket i världen */
try{const _vf43=v5Floor;v5Floor=function(){
 const r=_vf43.apply(this,arguments);if(window.SL45)return r; /* v45 pin bort */
 try{if(Z&&Z.z==='lindbyn'){
  /* "Villa"-etiketten läggs till av en annan generator efteråt — ta bort
     den på provhusets plats så bara 🏠 Provhus står på skylten */
  if(Z.labels&&Z.labels.some(l=>l.t==='Villa'
   &&Math.abs(l.x-(SL43H.x0+SL43H.w/2)*T)<2))
   Z.labels=Z.labels.filter(l=>!(l.t==='Villa'
    &&Math.abs(l.x-(SL43H.x0+SL43H.w/2)*T)<2));
  const hp=sl43Pos();
  if(Math.hypot(P.x-hp.x,P.y-hp.y)<1100){
   const bob=Math.sin(performance.now()/300)*7;
   g.save();g.font='34px sans-serif';g.textAlign='center';
   g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=4;g.shadowOffsetY=2;
   g.fillText('📍',hp.x+2.2*T,(SL43H.y0+1.2)*T+bob);
   g.restore();
  }
 }}catch(e){}
 return r}}catch(e){}
window.SL43={pos:sl43Pos,dist:sl43Dist,
 label:()=>{const l=(Z&&Z.labels||[]).filter(x=>/Provhus|Villa/.test(x.t)
  &&Math.abs(x.x-(SL43H.x0+SL43H.w/2)*T)<2);return l.map(x=>x.t)}};
})();



/* ===== v46: HUSEN FUNGERAR (Robin 2026-12-27 "fungerar inte alls")
   Rotorsaker reproducerade på mobilstorlek med riktig gång+touch:
   1) Interact-knappen (#bInteract, Mörkervalv-arena-regel) DOLDES
      vid zombie-aggro/strid — i centrum/Norrhamn finns nästan alltid
      en aggro-zombie, så dörr/loot/barrikad gick inte att trycka på
      (ACT fanns, knappen borta). Fix: hus-acts har show=1.
   2) "Ta över som bas" hade dd-40 i nästan hela huset och vann över
      loot/dörr/fönster. Fix: bara nära mitten, lägst prioritet.
   3) nearLoot tog FÖRSTA loot inom 70px, även genom vägg i grann-
      huset, och blockerade riktig loot. Fix: närmaste i samma hus.
   4) Dörren öppnas när man går mot den (obarrikaderad); stäng
      manuellt med interact. OBS: denna sektion ligger efter huvud-
      IIFE:n, så bara window.SL44-API:t används här. */
try{
 const _nl46=nearLoot;
 nearLoot=function(){
  if(!Z)return null;
  const hi=(window.SL44&&['lindbyn','vagen','norrhamn'].includes(Z.z))
   ?SL44.at():-1;
  let best=null,bd=70;
  for(const l of LOOT){
   if(l.z!==Z.z||!lootReady(l))continue;
   const lh=l.sl44House!=null?l.sl44House:-1;
   if(lh>=0&&lh!==hi)continue;
   const d=Math.hypot(l.x*T-P.x,l.y*T-P.y);
   if(d<bd){bd=d;best=l}
  }
  return best;
 };
}catch(e){}
try{
 const _fa46=findAct;
 findAct=function(){
  const a=_fa46.apply(this,arguments);
  if(a&&(a.k==='sl'||/dörren|Sök:|Barrikad|gardin|förråd|Generator|verkstad|Sjukvård|eld|bas/i.test(a.l||'')))
   a.show=1;
  return a;
 };
}catch(e){}
let sl46Last={x:0,y:0,t:0,movedAt:0};
setInterval(()=>{
 try{
  if(!hero||!Z||!['lindbyn','vagen','norrhamn'].includes(Z.z)
   ||P.dead>0||!window.SL44)return;
  if(window.SLinJeep&&SLinJeep()>=0)return;
  const now=performance.now();
  const moved=Math.hypot(P.x-sl46Last.x,P.y-sl46Last.y);
  if(moved>=2)sl46Last.movedAt=now;
  sl46Last.x=P.x;sl46Last.y=P.y;sl46Last.t=now;
  if(now-sl46Last.movedAt>700)return;
  const[a,b]=Z.z==='lindbyn'?[0,30]:Z.z==='vagen'?[30,34]:[34,182];
  for(let i=a;i<b;i++){
   if(SL44.open(i))continue;
   const st=SL44.state(i);
   if(st.barr&&st.barr.door>0)continue;
   const d=SL44.door(i);
   const dd=Math.hypot(P.x-d.x,P.y-d.y);
   if(dd>76)continue;
   const ang=Math.atan2(d.y-P.y,d.x-P.x);
   let da=Math.abs(ang-P.face);da=Math.min(da,Math.PI*2-da);
   if(da>0.75)continue;
   SL44.setOpen(i,true);
   try{snd('creak')}catch(err){}
   break;
  }
 }catch(e){}
},120);
window.SL46={v:46};

/* ===== v49 · BENSINRÄCKVIDD (Robin 2026-12-27: "Räckvidden på
   bensinen är orimligt låg") =====
   Mätt före: 0,62%/s vid gas, 0,3%/s rullning. Full tank 161 s
   gas, ~1 439 rutor vid toppfart 430 px/s. Älvudden tvärs (210
   rutor) ~15%, spawn->Norrhamns centrum (~723 rutor) ~50%,
   tur/retur (~1 446 rutor) ~100% — hela tanken. Startjeepens
   65% räckte inte ens tur/retur i praktiken.
   Nu: förbrukning per körd sträcka, 1,5% per 100 rutor vid
   gas/back, 35% av det vid rullning/broms. Full tank ~6 667
   rutor = ~26,7 km (1 ruta = 4 m) = ~4,6 tur/retur spawn->
   Norrhamns centrum, Älvudden tvärs 3,2%, Norrhamn tvärs 9,9%.
   Bensindunk +30% i transportern (2 000 rutor, ~1,4 tur/retur;
   generatorn +45% som förut, mindre tank). Mack/dunkar behövs
   fortfarande på långa expeditioner. Exakt bensinminne orört:
   samma j.fuel sparas/delas som förut, mätaren visar räckvidd. */
window.SL49={per100Tiles:1.5,fullTiles:100/.015,
 rangeTiles:f=>Math.max(0,f)/.015,
 rangeKm:f=>Math.max(0,f)/.015*4/1000,
 tripTiles:723,roundTripTiles:1446};

/* ===== v50 · CRAFTA PILBÅGE (Robin tillägg 2026-12-27) =====
   Väskan Crafting-flik: 4 pinnar + 1 material (sträng), skick
   85%. Vapenverkstaden i basen + kolonins verkstad: 3 pinnar +
   1 material, skick 100% (kolonin gratis för styrande lag som
   övrig verkstadscraft). Riktigt Mörkervalv-item b='Båge'
   s='vapen': hand/18 vinklar/ikon+skick på attackknappen,
   equipa i väskan, touch + kontroll (sl28List/loot-panel).
   Snickeri + pil-crafting växer, bok snabbar. Pilar som förut. */
window.SL50={bowBag:{stick:4,mat:1,dur:85},
 bowWorkshop:{stick:3,mat:1,dur:100}};



/* ===== v52 · HANDBROMS + SLADD (Robin 2026-12-27) =====
   Fyrkant (PS) / X (Xbox) i bilen = handbroms: bakhjulen låser,
   bilen glider sidledes i färdriktningen, styrningen vrider nosen
   snabbare, däckspår + rök + däckskrik, farten sjunker, släpp =
   greppet tillbaka mjukt. Bara föraren (jeep-loopen körs bara för
   plats 0; passagerare ser ingen HANDBROMS-knapp och deras klient
   kör ingen jeepfysik). Touch: HANDBROMS-knapp. Tangentbord:
   Shift eller Mellanslag hållen. Hint diskret i bil-hinten. */
(function(){
'use strict';
const marks=[],smoke=[];
let lastMark=0,lastSmoke=0,lastScreech=0;
window.__slHandKey=false;
addEventListener('keydown',e=>{
 if(e.key==='Shift'||e.key===' '){
  if(window.SLinJeep()>=0
     &&(!window.SL51||window.SL51.seat()===0)){
   window.__slHandKey=true;
   if(e.key===' ')e.preventDefault();
  }}});
addEventListener('keyup',e=>{
 if(e.key==='Shift'||e.key===' ')window.__slHandKey=false});
addEventListener('blur',()=>window.__slHandKey=false);
/* däckspår + rök + skrik medan bakhjulen är låsta i fart */
window.sl52SkidFx=function(j,steer,dt){
 const now=Date.now(),spd=Math.hypot(window.SLjeepV(),window.SLjeepLat());
 const sliding=Math.abs(window.SLjeepLat())>22||Math.abs(steer)>.25||(window.SL53&&window.SL53.drift());
 if(!sliding||spd<70)return;
 const ca=Math.cos(j.a),sa=Math.sin(j.a);
 if(now-lastMark>45){lastMark=now;
  for(const sd of[-17,17])marks.push({
   x:j.x-30*ca-sd*sa,y:j.y-30*sa+sd*ca,a:j.a,
   z:(typeof Z!=='undefined'&&Z)?Z.z:'lindbyn',t:now});
  if(marks.length>260)marks.splice(0,marks.length-260);}
 if(now-lastSmoke>(window.SL53&&window.SL53.drift()?42:70)){lastSmoke=now;
  for(const sd of[-17,17])smoke.push({
   x:j.x-32*ca-sd*sa,y:j.y-32*sa+sd*ca,
   vx:-ca*30+(Math.random()-.5)*36,vy:-26-Math.random()*30,
   t0:now,life:650+Math.random()*500,r:7+Math.random()*8});
  if(smoke.length>70)smoke.splice(0,smoke.length-70);}
 if(now-lastScreech>420){lastScreech=now;
  window.SLskidSnd(spd);}
 if(Math.random()<dt*4)window.SLskidNoise(); /* skriket hörs */
};
window.SL52={marks:()=>marks.length,smoke:()=>smoke.length,
 lat:()=>window.SLjeepLat(),hand:()=>window.SLhandHeld(),
 speed:()=>Math.round(Math.hypot(window.SLjeepV(),window.SLjeepLat()))};
/* spår under figurer/jeep, rök över marken men under namn */
try{const _ve52=v5Ents;v5Ents=function(ents,vis,tm){
 _ve52.apply(this,arguments);
 try{
  const now=Date.now();
  for(let i=marks.length-1;i>=0;i--)
   if(now-marks[i].t>24000)marks.splice(i,1);
  for(let i=smoke.length-1;i>=0;i--)
   if(now-smoke[i].t0>smoke[i].life)smoke.splice(i,1);
  if(typeof Z==='undefined'||!Z)return;
  const zm=marks.filter(m=>m.z===Z.z&&vis({x:m.x,y:m.y},80));
  if(zm.length)ents.push({y:-1e9,d:()=>{
   g.save();g.lineCap='round';
   for(const m of zm){
    const al=.5*Math.max(0,1-(now-m.t)/24000);
    g.strokeStyle='rgba(18,16,14,'+al+')';g.lineWidth=7;
    g.beginPath();
    g.moveTo(m.x-Math.cos(m.a)*11,m.y-Math.sin(m.a)*11*.82);
    g.lineTo(m.x+Math.cos(m.a)*11,m.y+Math.sin(m.a)*11*.82);
    g.stroke();}
   g.restore();}});
  const zs=smoke.filter(m=>vis({x:m.x,y:m.y},80));
  if(zs.length)ents.push({y:1e8,d:()=>{
   g.save();
   for(const m of zs){
    const k=(now-m.t0)/m.life;
    g.fillStyle='rgba(205,205,200,'+(.34*(1-k))+')';
    g.beginPath();
    g.arc(m.x+m.vx*k*.7,m.y+m.vy*k*.7,m.r+k*22,0,7);g.fill();}
   g.restore();}});
 }catch(e){}
}}catch(e){}
/* diskret hint: lägg handbroms i bil-hinten för föraren */
setInterval(()=>{
 try{
  const el=document.getElementById('slCarHint20');if(!el)return;
  if(window.SLinJeep()<0)return;
  if(window.SL51&&window.SL51.seat()>0)return;
  if(el.style.display==='none')return;
  const n=window.SLpadNames();
  const want='🎮 R2 gas · L2 broms · '+n.attack+' handbromsryck = drift, motstyr + släpp gas = fäste · '+n.takeAll+': Gå ur';
  if(Math.abs(window.SLjeepV()||0)>60&&el.dataset.txt!==want){
   el.dataset.txt=want;el.textContent=want;el.style.opacity='1';
   el.dataset.since=Date.now();}
 }catch(e){}
},240);
})();


/* ===== v52b · BLOD PÅ FIGUREN (Robin 2026-12-27) =====
   Blodet sitter på kläder/kropp och följer animationerna i alla
   18 vinklar: gång (armar/ben stegar), smyg (samma huk-transform
   som figuren), block (underarmar framför ansiktet), attack
   (vapenarmen följer svingen). Mer blod ju fler rivsår och ju
   lägre liv. Egen + andra spelare (lk.slBlood synkas). Droppar
   och spår på marken under figuren. Ersätter v31:s två statiska
   overlay-fläckar. */
(function(){
'use strict';
const drops=[];
function bloodLevel(ref,lk){
 if(ref===P){
  const w=(window.SLwounds?window.SLwounds():0);
  const hp=P?Math.max(0,Math.min(120,P.hp)):120;
  return Math.min(1,w*.22+Math.max(0,(72-hp))/72*.75);
 }
 return Math.min(1,((lk&&lk.slBlood)||0)/100);
}
window.SL52blood={level:()=>Math.round(bloodLevel(P,null)*100),
 drops:()=>drops.length};
/* synka blodnivå till andra */
try{const _lk=lkFull;lkFull=function(){
 const o=_lk.apply(this,arguments);
 try{if(o){const lv=Math.round(bloodLevel(P,null)*100);
  if(lv>0&&P&&P.dead<=0)o.slBlood=lv;else delete o.slBlood}}catch(e){}
 return o}}catch(e){}
try{const _fl=fixLook;fixLook=function(l){
 const o=_fl.apply(this,arguments);
 try{if(o&&l&&l.slBlood)o.slBlood=l.slBlood}catch(e){}
 return o}}catch(e){}
const rnd=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
try{const _dh=drawHero;drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 const r=_dh.apply(this,arguments);
 try{
  if(dead)return r;
  if(ref===P&&window.SLinJeep&&window.SLinJeep()>=0)return r;
  const L=bloodLevel(ref,lk);
  if(L<=.04)return r;
  const sneak=ref===P?(window.SL34&&window.SL34.sneak()):(lk&&lk.slSneak);
  const block=(lk&&lk.slBlk)||(ref===P&&window.SLblocking&&window.SLblocking());
  const cf=Math.cos(f||0),sf=Math.sin(f||0);
  const front=(sf+1)/2;              /* 1 = ansiktet mot kameran */
  const step=Math.sin(wk||0),step2=Math.sin((wk||0)+Math.PI);
  const swing=(sw&&sw>0)?Math.sin(Math.min(1,sw)*Math.PI):0;
  g.save();
  if(sneak){ /* exakt samma huk-transform som v40-figuren */
   const bob=Math.sin((wk||0)*2)*1.6;
   g.translate(x+cf*5,y+sf*2+bob*.4);
   g.transform(1,0,-.16*cf,.82,0,0);
   g.translate(-x,-y);
  }
  const stain=(dx,dy,rx,ry,al,rot)=>{
   rx*=.52;ry*=.52;al*=.72;
   if(al<=.03)return;
   g.fillStyle='rgba(122,10,18,'+Math.min(.92,al)+')';
   g.beginPath();g.ellipse(x+dx,y+dy,rx,ry,rot||0,0,7);g.fill();
   g.fillStyle='rgba(86,4,12,'+Math.min(.9,al*.9)+')';
   g.beginPath();g.ellipse(x+dx+rx*.25,y+dy+ry*.2,rx*.55,ry*.55,rot||0,0,7);g.fill();
  };
  const n=Math.round(2+L*8);
  /* bröst/mage (fram) och rygg (bak) efter vinkel */
  stain(cf*5,-38,7+L*6,10+L*8,.25+L*.65*front,.3*cf);
  stain(cf*3-3,-24,5+L*5,7+L*6,.2+L*.6*front,-.2);
  stain(-cf*5,-36,8+L*6,11+L*8,.25+L*.65*(1-front),-.3*cf);
  stain(-cf*3+4,-20,5+L*4,7+L*5,.2+L*.55*(1-front),.2);
  /* axlar */
  stain(-13+cf*2,-46,4.5+L*3,5+L*3,.3+L*.55,.4);
  stain(13+cf*2,-46,4.5+L*3,5+L*3,.3+L*.55,-.4);
  /* armar: stegar mot benen; block = korsade framför ansiktet;
     attack = vapenarmen följer svingen */
  if(block){
   stain(-7,-52,4+L*3,9+L*5,.35+L*.6,.7);
   stain(7,-52,4+L*3,9+L*5,.35+L*.6,-.7);
  }else{
   stain(-16,-32+step2*4,3.5+L*2.5,8+L*5,.3+L*.55,.25+step2*.18);
   const ax=16+swing*14*cf,ay=-32+step*4-swing*16;
   stain(ax,ay,3.5+L*2.5,8+L*5,.3+L*.55,-.25-step*.18-swing*.9);
  }
  /* ben: stegar med gången */
  stain(-7+step*5,-12-Math.max(0,step)*3,4+L*3,8+L*5,.3+L*.55,step*.22);
  stain(7+step2*5,-12-Math.max(0,step2)*3,4+L*3,8+L*5,.3+L*.55,step2*.22);
  stain(-8+step2*6,-3,3+L*2,4+L*3,.25+L*.5,0);
  stain(8+step*6,-3,3+L*2,4+L*3,.25+L*.5,0);
  /* huvud/sida + extra stänk efter mängd */
  if(L>.35)stain(cf*6,-58,3.5+L*2,5+L*3,.3+L*.5,.3*cf);
  for(let i=0;i<n;i++){
   const a=rnd(i)*6.283,rr=4+rnd(i+40)*13;
   stain(Math.cos(a)*rr+cf*3,-16-rnd(i+80)*38,
    1.4+rnd(i+120)*2.6,1.8+rnd(i+160)*3.4,.25+L*.6,a);
  }
  /* droppande från sår */
  if(L>.18){
   const drip=((Date.now()/430)+(ref===P?0:.37))%1;
   g.fillStyle='rgba(140,14,24,.85)';
   g.beginPath();g.arc(x+cf*6+4,y-26+drip*24,1.6+L*1.3,0,7);g.fill();
  }
  g.restore();
 }catch(e){}
 return r}}catch(e){}
/* droppar/spår på marken under figuren medan man blöder och går */
let lastDrop=0,lastX=0,lastY=0;
setInterval(()=>{
 try{
  if(!hero||!P||P.dead>0||!document.body.classList.contains('playing'))return;
  const L=bloodLevel(P,null);if(L<=.1)return;
  const moved=Math.hypot(P.x-lastX,P.y-lastY);
  const now=Date.now();
  if(moved>26||now-lastDrop>900){
   lastDrop=now;lastX=P.x;lastY=P.y;
   drops.push({x:P.x+(Math.random()-.5)*16,y:P.y+12,
    r:2.5+L*4.5,z:(typeof Z!=='undefined'&&Z)?Z.z:'lindbyn',t:now});
   if(drops.length>160)drops.splice(0,drops.length-160);
  }
 }catch(e){}
},240);
try{const _ve=v5Ents;v5Ents=function(ents,vis,tm){
 _ve.apply(this,arguments);
 try{
  const now=Date.now();
  for(let i=drops.length-1;i>=0;i--)
   if(now-drops[i].t>30000)drops.splice(i,1);
  if(typeof Z==='undefined'||!Z)return;
  const zd=drops.filter(d=>d.z===Z.z&&vis({x:d.x,y:d.y},60));
  if(zd.length)ents.push({y:-999999,d:()=>{
   g.save();
   for(const d of zd){
    g.fillStyle='rgba(96,6,14,'+(.62*Math.max(0,1-(now-d.t)/30000))+')';
    g.beginPath();g.ellipse(d.x,d.y,d.r,d.r*.55,.3,0,7);g.fill();}
   g.restore();}});
 }catch(e){}
}}catch(e){}

})();

/* ===== v52c · GRAFIKINSTÄLLNINGAR (Robin godkände 2026-12-27) =====
   Sval / Balanserad / Max finns i motorn (gfxPreset, inställningar
   -> Grafikläge) med prestandamätare. Nytt: mobil (touch/liten
   skärm) startar på lägsta Sval som default om inget val sparats:
   30 fps, lägre upplösning (DPR-tak), färre partiklar, inga
   shadowBlur-skuggor, enklare ljus (lowfx). Balanserad = auto
   termisk regulator, Max = allt låst högt. Valet sparas (mv-set)
   och respekteras vid omladdning. */
(function(){
'use strict';
try{
 const saved=JSON.parse(localStorage.getItem('mv-set')||'{}');
 const hasChoice=saved.gfx||saved.fxm||saved.bsp;
 const mobile=(window.matchMedia&&matchMedia('(pointer:coarse)').matches)
  ||Math.min(innerWidth,innerHeight)<520;
 if(!hasChoice&&mobile&&typeof gfxPresetSet==='function')
  gfxPresetSet('sval');
}catch(e){}
window.SL52gfx=()=>({
 preset:typeof gfxPreset==='function'?gfxPreset():'?',
 fxm:(typeof SETG!=='undefined'&&SETG.fxm)||'auto',
 bsp:(typeof SETG!=='undefined'&&SETG.bsp)||'auto',
 perf:typeof perfText==='function'?perfText():'',
 dpr:typeof DPR!=='undefined'?DPR:0,
 saved:(()=>{try{return JSON.parse(localStorage.getItem('mv-set')||'{}').gfx||null}catch(e){return null}})()});

/* ===== v55 · DRIFT 50% SVÅRARE + R2 ANALOG GAS + PILBÅGE R2/L2/KRYSS
   (Robin 2026-12-27) =====
   Drift via hård sväng kräver nu nära toppfart + nästan fullt
   utslag + nästan full gas hållet ~0,45 s (se jeep-loopen);
   handbromsryck = drift direkt. R2/RT analog gas, L2/LT analog
   broms, Kryss/Cirkel reserv. Pilbåge (alla distansvapen): håll
   R2 = sikta (v21), skjut med L2 eller Kryss/A. Fyrkant/X attack
   fungerar som förut. */
let sl55FirePrev=false;
setInterval(()=>{
 try{
  const gp=typeof padPick==='function'?padPick():null;
  const BT=gp&&gp.buttons?gp.buttons:[];
  const fire=!!((BT[2]&&BT[2].pressed)||(BT[10]&&BT[10].pressed)); /* L2 intern 2, Kryss/A intern 10 */
  if(fire&&!sl55FirePrev&&window.SLAim&&window.SLAim.on&&window.SLAim.src==='kontroll'){
   try{attack()}catch(e){}
  }
  sl55FirePrev=fire;
 }catch(e){}
},30);
window.SL55fire=()=>sl55FirePrev;


})();



/* ===== v63 · DUBBLA FÖNSTERKONER + GLAS TONAR + PISTOL-AIM +
   SVAJIGT SIKTE (Robin 2026-12-27 efter v62, skärmbild Norrhamn)
   1) Två fönster bredvid varandra på fasaden: står man nära båda
      söder om huset syns insyn i BÅDA konerna (extra insyn).
      Nära mäts mot tile eller fasadens markpunkt; söder om huset
      är utsida för alla fasadfönster (w1/w0/w2 ritas alla där).
   2) Aktiv kon: fönsterglas/ram tonar bort (fasad + overlay) så
      man ser in rent; gardin/barrikad blockerar fortfarande helt.
   3) Pistol (alla skjutvapen) siktar/skjuter som pilbåge: håll
      R2 = aim-linje + höger spak, skjut L2 eller Kryss/A (v21/v55
      generiska distansvapen, nu verifierat för pistol + vapenljud
      i stället för bågsträng vid sikte).
   4) Svårare sikte hungrig/skadad: aim-linjen svajar med amplitud
      efter hunger/törst under 30, rivsår, lågt liv och panik.
      Frisk/mätt = stadigt sikte. Spridningskon ritas runt linjen
      så man ser osäkerheten; skottet följer linjen vid avfyrning. */
(function(){
'use strict';
window.SL63swayAmp=function(){
 try{
  if(!P||P.dead>0)return 0;
  let a=0;
  const h=SL2.hunger??100,t=SL2.thirst??100;
  if(h<30)a+=(30-h)/30*.035;          /* hungrig: skakiga händer */
  if(t<30)a+=(30-t)/30*.03;           /* törstig */
  a+=Math.min(5,SL2.wounds||0)*.012;  /* rivsår/blödning */
  if(P.hp<60)a+=(60-P.hp)/60*.04;     /* lågt liv */
  try{if(typeof sl26Status==='function'&&sl26Status().panic)a+=.035}catch(e){}
  try{if(typeof sl26Status==='function'&&sl26Status().exhausted)a+=.012}catch(e){}
  return Math.min(.11,a);             /* tak ~6,3 grader: tydligt men spelbart */
 }catch(e){return 0}
};
window.SL63={swayAmp:()=>Math.round(window.SL63swayAmp()*1000)/1000,
 swayDeg:()=>Math.round(window.SL63swayAmp()*57.3*10)/10,
 fadeRects:()=>Object.values(window.__sl63rects||{})
  .filter(e=>Date.now()-e.t<300).length};
/* spridningskon runt aim-linjen när siktet svajar */
try{const _dmi63=drawMobIcons;drawMobIcons=function(){
 const r=_dmi63.apply(this,arguments);
 try{
  const amp=window.SL63swayAmp();
  if(window.SLAim&&window.SLAim.on&&amp>.004
   &&typeof slRanged21==='function'&&slRanged21()){
   const w=slRanged21(),ang=window.SLAim.ang;
   g.save();
   g.fillStyle='rgba(255,170,60,.17)';
   g.beginPath();g.moveTo(P.x,P.y-18);
   g.arc(P.x,P.y-18,w.rng,ang-amp,ang+amp);g.closePath();g.fill();
   g.strokeStyle='rgba(255,170,60,.65)';g.lineWidth=1.6;
   g.setLineDash([5,6]);
   for(const da of[-amp,amp]){g.beginPath();g.moveTo(P.x,P.y-18);
    g.lineTo(P.x+Math.cos(ang+da)*w.rng,P.y-18+Math.sin(ang+da)*w.rng);
    g.stroke()}
   g.restore();
  }
 }catch(e){}
 return r}}catch(e){}
})();


/* ===== v64 · KOLONIMUR + BYGGNADER/TÄLT (Robin skärmbild efter v63)
   Porten hängde ensam: muren fanns som kollision (M=1 runt
   386-446/296-356) men ritades aldrig, och portgapet var 9 rutor
   mot portens ~2,4. Nu synlig palisadmur hela vägen fram till
   porttornen på båda sidor + runt hela kolonin, portgapet smalt
   (415-418), facklor/fanor/vaktkurer vid porten.
   Inne: sovhus + långhus (sängarna), verkstad och förråd som
   byggnader, sjukstuga/handelsbod/koktält/vaktkurer som tält.
   Enterbara genom dörröppning söderut, taket tonar när man är
   inne (som husen), väggar stoppar (fb), kolonisterna använder
   dem: sover i sovhuset, vakter vid porten, smed i verkstaden. */
(function(){
'use strict';
/* v69: husen är riktiga HOUSES (v37-listan); här bara små tält/kurer */
const STRUCTS=[]; /* v72: inga tält kvar — handelsbod/kokhus/vaktkurer är riktiga hus */
/* väggkollision: perimeter stoppar, dörrgap söder mitten öppet */
function applyStructCollision(){
 try{
  if(typeof Z==='undefined'||!Z||Z.z!=='norrhamn')return;
  Z.fb=Z.fb||new Set();const N=Z.N;
  for(const st of STRUCTS){
   const doorX=Math.floor((st.x0+st.x1)/2);
   for(let x=st.x0;x<=st.x1;x++){
    Z.fb.add(st.y0*N+x);
    if(x!==doorX&&x!==doorX+1)Z.fb.add(st.y1*N+x);
    else Z.fb.delete(st.y1*N+x);
   }
   for(let y=st.y0;y<=st.y1;y++){
    Z.fb.add(y*N+st.x0);Z.fb.add(y*N+st.x1);
   }
  }
 }catch(e){}
}
setInterval(applyStructCollision,900);
function insideStruct(st){
 const tx=P.x/T,ty=P.y/T;
 if(tx>=st.x0&&tx<=st.x1+1&&ty>=st.y0&&ty<=st.y1+1.6)return true;
 try{ /* kolonist inne (vakt i kur, smed i verkstad) tonar ocksa */
  if(window.SL39&&SL39.colonists)for(const c of SL39.colonists){
   const p=SL39.pos(c.id);if(!p)continue;
   const cx=p.x/T,cy=p.y/T;
   if(cx>=st.x0&&cx<=st.x1+1&&cy>=st.y0&&cy<=st.y1+1.6)return true;
  }
 }catch(e){}
 return false;
}
function drawWallH(x0,x1,ty,tm){
 const y=(ty+1)*T,X0=x0*T,X1=x1*T;
 g.save();
 g.fillStyle='rgba(0,0,0,.3)';g.fillRect(X0,y-6,X1-X0,12);
 /* stenfot */
 g.fillStyle='#5d5f58';g.fillRect(X0,y-18,X1-X0,18);
 g.fillStyle='#6d6f66';
 for(let x=X0;x<X1;x+=26)g.fillRect(x+2,y-15,20,5);
 /* palisadstockar med spetsar */
 for(let x=X0;x<X1;x+=15){
  const h=64+((x/15|0)%3)*5;
  g.fillStyle=((x/15|0)%2)?'#6e5234':'#7d5f3c';
  g.beginPath();g.moveTo(x,y-14);g.lineTo(x,y-14-h+10);
  g.lineTo(x+7,y-14-h);g.lineTo(x+14,y-14-h+10);g.lineTo(x+14,y-14);
  g.closePath();g.fill();
  g.strokeStyle='rgba(30,18,8,.65)';g.lineWidth=1.4;g.stroke();
 }
 /* tvärbjälkar */
 g.fillStyle='#543e26';g.fillRect(X0,y-52,X1-X0,8);
 g.fillRect(X0,y-30,X1-X0,8);
 g.strokeStyle='rgba(20,12,5,.7)';g.lineWidth=1.6;
 g.strokeRect(X0,y-52,X1-X0,8);g.strokeRect(X0,y-30,X1-X0,8);
 /* facklor + fanor med jämna mellanrum */
 for(let x=X0+90;x<X1-40;x+=180){
  g.fillStyle='#3a2a1a';g.fillRect(x-2,y-86,4,20);
  const fl=1+Math.sin(tm*9+x)*.2;
  g.fillStyle='#e86a1e';g.beginPath();
  g.ellipse(x,y-92*fl,6,10*fl,0,0,7);g.fill();
  g.fillStyle='#ffc93a';g.beginPath();
  g.ellipse(x,y-90*fl,3,6*fl,0,0,7);g.fill();
 }
 for(let x=X0+180;x<X1-60;x+=360){
  g.fillStyle='#7a2e2e';g.beginPath();
  g.moveTo(x,y-78);g.lineTo(x+34,y-72);g.lineTo(x,y-60);
  g.closePath();g.fill();
  g.strokeStyle='rgba(20,12,5,.7)';g.stroke();
 }
 g.restore();
}
function drawWallV(tx,y0,y1,tm){
 const x=tx*T,Y0=y0*T,Y1=(y1+1)*T;
 g.save();
 g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-4,Y0,44,Y1-Y0);
 g.fillStyle='#5d5f58';g.fillRect(x+2,Y0,34,Y1-Y0);
 for(let y=Y0;y<Y1;y+=15){
  g.fillStyle=((y/15|0)%2)?'#6e5234':'#7d5f3c';
  g.fillRect(x+4,y,30,13);
  g.strokeStyle='rgba(30,18,8,.65)';g.lineWidth=1.4;
  g.strokeRect(x+4,y,30,13);
  g.beginPath();g.moveTo(x+4,y);g.lineTo(x+19,y-9);
  g.lineTo(x+34,y);g.closePath();g.fill();g.stroke();
 }
 g.fillStyle='#543e26';g.fillRect(x+12,Y0,7,Y1-Y0);
 g.restore();
}
function drawTower(cx,ty,tm){
 const x=cx*T,y=(ty+1)*T;
 g.save();g.translate(x,y);
 g.fillStyle='rgba(0,0,0,.32)';g.beginPath();
 g.ellipse(0,2,44,11,0,0,7);g.fill();
 g.fillStyle='#5d5f58';g.fillRect(-34,-20,68,20);
 for(let i=-2;i<=2;i++){
  g.fillStyle=i%2?'#6e5234':'#7d5f3c';
  g.fillRect(i*14-7,-104,13,88);
  g.beginPath();g.moveTo(i*14-7,-104);g.lineTo(i*14,-116);
  g.lineTo(i*14+6,-104);g.closePath();g.fill();
 }
 g.fillStyle='#543e26';g.fillRect(-38,-78,76,9);
 g.fillRect(-38,-44,76,9);
 /* plattform + tak */
 g.fillStyle='#7a6248';g.fillRect(-42,-112,84,10);
 g.fillStyle='#4a3a2a';g.beginPath();
 g.moveTo(-48,-112);g.lineTo(0,-148);g.lineTo(48,-112);
 g.closePath();g.fill();
 g.strokeStyle='rgba(20,12,5,.8)';g.lineWidth=2;g.stroke();
 /* fana + fackla: vaktkänsla */
 g.strokeStyle='#3a2a1a';g.lineWidth=3;
 g.beginPath();g.moveTo(0,-148);g.lineTo(0,-172);g.stroke();
 g.fillStyle='#93393a';g.beginPath();
 g.moveTo(0,-172);g.lineTo(30+Math.sin(tm*4+cx)*3,-165);
 g.lineTo(0,-156);g.closePath();g.fill();
 const fl=1+Math.sin(tm*9+cx)*.2;
 g.fillStyle='#e86a1e';g.beginPath();
 g.ellipse(-30,-96*fl,6,10*fl,0,0,7);g.fill();
 g.fillStyle='#ffc93a';g.beginPath();
 g.ellipse(-30,-94*fl,3,6*fl,0,0,7);g.fill();
 g.restore();
}
function drawStruct(st,tm,part){
 const X=st.x0*T,Y=st.y0*T,W=(st.x1-st.x0+1)*T,H=(st.y1-st.y0+1)*T;
 const base=Y+H,inside=insideStruct(st);
 g.save();
 /* golv (egen entitet under figurer/sangar) */
 if(part!=='upper'){
 g.fillStyle=st.k==='talt'?'rgba(96,84,58,.85)':'#7d6244';
 g.fillRect(X+6,Y+18,W-12,H-18);
 g.strokeStyle='rgba(40,26,14,.5)';g.lineWidth=1.4;
 for(let x=X+6;x<X+W-6;x+=24){
  g.beginPath();g.moveTo(x,Y+18);g.lineTo(x,base);g.stroke()}
 }
 if(part==='floor'){g.restore();return}
 if(st.k==='talt'||st.k==='kur'){
  /* tältduk: A-ram, öppen front söderut, tonar när man är inne */
  g.globalAlpha=inside?.22:.96;
  const cx=X+W/2,top=Y-58;
  g.fillStyle=st.k==='kur'?'#5e6a4e':'#8a7a52';
  g.beginPath();g.moveTo(X-8,base);g.lineTo(cx,top);
  g.lineTo(X+W+8,base);g.lineTo(X+W-26,base);
  g.lineTo(cx,top+34);g.lineTo(X+26,base);g.closePath();g.fill();
  g.strokeStyle='rgba(40,30,16,.8)';g.lineWidth=2.4;g.stroke();
  g.strokeStyle='rgba(60,48,28,.55)';g.lineWidth=2;
  for(let i=1;i<4;i++){g.beginPath();
   g.moveTo(X-8+(W+16)*i/4,base-((W+16)*i/4)*(58+ (base-top-58))/(W/2+8)*0+ (base-top)*0);
   g.lineTo(cx,top);g.stroke()}
  /* mörk öppning */
  g.fillStyle='rgba(16,12,8,.88)';g.beginPath();
  g.moveTo(cx-34,base);g.lineTo(cx,top+40);g.lineTo(cx+34,base);
  g.closePath();g.fill();
  g.globalAlpha=1;
  /* pålar + rep */
  g.strokeStyle='#4a3822';g.lineWidth=3;
  g.beginPath();g.moveTo(cx,top);g.lineTo(cx,top-16);g.stroke();
 }else{
  /* byggnad: väggar + sadeltak, taket tonar när man är inne */
  g.fillStyle='#8a6f4c';g.fillRect(X,Y+6,12,H-6);
  g.fillRect(X+W-12,Y+6,12,H-6);
  g.fillStyle='#967a54';g.fillRect(X,Y-26,W,34);
  g.strokeStyle='rgba(40,26,14,.65)';g.lineWidth=2;
  g.strokeRect(X,Y-26,W,34);
  for(let x=X+18;x<X+W-10;x+=30){
   g.fillStyle='#ffd98a';g.fillRect(x,Y-18,17,20);
   g.strokeStyle='#5e4630';g.strokeRect(x,Y-18,17,20);
   g.beginPath();g.moveTo(x+8,Y-18);g.lineTo(x+8,Y+2);g.stroke();
  }
  g.globalAlpha=inside?.16:.97;
  g.fillStyle='#5e4630';g.beginPath();
  g.moveTo(X-16,Y-22);g.lineTo(X+W/2,Y-86);
  g.lineTo(X+W+16,Y-22);g.lineTo(X+W-8,Y-8);
  g.lineTo(X+W/2,Y-62);g.lineTo(X+8,Y-8);g.closePath();g.fill();
  g.strokeStyle='rgba(24,15,7,.85)';g.lineWidth=2.6;g.stroke();
  g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=2;
  for(let i=1;i<5;i++){const t=i/5;
   g.beginPath();
   g.moveTo(X-16+(W/2+16)*t,Y-22-64*t);
   g.lineTo(X+8+(W/2-8)*t,Y-8-54*t);g.stroke();
   g.beginPath();
   g.moveTo(X+W+16-(W/2+16)*t,Y-22-64*t);
   g.lineTo(X+W-8-(W/2-8)*t,Y-8-54*t);g.stroke()}
  g.globalAlpha=1;
  /* söderfasad: vägg med fönster, tonar när man är inne */
  g.globalAlpha=inside?.16:.97;
  g.fillStyle='#967a54';g.fillRect(X,base-74,W,74);
  g.strokeStyle='rgba(40,26,14,.7)';g.lineWidth=2;
  g.strokeRect(X,base-74,W,74);
  g.fillStyle='#7d6244';g.fillRect(X,base-74,W,10);
  for(let x=X+20;x<X+W-24;x+=44){
   if(Math.abs(x+11-(X+W/2))<40)continue;
   g.fillStyle='#ffd98a';g.fillRect(x,base-58,22,26);
   g.strokeStyle='#5e4630';g.strokeRect(x,base-58,22,26);
   g.beginPath();g.moveTo(x+11,base-58);g.lineTo(x+11,base-32);g.stroke();
  }
  g.globalAlpha=1;
  /* dörröppning söder mitten */
  const dx=X+W/2;
  g.fillStyle='rgba(20,14,9,.9)';g.fillRect(dx-24,base-62,48,62);
  g.strokeStyle='#4a3420';g.lineWidth=3;g.strokeRect(dx-24,base-62,48,62);
 }
 /* skylt */
 g.font='700 12px system-ui';g.textAlign='center';
 const label=st.n,tw=g.measureText(label).width+16;
 g.fillStyle='rgba(12,10,7,.82)';
 g.beginPath();
 if(g.roundRect)g.roundRect(X+W/2-tw/2,base+4,tw,19,8);
 else g.rect(X+W/2-tw/2,base+4,tw,19);
 g.fill();g.fillStyle='#ffe9c4';g.fillText(label,X+W/2,base+17);
 g.restore();
}
try{const _ve64=v6Ents;v6Ents=function(ents,vis,tm){
 const r=_ve64.apply(this,arguments);
 try{if(typeof Z!=='undefined'&&Z&&Z.z==='norrhamn'){
  applyStructCollision();
  /* grusväg port -> tron */
  if(vis({x:416.5*T,y:356*T},1100))
   ents.push({y:290*T,d:()=>{
    g.save();g.fillStyle='rgba(122,104,76,.75)';
    g.fillRect(414.6*T,326*T,3.8*T,34*T);
    g.fillStyle='rgba(90,76,54,.6)';
    for(let y=328;y<358;y+=3)g.fillRect(415.1*T,y*T,2.8*T,5);
    g.restore()}});
  /* muren: bitar för y-sortering + culling, hela vägen till porten */
  const wallH=(x0,x1,ty)=>{
   for(let x=x0;x<x1;x+=8){
    const xe=Math.min(x+8,x1);
    if(vis({x:(x+xe)/2*T,y:ty*T},1000))
     ents.push({y:(ty+1)*T+4,d:(()=>{const a=x,b=xe;
      return()=>drawWallH(a,b,ty,tm)})()});
   }};
  const wallV=(tx,y0,y1)=>{
   for(let y=y0;y<y1;y+=8){
    const ye=Math.min(y+8,y1);
    if(vis({x:tx*T,y:(y+ye)/2*T},1000))
     ents.push({y:(ye+1)*T,d:(()=>{const a=y,b=ye;
      return()=>drawWallV(tx,a,b,tm)})()});
   }};
  wallH(386,414.6,356);          /* söder vänster, fram till porttornet */
  wallH(418.4,447,356);          /* söder höger, fram till porttornet */
  wallH(386,447,296);            /* norr */
  wallV(386,296,356);            /* väster */
  wallV(446,296,356);            /* öster */
  if(vis({x:414.6*T,y:356*T},1000))
   ents.push({y:357*T+6,d:()=>drawTower(414.6,356,tm)});
  if(vis({x:418.4*T,y:356*T},1000))
   ents.push({y:357*T+6,d:()=>drawTower(418.4,356,tm)});
  for(const st of STRUCTS){
   const cx=(st.x0+st.x1+1)/2*T,base=(st.y1+1)*T;
   if(vis({x:cx,y:base},1000)){
    ents.push({y:st.y0*T-400,d:(()=>{const s2=st;
     return()=>drawStruct(s2,tm,'floor')})()});
    ents.push({y:base+8,d:(()=>{const s2=st;
     return()=>drawStruct(s2,tm,'upper')})()});
   }
  }
 }}catch(e){}
 return r}}catch(e){}
window.SL64={structs:STRUCTS.map(s=>s.n),
 wall:{south:[386,414.6,418.4,447],gate:[415,418]},
 inside:n=>{const st=STRUCTS.find(s=>s.n===n);
  return st?insideStruct(st):null}};
})();

/* ===== v68 · ZOMBIELJUD I WALKING DEAD-STIL (Robin, egen syntes,
   inga samplingar/IP): låga gutturala stön, hesa andningar,
   gurgling, käkklick (v15), kör vid kluster, positionsljud
   avstånd/riktning — plus det som saknades: släpande steg och
   våt guttural botten under stönet. Allt proceduralt WebAudio.
   OBS: slZom/slZomVoice är scoped i v15-sektionen; här används
   window.SLzomAudio (bus/made) och våta lagret schemaläggs på
   made-räknaren så det följer varje stön. */
(function(){
'use strict';
const ZM=window.SLzomAudio||{};
ZM.steps=0;ZM.wet=0;
function noiseBuf(){
 if(typeof AUD!=='undefined'&&AUD.nz)return AUD.nz;
 const b=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);
 const d=b.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 return b;
}
function outPan(pan){
 const out=AC.createGain();out.gain.value=0;
 let dest=out;
 if(AC.createStereoPanner){const pn=AC.createStereoPanner();
  pn.pan.value=Math.max(-.85,Math.min(.85,pan));out.connect(pn);dest=pn}
 dest.connect(ZM.bus);
 return out;
}
/* våt botten under ett stön: sub-muller + gurglingsbrus */
function wetLayer(m,dist,pan){
 if(!ZM.bus||(typeof SETG!=='undefined'&&!SETG.sfx))return 0;
 const t=AC.currentTime+.01,seed=m.slSeed||.5;
 const base=38+seed*20,dur=2.2+Math.random()*1.5;
 const vol=Math.max(.02,Math.min(.62,(1-dist/950)*.55)); /* v70 våt botten hörs */
 const out=outPan(pan);
 const sub=AC.createOscillator();sub.type='sine';
 sub.frequency.setValueAtTime(base*.55,t);
 sub.frequency.exponentialRampToValueAtTime(base*.38,t+dur);
 const sg=AC.createGain();sg.gain.value=.95;
 sub.connect(sg);sg.connect(out);
 sub.start(t);sub.stop(t+dur+.05);
 const src=AC.createBufferSource();src.buffer=noiseBuf();src.loop=true;
 const bp=AC.createBiquadFilter();bp.type='bandpass';bp.Q.value=6;
 bp.frequency.setValueAtTime(240+seed*180,t);
 for(let k=1;k<=5;k++)
  bp.frequency.linearRampToValueAtTime(180+Math.random()*420,t+dur*k/5);
 const ng=AC.createGain();ng.gain.value=.22;
 const am=AC.createOscillator();am.type='square';
 am.frequency.value=9+Math.random()*8;
 const amg=AC.createGain();amg.gain.value=.34;
 am.connect(amg);amg.connect(ng.gain);
 src.connect(bp);bp.connect(ng);ng.connect(out);
 ng.gain.linearRampToValueAtTime(.48,t+dur*.45);
 ng.gain.linearRampToValueAtTime(0,t+dur);
 src.start(t,Math.random());src.stop(t+dur+.05);
 am.start(t);am.stop(t+dur+.05);
 out.gain.setValueAtTime(0,t);
 out.gain.linearRampToValueAtTime(vol,t+dur*.3);
 out.gain.setValueAtTime(vol,t+dur*.6);
 out.gain.exponentialRampToValueAtTime(.001,t+dur);
 ZM.wet++;
 return 1;
}
/* släpande steg: hasande brus-svep + dov duns */
function stepSound(dist,pan){
 if(!ZM.bus||(typeof SETG!=='undefined'&&!SETG.sfx))return 0;
 const t=AC.currentTime+.01;
 const vol=Math.max(.015,Math.min(.48,(1-dist/620)*.48)); /* v70 släpande steg hörs */
 const out=outPan(pan);
 const src=AC.createBufferSource();src.buffer=noiseBuf();src.loop=true;
 const bp=AC.createBiquadFilter();bp.type='bandpass';bp.Q.value=1.1;
 bp.frequency.setValueAtTime(300+Math.random()*120,t);
 bp.frequency.exponentialRampToValueAtTime(150,t+.30);
 const ng=AC.createGain();ng.gain.setValueAtTime(0,t);
 ng.gain.linearRampToValueAtTime(.8,t+.07);
 ng.gain.linearRampToValueAtTime(.25,t+.22);
 ng.gain.linearRampToValueAtTime(0,t+.34);
 src.connect(bp);bp.connect(ng);ng.connect(out);
 src.start(t,Math.random());src.stop(t+.4);
 const th=AC.createOscillator();th.type='sine';
 th.frequency.setValueAtTime(72,t);
 th.frequency.exponentialRampToValueAtTime(40,t+.14);
 const tg=AC.createGain();tg.gain.setValueAtTime(.5,t);
 tg.gain.exponentialRampToValueAtTime(.001,t+.16);
 th.connect(tg);tg.connect(out);
 th.start(t);th.stop(t+.2);
 out.gain.setValueAtTime(vol,t);
 out.gain.setValueAtTime(vol,t+.3);
 out.gain.exponentialRampToValueAtTime(.001,t+.38);
 ZM.steps++;
 return 1;
}
let lastMade=0;
setInterval(()=>{
 try{
  if(typeof hero==='undefined'||!hero||typeof P==='undefined'||!P
   ||P.dead>0||!document.body.classList.contains('playing')
   ||typeof mobs==='undefined'||typeof AC==='undefined'||!AC
   ||AC.state==='suspended'||!ZM.bus
   ||(typeof SETG!=='undefined'&&!SETG.sfx))return;
  const now=Date.now();
  const near=mobs.filter(m=>!m.dead&&m.t<=1)
   .map(m=>({m,d:Math.hypot(m.x-P.x,m.y-P.y)}))
   .filter(o=>o.d<950).sort((a,b)=>a.d-b.d);
  /* våt botten följer varje nytt stön (made-räknaren) */
  if(ZM.made>lastMade&&near.length){
   const n=Math.min(3,ZM.made-lastMade);
   for(let k=0;k<n&&k<near.length;k++){
    const o=near[k];
    wetLayer(o.m,o.d,Math.max(-.85,Math.min(.85,(o.m.x-P.x)/520)));
   }
  }
  lastMade=ZM.made;
  /* släpande steg från rörliga zombies inom 620 px */
  let played=0;
  for(const o of near.filter(o=>o.d<620).slice(0,10)){
   const m=o.m;
   const moved=m.slStepPos?Math.hypot(m.x-m.slStepPos.x,m.y-m.slStepPos.y):0;
   if(!m.slNextStep)m.slNextStep=now+Math.random()*900;
   if(now>=m.slNextStep&&moved>6&&played<4){
    if(stepSound(o.d,Math.max(-.85,Math.min(.85,(m.x-P.x)/520))))played++;
    m.slNextStep=now+700+Math.random()*450;
   }
   m.slStepPos={x:m.x,y:m.y};
  }
 }catch(e){}
},240);
window.SL68={steps:()=>ZM.steps,wet:()=>ZM.wet,
 voices:()=>ZM.voices,made:()=>ZM.made,near:()=>ZM.near};
})();

window.SL70={audio:()=>({baseHz:'38-58',lpHz:560,wet:window.SL68?SL68.wet():0,steps:window.SL68?SL68.steps():0,made:window.SL68?SL68.made():0})};

/* ===== v71 · JEEPDELAR FLYGER AV + REPARATION (Robin video:
   motorhuv/dörr sitter löst, flyger till slut av vid fortsatt
   skada/fart, ligger kvar på marken, bilen utan huv/dörr synligt.
   Skick 0% ska gå att reparera.) ===== */
(function(){
'use strict';
const flying=[];
function losePart(j,k){
 j.partOff=j.partOff||{};if(j.partOff[k])return false;
 j.partOff[k]=1;
 const ca=Math.cos(j.a),sa=Math.sin(j.a);
 const lx=k==='hood'?34:2,ly=k==='hood'?0:23;
 const sx=j.x+lx*ca-ly*sa,sy=j.y+lx*sa+ly*ca;
 const v=Math.max(160,(j._sp71||0)*.8);
 flying.push({k,x:sx,y:sy,vx:ca*v*.55+(Math.random()-.5)*90,
  vy:sa*v*.55-160-Math.random()*70,a:j.a,va:(Math.random()-.5)*9,
  t0:Date.now(),col:j.col,z:j.z||'lindbyn',j});
 try{slCarCrashSound(.45,false,true)}catch(e){}
 try{msg(k==='hood'?'💥 Motorhuven flög av! Den ligger kvar på marken.'
  :'💥 Dörren flög av! Den ligger kvar på marken.')}catch(e){}
 try{localStorage.setItem('sl_state_v4',JSON.stringify(SL2))}catch(e){}
 return true;
}
function checkParts(j,speed){
 const d=window.SLjeepDmg(j);j.partOff=j.partOff||{};
 if(!j.partOff.hood&&(d.hood>=86||(d.hood>55&&speed>295&&Math.random()<.02)))
  losePart(j,'hood');
 if(!j.partOff.door&&(d.door>=90||(d.door>65&&speed>295&&Math.random()<.02)))
  losePart(j,'door');
}
setInterval(()=>{
 try{
  if(typeof SL2==='undefined'||!SL2.jeeps)return;
  for(const j of SL2.jeeps){
   const odo=j.odo||0;
   j._sp71=j._odo71==null?0:Math.abs(odo-j._odo71)/.24;
   j._odo71=odo;
   checkParts(j,j._sp71);
  }
  /* flygande delar landar och ligger kvar på marken (sparas på jeepen) */
  for(let i=flying.length-1;i>=0;i--){const f=flying[i];
   const age=(Date.now()-f.t0)/1000;
   if(age>1.15){
    f.j.lostParts=f.j.lostParts||[];
    f.j.lostParts.push({k:f.k,x:f.x+f.vx*1.15,y:f.y+30,a:f.a+f.va*1.15,z:f.z,col:f.col});
    flying.splice(i,1);try{localStorage.setItem('sl_state_v4',JSON.stringify(SL2))}catch(e){}
   }
  }
 }catch(e){}
},240);
function drawPart(k,x,y,a,col,air){
 const ca=Math.cos(a),sa=Math.sin(a);
 const pt=(fwd,side,up)=>[x+ca*fwd-sa*side,y+(sa*fwd+ca*side)*.82-(up||0)];
 g.save();
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();
 g.ellipse(x,y+8,34,10,0,0,6.29);g.fill();
 const c=(typeof SLJEEP_COLS!=='undefined'?SLJEEP_COLS[col%SLJEEP_COLS.length][1]:'#5a6e3a');
 const poly=(pts,fill)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));
  g.closePath();g.fillStyle=fill;g.fill();
  g.strokeStyle='rgba(10,10,12,.65)';g.lineWidth=2;g.stroke()};
 if(k==='hood'){
  poly([pt(-26,-19,air),pt(26,-19,air),pt(20,19,air),pt(-20,19,air)],c);
  poly([pt(-18,-12,air+2),pt(18,-12,air+2),pt(14,12,air+2),pt(-14,12,air+2)],'rgba(0,0,0,.22)');
 }else{
  poly([pt(-17,-4,air),pt(17,-4,air),pt(17,4,air),pt(-17,4,air)],c);
  poly([pt(-13,-3,air+16),pt(13,-3,air+16),pt(13,3,air+16),pt(-13,3,air+16)],'rgba(150,190,215,.85)');
  g.strokeStyle='rgba(10,10,12,.7)';g.lineWidth=3;
  g.beginPath();const p1=pt(-13,0,air),p2=pt(-13,0,air+16);
  g.moveTo(p1[0],p1[1]);g.lineTo(p2[0],p2[1]);g.stroke();
 }
 g.restore();
}
try{const _ve71=v6Ents;v6Ents=function(ents,vis,tm){
 const r=_ve71.apply(this,arguments);
 try{if(Z&&typeof slOutdoor==='function'&&slOutdoor()){
  for(const j of SL2.jeeps)for(const lp of(j.lostParts||[]))
   if(lp.z===Z.z&&vis({x:lp.x,y:lp.y},120))
    ents.push({y:lp.y+4,d:(()=>{const q=lp;return()=>drawPart(q.k,q.x,q.y,q.a,q.col,0)})()});
  for(const f of flying){
   const age=(Date.now()-f.t0)/1000;
   const x=f.x+f.vx*age,y=f.y+f.vy*age+150*age*age;
   ents.push({y:y+30,d:(()=>{const q=f,xx=x,yy=y,aa=f.a+f.va*age;
     return()=>drawPart(q.k,xx,yy,aa,q.col,Math.max(0,40-age*30))})()});
  }
 }}catch(e){}
 return r}}catch(e){}
function repair(){
 try{
  const j=SL2.jeeps.reduce((b,x)=>Math.hypot(x.x-P.x,x.y-P.y)<Math.hypot(b.x-P.x,b.y-P.y)?x:b,SL2.jeeps[0]);
  if(Math.hypot(j.x-P.x,j.y-P.y)>420){msg('🚙 Transportern är för långt bort — parkera den vid verkstaden.');return false}
  if(j.hp>=100&&!(j.partOff&&(j.partOff.hood||j.partOff.door))){
   msg('🚙 Transportern är redan i fullt skick.');return false}
  if((SL2.mat||0)<2){msg('🚙 Reparation kräver 2 material. Leta i verkstad/industri/lager.');return false}
  SL2.mat-=2;const d=window.SLjeepDmg(j);
  for(const k in d)d[k]=Math.max(0,d[k]-35);
  j.partOff=j.partOff||{};
  if(d.hood<40)j.partOff.hood=0;
  if(d.door<40)j.partOff.door=0;
  if(!j.partOff.hood&&!j.partOff.door)j.lostParts=[];
  j.hp=Math.max(0,Math.round(100-(d.front+d.rear+d.left+d.right+d.glass+d.door+d.hood)/7));try{localStorage.setItem('sl_state_v4',JSON.stringify(SL2))}catch(e){}
  try{msg('🔧 Transporter reparerad! Skick '+Math.round(j.hp)+'%'
   +(j.partOff.hood?' · motorhuven saknas fortfarande':'')
   +(j.partOff.door?' · dörren saknas fortfarande':''))}catch(e){}
  return true;
 }catch(e){return false}
}
window.SL71={losePart,checkParts,repair,
 parts:()=>({flying:flying.length,
  ground:SL2.jeeps.flatMap(j=>j.lostParts||[]).length,
  off:SL2.jeeps.map(j=>j.partOff||{})})};
})();

/* ===== v71 · VÄGAR I MINIMAPEN (Robin skärmbild: vägen syns ej i
   minimap Norrhamn). Avenyer/vägar tydliga i alla zoner, hus/koloni/
   älv kvar (ritas av tidigare lager, vägarna läggs ovanpå marken
   men under spelarpricken). ===== */
try{const _mini71=mini;mini=function(){
 _mini71.apply(this,arguments);
 try{
  if(!Z||typeof mc==='undefined'||typeof P==='undefined'||!P)return;
  const s=208,span=40,k=s/span,tx=P.x/T,ty=P.y/T;
  const X=t=>(t-tx)*k+s/2,Y=t=>(t-ty)*k+s/2;
  mc.save();mc.beginPath();mc.rect(0,0,s,s);mc.clip();
  if(Z.z==='norrhamn'){
   mc.fillStyle='#2e3230';
   for(let a=76;a<660;a+=60){
    mc.fillRect(X(a-5),0,10*k,s);
    mc.fillRect(X(44),Y(a-5),616*k,10*k);
   }
   mc.strokeStyle='rgba(240,228,190,.85)';mc.lineWidth=1.4;
   mc.setLineDash([5,5]);
   for(let a=76;a<660;a+=60){
    mc.beginPath();mc.moveTo(X(a),0);mc.lineTo(X(a),s);mc.stroke();
    mc.beginPath();mc.moveTo(X(44),Y(a));mc.lineTo(s,Y(a));mc.stroke();
   }
   mc.setLineDash([]);
   /* v86: alven in i staden, smalnar av norrut mot hamnen */
   mc.strokeStyle='#2a5a72';mc.lineWidth=4.4*k;mc.lineCap='round';
   mc.beginPath();
   for(let y=185;y<660;y+=8){const px=X(window.SL86_RIVER_NH(y)+.5),py=Y(y);
    y===185?mc.moveTo(px,py):mc.lineTo(px,py)}
   mc.stroke();
   mc.fillStyle='#2e3230';mc.fillRect(X(325.5),Y(360),10*k,s);mc.fillRect(X(411.5),Y(352),10*k,29*k);
   mc.strokeStyle='rgba(240,228,190,.85)';mc.lineWidth=1.4;mc.setLineDash([5,5]);
   mc.beginPath();mc.moveTo(X(330.5),Y(360));mc.lineTo(X(330.5),s);mc.stroke();mc.setLineDash([]);
  }else if(Z.z==='vagen'){
   /* v86: alven + grusvagarna pa minimapen exakt dar de ar */
   mc.strokeStyle='#2a5a72';mc.lineWidth=5*k;mc.lineCap='round';
   mc.beginPath();
   for(let y=2;y<208;y+=4){const px=X(window.SL86_RIVER_VAGEN(y)+.5),py=Y(y);
    y===2?mc.moveTo(px,py):mc.lineTo(px,py)}
   mc.stroke();
   mc.strokeStyle='#a08a64';mc.lineWidth=2.6*k;mc.lineJoin='round';
   for(const path of window.SL86_BRANCHES){
    mc.beginPath();
    path.forEach(([px,py],i)=>i?mc.lineTo(X(px+.5),Y(py+.5)):mc.moveTo(X(px+.5),Y(py+.5)));
    mc.stroke()}
   const roadX=y=>105+Math.round(Math.sin(y/23)*9*Math.min(1,Math.min(y,210-y)/34)); /* v84: rak vid gränserna, mitt 105,5 */
   mc.strokeStyle='#33302a';mc.lineWidth=9*k;mc.lineCap='round';
   mc.beginPath();
   for(let y=2;y<208;y+=4){const px=X(roadX(y)+.5),py=Y(y);
    y===2?mc.moveTo(px,py):mc.lineTo(px,py)}
   mc.stroke();
   mc.strokeStyle='rgba(240,228,190,.8)';mc.lineWidth=1.3;
   mc.setLineDash([5,5]);mc.beginPath();
   for(let y=2;y<208;y+=4){const px=X(roadX(y)+.5),py=Y(y);
    y===2?mc.moveTo(px,py):mc.lineTo(px,py)}
   mc.stroke();mc.setLineDash([]);
  }else if(Z.z==='lindbyn'){
   mc.fillStyle='#4a4238';
   mc.fillRect(X(94),0,7*k,150*k);
   mc.fillRect(X(30),Y(102),166*k,7*k);
   mc.fillRect(X(156),Y(44),7*k,106*k);
   mc.fillRect(X(56),Y(140),7*k,38*k);
   mc.fillRect(X(30),Y(172),31*k,7*k);
  }
  /* spelarpricken ovanpå vägarna */
  mc.fillStyle='#fff';mc.strokeStyle='#1c4a7a';mc.lineWidth=2;
  mc.beginPath();mc.arc(s/2,s/2,4.4,0,6.29);mc.fill();mc.stroke();
  mc.restore();
 }catch(e){}
}}catch(e){}

/* ===== v72 · KOLONIN ABSOLUT ZOMBIE-FRI (Robin: varken i zonen
   eller husen; såg zombies i kolonihusen). Ingen spawn inne
   (husspawn-spärr ovan + camps rensas), inga vandrar in genom
   porten (barriär vid mur/port), befintliga inne tas bort. ===== */
(function(){
'use strict';
const inCol=(x,y)=>{const tx=x/T,ty=y/T;
 return tx>386&&tx<447&&ty>292&&ty<360};
let purged=0;
setInterval(()=>{
 try{
  if(typeof Z==='undefined'||!Z||Z.z!=='norrhamn'
   ||typeof mobs==='undefined')return;
  if(Z.camps)Z.camps=Z.camps.filter(c=>!inCol(c.x,c.y));
  for(const m of mobs){
   if(!m||m.dead||m.t>1)continue;
   if(window.SL73Breach)continue; /* v73: lång förfallskedja, mur nere+vakter borta */
   if(m.slTurned)continue; /* v87: förvandlad spelarkropp hotar kolonin */
   if(inCol(m.x,m.y)){m.dead=1;m.gone=1;m.hp=0;purged++;continue}
   /* barriär: zombie nära mur/port knuffas utåt, tappar aggro mot
      spelare inne i kolonin — vandrar aldrig in genom öppen port */
   const tx=m.x/T,ty=m.y/T;
   const nearWall=tx>382&&tx<451&&ty>288&&ty<364;
   if(nearWall){
    const cx=416.5*T,cy=326.5*T;
    const dx=m.x-cx,dy=m.y-cy,d=Math.hypot(dx,dy)||1;
    m.hx=m.x+dx/d*320;m.hy=m.y+dy/d*320;
    if(typeof P!=='undefined'&&P&&inCol(P.x,P.y))m.aggro=0;
    /* portgapet söderut: håll dem söder om porten */
    if(tx>410&&tx<423&&ty>348&&ty<362){m.y=362.5*T;m.hy=m.y+300}
   }
  }
  mobs=mobs.filter(m=>!m.gone);
 }catch(e){}
},300);
window.SL72={purged:()=>purged,
 inside:()=>typeof mobs==='undefined'?-1:
  mobs.filter(m=>m&&!m.dead&&m.t<=1&&inCol(m.x,m.y)).length,
 inCol};

/* ===== v73 · KOLONIRANSIONER + UTVECKLING + LAGHUS/HYRA +
   ODLINGAR/DJUR (Robin val 1 + tillägg)
   Lager mat/vatten/bensin/ammo räknas per person: kolonister
   (8 + fler vid utveckling − lämnade) + styrande lagets
   medlemmar + gästande lag med laghus. Daglig förbrukning per
   speldygn (2 h). Överskott (>=3 dygn kvar på allt) 3 dygn =
   nivå upp (fler kolonister, starkare mur/vakter, större
   förråd, fler laghus, nya byggen låses upp). Underskott 2 dygn
   = nivå ner, kolonist lämnar, sjuka, vakter utan ammo,
   generator slocknar utan bensin.
   Laghus: andra lag hyr eget hus + förråd; styrande laget
   sätter dagshyra i ransoner till kolonilagret, höjning gäller
   först nästa dygn, obetalt = varningsdygn sedan vräkning.
   Odlingar/djur låses upp av nivån men KOSTAR att bygga
   (material ur koloniförrådet + ransoner ur lagret, val vid
   anslagstavlan) och material att underhålla varje dygn —
   obetalt underhåll = förfall synligt, produktionen stannar.
   Potatisfält ger mat, regntunnor vatten (dubbelt i regn),
   kycklingar ägg, kor mjölk; djur äter mat/vatten.
   Delat via event/sl38_colony (befintliga regler, Spark).
   Klientstyrt som resten. Mitten ren: panel + liten rad. */
(function(){
const RES=[['food','🍗 Mat','food',1],['water','🧴 Vatten','water',1],
 ['fuel','⛽ Bensin','fuelCan',5],['ammo','🔸 Ammo','ammo',1]];
const DAYMS=2*60*60*1000;
const dayNow=()=>Math.floor(Date.now()/DAYMS);
const BUILD={
 potato:{nm:'🥔 Potatisfält',lvl:2,max:3,cost:{mat:6,food:2},maint:1,
  yield:{food:3},feed:{},desc:'+3 mat/dygn per fält'},
 rain:{nm:'🌧️ Regntunnor',lvl:2,max:3,cost:{mat:4},maint:1,
  yield:{water:3},feed:{},desc:'+3 vatten/dygn (dubbelt i regn)'},
 chicken:{nm:'🐔 Kycklingar',lvl:3,max:2,cost:{mat:8,food:4,water:2},
  maint:1,yield:{food:3},feed:{food:1,water:1},
  desc:'ägg +3 mat/dygn, äter 1 mat + 1 vatten'},
 cow:{nm:'🐄 Kor',lvl:4,max:2,cost:{mat:12,food:6,water:4},
  maint:2,yield:{food:4},feed:{food:2,water:2},
  desc:'mjölk +4 mat/dygn, äter 2 mat + 2 vatten'}};
function def(){return{level:1,stock:{food:32,water:32,fuel:10,ammo:16},
 lastDay:dayNow(),surplus:0,deficit:0,sick:0,left:0,genOn:1,guardAmmo:1,
 rulerMembers:1,rent:{food:1,water:1,fuel:0,ammo:0},rentNext:null,
 houses:{},invited:{},neglect:0,wall:100,guardsGone:0,built:{potato:0,rain:0,chicken:0,cow:0},
 decay:{potato:0,rain:0,chicken:0,cow:0}}}
const col=()=>window.SL38.get();
function get(){const c=col();
 if(!c.r73||typeof c.r73!=='object')c.r73=def();
 const r=c.r73,d=def();
 /* v74: ersätt aldrig objekten — hållna referenser (panel,
    Math.min(cap(),r.stock[k])=…) skrev då i gamla kopian och
    insättning/hyra/skörd försvann tyst */
 for(const f of['stock','rent','built','decay']){
  r[f]=r[f]&&typeof r[f]==='object'?r[f]:{};
  for(const k in d[f])if(r[f][k]==null)r[f][k]=d[f][k]}
 r.houses=r.houses||{};r.invited=r.invited||{};
 r.level=Math.max(1,Math.min(5,r.level|0||1));
 if(r.lastDay==null)r.lastDay=dayNow();
 return r}
let cache73=null,cacheMat73=null;
const push=n=>{try{const r=get();r.rev73=(r.rev73||0)+1;
 cache73=JSON.parse(JSON.stringify(r));
 cacheMat73=col().store?col().store.mat:undefined;
 window.SL38.push(n)}catch(e){}};
setInterval(()=>{try{if(!cache73)return;const c=col();
 if(!c.r73||(c.r73.rev73||0)<(cache73.rev73||0)){
  c.r73=JSON.parse(JSON.stringify(cache73));
  if(cacheMat73!==undefined&&c.store)c.store.mat=cacheMat73}
 else{cache73=JSON.parse(JSON.stringify(c.r73));
  cacheMat73=c.store?c.store.mat:undefined}
}catch(e){}},400);
const me=()=>window.SL40.state().me;
const ruling=()=>!!window.SL40.ruling();
const myMembers=()=>{try{return Math.max(1,
 window.SL25.state().members.length)}catch(e){return 1}};
const colonists=()=>{const r=get();
 return Math.max(2,8+(r.level-1)*2-(r.left|0))};
function persons(){const c=col(),r=get();let p=colonists();
 if(c.ruler)p+=Math.max(1,r.rulerMembers|0||1);
 for(const code in r.houses)p+=Math.max(1,r.houses[code].members|0||1);
 return p}
function feedNeed(){const r=get(),f={food:0,water:0};
 for(const k in BUILD)for(const rk in BUILD[k].feed)
  f[rk]+=BUILD[k].feed[rk]*(r.built[k]|0);
 return f}
function need(){const p=persons(),f=feedNeed();
 return{food:p+f.food,water:p+f.water,
  fuel:Math.max(1,Math.round(p/4)),
  ammo:Math.max(1,Math.round(p/3))}}
function daysLeft(){const r=get(),n=need(),o={};
 for(const[k]of RES)o[k]=Math.floor((r.stock[k]|0)/Math.max(1,n[k]));
 return o}
const cap=()=>40+get().level*40;
const slots=()=>1+get().level;
const houseIdx=slot=>(HOUSES.length-12)+[0,1,2,7,8,9][slot%6];
const myHouse=()=>get().houses[me().code]||null;
function rentText(rent){const parts=[];
 for(const[k,nm]of RES)if(rent[k]>0)parts.push(rent[k]+' '+nm);
 return parts.length?parts.join(' + '):'gratis'}
function rentDue(h){const r=get(),m=Math.max(1,h.members|0||1);
 /* per medlem (egen förbrukning) + trygghetsavgift per lag */
 return{food:(r.rent.food|0)*m+1,water:(r.rent.water|0)*m,
  fuel:(r.rent.fuel|0)*m,ammo:(r.rent.ammo|0)*m+1}}
function payRent(code){const r=get(),h=r.houses[code];
 if(!h)return false;const day=dayNow();
 if(h.paidDay>=day)return true;
 const due=rentDue(h);
 for(const[k]of RES)if((h.store[k]|0)<due[k])return false;
 for(const[k]of RES){h.store[k]-=due[k];
  r.stock[k]=Math.min(cap(),(r.stock[k]|0)+due[k])}
 h.paidDay=day;h.warnDay=0;return true}
function production(){const r=get(),out={food:0,water:0};
 const raining=(()=>{try{return window.SL31.weather()==='regn'}
  catch(e){return false}})();
 for(const k in BUILD){const n=r.built[k]|0;if(!n)continue;
  const dec=r.decay[k]|0;if(dec>=2)continue;
  const mul=dec===1?.5:1;
  for(const rk in BUILD[k].yield){
   let y=BUILD[k].yield[rk]*n*mul;
   if(k==='rain'&&raining)y*=2;
   out[rk]+=y}}
 out.food=Math.floor(out.food);out.water=Math.floor(out.water);
 return out}
function processDay(day){const c=col(),r=get(),notes=[];
 for(const code in r.invited){const iv=r.invited[code];
  if(iv.day!==day){iv.day=day;iv.paid={food:0,water:0,fuel:0,ammo:0}}}
 if(r.rentNext){r.rent=r.rentNext;r.rentNext=null;
  notes.push('Hyran ändrades till '+rentText(r.rent)+'/medlem/dygn + trygghetsavgift')}
 for(const code of Object.keys(r.houses)){const h=r.houses[code];
  if(h.paidDay>=day)continue;
  /* betaldag räknas mot processat dygn, inte klockan */
  const save=h.paidDay;h.paidDay=Math.min(h.paidDay,day-1);
  const due=rentDue(h);
  const ok=(()=>{for(const[k]of RES)
    if((h.store[k]|0)<due[k])return false;
   for(const[k]of RES){h.store[k]-=due[k];
    r.stock[k]=Math.min(cap(),(r.stock[k]|0)+due[k])}
   h.paidDay=day;h.warnDay=0;return true})();
  if(ok)notes.push(h.name+' betalade hyran');
  else if(h.warnDay&&day>h.warnDay){
   for(const[k]of RES)r.stock[k]=Math.min(cap(),
    (r.stock[k]|0)+(h.store[k]|0));
   delete r.houses[code];
   notes.push(h.name+' förlorade laghuset (obetald hyra)')}
  else{h.warnDay=day;h.paidDay=save;
   notes.push('⚠️ '+h.name+': hyran obetald — varningsdygn!')}}
 let unpaidMaint=false;
 /* underhåll: material ur koloniförrådet, annars förfall */
 c.store=c.store||{};
 for(const k in BUILD){const n=r.built[k]|0;if(!n)continue;
  const cost=BUILD[k].maint; /* platt per typ, inte per enhet */
  if((c.store.mat|0)>=cost){c.store.mat-=cost;
   if(r.decay[k]>0){r.decay[k]--;
    notes.push(BUILD[k].nm+' reparerades (underhåll betalt)')}}
  else{unpaidMaint=true;r.decay[k]=Math.min(3,(r.decay[k]|0)+1);
   notes.push('⚠️ '+BUILD[k].nm+' förfaller — materialunderhåll '
    +'obetalt ('+cost+' material/dygn), produktion '
    +(r.decay[k]>=2?'stoppad':'halverad'))}}
 /* skörd till lagret */
 const prod=production();
 for(const k in prod)if(prod[k]>0)
  r.stock[k]=Math.min(cap(),(r.stock[k]|0)+prod[k]);
 if(prod.food||prod.water)notes.push('Skörd: +'+prod.food
  +' mat, +'+prod.water+' vatten till lagret');
 /* förbrukning per person + djurfoder */
 const nd=need();let short=[];
 for(const[k]of RES){
  if((r.stock[k]|0)>=nd[k])r.stock[k]-=nd[k];
  else{short.push(k);r.stock[k]=0}}
 r.genOn=short.includes('fuel')?0:1;
 r.guardAmmo=short.includes('ammo')?0:1;
 const days=daysLeft();
 const surplusAll=RES.every(([k])=>days[k]>=2);
 if(short.length){r.deficit=(r.deficit|0)+1;r.surplus=0;
  r.sick=Math.min(colonists(),(r.sick|0)+1);
  notes.push('Underskott ('+short.join(', ')+') — '
   +r.sick+' kolonister sjuka');
  if(r.deficit>=2){r.deficit=0;
   if(r.level>1){r.level--;
    notes.push('📉 Koloni sjunker till nivå '+r.level)}
   r.left=(r.left|0)+1;r.sick=Math.max(0,r.sick-1);
   notes.push('En kolonist lämnade koloniområdet ('
    +colonists()+' kvar)')}} 
 else if(surplusAll){r.surplus=(r.surplus|0)+1;r.deficit=0;
  r.sick=Math.max(0,(r.sick|0)-1);
  if(r.surplus>=3&&r.level<5){r.level++;r.surplus=0;
   notes.push('📈 Koloni utvecklas till nivå '+r.level
    +'! Fler kolonister, starkare mur/vakter, större förråd, '
    +'fler laghus, nya byggen upplåsta vid anslagstavlan')}}
 else{r.surplus=0;r.deficit=0;r.sick=Math.max(0,(r.sick|0)-1)}
 /* lång förfallskedja: bara vid lång inaktivitet/underskott,
    aldrig vid aktivt spel — varningar långt innan */
 if(short.length||unpaidMaint){r.neglect=(r.neglect|0)+1;
  if(r.neglect===2)notes.push('⚠️ Koloni försummas: muren '
   +'behöver underhåll, vakterna tröttnar');
  if(r.neglect>=3){r.wall=Math.max(0,(r.wall==null?100:r.wall)-15);
   notes.push('🧱 Muren förfaller ('+r.wall+'% kvar)')}
  if(r.neglect===5)notes.push('⚠️ Vakterna är på väg att '
   +'lämna porten om inget görs');
  if(r.neglect>=8&&r.wall<=0&&!r.guardsGone){r.guardsGone=1;
   notes.push('🚨 Vakterna är borta och muren nere — zombies '
    +'kan ta sig in i koloniområdet!')}}
 else{if(r.neglect>0)notes.push('Koloni sköts igen — förfallet '
   +'stannar, muren lagas');
  r.neglect=0;r.guardsGone=0;
  r.wall=Math.min(100,(r.wall==null?100:r.wall)+15)}
 window.SL73Breach=!!r.guardsGone;
 r.lastDay=day;return notes}
function tick(){try{const r=get(),day=dayNow();
 if(day<=r.lastDay)return;
 let notes=[],guard=0;
 while(r.lastDay<day&&guard++<14)
  notes=notes.concat(processDay(r.lastDay+1));
 push('Kolonidygn: '+notes.join(' · ').slice(0,180));
 if(notes.length&&window.SL38.inColony())
  msg('🏰 '+notes[notes.length-1]);
 refreshPanel();
}catch(e){}}
setInterval(tick,5000);
setInterval(()=>{try{
 if(ruling()){const n=myMembers(),r=get();
  if(r.rulerMembers!==n){r.rulerMembers=n;push()}}
 const h=myHouse();
 if(h&&h.members!==myMembers()){h.members=myMembers();push()}
}catch(e){}},8000);
/* uppdrag klart -> ransoner (poll på quest/inflytande) */
let lastQuest=undefined,lastInf=0;
setInterval(()=>{try{
 const q=SL2.quest39?SL2.quest39.id:null,inf=SL2.infPts|0;
 if(lastQuest&&!q&&inf>lastInf){const r=get();
  const add={food:3,water:3,fuel:1,ammo:4};
  for(const k in add)r.stock[k]=Math.min(cap(),(r.stock[k]|0)+add[k]);
  push('Uppdrag gav ransoner till kolonin');
  msg('🏰 Kolonilagret fick ransoner: +3 mat, +3 vatten, '
   +'+1 bensin, +4 ammo.')}
 lastQuest=q;lastInf=inf;
}catch(e){}},1500);
/* bygg */
function canBuild(k){const c=col(),r=get(),b=BUILD[k];
 if(r.level<b.lvl)return 'låst till nivå '+b.lvl;
 if((r.built[k]|0)>=b.max)return 'max antal byggt';
 for(const rk in b.cost){
  const have=rk==='mat'?(c.store.mat|0):(r.stock[rk]|0);
  if(have<b.cost[rk])return 'saknas '+rk+' ('+have+'/'+b.cost[rk]+')'}
 return null}
function build(k){const err=canBuild(k);
 if(err){msg('🏗️ Kan inte bygga: '+err);return false}
 const c=col(),r=get(),b=BUILD[k];
 for(const rk in b.cost){
  if(rk==='mat')c.store.mat-=b.cost[rk];
  else r.stock[rk]-=b.cost[rk]}
 r.built[k]=(r.built[k]|0)+1;r.decay[k]=0;
 push(me().name+' byggde '+b.nm+' i koloniområdet');
 msg('🏗️ '+b.nm+' byggt! '+b.desc
  +'. Underhåll '+b.maint+' material/dygn.');
 refreshPanel();return true}
function costText(b){return Object.keys(b.cost).map(rk=>
 b.cost[rk]+' '+(rk==='mat'?'🧱 material':
  (RES.find(x=>x[0]===rk)||[])[1]||rk)).join(' + ')}
/* ritning: extra kolonister, laghus-skyltar, odlingar/djur */
const EXTRA=['Elin','Viktor','Mira','Jonas','Sofia','Erik','Lena','Omar'];
function drawFarm(ents,vis,tm){
 const r=get(),now=Date.now();
 const add=(x,y,d)=>{if(vis({x,y},950))ents.push({y:y+6,d})};
 const label=(x,y,t,col)=>{g.font='800 12px system-ui';
  g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';
  g.strokeText(t,x,y);g.fillStyle=col||'#ffe9a8';g.fillText(t,x,y)};
 /* potatisfält väster */
 for(let i=0;i<3;i++){const fx=(391+i*3.2)*T,fy=324*T;
  const built=i<(r.built.potato|0),dec=r.decay.potato|0;
  add(fx,fy+2*T,()=>{g.save();
   g.fillStyle=built?'#4a3626':'rgba(74,54,38,.35)';
   g.fillRect(fx,fy,3*T,4*T);
   g.strokeStyle='rgba(20,11,6,.6)';g.strokeRect(fx,fy,3*T,4*T);
   if(built)for(let row=0;row<4;row++)for(let s=0;s<5;s++){
    const px=fx+12+s*26,py=fy+16+row*44;
    g.strokeStyle=dec>=2?'#6d5a3a':dec===1?'#7a8a4a':'#4a7a34';
    g.lineWidth=3;g.beginPath();
    g.moveTo(px,py);g.lineTo(px-6,py-12);g.moveTo(px,py);
    g.lineTo(px+6,py-13);g.moveTo(px,py);g.lineTo(px,py-15);
    g.stroke();
    if(dec<2){g.fillStyle='#c9a86a';g.beginPath();
     g.ellipse(px+8,py+3,5,4,0,0,7);g.fill()}}
   if(i===0)label(fx+1.5*T,fy-8,built
    ?'🥔 Potatisfält'+(dec?' ⚠️ förfaller':'')
    :(r.level>=2?'🥔 Bygg potatisfält (anslagstavlan)'
      :'🥔 Potatisfält · nivå 2'),dec?'#ffb0a0':'#ffe9a8');
   g.restore()})}
 /* regntunnor vid matboden */
 for(let i=0;i<3;i++){const fx=(402+i*1.6)*T,fy=321*T;
  const built=i<(r.built.rain|0),dec=r.decay.rain|0;
  if(!built&&i>0)continue;
  add(fx,fy,()=>{g.save();
   if(built){g.fillStyle=dec>=2?'#5a4a3a':'#6d5234';
    g.fillRect(fx-16,fy-34,32,38);
    g.strokeStyle='#140b06';g.lineWidth=2;
    g.strokeRect(fx-16,fy-34,32,38);
    g.fillStyle=dec>=2?'#3a3a3a':'#3a6a8a';
    g.fillRect(fx-16,fy-34,32,7);
    if(dec>=1){g.strokeStyle='#2a1c10';g.beginPath();
     g.moveTo(fx-10,fy-30);g.lineTo(fx+4,fy-8);
     g.lineTo(fx-4,fy+2);g.stroke()}}
   if(i===0)label(fx+1.6*T,fy-44,built
    ?'🌧️ Regntunnor'+(dec?' ⚠️ förfaller':'')
    :(r.level>=2?'🌧️ Bygg regntunnor (anslagstavlan)'
      :'🌧️ Regntunnor · nivå 2'),dec?'#ffb0a0':'#ffe9a8');
   g.restore()})}
 /* djurhage öster: kycklingar + kor */
 const penX=426*T,penY=320*T;
 add(penX+6*T,penY+8*T,()=>{g.save();
  g.strokeStyle='#8a6a44';g.lineWidth=4;
  g.strokeRect(penX,penY,13*T,8*T);
  g.lineWidth=2;for(let i=0;i<=13;i++){g.beginPath();
   g.moveTo(penX+i*T,penY-8);g.lineTo(penX+i*T,penY+8);
   g.moveTo(penX+i*T,penY+8*T-8);g.lineTo(penX+i*T,penY+8*T+8);
   g.stroke()}
  const decC=r.decay.chicken|0,decCow=r.decay.cow|0;
  if(r.built.chicken>0)for(let i=0;i<4*r.built.chicken;i++){
   const a=now/2600+i*1.7;
   const x=penX+(2+(i%4)*1.4+Math.sin(a)*.5)*T;
   const y=penY+(2+Math.floor(i/4)*2+Math.cos(a*1.3)*.4)*T;
   const bob=Math.abs(Math.sin(now/180+i))*3;
   g.fillStyle=decC>=2?'#9a8a7a':'#f2ead8';
   g.beginPath();g.ellipse(x,y-bob,11,8,0,0,7);g.fill();
   g.beginPath();g.arc(x+10,y-8-bob,5,0,7);g.fill();
   g.fillStyle='#c93a2e';g.beginPath();
   g.arc(x+10,y-13-bob,3,0,7);g.fill();
   g.fillStyle='#e8a33a';g.beginPath();
   g.moveTo(x+14,y-8-bob);g.lineTo(x+20,y-6-bob);
   g.lineTo(x+14,y-4-bob);g.fill()}
  if(r.built.cow>0)for(let i=0;i<2*r.built.cow;i++){
   const a=now/5200+i*2.6;
   const x=penX+(8.5+(i%2)*3+Math.sin(a)*.7)*T;
   const y=penY+(2.5+Math.floor(i/2)*3.4+Math.cos(a)*.5)*T;
   g.fillStyle=decCow>=2?'#8a7a6a':'#e8e2d4';
   g.beginPath();g.ellipse(x,y,30,17,0,0,7);g.fill();
   g.strokeStyle='#140b06';g.lineWidth=2;g.stroke();
   g.fillStyle='#5a4632';
   g.beginPath();g.ellipse(x-12,y-5,10,7,.5,0,7);g.fill();
   g.beginPath();g.ellipse(x+10,y+5,8,6,-.4,0,7);g.fill();
   g.fillStyle='#e8e2d4';g.beginPath();
   g.ellipse(x+34,y-8,11,9,0,0,7);g.fill();g.stroke();
   g.fillStyle='#d8a8a8';g.beginPath();
   g.ellipse(x+40,y-3,7,5,0,0,7);g.fill();
   g.strokeStyle='#3a2c1c';g.lineWidth=4;
   for(const[lx,ly]of[[-20,12],[18,12],[-14,16],[24,16]]){
    g.beginPath();g.moveTo(x+lx,y+ly-6);
    g.lineTo(x+lx,y+ly+10);g.stroke()}}
  label(penX+6.5*T,penY-16,
   (r.built.chicken||r.built.cow)
    ?('🐔🐄 Djurhage'
      +((decC||decCow)?' ⚠️ förfaller':''))
    :(r.level>=3?'🐔 Bygg kycklingar (anslagstavlan)'
      :'🐔 Kycklingar nivå 3 · 🐄 Kor nivå 4'),
   (decC||decCow)?'#ffb0a0':'#ffe9a8');
  g.restore()});
}
try{const _ve73=v6Ents;v6Ents=function(ents,vis,tm){
 const out=_ve73.apply(this,arguments);
 try{if(typeof Z!=='undefined'&&Z&&Z.z==='norrhamn'){
  const r=get(),now=Date.now();
  drawFarm(ents,vis,tm);
  const extra=Math.max(0,colonists()-8);
  for(let i=0;i<extra;i++){
   const a=now/9000+i*2.4;
   const x=(416.5+Math.cos(a)*10)*T,y=(334+Math.sin(a)*6)*T;
   if(!vis({x,y},700))continue;
   const nm=EXTRA[i%EXTRA.length];
   ents.push({y:y+4,d:()=>{try{
     const lk=Object.assign({},typeof LKF!=='undefined'?LKF:{},
      {slInf:0,slCar:0,slBlood:0,slWep:null,slSneak:0});
     drawHero(x,y,'survivor',0,lk,a+Math.PI/2,1,0,0,0,0,tm,null);
     g.font='700 11px system-ui';g.textAlign='center';
     g.lineWidth=3;g.strokeStyle='#000';
     g.strokeText(nm+' · kolonist',x,y-64);
     g.fillStyle='#ffe9c4';g.fillText(nm+' · kolonist',x,y-64);
    }catch(e){}}})}
  for(const code in r.houses){const h=r.houses[code];
   const H=HOUSES[h.houseIdx];if(!H)continue;
   const x=(H[0]+H[2]/2)*T,y=H[1]*T-44;
   if(!vis({x,y},900))continue;
   ents.push({y:y+999,d:()=>{g.font='800 12px system-ui';
    g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';
    const t='🏠 '+h.name+(h.warnDay?' ⚠️ hyra!':'');
    g.strokeText(t,x,y);g.fillStyle=h.warnDay?'#ffb0a0':'#ffe9a8';
    g.fillText(t,x,y)}})}
 }}catch(e){}
 return out}}catch(e){}
const plunderNow=()=>{const d=new Date(),m=d.getHours()*60+d.getMinutes();
 return m>=20*60&&m<22*60+30};
const canOpenStore=()=>!col().ruler||ruling()||plunderNow();
const myInvite=()=>get().invited[me().code]||null;
function quotaLeft(iv,k){return Math.max(0,(iv.quota[k]|0)-((iv.paid||{})[k]|0))}
/* panel */
/* v74 flikar (Robin): saldo-förbrukning-nivåer-laghus-kvot-byggen,
   L1/R1 + Q/E + 1-6 + touch, ingen scrollvägg */
const TABS74=[['saldo','📦 Saldo'],['forbrukning','🍗 Förbrukning'],
 ['nivaer','📈 Nivåer'],['laghus','🏠 Laghus/hyra'],
 ['kvot','🤝 Kvot'],['byggen','🏗️ Byggen']];
let tab74='saldo';
function showTab74(k){tab74=k;
 document.querySelectorAll('#sl73Panel .sl74Tab').forEach(b=>{
  const on=b.dataset.tab===k;
  b.style.background=on?'linear-gradient(#e8b34a,#b97f22)'
   :'rgba(255,240,210,.07)';
  b.style.color=on?'#241505':'#ffe9c4'});
 document.querySelectorAll('#sl73Panel .sl74Sec').forEach(d=>{
  d.style.display=d.dataset.sec===k?'block':'none'});
 const box=document.querySelector('#sl38Box');
 if(box)box.scrollTop=0;
 return k}
function moveTab74(d){const i=TABS74.findIndex(t=>t[0]===tab74);
 try{snd('coin')}catch(e){}
 return showTab74(TABS74[(i+d+TABS74.length)%TABS74.length][0])}
addEventListener('keydown',e=>{try{
 if(!document.querySelector('#sl73Panel'))return;
 const t=e.target;
 if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))return;
 const k=e.key.toLowerCase();
 if(k==='q'){e.preventDefault();e.stopPropagation();moveTab74(-1)}
 else if(k==='e'){e.preventDefault();e.stopPropagation();moveTab74(1)}
 else if(k>='1'&&k<='6'){e.preventDefault();e.stopPropagation();
  showTab74(TABS74[+k-1][0])}
}catch(err){}},true);
let padPrev74=[];
setInterval(()=>{try{
 if(!document.querySelector('#sl73Panel')){padPrev74=[];return}
 let gp=null;
 try{gp=typeof padPick==='function'?padPick():null}catch(e){}
 if(!gp){const L=navigator.getGamepads?navigator.getGamepads():[];
  for(const q of L)if(q&&q.connected){gp=q;break}}
 if(gp&&gp.buttons){const b=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed);
  if(b(3)&&!padPrev74[3])moveTab74(-1); /* L1 intern slot 3 */
  if(b(4)&&!padPrev74[4])moveTab74(1);  /* R1 intern slot 4 */
  padPrev74=Array.prototype.map.call(gp.buttons,x=>!!(x&&x.pressed))}
}catch(e){}},120);
function refreshPanel(){const el=document.querySelector('#sl73Panel');
 if(!el)return;
 const prior=el.querySelector('#sl73Prior'),body=el.parentElement;
 if(prior&&body)body.append(prior); /* förråd/tavla-innehåll kvar */
 el.remove()}
function panel(body){
 let c=col(),r=get();const nd=need(),days=daysLeft();
 const wrap=document.createElement('div');wrap.id='sl73Panel';
 if(!document.querySelector('#sl74Css')){
  const st=document.createElement('style');st.id='sl74Css';
  st.textContent='#sl74Tabs{position:sticky;top:-12px;z-index:2;'
   +'display:flex;gap:5px;flex-wrap:wrap;padding:10px 0 8px;'
   +'background:rgba(14,17,14,.98)}'
   +'.sl74Tab{flex:1 1 30%;min-height:42px;padding:4px 6px;'
   +'border-radius:10px;border:1px solid rgba(255,210,120,.4);'
   +'font:800 13px system-ui;cursor:pointer;white-space:nowrap}'
   +'.sl74Bar{height:8px;border-radius:5px;margin:2px 2px 8px;'
   +'background:rgba(255,240,210,.12);overflow:hidden}'
   +'.sl74Bar i{display:block;height:100%;border-radius:5px}'
   +'.sl74Foot{font:600 11.5px system-ui;opacity:.75;'
   +'text-align:center;padding:8px 0 2px}';
  document.head.append(st)}
 const tabs=document.createElement('div');tabs.id='sl74Tabs';
 for(const[k,label]of TABS74){const b=document.createElement('button');
  b.type='button';b.className='sl74Tab';b.dataset.tab=k;
  b.textContent=label;b.onclick=()=>showTab74(k);tabs.append(b)}
 wrap.append(tabs);
 const secs={};let cur='saldo';
 for(const[k]of TABS74){const d=document.createElement('div');
  d.className='sl74Sec';d.dataset.sec=k;secs[k]=d;wrap.append(d)}
 const foot=document.createElement('div');foot.className='sl74Foot';
 foot.textContent='Flikar: tryck · L1/R1 kontroll · Q/E tangentbord';
 wrap.append(foot);
 const info=t=>{const d=document.createElement('div');
  d.className='sl38Info';d.textContent=t;secs[cur].append(d);return d};
 const btn=(label,fn,dis)=>{const b=document.createElement('button');
  b.className='sl38Row';b.type='button';b.textContent=label;
  if(dis)b.disabled=true;
  b.onclick=()=>{try{c=col();r=get(); /* färsk data, snapshot kan ha bytt objekt */
   if(typeof my!=='undefined')my=myHouse();
   if(typeof inv!=='undefined')inv=myInvite();
   fn()}catch(e){}};
  secs[cur].append(b);return b};
 info('🏰 Koloni nivå '+r.level+'/5 · '+colonists()+' kolonister'
  +(r.sick?' ('+r.sick+' sjuka)':'')+' · '+persons()
  +' personer totalt'+(c.ruler?' (kolonister + '+c.ruler.name
  +' + laghus)':'')+'. Mur/vakter styrka '+(r.level*20)+'%'
  +(r.guardAmmo?'':' · ⚠️ vakterna utan ammo!')
  +(r.genOn?'':' · ⚠️ generatorn slocknad (bensin slut)'));
 for(const[k,nm]of RES){
  info(nm+': lager '+(r.stock[k]|0)+' · behov '+nd[k]
   +'/dygn · räcker '+days[k]+' dygn'+(days[k]<2?' ⚠️':''));
  const bar=document.createElement('div');bar.className='sl74Bar';
  const fill=document.createElement('i');
  fill.style.width=Math.min(100,days[k]/7*100)+'%';
  fill.style.background=days[k]<2?'#d84a3a'
   :days[k]<4?'#e8a33a':'#7ab84a';
  bar.append(fill);secs.saldo.append(bar)}
 cur='forbrukning';
 const feed=feedNeed();
 info('👥 Personer: '+persons()+' = '+colonists()+' kolonister'
  +(c.ruler?' + '+Math.max(1,r.rulerMembers|0||1)+' styrande lag ('
   +c.ruler.name+')':'')
  +' + '+Object.values(r.houses).reduce((a,h)=>
   a+Math.max(1,h.members|0||1),0)+' i laghus. '
  +'Besökare utan laghus räknas inte.');
 info('Behov per speldygn (2 h): '+RES.map(([k,nm])=>
  nm+' '+nd[k]).join(' · ')+'. 1 mat + 1 vatten per person, '
  +'bensin ~1 per 4 personer (generator), ammo ~1 per 3 '
  +'(vakter)'
  +((feed.food||feed.water)?', djurfoder +'+feed.food+' mat +'
   +feed.water+' vatten':'')+'.');
 info('Överskott: '+(r.surplus|0)+'/3 dygn mot nivå upp · '
  +'underskott: '+(r.deficit|0)+'/2 dygn mot nivå ner'
  +(r.neglect?' · ⚠️ försummelse '+(r.neglect|0)
   +' dygn, mur '+(r.wall==null?100:r.wall)+'%':'')
  +'. Aktiv skötsel nollställer förfallet.');
 const prod=production();
 info('Skörd/dygn just nu: +'+prod.food+' mat, +'+prod.water
  +' vatten. Överskott (2+ dygn kvar på allt) 3 dygn = nivå '
  +'upp. Underskott 2 dygn = nivå ner + kolonist lämnar. '
  +'Lagertak '+cap()+'/resurs. Material i förrådet: '
  +(c.store.mat|0)+' (underhåll betalas därifrån).');
 cur='saldo';
 const openStore=canOpenStore();let inv=myInvite();
 if(col().ruler&&!ruling()&&!plunderNow())
  info('🔒 Koloniförrådet och ransonlagret öppnas bara av '
   +'styrande laget ('+col().ruler.name+'). Du ser saldot men '
   +'kan inte ta ut. Plundring 20:00–22:30 som basen.');
 if(inv)info('🤝 Du är inbjuden bidragare: du ser saldo på allt '
  +'och kan fylla på din kvot, aldrig ta ut. Kvot kvar idag: '
  +RES.map(([k,nm])=>nm+' '+quotaLeft(inv,k)+'/'+(inv.quota[k]|0)).join(' · '));
 for(const[k,nm,counter,per]of RES){
  const have=SL2[counter]|0;
  const quotaOk=inv?quotaLeft(inv,k)>=per:openStore;
  btn('Lägg in 1 '+nm+' i kolonilagret (du har '+have
   +(per>1?' dunkar, +'+per+' bensin':'')+')',()=>{
    if((SL2[counter]|0)<=0)return;
    if((r.stock[k]|0)>=cap()){msg('Kolonilagret är fullt för '+nm);return}
    if(inv&&!ruling()){if(quotaLeft(inv,k)<per){
      msg('Kvoten för '+nm+' är fylld för idag.');return}
     inv.paid=inv.paid||{};inv.paid[k]=(inv.paid[k]|0)+per}
    SL2[counter]--;r.stock[k]=Math.min(cap(),(r.stock[k]|0)+per);
    push(me().name+' lade in ransoner '+nm);
    try{window.SL40.addInfluence(1,'ransoner')}catch(e){}
    saveSL();drawHUD();refreshPanel()},have<=0||!quotaOk)}
 cur='nivaer';
 info('📈 Utveckling nivå för nivå (nu: nivå '+r.level+'):');
 const LVL=['Nivå 1: 8 kolonister · mur/vakter 20% · lagertak 80 · 2 laghus',
  'Nivå 2: 10 kolonister · mur/vakter 40% · lagertak 120 · 3 laghus · 🥔 potatisfält + 🌧️ regntunnor låses upp',
  'Nivå 3: 12 kolonister · mur/vakter 60% · lagertak 160 · 4 laghus · 🐔 kycklingar låses upp',
  'Nivå 4: 14 kolonister · mur/vakter 80% · lagertak 200 · 5 laghus · 🐄 kor låses upp',
  'Nivå 5: 16 kolonister · mur/vakter 100% · lagertak 240 · 6 laghus · max antal odlingar/djur'];
 LVL.forEach((t,i)=>info((r.level===i+1?'▶ ':'· ')+t
  +(r.level>i+1?' ✓':'')));
 info('Fler kolonister = fler personer som äter/dricker — '
  +'utvecklingen måste matas.');
 cur='byggen';
 info('🏗️ Odlingar & djur (nivå låser upp, bygge + underhåll '
  +'kostar):');
 for(const k in BUILD){const b=BUILD[k],n=r.built[k]|0,dec=r.decay[k]|0;
  info(b.nm+': '+n+'/'+b.max+' byggda'
   +(dec?' · ⚠️ förfall '+dec+'/3 (produktion '
     +(dec>=2?'stoppad':'halverad')+')':'')
   +' · '+b.desc+' · underhåll '+b.maint*n
   +' material/dygn totalt'
   +(r.level<b.lvl?' · 🔒 nivå '+b.lvl:''));
  if(n<b.max){const err=canBuild(k);
   btn('Bygg '+b.nm+' — '+costText(b)
    +(err?' ('+err+')':(!openStore?' (bara styrande laget)':'')),()=>build(k),!!err||!openStore)}}
 cur='kvot';
 if(inv)info('🤝 Du är inbjuden bidragare: saldo syns under '
  +'Saldo, du fyller bara din kvot där, tar aldrig ut. '
  +'Kvot kvar idag: '+RES.map(([k,nm])=>nm+' '
  +quotaLeft(inv,k)+'/'+(inv.quota[k]|0)).join(' · '));
 else if(!ruling())info('🤝 Kvot: styrande laget bjuder in '
  +'bidragande lag. Inbjudna ser saldo på allt och fyller '
  +'bara sin kvot, tar aldrig ut.');
 const invCodes=Object.keys(r.invited);
 if(invCodes.length)info('🤝 Inbjudna bidragande lag: '
  +invCodes.map(code=>{const iv=r.invited[code];
   return iv.name+' kvot kvar '+RES.map(([k,nm])=>
    nm.split(' ')[1]+' '+quotaLeft(iv,k)).join('/')}).join(' · '));
 if(ruling()){
  info('👑 Bjud in bidragande lag: de ser saldo på allt, '
   +'fyller bara sin kvot, tar aldrig ut.');
  for(const code in r.houses)if(!r.invited[code])
   btn('🤝 Bjud in '+r.houses[code].name+' som bidragare',()=>{
     r.invited[code]={name:r.houses[code].name,
      quota:{food:2*Math.max(1,r.houses[code].members|0||1),water:2*Math.max(1,r.houses[code].members|0||1),fuel:2,ammo:4},
      paid:{food:0,water:0,fuel:0,ammo:0},day:dayNow()};
     push(me().name+' bjöd in '+r.houses[code].name
      +' som bidragande lag');refreshPanel()});
  for(const code in r.invited){const iv=r.invited[code];
   for(const[k,nm]of RES)
    btn('Kvot '+iv.name+' '+nm+': '+(iv.quota[k]|0)
     +' → '+((iv.quota[k]|0)+2)+' /dygn',()=>{
       iv.quota[k]=(iv.quota[k]|0)+2;
       push(me().name+' ändrade kvot');refreshPanel()});
   btn('Ta bort inbjudan: '+iv.name,()=>{
     delete r.invited[code];
     push(me().name+' tog bort inbjudan');refreshPanel()})}
 }
 cur='laghus';
 let my=myHouse();const used=Object.keys(r.houses).length;
 info('🏠 Laghus: '+used+'/'+slots()+' uthyrda · hyra '
  +rentText(r.rent)+'/medlem/dygn + 1 mat + 1 ammo '
  +'trygghetsavgift per lag till kolonilagret (egen '
  +'förbrukning + lite för säkerheten — bas ute är gratis '
  +'men plundras och har zombies)'
  +(r.rentNext?' · ny hyra nästa dygn: '+rentText(r.rentNext):''));
 for(const code in r.houses){const h=r.houses[code];
  info('· '+h.name+' ('+h.members+' pers) förråd: '
   +RES.map(([k,nm])=>nm.split(' ')[1]+' '+(h.store[k]|0)).join(', ')
   +(h.warnDay?' · ⚠️ HYRAN OBETALD — varningsdygn!'
     :' · hyra betald'))}
 if(!ruling()&&!my)
  btn('🏠 Hyr laghus + eget förråd (hyra per medlem + trygghetsavgift)',()=>{
    if(used>=slots()){msg('Alla laghus är uthyrda. Kolonin '
     +'måste utvecklas för fler.');return}
    const taken=new Set(Object.values(r.houses).map(h=>h.houseIdx));
    let slot=0;while(taken.has(houseIdx(slot)))slot++;
    r.houses[me().code]={name:me().name,members:myMembers(),
     houseIdx:houseIdx(slot),
     store:{food:0,water:0,fuel:0,ammo:0},
     paidDay:dayNow(),warnDay:0,joinedDay:dayNow()};
    if(c.ruler){c.gate.allow=c.gate.allow||{};
     c.gate.allow[me().code]=1}
    push(me().name+' hyrde laghus i koloniområdet');
    msg('🏠 Laghus klart! Fyll lagförrådet så hyran kan '
     +'betalas varje dygn.');refreshPanel()},used>=slots());
 if(!my&&plunderNow())for(const code in r.houses){
  const h=r.houses[code];
  btn('🏴‍☠️ Plundra '+h.name+'s lagförråd (20:00–22:30)',()=>{
    let got=0;for(const[k,nm,counter,per]of RES){
     const take=Math.min(per,h.store[k]|0);
     if(take>=per){h.store[k]-=per;SL2[counter]=(SL2[counter]|0)+1;got++}}
    push(me().name+' plundrade '+h.name+'s lagförråd');
    msg(got?'🏴‍☠️ Plundrat: '+got+' saker.':'Lagförrådet var tomt.');
    saveSL();drawHUD();refreshPanel()})}
 if(my){
  for(const[k,nm,counter,per]of RES){
   const have=SL2[counter]|0;
   btn('↳ Lagförråd: lägg in 1 '+nm+' (du har '+have+')',()=>{
     if((SL2[counter]|0)<=0)return;SL2[counter]--;
     my.store[k]=(my.store[k]|0)+per;
     push(me().name+' fyllde lagförrådet');saveSL();drawHUD();
     refreshPanel()},have<=0);
   btn('↳ Lagförråd: ta 1 '+nm+' (förråd '+(my.store[k]|0)+')',()=>{
     if((my.store[k]|0)<per)return;my.store[k]-=per;
     SL2[counter]=(SL2[counter]|0)+1;
     push(me().name+' tog ur lagförrådet');saveSL();drawHUD();
     refreshPanel()},(my.store[k]|0)<per)}
  btn('💰 Betala hyran nu ('+rentText(rentDue(my))+')',()=>{
    if(payRent(me().code)){push(me().name+' betalade hyran');
     msg('💰 Hyran betald till kolonilagret.')}
    else msg('Lagförrådet räcker inte till hyran — fyll på!');
    refreshPanel()},my.paidDay>=dayNow());
  btn('Lämna laghuset',()=>{
    for(const[k]of RES)r.stock[k]=Math.min(cap(),
     (r.stock[k]|0)+(my.store[k]|0));
    delete r.houses[me().code];
    push(me().name+' lämnade laghuset');refreshPanel()});
 }
 if(ruling()){
  info('👑 Du styr: sätt dagshyran för laghus (höjning gäller '
   +'först nästa dygn — ingen kastas ut direkt).');
  for(const[k,nm]of RES){
   const cur=(r.rentNext||r.rent)[k]|0;
   btn('Hyra '+nm+': '+cur+' → '+(cur+1)+' /dygn',()=>{
     const nx=Object.assign({},r.rentNext||r.rent);nx[k]=cur+1;
     r.rentNext=nx;push(me().name+' ändrade hyran');
     refreshPanel()});
   btn('Hyra '+nm+': '+cur+' → '+Math.max(0,cur-1)+' /dygn',()=>{
     const nx=Object.assign({},r.rentNext||r.rent);
     nx[k]=Math.max(0,cur-1);r.rentNext=nx;
     push(me().name+' ändrade hyran');refreshPanel()},cur<=0)}
 }
 /* befintligt förråd/anslagstavla-innehåll in i rätt flik,
    Stäng-knappen alltid synlig under panelen */
 const titleEl=document.querySelector('#sl38Title');
 const priorTab=titleEl&&/anslagstavla/i.test(titleEl.textContent)
  ?'laghus':'saldo';
 let prior=body.querySelector('#sl73Prior');
 if(!prior){prior=document.createElement('div');prior.id='sl73Prior';
  [...body.children].forEach(ch=>{
   if(ch.textContent==='Stäng')ch.id='sl73Close';
   else prior.append(ch)})}
 secs[priorTab].append(prior);
 const closeBtn=body.querySelector('#sl73Close');
 body.append(wrap);
 if(closeBtn)body.append(closeBtn);
 showTab74(tab74);
}
setInterval(()=>{try{
 const ov=document.querySelector('#sl38Ov');
 if(!ov||ov.style.display==='none')return;
 const title=document.querySelector('#sl38Title');
 const body=document.querySelector('#sl38Body');
 if(!body||body.querySelector('#sl73Panel'))return;
 if(title&&/förråd|anslagstavla|i norrhamn/i.test(title.textContent)){
  if(/förråd/i.test(title.textContent)&&!canOpenStore())
   body.querySelectorAll('button.sl38Row').forEach(b=>{
    if(b.textContent!=='Stäng')b.disabled=true});
  panel(body)}
}catch(e){}},250);
window.SL73={get,persons,need,days:daysLeft,colonists,slots,
 tab:()=>tab74,setTab:showTab74,moveTab:moveTab74,tabs:TABS74.map(t=>t[0]),
 processDay,payRent,rentDue,build,canBuild,production,day:dayNow,
 state:()=>{const r=get();return{level:r.level,stock:r.stock,
  persons:persons(),need:need(),days:daysLeft(),
  colonists:colonists(),sick:r.sick,left:r.left,genOn:r.genOn,
  guardAmmo:r.guardAmmo,rent:r.rent,rentNext:r.rentNext,
  houses:r.houses,invited:r.invited,slots:slots(),cap:cap(),built:r.built,
  decay:r.decay,neglect:r.neglect,wall:r.wall,guardsGone:r.guardsGone,production:production(),
  mat:col().store.mat|0}}};
})();

})();

/* ===== v78 · UI-FÖRBÄTTRINGAR x8 + SNABBVAPENBYTE (Robin kör alla
   + enkelt byta vapen utan meny) =====
   1 lagerkoll-rad i kolonin, 2 varningar ikonrad (tryck=detalj),
   3 interact-knappen visar vad den gör, 4 minimap större vid tryck
   (vägar/koloni/lagmedlemmar), 5 väska sök/sortering/tunga,
   6 lagpanel hälsa/hunger/plats, 7 uppdragsrad med avstånd,
   8 klocka+plundringstid i en pill. + vapenrad: tryck byt direkt,
   ⟳/Q/pil höger cirkulerar, skick/ammo syns, ingen paus/meny.
   Ren mitten kvar, mobil + handkontroll. */
(function(){
'use strict';
const $q=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
try{const st=document.createElement('style');st.id='sl78Css';
st.textContent=
 '#sl78Stock{position:fixed;top:calc(max(6px,env(safe-area-inset-top)) + 30px);left:50%;transform:translateX(-50%);z-index:46;pointer-events:none;background:rgba(10,14,10,.62);border:1px solid rgba(255,210,120,.45);color:#ffe9c4;border-radius:999px;padding:3px 10px;font:700 11.5px system-ui;white-space:nowrap}'
 +'#sl78Quest{position:fixed;left:max(8px,env(safe-area-inset-left));z-index:46;pointer-events:none;background:rgba(10,14,10,.55);border:1px solid rgba(160,200,255,.4);color:#dceaff;border-radius:8px;padding:3px 8px;font:600 11px system-ui;max-width:min(60vw,262px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
 +'#slWarn{pointer-events:auto!important;cursor:pointer}'
 +'#slWarn .sl78Ico{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;margin-right:4px;border-radius:8px;background:rgba(255,120,80,.18);font-size:15px}'
 +'#slWarn .sl78Detail{display:block;margin-top:3px}'
 +'#mini.sl78Big{width:min(62vw,300px)!important;height:min(62vw,300px)!important}'
 +'#sl78Wep{position:fixed;right:calc(max(8px,env(safe-area-inset-right)) + 96px);bottom:calc(max(6px,env(safe-area-inset-bottom)) + 118px);z-index:46;display:flex;flex-direction:column;gap:4px;align-items:flex-end}'
 +'#sl78Wep button{pointer-events:auto;min-width:44px;min-height:34px;border-radius:10px;border:1px solid rgba(255,255,255,.35);background:rgba(12,14,12,.66);color:#ffe9c4;font:700 11px system-ui;padding:2px 7px;cursor:pointer}'
 +'#sl78Wep button.cur{border-color:#ffd66a;background:rgba(90,64,10,.75);box-shadow:0 0 10px rgba(255,214,106,.5)}'
 +'#act.sl78Show{display:block!important}'
 +'#sl78BagTools{display:flex;gap:6px;margin:6px 0;flex-wrap:wrap}'
 +'#sl78BagTools input{flex:1;min-width:120px;min-height:36px;border-radius:9px;border:1px solid rgba(255,210,120,.45);background:rgba(0,0,0,.45);color:#ffe9c4;padding:0 10px;font:600 13px system-ui}'
 +'#sl78BagTools select{min-height:36px;border-radius:9px;border:1px solid rgba(255,210,120,.45);background:rgba(20,16,10,.9);color:#ffe9c4;font:600 12px system-ui}'
 +'.sl78Heavy{outline:2px solid rgba(255,160,60,.8)!important}';
document.head.append(st)}catch(e){}
function mk(id){let el=document.getElementById(id);
 if(!el){el=document.createElement('div');el.id=id;
  document.body.append(el)}return el}
const playing=()=>document.body.classList.contains('playing')
 &&typeof P!=='undefined'&&P;
/* 1 lagerkoll i kolonin */
function stockRow(){
 const el=mk('sl78Stock');let show=false,txt='';
 try{
  if(playing()&&window.SL38&&SL38.inColony()){
   const c=SL38.get(),r=c.r73;
   if(r&&r.stock){
    const col=Math.max(2,8+((r.level|0)-1)*2-(r.left|0));
    let persons=col;
    if(c.ruler)persons+=Math.max(1,r.rulerMembers|0||1);
    for(const code in (r.houses||{}))
     persons+=Math.max(1,r.houses[code].members|0||1);
    const need={food:persons,water:persons,
     fuel:Math.max(1,Math.round(persons/4)),
     ammo:Math.max(1,Math.round(persons/3))};
    const d=k=>Math.floor((r.stock[k]|0)/Math.max(1,need[k]));
    const colr=k=>d(k)<2?'#ff8a7a':d(k)<4?'#ffd66a':'#9fe39a';
    txt='🏰 Lv '+(r.level|0||1)+' · '
     +[['food','🍗'],['water','🧴'],['fuel','⛽'],['ammo','🔸']]
      .map(([k,i])=>i+' '+(r.stock[k]|0)
       +'<span style="color:'+colr(k)+'">·'+d(k)+'d</span>') /* v101 kort lagerkoll */
      .join(' · ');
    show=true;
   }
  }
 }catch(e){}
 el.style.display=show?'':'none';
 if(show&&el.innerHTML!==txt)el.innerHTML=txt;
}
/* 8 klocka + plundringstid i en pill */
function clockPill(){
 try{const el=document.getElementById('slClock');if(!el)return;
  const now=new Date();
  const hh=String(now.getHours()).padStart(2,'0'),
   mm=String(now.getMinutes()).padStart(2,'0');
  const raid=(typeof raidOpen==='function'&&raidOpen());
  const txt='🕗 '+hh+':'+mm+(raid
   ?' · ⚠️ PLUNDRING 20:00–22:30':' · plundring 20:00–22:30');
  if(el.textContent!==txt)el.textContent=txt;
 }catch(e){}
}
/* 2 varningar: ikonrad, tryck visar detalj */
let warnOpen=false,warnSrc='';
function warnIcons(){
 try{const el=document.getElementById('slWarn');if(!el)return;
  const rows=[...el.querySelectorAll('.slWarnRow')]
   .map(r=>r.textContent.trim()).filter(Boolean);
  if(!rows.length){ /* ikonform: återställ detalj efter omskrivning */
   if(warnOpen&&warnSrc&&!el.querySelector('.sl78Detail'))
    for(const t of warnSrc.split('|')){
     const sp=document.createElement('span');
     sp.className='sl78Detail';sp.textContent=t;el.append(sp)}
   return}
  warnSrc=rows.join('|');
  const ico=t=>{const m=t.match(/^(\S+)/);return m?m[1]:'⚠️'};
  el.innerHTML=rows.map(t=>'<span class="sl78Ico" title="'
    +esc(t)+'">'+esc(ico(t))+'</span>').join('')
   +(warnOpen?rows.map(t=>'<span class="sl78Detail">'
     +esc(t)+'</span>').join(''):'');
  el.onclick=e=>{e.stopPropagation();warnOpen=!warnOpen;
   el.querySelectorAll('.sl78Detail').forEach(d=>d.remove());
   if(warnOpen)for(const t of warnSrc.split('|')){
    const s=document.createElement('span');
    s.className='sl78Detail';s.textContent=t;el.append(s)}};
 }catch(e){}
}
/* 3 interact-knappen visar vad den gör */
function actLabel(){
 try{const b=document.getElementById('act');if(!b)return;
  if(typeof ACT!=='undefined'&&ACT&&ACT.l){
   const t='✋ '+ACT.l;
   if(b.textContent!==t)b.textContent=t;
   b.hidden=false;b.classList.add('sl78Show');b.title=ACT.l;
  }
 }catch(e){}
}
/* 4 minimap större vid tryck + lagmedlemmar/koloni-markör */
let miniBig=false;
try{const miniEl=document.getElementById('mini');
 if(miniEl){miniEl.title='Tryck: större karta';
  miniEl.addEventListener('click',e=>{
   e.stopPropagation();e.preventDefault();
   miniBig=!miniBig;
   miniEl.classList.toggle('sl78Big',miniBig);
  },true);
 }
 const _mini78=mini;mini=function(){
  _mini78.apply(this,arguments);
  try{
   if(!Z||typeof mc==='undefined'||typeof P==='undefined'||!P)return;
   const s=208,span=40,k=s/span,tx=P.x/T,ty=P.y/T;
   const X=t=>(t-tx)*k+s/2,Y=t=>(t-ty)*k+s/2;
   mc.save();mc.beginPath();mc.rect(0,0,s,s);mc.clip();
   /* kolonin i Norrhamn */
   if(Z.z==='norrhamn'){
    mc.strokeStyle='#ffd66a';mc.lineWidth=2;
    mc.strokeRect(X(386),Y(292),61*k,68*k);
    mc.fillStyle='#ffd66a';mc.font='700 10px system-ui';
    mc.textAlign='center';
    mc.fillText('🏰',Math.max(10,Math.min(s-10,X(416))),
     Math.max(12,Math.min(s-4,Y(292)-3)));
   }
   /* lagmedlemmar: gröna prickar med namn, klämda till kanten */
   const mates=new Set();
   try{for(const m of SL25.state().members)mates.add(m.uid)}
   catch(e){}
   if(mates.size&&typeof peers!=='undefined')
    for(const q of peers.values()){
     if(!q||q.z!==Z.z||!mates.has(q.by))continue;
     const px=Math.max(8,Math.min(s-8,X(q.x/T))),
      py=Math.max(8,Math.min(s-8,Y(q.y/T)));
     mc.fillStyle='#7dff9a';mc.strokeStyle='#0c3a18';
     mc.lineWidth=1.6;mc.beginPath();mc.arc(px,py,5,0,6.29);
     mc.fill();mc.stroke();
     if(miniBig&&q.n){mc.fillStyle='#dfffd8';
      mc.font='700 9px system-ui';mc.textAlign='center';
      mc.fillText(String(q.n).slice(0,10),px,py-8)}
    }
   mc.restore();
  }catch(e){}
 };
}catch(e){}
/* 7 uppdragsrad med avstånd till målet */
function questRow(){
 const el=mk('sl78Quest');let show=false,txt='';
 try{
  if(playing()&&typeof SL2!=='undefined'&&SL2.quest39
   &&window.SL39){
   const q=SL39.quests.find(x=>x.id===SL2.quest39.id);
   if(q){
    const from=SL39.colonists.find(c=>c.id===q.from);
    let dist='';
    if(from&&typeof Z!=='undefined'&&Z&&Z.z==='norrhamn'){
     const p=SL39.pos(from.id);
     const m=Math.round(Math.hypot(P.x-p.x,P.y-p.y)/T*4);
     dist=' · '+from.n+' '+m+' m';
    }else if(from)dist=' · lämna till '+from.n+' (Norrhamn)';
    const prog=q.need.kills
     ?' '+(SL2.quest39.kills|0)+'/'+q.need.kills:'';
    txt='📜 '+q.t+prog+dist;show=true;
   }
  }
 }catch(e){}
 el.style.display=show?'':'none';
 if(show){
  el.style.top=((window.SL57warnBottom||112)+4)+'px';
  if(el.textContent!==txt)el.textContent=txt;
 }
}
/* snabbvapenbyte: vapenrad + cirkulera */
let recent78=[];
function weaponList(){
 try{
  if(typeof slWepSync==='function')slWepSync();
  const items=[...(hero.bag||[]),hero.eq&&hero.eq.vapen]
   .filter(Boolean).filter(it=>it.slW&&SLWEAPONS[it.slW]);
  const seen=new Set(),out=[];
  for(const it of items)if(!seen.has(it.id)){seen.add(it.id);out.push(it)}
  out.sort((a,b)=>{
   const ia=recent78.indexOf(a.id),ib=recent78.indexOf(b.id);
   return (ia<0?99:ia)-(ib<0?99:ib)});
  return out;
 }catch(e){return[]}
}
function ammoTxt(k){
 try{
  if(k==='bage'||k==='armborst')
   return ' · 🏹'+((SL2.arrows|0)+(SL2.arrowsWood|0));
  if(['pistol','hagel','gevar'].includes(k))
   return ' · 🔸'+(SL2.ammo|0);
 }catch(e){}
 return '';
}
function swapTo(it){
 if(!it)return false;
 recent78=[it.id,...recent78.filter(x=>x!==it.id)].slice(0,8);
 const ok=window.SLEquipWeapon(it.id);
 weaponRow();return ok;
}
function cycleWeapon(){
 const list=weaponList();if(list.length<2){
  try{msg('Bara ett vapen — hitta fler i husen.')}catch(e){}
  return false}
 const cur=hero.eq&&hero.eq.vapen?hero.eq.vapen.id:null;
 const i=list.findIndex(it=>it.id===cur);
 return swapTo(list[(i+1)%list.length]);
}
let wepKey='';
function weaponRow(){
 const el=mk('sl78Wep');
 let show=false;
 try{
  show=playing()&&!(typeof pnlK!=='undefined'&&pnlK)
   &&!(typeof SL2!=='undefined'&&SL2.inCar);
 }catch(e){}
 el.style.display=show?'flex':'none';
 if(!show){wepKey='';return}
 const list=weaponList();
 const cur=hero.eq&&hero.eq.vapen?hero.eq.vapen.id:null;
 const key=list.map(it=>it.id+':'+Math.round(it.dur==null?100:it.dur))
  .join(',')+'|'+cur+'|'+(SL2.ammo|0)+'|'
  +((SL2.arrows|0)+(SL2.arrowsWood|0));
 if(key===wepKey)return;wepKey=key;
 el.innerHTML='';
 for(const it of list.slice(0,5)){
  const w=SLWEAPONS[it.slW];
  const b=document.createElement('button');
  b.type='button';b.className=it.id===cur?'cur':'';
  b.textContent=w.icon+' '+Math.round(it.dur==null?100:it.dur)+'%'
   +ammoTxt(it.slW);
  b.title=w.n+' — tryck för att byta direkt';
  b.onclick=e=>{e.stopPropagation();
   if(it.id===cur)cycleWeapon();else swapTo(it)};
  el.append(b);
 }
 if(list.length>1){
  const c=document.createElement('button');
  c.type='button';c.textContent='⟳ Byt';
  c.title='Cirkulera vapen (Q / pil höger)';
  c.onclick=e=>{e.stopPropagation();cycleWeapon()};
  el.append(c);
 }
}
addEventListener('keyup',e=>{
 try{
  if(!playing())return;
  if(e.target&&(e.target.tagName==='INPUT'
   ||e.target.tagName==='TEXTAREA'))return;
  if(typeof pnlK!=='undefined'&&pnlK)return;
  if(e.key==='q'||e.key==='Q'){e.preventDefault();cycleWeapon()}
 }catch(err){}
},true);
/* handkontroll: pil höger cirkulerar (intern knapp 9) */
let padPrev78=[];
try{const _pp78=padPoll;padPoll=function(){
 const r=_pp78.apply(this,arguments);
 try{
  if(playing()&&!(typeof pnlK!=='undefined'&&pnlK)){
   let gp=null;
   try{gp=typeof padPick==='function'?padPick():null}catch(e){}
   if(!gp){const L=navigator.getGamepads?navigator.getGamepads():[];
    for(const p of L)if(p&&p.connected){gp=p;break}}
   if(gp){const BT=gp.buttons||[];
    const pressed=!!(BT[9]&&BT[9].pressed);
    if(pressed&&!padPrev78[9])cycleWeapon();
    padPrev78=Array.prototype.map.call(BT,x=>!!(x&&x.pressed));
   }
  }
 }catch(e){}
 return r;
}}catch(e){}
/* 5 väska: sök + sortering + tunga markerade */
const HEAVY78=/yxa|hammare|kofot|baseball|machete|hagel|gevär|bensin|material|sten/i;
function bagTools(){
 try{
  if(typeof pnlK==='undefined'||pnlK!=='inv'
   ||typeof pnlB==='undefined'||!pnlB)return;
  let tools=pnlB.querySelector('#sl78BagTools');
  if(!tools){
   tools=document.createElement('div');tools.id='sl78BagTools';
   const inp=document.createElement('input');
   inp.id='sl78BagSearch';inp.placeholder='🔎 Sök i väskan…';
   inp.setAttribute('aria-label','Sök i väskan');
   const sel=document.createElement('select');
   sel.id='sl78BagSort';sel.setAttribute('aria-label','Sortera väskan');
   sel.innerHTML='<option value="">Sortera: standard</option>'
    +'<option value="name">Namn A–Ö</option>'
    +'<option value="heavy">Tyngst först</option>'
    +'<option value="dur">Sämst skick först</option>';
   tools.append(inp,sel);
   pnlB.prepend(tools);
   inp.addEventListener('input',applyBag);
   sel.addEventListener('change',applyBag);
  }
  /* tunga saker markerade */
  pnlB.querySelectorAll('#slWepBag > *,#slLootBag > *')
   .forEach(b=>{
    if(HEAVY78.test(b.textContent)&&!b.querySelector('.sl78Kg')){
     b.classList.add('sl78Heavy');
     const s=document.createElement('span');
     s.className='sl78Kg';s.textContent=' ⚖️ tung';
     s.style.cssText='color:#ffb060;font-weight:800';
     b.append(s);
    }
   });
 }catch(e){}
}
function applyBag(){
 try{
  const q=(($q('#sl78BagSearch')||{}).value||'').toLowerCase();
  const sort=($q('#sl78BagSort')||{}).value||'';
  for(const cid of['slWepBag','slLootBag','slCraftBag']){
   const box=document.getElementById(cid);if(!box)continue;
   const rows=[...box.children];
   for(const row of rows)
    row.style.display=(!q||row.textContent.toLowerCase()
     .includes(q))?'':'none';
   if(sort){
    const key=row=>{
     const t=row.textContent;
     if(sort==='name')return t.trim().toLowerCase();
     if(sort==='heavy')return HEAVY78.test(t)?0:1;
     const m=t.match(/(\d+)\s*%/);return m?+m[1]:999;
    };
    rows.sort((a,b)=>{const ka=key(a),kb=key(b);
     return ka<kb?-1:ka>kb?1:0});
    for(const row of rows)box.append(row);
   }
  }
 }catch(e){}
}
setInterval(clockPill,100);
setInterval(()=>{try{
 stockRow();clockPill();warnIcons();actLabel();questRow();
 weaponRow();bagTools();
}catch(e){}},300);
window.SL78={cycle:cycleWeapon,swap:swapTo,
 weapons:()=>weaponList().map(it=>it.id),
 miniBig:()=>miniBig};

/* ===== v79 · HANDELSRUTT + BILFÖRRÅD (Robin 2026-12-28 gillar 7
   + skåpet på bilen som förråd även utanför eventet)
   Transporterns skåp är ett eget förråd alltid: lasta/lossa vid
   bilen, volym- och viktgräns, synligt för andra (📦-etikett +
   delat i event/sl25_jeeps), stjäla bara plundringstid 20:00–
   22:30 eller om ägaren lämnat skåpet olåst. Lasten sparas
   exakt med bilen (position/bensin/skick) — går bilen sönder
   står lasten kvar i den där den stannade.
   Handelsrutt: kolonin beställer ransoner efter sitt underskott
   (ny order varje speldygn). Ta ordern i kolonin, lasta i
   Älvudden, kör till Norrhamn och leverera vid kolonin:
   inflytande + betalning i ammo/bensindunk. Lastad bil drar
   zombies extra (lukt/ljud) och lasten kan plundras i tid. */
(function(){
'use strict';
const CAPV=160,CAPKG=420;
const IT={
 food:{f:'food',n:'Mat',i:'🍗',v:1,kg:.8},
 water:{f:'water',n:'Vatten',i:'🧴',v:1,kg:1},
 med:{f:'med',n:'Medicin',i:'💊',v:.5,kg:.3},
 bandage:{f:'bandage',n:'Bandage',i:'🩹',v:.3,kg:.1},
 fuel:{f:'fuelCan',n:'Bensindunk',i:'⛽',v:5,kg:8},
 ammo:{f:'ammo',n:'Ammo',i:'🔸',v:.05,kg:.03},
 mat:{f:'mat',n:'Material',i:'🧱',v:2,kg:3},
 book:{f:'book',n:'Bok',i:'📖',v:1,kg:.6},
 stick:{f:'stick',n:'Pinnar',i:'🪵',v:1,kg:.5},
 stone:{f:'stone',n:'Sten',i:'🪨',v:1,kg:1.5},
 arrows:{f:'arrows',n:'Stenpilar',i:'🏹',v:.2,kg:.1},
 arrowsWood:{f:'arrowsWood',n:'Träpilar',i:'🏹',v:.2,kg:.08},
 cloth:{f:'cloth',n:'Tjocka kläder',i:'🧥',v:2,kg:1.2}};
const RES79=[['food','🍗'],['water','🧴'],['fuel','⛽'],['ammo','🔸']];
const me79=()=>{try{return window.SL40.state().me}
 catch(e){return{code:'solo:gast',name:'Överlevare'}}};
function cargo(j){if(!j.cargo||typeof j.cargo!=='object')j.cargo={};
 for(const k in IT)j.cargo[k]=Math.max(0,Math.floor(j.cargo[k]||0));
 if(j.cargoLock==null)j.cargoLock=1;return j.cargo}
function load79(j){const c=cargo(j);let v=0,kg=0,n=0;
 for(const k in IT){v+=c[k]*IT[k].v;kg+=c[k]*IT[k].kg;n+=c[k]}
 return{v:Math.round(v*10)/10,kg:Math.round(kg*10)/10,n}}
function mine79(j){return !j.cargoOwner||j.cargoOwner===me79().code}
function canTake79(j){return mine79(j)||!j.cargoLock
 ||(window.SLraidOpen&&SLraidOpen())}
function nearJeep79(){let best=-1,bd=1e9;
 try{(SL2.jeeps||[]).forEach((j,i)=>{
  if((j.z||'lindbyn')!==Z.z)return;
  const d=Math.hypot(j.x-P.x,j.y-P.y);
  if(d<bd){bd=d;best=i}})}catch(e){}
 return bd<130?best:-1}
function sync79(){try{localStorage.setItem('sl_state_v4',JSON.stringify(SL2))}catch(e){}
 try{if(window.SL25&&SL25.pushJeeps)SL25.pushJeeps()}catch(e){}
 try{drawHUD()}catch(e){}}
function put79(idx,k,amt){const j=SL2.jeeps[idx];if(!j||!IT[k])return 0;
 const c=cargo(j),L=load79(j);
 let want=Math.min(amt|0,Math.max(0,SL2[IT[k].f]|0));
 want=Math.min(want,Math.floor((CAPV-L.v)/IT[k].v),
  Math.floor((CAPKG-L.kg)/IT[k].kg));
 if(want<=0)return 0;
 SL2[IT[k].f]-=want;c[k]+=want;
 if(!j.cargoOwner){j.cargoOwner=me79().code;
  j.cargoOwnerName=me79().name}
 sync79();return want}
function take79(idx,k,amt){const j=SL2.jeeps[idx];if(!j||!IT[k])return 0;
 if(!canTake79(j)){msg('🔒 Skåpet är låst av '
  +(j.cargoOwnerName||'ägaren')
  +'. Plundring 20:00–22:30 kan det brytas.');return 0}
 const c=cargo(j),want=Math.min(amt|0,c[k]);
 if(want<=0)return 0;
 c[k]-=want;SL2[IT[k].f]=(SL2[IT[k].f]|0)+want;
 if(load79(j).n<=0&&!mine79(j)){j.cargoOwner='';j.cargoOwnerName=''}
 sync79();return want}
/* ---- handelsorder från kolonins underskott ---- */
const day79=()=>Math.floor(Date.now()/(2*60*60*1000));
function order79(force){try{
 const r=window.SL73.get();let o=r.order;
 if(!force&&o&&o.day===day79()&&!o.done)return o;
 if(o&&o.day===day79()&&o.done&&!force)return o;
 const need=window.SL73.need(),days=window.SL73.days();
 const want={};
 /* beställ upp till ~4 dygn på det som är kortast */
 for(const [k] of RES79){
  const per=k==='fuel'?5:1; /* 1 dunk = 5 bensin i lagret */
  const short=Math.max(0,need[k]*4-(r.stock[k]|0));
  let units=Math.ceil(short/per);
  if(k==='food'||k==='water')units=Math.max(units,10);
  units=Math.min(units,k==='fuel'?4:k==='ammo'?24:30);
  if(units>0)want[k]=units}
 if(!Object.keys(want).length)want.food=10,want.water=10;
 const total=Object.values(want).reduce((a,b)=>a+b,0);
 o={day:day79(),want,done:0,takenBy:'',takenName:'',
  pay:{ammo:Math.max(4,Math.round(total/4)),
   fuel:total>=30?1:0},
  inf:Math.max(8,Math.round(total/2))};
 r.order=o;try{window.SL38.push('Ny handelsorder')}catch(e){}
 return o}catch(e){return null}}
function accept79(){const o=order79();if(!o)return false;
 if(o.done){msg('🏰 Dagens handelsorder är redan levererad. '
  +'Ny order nästa speldygn.');return false}
 if(o.takenBy&&o.takenBy!==me79().code){
  msg('🚐 Ordern är tagen av '+(o.takenName||'ett annat lag')
   +'.');return false}
 o.takenBy=me79().code;o.takenName=me79().name;
 try{window.SL38.push(me79().name+' tog handelsordern')}catch(e){}
 msg('🚐 Handelsorder tagen: lasta '
  +Object.entries(o.want).map(([k,n])=>n+' '+IT[k].n.toLowerCase())
   .join(', ')+' i Älvudden och kör till kolonin i Norrhamn. '
  +'Belöning: +'+o.inf+' inflytande, '+o.pay.ammo+' ammo'
  +(o.pay.fuel?', 1 bensindunk':'')+'.');
 return true}
function cargoHas79(idx,want){const c=cargo(SL2.jeeps[idx]);
 return Object.entries(want).every(([k,n])=>c[k]>=n)}
function deliver79(idx){const o=order79();const j=SL2.jeeps[idx];
 if(!o||!j)return false;
 if(o.done){msg('🏰 Ordern är redan levererad.');return false}
 if(o.takenBy&&o.takenBy!==me79().code){
  msg('🚐 Ordern tillhör '+(o.takenName||'ett annat lag')+'.');
  return false}
 if(!window.SL38.inColony()){
  msg('🏰 Leveransen sker vid kolonin i Norrhamn.');return false}
 if(!cargoHas79(idx,o.want)){
  const c=cargo(j);
  msg('📦 Lasten räcker inte: '
   +Object.entries(o.want).map(([k,n])=>IT[k].i+' '+c[k]+'/'+n)
    .join(' · ')+'. Lasta mer i Älvudden.');return false}
 const c=cargo(j),r=window.SL73.get();
 for(const [k,n] of Object.entries(o.want)){
  c[k]-=n;r.stock[k]=(r.stock[k]|0)+(k==='fuel'?n*5:n)}
 o.done=1;o.doneBy=me79().name;
 try{window.SL38.push(me79().name+' levererade handelsordern')}
 catch(e){}
 SL2.ammo=(SL2.ammo|0)+o.pay.ammo;
 if(o.pay.fuel)SL2.fuelCan=(SL2.fuelCan|0)+o.pay.fuel;
 try{window.SL40.addInfluence(o.inf,'handelsrutt')}catch(e){}
 msg('🏰 Levererat! Kolonilagret fyllt. +'+o.inf
  +' inflytande, +'+o.pay.ammo+' ammo'
  +(o.pay.fuel?', +1 bensindunk':'')+'.');
 try{snd('coin')}catch(e){}
 sync79();return true}
/* ---- panel ---- */
let openIdx=-1;
function el79(){let ov=document.getElementById('sl79Ov');
 if(ov)return ov;
 ov=document.createElement('div');ov.id='sl79Ov';
 ov.style.cssText='position:fixed;inset:0;z-index:90;display:none;'
  +'align-items:center;justify-content:center;'
  +'background:rgba(4,6,4,.55)';
 ov.innerHTML='<div style="width:min(94vw,460px);max-height:88vh;'
  +'overflow:auto;background:rgba(16,18,14,.97);'
  +'border:1px solid rgba(255,210,120,.5);border-radius:14px;'
  +'padding:12px;color:#ffe9c4;font:600 13px system-ui" '
  +'id="sl79Body"></div>';
 ov.addEventListener('click',e=>{if(e.target===ov)close79()});
 document.body.append(ov);return ov}
function close79(){const ov=document.getElementById('sl79Ov');
 if(ov)ov.style.display='none';openIdx=-1}
function btn79(parent,txt,fn,dis){const b=document.createElement('button');
 b.textContent=txt;b.disabled=!!dis;
 b.style.cssText='min-height:32px;border-radius:9px;'
  +'border:1px solid rgba(255,210,120,.45);'
  +'background:rgba(60,44,16,.85);color:#ffe9c4;'
  +'font:700 12px system-ui;padding:4px 9px;cursor:pointer;'
  +(dis?'opacity:.45':'');
 b.onclick=()=>{fn();render79()};parent.append(b);return b}
function render79(){if(openIdx<0)return;
 const j=SL2.jeeps[openIdx];if(!j){close79();return}
 const body=document.getElementById('sl79Body');if(!body)return;
 const c=cargo(j),L=load79(j),o=order79();
 body.innerHTML='';
 const h=document.createElement('div');
 h.innerHTML='<b style="font-size:16px">📦 Transporterns skåp</b>'
  +'<br><small>Last '+L.v+'/'+CAPV+' volym · '+L.kg+'/'+CAPKG
  +' kg · '+(j.cargoLock?'🔒 låst':'🔓 olåst')
  +(j.cargoOwnerName?' · ägare '+j.cargoOwnerName:'')
  +'<br>Andra ser lasten. Stöld bara plundringstid '
  +'20:00–22:30 eller om skåpet är olåst. Lasten står kvar '
  +'i bilen om den går sönder.</small>';
 body.append(h);
 const bar=document.createElement('div');
 bar.style.cssText='height:8px;border-radius:5px;'
  +'background:rgba(255,255,255,.14);margin:8px 0;overflow:hidden';
 bar.innerHTML='<div style="height:100%;width:'
  +Math.min(100,L.v/CAPV*100)+'%;background:'
  +(L.v/CAPV>.9?'#ff8a7a':L.v/CAPV>.65?'#ffd66a':'#9fe39a')
  +'"></div>';body.append(bar);
 for(const k in IT){const have=SL2[IT[k].f]|0;
  if(!have&&!c[k])continue;
  const row=document.createElement('div');
  row.style.cssText='display:flex;gap:5px;align-items:center;'
   +'margin:4px 0;flex-wrap:wrap';
  const lab=document.createElement('span');
  lab.style.cssText='flex:1;min-width:150px';
  lab.textContent=IT[k].i+' '+IT[k].n+' · skåp '+c[k]
   +' · väska '+have;row.append(lab);
  btn79(row,'Lasta 1',()=>put79(openIdx,k,1),!have);
  btn79(row,'Lasta allt',()=>put79(openIdx,k,9999),!have);
  btn79(row,'Ta 1',()=>take79(openIdx,k,1),!c[k]||!canTake79(j));
  btn79(row,'Ta allt',()=>take79(openIdx,k,9999),
   !c[k]||!canTake79(j));
  body.append(row)}
 const acts=document.createElement('div');
 acts.style.cssText='display:flex;gap:6px;flex-wrap:wrap;'
  +'margin-top:10px';
 if(mine79(j))btn79(acts,j.cargoLock
  ?'🔓 Lämna olåst':'🔒 Lås skåpet',()=>{
   j.cargoLock=j.cargoLock?0:1;
   if(!j.cargoOwner){j.cargoOwner=me79().code;
    j.cargoOwnerName=me79().name}
   msg(j.cargoLock?'🔒 Skåpet låst. Bara plundringstid '
    +'kan andra ta lasten.':'🔓 Skåpet olåst — vem som '
    +'helst kan ta lasten.');sync79()});
 body.append(acts);
 /* handelsordern */
 const oh=document.createElement('div');
 oh.style.cssText='margin-top:12px;border-top:1px solid '
  +'rgba(255,210,120,.3);padding-top:8px';
 if(o){oh.innerHTML='<b>🚐 Kolonins handelsorder</b><br>'
  +(o.done?'✅ Levererad idag av '+(o.doneBy||'')+'. '
    +'Ny order nästa speldygn.'
   :'Kolonin beställer: '+Object.entries(o.want)
     .map(([k,n])=>IT[k].i+' '+n+' '+IT[k].n.toLowerCase())
     .join(', ')+'.<br>Belöning: +'+o.inf+' inflytande, '
     +o.pay.ammo+' ammo'+(o.pay.fuel?', 1 bensindunk':'')
     +'.<br><small>Ta ordern, lasta i Älvudden, kör till '
     +'kolonin i Norrhamn. Lastad bil drar zombies extra och '
     +'lasten kan plundras 20:00–22:30.</small>'
     +(o.takenBy?'<br>Tagen av: '+o.takenName:''))}
 body.append(oh);
 const oacts=document.createElement('div');
 oacts.style.cssText='display:flex;gap:6px;flex-wrap:wrap;'
  +'margin-top:6px';
 if(o&&!o.done){
  if(!o.takenBy||o.takenBy===me79().code)
   btn79(oacts,o.takenBy?'🚐 Ordern är din'
    :'🚐 Ta handelsordern',()=>accept79(),!!o.takenBy);
  btn79(oacts,'🏰 Leverera vid kolonin',
   ()=>deliver79(openIdx),
   !(window.SL38&&SL38.inColony()))}
 btn79(oacts,'Stäng',()=>close79());
 body.append(oacts)}
function open79(idx){if(idx==null||idx<0)idx=nearJeep79();
 if(idx<0){msg('📦 Ingen transporter i närheten.');return false}
 openIdx=idx;el79().style.display='flex';render79();return true}
/* ---- HUD-knapp vid bilen + orderrad ---- */
function mk79(id,css){let e=document.getElementById(id);
 if(!e){e=document.createElement('button');e.id=id;
  e.style.cssText=css;document.body.append(e)}return e}
setInterval(()=>{try{
 const playing=document.body.classList.contains('playing')
  &&typeof P!=='undefined'&&P&&P.dead<=0;
 const idx=playing?nearJeep79():-1;
 const b=mk79('sl79Btn','position:fixed;z-index:47;'
  +'right:calc(max(8px,env(safe-area-inset-right)) + 8px);'
  +'bottom:calc(max(6px,env(safe-area-inset-bottom)) + 210px);'
  +'min-height:42px;border-radius:12px;'
  +'border:1px solid rgba(255,210,120,.55);'
  +'background:rgba(12,14,12,.72);color:#ffe9c4;'
  +'font:800 13px system-ui;padding:4px 12px;cursor:pointer');
 if(idx>=0&&(typeof slInJeep==='undefined'||slInJeep<0)){
  const L=load79(SL2.jeeps[idx]);
  b.textContent='📦 Skåp'+(L.n?' · last '+L.n:'');
  b.style.display='block';b.onclick=()=>open79(idx);
 }else b.style.display='none';
 /* orderrad: liten, under lagerkollen, bara med aktiv order */
 const pill=mk79('sl79Order','position:fixed;z-index:46;'
  +'top:calc(max(6px,env(safe-area-inset-top)) + 58px);'
  +'left:50%;transform:translateX(-50%);pointer-events:none;'
  +'background:rgba(10,14,10,.62);'
  +'border:1px solid rgba(160,200,255,.45);color:#dceaff;'
  +'border-radius:999px;padding:3px 10px;'
  +'font:700 11.5px system-ui;white-space:nowrap');
 const o=playing?order79():null;
 if(o&&!o.done&&o.takenBy===me79().code){
  const idx2=(typeof slInJeep!=='undefined'&&slInJeep>=0)
   ?slInJeep:nearJeep79();
  const c=idx2>=0?cargo(SL2.jeeps[idx2]):{};
  pill.textContent='🚐 Handelsorder: '
   +Object.entries(o.want).map(([k,n])=>IT[k].i+' '
    +(c[k]|0)+'/'+n).join(' · ')
   +(window.SL38&&SL38.inColony()?' · leverera vid skåpet!':'');
  pill.style.display='block';
 }else pill.style.display='none';
}catch(e){}},400);
/* lastad bil drar zombies extra (lukt från maten + tung last) */
setInterval(()=>{try{
 if(typeof slInJeep==='undefined'||slInJeep<0)return;
 const j=SL2.jeeps[slInJeep];if(!j)return;
 const L=load79(j);if(L.n<8)return;
 if(typeof mobs==='undefined')return;
 for(const m of mobs){if(m.dead||m.t>1)continue;
  const d=Math.hypot(m.x-j.x,m.y-j.y);
  if(d<620+L.n*4&&Math.random()<.5){
   m.aggro=1;m.hx=j.x;m.hy=j.y}}
}catch(e){}},2500);
/* 📦-etikett över lastad bil, synlig för andra */
try{const _ve79=v5Ents;v5Ents=function(ents,vis,tm){
 _ve79.apply(this,arguments);
 try{if(Z&&slOutdoor())for(const j of SL2.jeeps){
  if((j.z||'lindbyn')!==Z.z)continue;
  const L=load79(j);if(!L.n)continue;
  if(!vis({x:j.x,y:j.y},160))continue;
  ents.push({y:j.y+23,d:()=>{try{
   g.save();g.font='800 11px system-ui';
   g.textAlign='center';
   const t='📦 last '+L.n+(j.cargoLock?' 🔒':' 🔓');
   const w=g.measureText(t).width+12;
   g.fillStyle='rgba(10,12,10,.66)';
   g.beginPath();g.roundRect(j.x-w/2,j.y-118,w,17,8);g.fill();
   g.fillStyle='#ffe9c4';g.fillText(t,j.x,j.y-106);
   g.restore()}catch(e){}}})}}catch(e){}}}catch(e){}
window.SL79={open:open79,close:close79,put:put79,take:take79,
 load:idx=>load79(SL2.jeeps[idx]),cargo:idx=>cargo(SL2.jeeps[idx]),
 order:()=>order79(),accept:accept79,deliver:deliver79,
 near:nearJeep79,canTake:idx=>canTake79(SL2.jeeps[idx]),
 cap:{v:CAPV,kg:CAPKG}};
})();


/* ===== v81 · ZONER SAMMANKOPPLADE + SKYLTAR + GATUNAMN
   (Robin valde 1+3 2026-12-28, plus gatunamn)
   1 Sömlös gräns Älvudden-skogsväg-Norrhamn: kantkontinuerlig
     övergång ovan (sidoläge/fart/riktning behålls, grannzonen
     förinladdas, ingen laddning/teleport).
   3 Skyltar med avstånd längs vägen + gatunamnsskyltar i
     korsningar, gatunamn på minimapen och i uppdragsraden.
   Svenska namn. Bara omgivningen ritas (vis-urval). ===== */
(function(){
'use strict';
/* gatunamn: [läge, namn] vertikala (x) och horisontella (y) */
const STREETS={
 lindbyn:{v:[[97.5,'Norrvägen'],[159,'Hamnvägen'],[59,'Björkvägen']],
  h:[[105,'Älvvägen'],[84,'Centrumgatan'],[132,'Skolvägen'],
     [175,'Skogsbrynsvägen']]},
 vagen:{v:[[105.5,'Skogsvägen']],h:[]},
 norrhamn:{v:[[76,'Hamngatan'],[136,'Västra allén'],[196,'Kyrkogatan'],
   [256,'Skolgatan'],[316,'Torgallén'],[330.5,'Storgatan'],[416.5,'Kolonigatan'],
   [436,'Sjukhusgatan'],[496,'Östra allén'],[556,'Industrigatan'],
   [616,'Ringvägen']],
  h:[[76,'Norra allén'],[136,'Apoteksgatan'],[196,'Polisgatan'],
   [256,'Marknadsgatan'],[316,'Torggatan'],[376,'Portgatan'],
   [436,'Hamnallén'],[496,'Verkstadsgatan'],[556,'Södra allén'],
   [616,'Sydgatan']]}};
function streetAt(z,tx,ty){
 const S=STREETS[z];if(!S)return null;
 let best=null,bd=1e9;
 for(const [x,n] of S.v){const d=Math.abs(tx-x);
  if(d<bd){bd=d;best={n,dir:'v',at:x}}}
 for(const [y,n] of S.h){const d=Math.abs(ty-y);
  if(d<bd){bd=d;best={n,dir:'h',at:y}}}
 return bd<=16?best:null;
}
function crossAt(z,tx,ty){
 const S=STREETS[z];if(!S)return null;
 let bv=null,bh=null,bd=1e9,be=1e9;
 for(const [x,n] of S.v){const d=Math.abs(tx-x);
  if(d<bd){bd=d;bv=n}}
 for(const [y,n] of S.h){const d=Math.abs(ty-y);
  if(d<be){be=d;bh=n}}
 return (bv&&bh&&bd<=14&&be<=14)?bv+' / '+bh:null;
}
/* skyltar: [zon,x,y,rader] i rutor, vid vägkanten */
const SIGNS=[
 ['lindbyn',102,16,['Norrhamn 2,5 km ↑','Kolonin 3,7 km ↑']],
 ['lindbyn',102,44,['Norrvägen','Centrum ↓']],
 ['lindbyn',102,100,['Älvvägen / Norrvägen']],
 ['lindbyn',164,100,['Hamnvägen / Älvvägen']],
 ['lindbyn',102,140,['Skolvägen']],
 ['vagen',112,196,['Älvudden 0,5 km ↓','Norrhamn 2 km ↑']],
 ['vagen',112,120,['Norrhamn 1,2 km ↑','Älvudden 1,3 km ↓']],
 ['vagen',112,60,['Bensinmacken →','Norrhamn 0,8 km ↑']],
 ['vagen',112,16,['Norrhamn 0,3 km ↑','Kolonin 1,5 km ↑']],
 ['vagen',112,72,['← Skogsvaktarstugan','Grusväg över älven']],
 ['vagen',106,128,['Sågen →','Grusväg']],
 ['vagen',119,164,['← Öde torp','Jaktstugan →']],
 ['vagen',121,34,['← Öde hus','Bondgården →']],
 ['norrhamn',338,648,['Älvudden 2,5 km ↓','Kolonin 1,2 km ↑']],
 ['norrhamn',322,600,['Storgatan','Kolonin ↑']],
 ['norrhamn',322,380,['Portgatan','Koloniporten →']],
 ['norrhamn',382,380,['Kolonigatan / Portgatan']],
 ['norrhamn',322,322,['Storgatan / Torggatan','Stortorget']],
 ['norrhamn',442,322,['Sjukhusgatan','Sjukhuset ↑']],
 ['norrhamn',82,322,['Hamngatan','Hamnen ←']],
 ['norrhamn',202,202,['Kyrkogatan / Polisgatan']],
 ['norrhamn',442,442,['Sjukhusgatan / Hamnallén']]];
function drawSign(x,y,lines){
 g.save();
 g.fillStyle='rgba(0,0,0,.35)';
 g.beginPath();g.ellipse(x,y+3,16,5,0,0,7);g.fill();
 g.fillStyle='#5a4632';g.fillRect(x-2.5,y-34,5,38);
 const w=Math.max(...lines.map(t=>t.length))*7.4+18;
 const h=lines.length*17+10;
 g.shadowColor='rgba(190,255,210,.55)';g.shadowBlur=14;g.fillStyle='#256b45';g.strokeStyle='#eef6ea';g.lineWidth=2.5;
 g.beginPath();g.roundRect(x-w/2,y-34-h,w,h,4);g.fill();g.stroke();g.shadowBlur=0;
 g.fillStyle='#f2f6ee';g.font='800 12.5px system-ui';
 g.textAlign='center';
 lines.forEach((t,i)=>g.fillText(t,x,y-34-h+19+i*17));
 g.restore();
}
try{const _ve81=v5Ents;v5Ents=function(ents,vis,tm){ /* over-lager: reflekterande skylt syns i mörker */
 _ve81.apply(this,arguments);
 try{
  if(!Z)return;
  for(const [z,sx,sy,lines] of SIGNS){
   if(z!==Z.z)continue;
   const x=sx*T,y=sy*T;
   if(!vis({x,y},820))continue;
   ents.push({y:y+4,d:(()=>()=>drawSign(x,y,lines))()});
  }
 }catch(e){}
}}catch(e){}
/* gatunamn på minimapen: aktuell gata (+ korsning) nertill,
   och skyltpunkter längs rutten */
try{const _mini81=mini;mini=function(){
 _mini81.apply(this,arguments);
 try{
  if(!Z||typeof mc==='undefined'||typeof P==='undefined'||!P)return;
  const s=208,span=40,k=s/span,tx=P.x/T,ty=P.y/T;
  const X=t=>(t-tx)*k+s/2,Y=t=>(t-ty)*k+s/2;
  mc.save();mc.beginPath();mc.rect(0,0,s,s);mc.clip();
  mc.fillStyle='#ffe9a8';
  for(const [z,sx,sy] of SIGNS){
   if(z!==Z.z)continue;
   const px=X(sx),py=Y(sy);
   if(px<-4||py<-4||px>s+4||py>s+4)continue;
   mc.beginPath();mc.arc(px,py,2.6,0,6.29);mc.fill();
  }
  const st=streetAt(Z.z,tx,ty),cr=crossAt(Z.z,tx,ty);
  const label=cr||(st?st.n:null);
  if(label){
   mc.font='800 11px system-ui';mc.textAlign='center';
   const w=mc.measureText(label).width+16;
   mc.fillStyle='rgba(16,24,18,.78)';
   mc.beginPath();mc.roundRect(s/2-w/2,42,w,18,9);mc.fill();
   mc.fillStyle='#eaf4e2';mc.fillText(label,s/2,55);
  }
  mc.restore();
 }catch(e){}
}}catch(e){}
/* gatunamn i uppdragsraden: vilken gata målet ligger vid */
setInterval(()=>{
 try{
  const el=document.getElementById('sl78Quest');
  if(!el||el.style.display==='none'||!el.textContent)return;
  if(el.textContent.includes('· via '))return;
  if(typeof SL2==='undefined'||!SL2.quest39||!window.SL39)return;
  const q=SL39.quests.find(x=>x.id===SL2.quest39.id);
  if(!q)return;
  const from=SL39.colonists.find(c=>c.id===q.from);
  if(!from)return;
  const p=SL39.pos(from.id);
  const st=streetAt('norrhamn',p.x/T,p.y/T);
  if(st)el.textContent+=' · via '+st.n;
 }catch(e){}
},200);
/* reflekterande skyltar ritas efter mörkerlagret */
try{const _dark81=drawWeather;drawWeather=function(){
 _dark81.apply(this,arguments);
 try{
  if(!Z||typeof camX==='undefined')return;
  for(const [z,sx,sy,lines] of SIGNS){
   if(z!==Z.z)continue;
   const x=sx*T,y=sy*T;
   if(Math.abs(x-P.x)>820||Math.abs(y-P.y)>620)continue;
   g.save();g.translate(-camX,-camY);drawSign(x,y,lines);g.restore();
  }
 }catch(e){}
}}catch(e){}
window.SL86={branches:()=>window.SL86_BRANCHES,riverVagen:window.SL86_RIVER_VAGEN,riverNH:window.SL86_RIVER_NH,houses:()=>window.SL86_HOUSES};
window.SL81={streetAt,crossAt,signs:()=>SIGNS.length,signList:()=>SIGNS,
 street:()=>{try{return streetAt(Z.z,P.x/T,P.y/T)}catch(e){return null}}};
})();

})();

/* ===== v83 · Smygande spelare dold för motståndare (Robin
   2026-12-28): smyger en spelare ser motståndare varken namn
   eller hp-bar (och ingen minimap-prick) om spelaren inte är
   i combat. Lagkamrater ser alltid namn/hp. Combat = gett
   eller tagit skada (zombie eller PvP) senaste 6 s, eller
   zombie med aggro nära; avslöjar namn/hp, smyga igen efter
   striden döljer på nytt när combat-tiden gått ut. Eget
   namn/hp syns för en själv som förut (staplarna uppe vänster).
   Combat-flaggan följer med i look-paketet (lk.slCbt) så alla
   ser samma sak; mottagaren avslöjar dessutom lokalt vid
   hp-fall/sving hos peern (äldre klienter utan flaggan). */
(function(){
let combatUntil=0;
const now=()=>performance.now();
const mark=()=>{combatUntil=now()+6000};
try{const _h=hurtP;hurtP=function(d){const r=_h.apply(this,arguments);
 if(d>0&&P&&P.dead<=0)mark();return r}}catch(e){}
try{const _p=pvpHit;pvpHit=function(){mark();
 return _p.apply(this,arguments)}}catch(e){}
try{const _m=hitMob;hitMob=function(){mark();
 return _m.apply(this,arguments)}}catch(e){}
function inCombat(){
 if(now()<combatUntil)return true;
 try{for(const m of mobs)if(m&&!m.dead&&m.aggro
   &&Math.hypot(m.x-P.x,m.y-P.y)<220)return true}catch(e){}
 return false}
try{const _lk=lkFull;lkFull=function(){
 const o=_lk.apply(this,arguments);
 try{if(o){if(inCombat())o.slCbt=1;else delete o.slCbt}}catch(e){}
 return o}}catch(e){}
try{const _fl=fixLook;fixLook=function(l){
 const o=_fl.apply(this,arguments);
 try{if(l&&l.slCbt)o.slCbt=1}catch(e){}
 return o}}catch(e){}
/* mottagarlokal avslöjning: hp-fall eller sving hos peern */
const seen=new Map(); /* id -> {hp,until} */
setInterval(()=>{try{
 if(typeof peers==='undefined')return;
 for(const q of peers.values()){
  if(!q)continue;
  const e=seen.get(q.id)||{hp:q.hp,until:0};
  if(q.hp<e.hp-.001||q.swing>0)e.until=now()+6000;
  e.hp=q.hp;seen.set(q.id,e);
 }
}catch(e){}},200);
function isMate(q){
 try{if(P.party&&P.party.mem.some(x=>x.p===q.id))return true}catch(e){}
 try{return SL25.state().members.some(m=>m.uid===q.by)}catch(e){}
 return false}
function hideTag(q){
 try{
  if(!q||!q.lk||!q.lk.slSneak)return false; /* smyger inte */
  if(isMate(q))return false;                /* lag ser alltid */
  if(q.lk.slCbt)return false;               /* i combat: avslöjad */
  const e=seen.get(q.id);
  if(e&&now()<e.until)return false;         /* lokal combat */
  return true;
 }catch(e){return false}}
function hideDot(q){return !isMate(q)} /* motståndare aldrig på minimap, lag kvar (v78-overlay) */
window.SL83={hideTag,hideDot,inCombat,mark,steps:()=>steps.length,
 combatLeft:()=>Math.max(0,combatUntil-now())};
})();

/* ===== v83b · Fotsteg i stället för motståndare på minimap
   (Robin 2026-12-28): motståndare syns aldrig på minimapen
   (lagmedlemmar kvar), i stället lämnar andra spelare
   fotstegsspår i världen: riktning ur tå/häl-formen och
   färskhet ur styrkan (färska mörka, bleknar på ~25 s).
   Smygande lämnar mycket svagare och glesare spår. Egna
   fotsteg ritas inte. */
(function(){
const steps=[];window.__sl83steps=steps;
const last=new Map();
setInterval(()=>{try{
 if(typeof peers==='undefined'||typeof Z==='undefined'||!Z)return;
 for(const q of peers.values()){
  if(!q||q.z!==Z.z||q.dead)continue;
  const e=last.get(q.id);
  if(!e){last.set(q.id,{x:q.x,y:q.y,side:1});continue}
  const dx=q.x-e.x,dy=q.y-e.y,d=Math.hypot(dx,dy);
  const sneak=q.lk&&q.lk.slSneak;
  const stride=sneak?64:34;
  if(d>=stride){
   const a=Math.atan2(dy,dx);e.side=-e.side;
   const px=-Math.sin(a)*7*e.side,py=Math.cos(a)*7*e.side;
   steps.push({x:q.x+px,y:q.y+py,a,t:performance.now(),
    sneak:!!sneak,z:q.z});
   e.x=q.x;e.y=q.y;
   if(steps.length>240)steps.splice(0,steps.length-240);
  }
 }
 const cut=performance.now()-25000;
 while(steps.length&&steps[0].t<cut)steps.shift();
}catch(e){}},120);
function drawSteps(){
 try{
  if(typeof Z==='undefined'||!Z)return;
  const now=performance.now();
  g.save();g.translate(-camX,-camY);
  for(const s of steps){
   if(s.z!==Z.z)continue;
   const age=(now-s.t)/25000;if(age>=1)continue;
   const base=s.sneak?.16:.5;
   const al=base*(1-age);
   g.save();g.translate(s.x,s.y);g.rotate(s.a);
   g.fillStyle='rgba(28,20,12,'+al.toFixed(3)+')';
   g.beginPath();g.ellipse(3,0,6.5,3.4,0,0,7);g.fill(); /* tå */
   g.beginPath();g.ellipse(-5,0,3.6,2.8,0,0,7);g.fill(); /* häl */
   g.restore();
  }
  g.restore();
 }catch(e){}}
try{const _d=drawMobIcons;drawMobIcons=function(){
 drawSteps();return _d.apply(this,arguments)}}catch(e){}
window.SL83steps={count:()=>steps.length,
 list:()=>steps.map(s=>({x:s.x,y:s.y,a:s.a,sneak:s.sneak,
  age:Math.round((performance.now()-s.t)/1000)}))};
})();


/* ===== v86b/v95-v98 · ÖVERLEVNADSLEVEL (Robin 2026-12-28): dör man
   förlorar man sin level. Level betyder inget för styrka,
   bara indikation hur länge man levt aktivt i ett liv.
   v98: Lv60 tar exakt 40 timmar AKTIV tid (144 000 s).
   Aktiv tid räknas bara vid produktiv aktivitet: rörelse
   (gång/smyg/körning), strid, loot, craft, fiske, jakt,
   uppdrag eller handel (saker/guld i väskan ändras).
   Står man stilla/AFK i staden pausar levelklockan efter
   45 s nådatid (panel/crafting hinner läsas); HUD visar
   "pausad (AFK)". Varje level kräver mer tid än förra.
   Trappa per tio levels: 1-10 0,5 tim, 10-20 1 tim,
   20-30 2 tim, 30-40 4 tim, 40-50 7 tim, 50-60 25,5 tim.
   Lv55-60 tar exakt lika lång tid som Lv1-55: 72 000 s
   (20 timmar) vardera. Totalt 144 000 s = 40 timmar.
   Tid till nästa level visas i HUD vid Lv, stapeln visar
   framsteg inom aktuell level. Nollställs vid död, död/
   offline/AFK räknas inte. Visas Lv 60 Namn vid health
   bar, andra ser den via peer-paketets level, smygande
   dold som namn/hp. XP ger ingen level. */
(function(){
const MAXLV=60;
const needOf=lv=>{if(lv>=MAXLV)return 0;
 if(lv<10)return 100+25*(lv-1);          /* 1-10: 1 800 s = 0,5 tim */
 if(lv<20)return 315+10*(lv-10);         /* 10-20: 3 600 s = 1 tim */
 if(lv<30)return 630+20*(lv-20);         /* 20-30: 7 200 s = 2 tim */
 if(lv<40)return 1260+40*(lv-30);        /* 30-40: 14 400 s = 4 tim */
 if(lv<50)return 2340+40*(lv-40);        /* 40-50: 25 200 s = 7 tim */
 if(lv<55)return 3600+180*(lv-50);       /* 50-55: 19 800 s = 5,5 tim */
 return 12600+900*(lv-55)};              /* 55-60: 72 000 s = 20 tim = lika mycket som 1-55 */
const CUM=[0,0];for(let lv=1;lv<MAXLV;lv++)CUM[lv+1]=CUM[lv]+needOf(lv);
const TOTAL=CUM[MAXLV];
function lvlOf(sec){sec=Math.max(0,sec||0);let lv=1;
 while(lv<MAXLV&&sec>=CUM[lv+1])lv++;return lv}
function info(sec){sec=Math.max(0,sec||0);const lv=lvlOf(sec);
 const start=CUM[lv],need=needOf(lv),into=Math.min(need,sec-start);
 return{level:lv,sec:sec,into:into,need:need,
  nextIn:lv>=MAXLV?0:Math.max(0,CUM[lv+1]-sec),
  progress:lv>=MAXLV?1:(need?into/need:1),total:TOTAL,active:(typeof activeNow==='undefined'?true:activeNow)}}
function fmt(sec){sec=Math.ceil(Math.max(0,sec||0));
 if(sec<60)return sec+' s';const m=Math.ceil(sec/60);
 if(m<60)return m+' min';const h=Math.floor(m/60),r=m%60;
 return h+' tim'+(r?' '+r+' min':'')}
function sync(msgUp){
 try{
  if(typeof hero==='undefined'||!hero)return;
  if(SL2.survSec==null)SL2.survSec=0;
  const lv=lvlOf(SL2.survSec);
  if(hero.lvl!==lv){
   const up=lv>hero.lvl;hero.lvl=lv;hero.xp=0;hero.sp=0;
   try{dirty=1;save()}catch(e){}
   if(msgUp&&up&&typeof msg==='function'){
    const inf=info(SL2.survSec);
    msg('Lv '+lv+' — aktiv tid '+fmt(SL2.survSec)+' i ett liv.'
     +(lv<MAXLV?'':' Maxlevel.')
     +' Level ger ingen styrka, dör du börjar den om.')}
   try{if(typeof hud==='function')hud(true)}catch(e){}
  }
 }catch(e){}
}
try{const _gx=gainXp;gainXp=function(){sync(false);return 0}}catch(e){}
try{const _die=die;die=function(){
 const r=_die.apply(this,arguments);
 try{SL2.survSec=0;if(typeof hero!=='undefined'&&hero){hero.lvl=1;hero.xp=0}
  try{localStorage.setItem('sl_state_v4',JSON.stringify(SL2))}catch(e){}drawHUD()}catch(e){}
 return r}}catch(e){}
/* v98 aktiv tid: produktiv aktivitet ger 45 s nådatid, sedan paus */
let lastProd=performance.now(),lastPX=null,lastPY=null,lastSnap='',activeNow=true,lastActSeen=null,lastSwingSeen=null;
const SNAPK=['food','water','med','bandage','mat','book','ammo','arrows','arrowsWood','fuelCan','cloth','stick','stone','torch','battery','rawWater','safeWater','rawFood','cooked','berry','mushroom','fish','sheet','backpack','rod','barr','gen','baseHouse'];
function snap98(){try{let t='';for(const k of SNAPK)t+=(SL2[k]||0)+',';
 t+='|'+JSON.stringify(SL2.store||{})+'|'+Object.keys(SL2.lootTaken||{}).length
  +'|'+JSON.stringify(SL2.skills||SL2.skill||'')+'|'+((typeof hero!=='undefined'&&hero)?(hero.gold||0)+','+((hero.bag||[]).length):'');
 return t}catch(e){return ''}}
function productive98(){
 const now=performance.now();let prod=false;
 try{
  if(lastPX!=null&&Math.hypot(P.x-lastPX,P.y-lastPY)>3)prod=true; /* rörelse/körning */
  lastPX=P.x;lastPY=P.y;
  if(P.lastAct!==lastActSeen){lastActSeen=P.lastAct;if(now-(P.lastAct||-1e9)<6000)prod=true} /* strid: ny träff/skada */
  if(P.swingT!==lastSwingSeen){lastSwingSeen=P.swingT;if(now-(P.swingT||-1e9)<3000)prod=true}
  if(typeof atkHeld!=='undefined'&&atkHeld)prod=true; /* sikta/slå */
  if(typeof joy!=='undefined'&&joy&&Math.hypot(joy.dx||0,joy.dy||0)>8)prod=true;
  if(typeof keys!=='undefined'&&keys&&keys.size){for(const k of keys)
   if(/^(Key[WASD]|Arrow|Shift)/.test(k)){prod=true;break}}
  const sn=snap98();if(lastSnap&&sn!==lastSnap)prod=true; /* loot/craft/fiske/jakt/uppdrag/handel */
  lastSnap=sn;
 }catch(e){}
 if(prod)lastProd=now;
 activeNow=now-lastProd<45000;
 return activeNow}
let tick=0;
setInterval(()=>{
 try{
  if(typeof hero==='undefined'||!hero||typeof P==='undefined'||!P)return;
  if(!document.body.classList.contains('playing'))return;
  if(P.dead>0)return; /* död tid räknas inte */
  if(productive98())SL2.survSec=(SL2.survSec||0)+1; /* AFK pausar */
  sync(true);
  if(++tick%5===0)try{if(typeof hud==='function')hud(true)}catch(e){} /* tid till nästa level tickar */
  if(tick%10===0)try{localStorage.setItem('sl_state_v4',JSON.stringify(SL2))}catch(e){}
 }catch(e){}
},1000);
sync(false);
const api={level:()=>lvlOf(SL2.survSec),sec:()=>SL2.survSec||0,
 need:needOf,cum:lv=>CUM[Math.max(1,Math.min(MAXLV,lv|0||1))],
 total:TOTAL,info:()=>info(SL2.survSec),fmt:fmt,
 nextIn:()=>info(SL2.survSec).nextIn,
 progress:()=>info(SL2.survSec).progress,
 setSec:v=>{SL2.survSec=Math.max(0,v|0);sync(false);
  try{localStorage.setItem('sl_state_v4',JSON.stringify(SL2))}catch(e){}
  try{if(typeof hud==='function')hud(true)}catch(e){}
  return lvlOf(SL2.survSec)}};
api.active=()=>activeNow;api.idleAgo=()=>Math.round((performance.now()-lastProd)/1000);
api.setIdle=sec=>{lastProd=performance.now()-(sec||0)*1000;activeNow=performance.now()-lastProd<45000;try{if(typeof hud==='function')hud(true)}catch(e){}return activeNow};
window.SL86level=api;window.SL95level=api;window.SL96level=api;window.SL97level=api;window.SL98level=api;
})();


/* ===== v87 · INFEKTION = FÖRVANDLING (Robin 2026-12-28):
   Det finns inget botemedel. Bett (bara vid grepp, BLOCK
   räddar) ger infektion som stiger ~3%/min till 100% =
   förvandling. Medicin bromsar bara (3 min långsammare).
   Dör man infekterad (förvandling eller skjuten som
   försiktighet): utanför kolonin spawnar 5 zombies vid
   kroppen, inne i kolonin förvandlas kroppen till en zombie
   som hotar kolonin — vakter skjuter, kolonister varnar.
   Infekterade spelare får skjutas av eget lag och andra
   utan straff (enemyPeer i 3-strid + PvP-skydden ovan),
   ☣% syns över dem. Klientstyrt som resten. ===== */
(function(){
let lastSpawn={key:'',t:0},guardCd=0,warnedAt=0;
function inCol(x,y){try{return !!(window.SL38&&SL38.inColony(x,y))}catch(e){return false}}
function spawnZ(x,y,turned){
 try{
  const m=mkMobFrom(1,turned?5:3,x,y,{cid:''});
  if(!m)return null;
  m.aggro=1;m.hx=x;m.hy=y;
  if(turned){m.slTurned=1;m.sl28norm=1; /* annars kapar sl28Norm livet */
   m.mhp=m.hp=Math.round(m.mhp*2.2);
   m.dmg=Math.round(m.dmg*1.5);m.sp=Math.max(m.sp,42)}
  mobs.push(m);return m;
 }catch(e){return null}
}
function onInfectedDeath(x,y,z,inf){
 const now=Date.now();
 const key=z+':'+(z==='norrhamn'&&inCol(x,y)?'koloni':'ute');
 if(lastSpawn.key===key&&now-lastSpawn.t<1500)return 0;
 lastSpawn={key,t:now};
 let n=0;
 if(z==='norrhamn'&&inCol(x,y)){
  if(spawnZ(x,y,true))n=1;
  msg('☣ Kroppen förvandlades inne i kolonin! Vakter och kolonister — döda den innan den tar någon!');
  try{const c=SL38.get();c.turned87={x:Math.round(x),y:Math.round(y),
   t:Date.now(),by:(typeof uid!=='undefined'?uid:'')};
   SL38.push('☣ En infekterad förvandlades inne i kolonin!')}catch(e){}
 }else{
  for(let i=0;i<5;i++){
   const a=i/5*Math.PI*2+.5;
   if(spawnZ(x+Math.cos(a)*110,y+Math.sin(a)*80,false))n++;
  }
  msg('☣ Infektionen ('+Math.round(inf)+'%) drog till sig '+n+' zombies vid kroppen!');
 }
 return n;
}
/* förvandlad i kolonin måste kunna röra sig trots safe-zonen
   (move() blockerar mobs i safeAt) */
try{const _mv87=move;move=function(e,dx,dy,mob){
 if(e&&e.slTurned&&typeof Z!=='undefined'&&Z&&Z.safe){
  const sv=Z.safe;Z.safe=null;
  try{return _mv87.apply(this,arguments)}finally{Z.safe=sv}}
 return _mv87.apply(this,arguments)}}catch(e){}
try{const _die87=die;die=function(){
 const inf=(typeof SL2!=='undefined'&&SL2.inf)||0;
 const x=P?P.x:0,y=P?P.y:0,z=(typeof Z!=='undefined'&&Z)?Z.z:'';
 const r=_die87.apply(this,arguments);
 try{if(inf>0)onInfectedDeath(x,y,z,inf)}catch(e){}
 return r}}catch(e){}
/* vakter + kolonister reagerar på förvandlad i kolonin */
setInterval(()=>{try{
 if(typeof Z==='undefined'||!Z||Z.z!=='norrhamn'
  ||typeof mobs==='undefined')return;
 let t=mobs.find(m=>m&&m.slTurned&&inCol(m.x,m.y));
 if(!t){
  /* delad förvandling: annan klients kropp hotar även här */
  try{const f=SL38.get().turned87;
   if(f&&Date.now()-f.t<600000&&inCol(f.x,f.y)){
    t=spawnZ(f.x,f.y,true);
    if(t)msg('☣ En förvandlad zombie är inne i kolonin!')}
  }catch(e){}
 }
 if(!t)return;
 /* jakt: motorn ger ingen aggro mot spelare i safe-zonen,
    förvandlade jagar själv närmaste spelare/kolonist */
 try{
  let tx=null,ty=null,bd=1e12;
  if(typeof P!=='undefined'&&P&&P.dead<=0&&inCol(P.x,P.y)){
   tx=P.x;ty=P.y;bd=Math.hypot(P.x-t.x,P.y-t.y)}
  if(window.SL39&&SL39.colonists)for(const c of SL39.colonists){
   const cp=SL39.pos(c.id);if(!cp||cp.sleeping)continue;
   const d=Math.hypot(cp.x-t.x,cp.y-t.y);
   if(d<bd){bd=d;tx=cp.x;ty=cp.y}}
  if(tx!=null&&bd>46){
   const a=Math.atan2(ty-t.y,tx-t.x);
   t.aggro=1;t.face=a;
   move(t,Math.cos(a)*17,Math.sin(a)*17,1);
  }else if(tx!=null&&bd<=46&&tx===P.x){
   /* når spelaren: klösning via vanlig skadeväg, bett bara grepp */
   if(!t.sl87claw||Date.now()-t.sl87claw>1600){
    t.sl87claw=Date.now();try{hurtP(t.dmg||12,false)}catch(e){}}
  }
 }catch(e){}
 if(t.dead){try{const c=SL38.get();if(c.turned87){c.turned87=null;
  SL38.push('🏰 Den förvandlade i kolonin är död.')}}catch(e){}return}
 const now=Date.now();
 if(now-warnedAt>9000){warnedAt=now;
  msg('🏰 Vakter! En förvandlad zombie är inne i kolonin — skjut den!')}
 if(now<guardCd)return;
 guardCd=now+1300;
 /* Maja/Olle vid porten skjuter om vakterna har ammo */
 let ammoOk=true;
 try{ammoOk=!(window.SL73&&SL73.state&&SL73.state().guardAmmo===0)}catch(e){}
 if(!ammoOk)return;
 let gx=416.5*T,gy=352*T;
 try{const gp=window.SL39&&SL39.pos('maja');
  if(gp&&gp.x){gx=gp.x;gy=gp.y}}catch(e){}
 try{fxAdd({k:'beam',x1:gx,y1:gy-24,x2:t.x,y2:t.y-24,
  c:'#ffd84a',t:.18,m:.18})}catch(e){}
 try{snd('shot')}catch(e){}
 const dmg=14+Math.random()*10;
 /* direkt hp: hitMob skalar med spelarens skada (220/hit i test) */
 t.hp-=dmg;t.hit=.2;if(t.hp<=0){t.hp=0;t.dead=1}
 try{pop(t.x,t.y-70,'🏰 Vakt -'+Math.round(dmg),'#ffd84a')}catch(e){}
}catch(e){}},400);
/* ☣% varning över infekterade spelare */
try{const _d87=drawMobIcons;drawMobIcons=function(){
 const r=_d87.apply(this,arguments);
 try{
  if(typeof peers==='undefined'||typeof Z==='undefined'||!Z)return r;
  for(const q of peers.values()){
   if(!q||q.z!==Z.z||q.dead||!q.lk||!(q.lk.slInf>0))continue;
   const sx=q.x-camX,sy=q.y-camY-104;
   if(sx<-60||sy<-40||sx>innerWidth+60||sy>innerHeight+40)continue;
   g.save();g.font='800 13px system-ui';g.textAlign='center';
   g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.8)';
   const txt='☣ '+Math.round(q.lk.slInf)+'% infekterad';
   g.strokeText(txt,sx,sy);g.fillStyle='#8dff6a';g.fillText(txt,sx,sy);
   g.restore();
  }
 }catch(e){}
 return r}}catch(e){}
window.SL87={onInfectedDeath,spawnZ,inCol,
 turned:()=>typeof mobs==='undefined'?0:
  mobs.filter(m=>m&&m.slTurned&&!m.dead).length,
 slowLeft:()=>Math.max(0,((SL2.infSlowUntil||0)-Date.now())/1000)};
})();


/* ===== v91 · LAGERORDNING MINIMAP + TITEL/PING (Robin 2026-12-28):
   vagen over marken men UNDER husen, bilen/figurer over vagen.
   Forut ritades vagarna (v71) EFTER husen (v44) och bilmarkoren
   (v11), sa vagen malades over hus och bil i minimapen. Nu ritas
   hus, bilmarkorer och spelarpricken om OVANPA vagarna som sista
   kartlager, i alla zoner. Varlden: mark -> vag (v5Floor) -> blod
   (marklagret) -> hus/bil/figurer (ents, y-sorterade) — bilen over
   mark och vag, blodet under bilen (v77).
   Titel/ikoner: gatunamnet flyttat fran titeln (y20 -> y42),
   bilmarkoren klams inte under titel-/pingfalten, och zonnamn +
   version upptill resp. ping/tid/fps nertill ritas om sist i egna
   morka falt sa inget overlappar eller doljer dem. ===== */
try{const _mini91=mini;mini=function(){
 _mini91.apply(this,arguments);
 try{
  if(!Z||typeof mc==='undefined'||typeof P==='undefined'||!P)return;
  const s=208,span=40,k=s/span,tx=P.x/T,ty=P.y/T;
  mc.save();mc.beginPath();mc.rect(0,0,s,s);mc.clip();
  /* hus ovanpa vagarna */
  if(typeof slOutdoor==='function'&&slOutdoor()
     &&window.SL91H){
   const[a,b]=window.SL91H.range(Z.z),hi=window.SL91H.at();
   for(let i=a;i<b;i++){const H=window.SL91H.H[i];
    const rx=(H.x0-tx)*k+s/2,ry=(H.y0-ty)*k+s/2,rw=H.w*k,rh=H.h*k;
    if(rx+rw<0||ry+rh<0||rx>s||ry>s)continue;
    mc.fillStyle=i===SL2.baseHouse?'#ffd34d'
     :i===hi?'#ffe9c4':'rgba(240,220,180,.92)';
    mc.fillRect(rx,ry,rw,rh);
    mc.strokeStyle='rgba(40,26,14,.9)';mc.lineWidth=1.4;
    mc.strokeRect(rx,ry,rw,rh);
    if(i===SL2.baseHouse){mc.font='13px sans-serif';
     mc.textAlign='center';mc.textBaseline='middle';
     mc.fillText('🏠',rx+rw/2,ry+rh/2);mc.textBaseline='alphabetic'}
   }
  }
  /* bilmarkorer ovanpa hus/vag, utanfor titel-/pingfalten */
  if(typeof SL2!=='undefined'&&SL2.jeeps
     &&typeof slOutdoor==='function'&&slOutdoor())
   for(const j of SL2.jeeps){if((j.z||'lindbyn')!==Z.z)continue;
    const bx=Math.max(13,Math.min(s-13,(j.x/T-tx)*k+s/2));
    const by=Math.max(76,Math.min(s-34,(j.y/T-ty)*k+s/2));
    mc.beginPath();mc.arc(bx,by,12,0,7);
    mc.fillStyle='rgba(253,246,224,.94)';mc.fill();
    mc.strokeStyle=SLJEEP_COLS[j.col%SLJEEP_COLS.length][1];
    mc.lineWidth=3;mc.stroke();
    mc.font='13px sans-serif';mc.textAlign='center';
    mc.textBaseline='middle';mc.fillText('🚙',bx,by+1);
    mc.textBaseline='alphabetic'}
  /* spelarpricken over allt pa kartan */
  mc.fillStyle='#fff';mc.strokeStyle='#1c4a7a';mc.lineWidth=2;
  mc.beginPath();mc.arc(s/2,s/2,4.4,0,6.29);mc.fill();mc.stroke();
  /* titel + version i eget morkt falt upptill */
  const zk=String(Z.z||'');
  const name=((typeof ZN!=='undefined'&&ZN[zk])
   ||(zk.startsWith('lindhus')?'Lindbyn':zk)).toUpperCase();
  const gr=mc.createLinearGradient(0,0,0,40);
  gr.addColorStop(0,'rgba(5,3,4,.88)');
  gr.addColorStop(.78,'rgba(5,3,4,.72)');
  gr.addColorStop(1,'rgba(5,3,4,0)');
  mc.fillStyle=gr;mc.fillRect(0,0,s,40);
  mc.textAlign='center';mc.textBaseline='middle';
  try{mc.letterSpacing='2px'}catch(e){}
  let fs=17;mc.font='800 '+fs+'px Cinzel,serif';
  while(mc.measureText(name).width>186&&fs>10){
   fs--;mc.font='800 '+fs+'px Cinzel,serif'}
  mc.shadowColor='rgba(0,0,0,.9)';mc.shadowBlur=4;mc.shadowOffsetY=1;
  mc.lineWidth=4;mc.strokeStyle='#000';mc.lineJoin='round';
  mc.strokeText(name,104,13);
  const gg=mc.createLinearGradient(0,3,0,24);
  gg.addColorStop(0,'#ffe9a8');gg.addColorStop(.5,'#f6c453');
  gg.addColorStop(1,'#c98f1f');
  mc.fillStyle=gg;mc.fillText(name,104,13);
  try{mc.letterSpacing='1px'}catch(e){}
  mc.font='700 10px Cinzel,serif';mc.globalAlpha=.95;mc.lineWidth=3;
  const vt='v'+(typeof BUILD!=='undefined'?BUILD:'');
  mc.strokeText(vt,104,29);mc.fillStyle='#fff';mc.fillText(vt,104,29);
  mc.globalAlpha=1;
  /* ping/tid/fps i eget morkt falt nertill */
  const gr2=mc.createLinearGradient(0,s,0,s-30);
  gr2.addColorStop(0,'rgba(5,3,4,.88)');
  gr2.addColorStop(.72,'rgba(5,3,4,.72)');
  gr2.addColorStop(1,'rgba(5,3,4,0)');
  mc.fillStyle=gr2;mc.fillRect(0,s-30,s,30);
  let tid='--:--';try{const d=new Date();
   tid=String(d.getHours()).padStart(2,'0')+':'
    +String(d.getMinutes()).padStart(2,'0')}catch(e){}
  const pv=window.__pingVal||null,rv=window.__rtcVal||null;
  const rtcOn=!!(rv&&rv.ms!=null&&Date.now()-rv.at<6000);
  const pt=rtcOn?rv.ms+' ms':(pv?pv.text:'— ms');
  const pc=rtcOn?rv.color:(pv?pv.color:'#a89c88');
  const showFps=typeof SETG==='undefined'||SETG.fps;
  const ft=showFps?Math.round(typeof fpsA!=='undefined'?fpsA:0)+' fps':null;
  const fc=(typeof fpsA!=='undefined'&&fpsA<38)?'#ff8a8a':'#fff';
  const segs=[{t:pt,c:pc,fs:12}]; /* v99: tiden visas i klockan upptill, inte dubbelt i minimapen */
  if(ft)segs.push({t:ft,c:fc,fs:12});
  const sep=' · ';
  mc.font='700 12px Cinzel,serif';const sw=mc.measureText(sep).width;
  let tot=sw*(segs.length-1);
  for(const g2 of segs){mc.font='700 '+g2.fs+'px Cinzel,serif';
   g2.w=mc.measureText(g2.t).width;tot+=g2.w}
  let x0=104-tot/2;mc.textAlign='left';mc.strokeStyle='#000';
  mc.lineWidth=3.5;
  segs.forEach((g2,i)=>{
   if(i){mc.font='700 12px Cinzel,serif';
    mc.strokeText(sep,x0,s-13);mc.fillStyle='#fff';
    mc.fillText(sep,x0,s-13);x0+=sw}
   mc.font='700 '+g2.fs+'px Cinzel,serif';
   mc.strokeText(g2.t,x0,s-13);mc.fillStyle=g2.c;
   mc.fillText(g2.t,x0,s-13);x0+=g2.w});
  mc.restore();
 }catch(e){}
}}catch(e){}
window.SL91={layerOrder:'mark>vag>blod>hus>bil/figurer'};


/* ===== v92 · MINIMAP LAGERORDNING HEL (Robin godkände listan
   2026-12-28, zombies inne i hus döljs tills spelaren ser dem).
   Rotorsak: zombies ritades i bas-mini() som lager ~7 av 20 och
   målades över av hus (x2), vägar, bilmarkörer (x2), koloniram,
   gatunamn och titel/ping (x2); pricken radie 4 på 208-canvas
   som visas ~92 px = ~1,8 px på mobilen.
   Nu ritas minimapen av EN funktion i godkänd ordning, underst
   till överst: hav, mark, vatten/älv, grannzonens kant, vägar,
   koloniram, hus/bas, skyltpunkter, zombies (röda med mörk kant,
   större, kluster störst), bilar, lagmedlemmar (motståndare
   aldrig), spelaren, gatunamn, zonnamn/version/ping/tid.
   Motorrester (invasion/demoncirkel, spårnoder, portaler,
   stationer, waypoints, dörrprickar, båtar, raidboss) och all
   dubbelritning är borta ur minimapen. Zombie inne i hus syns
   bara om spelaren är i samma hus eller ser den genom
   fönsterkonen (SL59.visible), samma princip som världen. ===== */
mini=function(){
 try{
  if(!Z||typeof mc==='undefined'||typeof P==='undefined'||!P)return;
  const s=208,span=40,k=s/span,tx=P.x/T,ty=P.y/T;
  const X=t=>(t-tx)*k+s/2,Y=t=>(t-ty)*k+s/2;
  mc.save();mc.beginPath();mc.rect(0,0,s,s);mc.clip();
  mc.imageSmoothingEnabled=false;
  /* 1 hav/utanför zonen */
  mc.fillStyle='#285a78';mc.fillRect(0,0,s,s);
  /* 2 mark + 3 vatten/älv (terrängbilden) */
  if(Z.mm)mc.drawImage(Z.mm,tx-span/2,ty-span/2,span,span,0,0,s,s);
  /* 4 grannzonens kant + mörkning */
  try{if(typeof miniNb==='function')miniNb()}catch(e){}
  /* vattenlinjer (älven) före vägarna så broar ligger över */
  if(Z.z==='norrhamn'&&window.SL86_RIVER_NH){
   mc.strokeStyle='#2a5a72';mc.lineWidth=4.4*k;mc.lineCap='round';
   mc.beginPath();
   for(let y=185;y<660;y+=8){const px=X(window.SL86_RIVER_NH(y)+.5),py=Y(y);
    y===185?mc.moveTo(px,py):mc.lineTo(px,py)}
   mc.stroke();
  }else if(Z.z==='vagen'&&window.SL86_RIVER_VAGEN){
   mc.strokeStyle='#2a5a72';mc.lineWidth=5*k;mc.lineCap='round';
   mc.beginPath();
   for(let y=2;y<208;y+=4){const px=X(window.SL86_RIVER_VAGEN(y)+.5),py=Y(y);
    y===2?mc.moveTo(px,py):mc.lineTo(px,py)}
   mc.stroke();
  }
  /* 5 vägar: asfalt och grus + mittlinjer (v71/v84/v85-geometri) */
  if(Z.z==='norrhamn'){
   mc.fillStyle='#2e3230';
   for(let a=76;a<660;a+=60){
    mc.fillRect(X(a-5),0,10*k,s);
    mc.fillRect(X(44),Y(a-5),616*k,10*k);
   }
   mc.fillRect(X(325.5),Y(360),10*k,s);       /* Storgatan */
   mc.fillRect(X(411.5),Y(352),10*k,29*k);    /* Kolonigatan */
   mc.strokeStyle='rgba(240,228,190,.85)';mc.lineWidth=1.4;
   mc.setLineDash([5,5]);
   for(let a=76;a<660;a+=60){
    mc.beginPath();mc.moveTo(X(a),0);mc.lineTo(X(a),s);mc.stroke();
    mc.beginPath();mc.moveTo(X(44),Y(a));mc.lineTo(s,Y(a));mc.stroke();
   }
   mc.beginPath();mc.moveTo(X(330.5),Y(360));mc.lineTo(X(330.5),s);mc.stroke();
   mc.setLineDash([]);
  }else if(Z.z==='vagen'){
   mc.strokeStyle='#a08a64';mc.lineWidth=2.6*k;mc.lineJoin='round';
   for(const path of (window.SL86_BRANCHES||[])){
    mc.beginPath();
    path.forEach(([px,py],i)=>i?mc.lineTo(X(px+.5),Y(py+.5)):mc.moveTo(X(px+.5),Y(py+.5)));
    mc.stroke()}
   const roadX=y=>105+Math.round(Math.sin(y/23)*9*Math.min(1,Math.min(y,210-y)/34));
   mc.strokeStyle='#33302a';mc.lineWidth=9*k;mc.lineCap='round';
   mc.beginPath();
   for(let y=2;y<208;y+=4){const px=X(roadX(y)+.5),py=Y(y);
    y===2?mc.moveTo(px,py):mc.lineTo(px,py)}
   mc.stroke();
   mc.strokeStyle='rgba(240,228,190,.8)';mc.lineWidth=1.3;
   mc.setLineDash([5,5]);mc.beginPath();
   for(let y=2;y<208;y+=4){const px=X(roadX(y)+.5),py=Y(y);
    y===2?mc.moveTo(px,py):mc.lineTo(px,py)}
   mc.stroke();mc.setLineDash([]);
  }else if(Z.z==='lindbyn'){
   mc.fillStyle='#4a4238';
   mc.fillRect(X(94),0,7*k,150*k);            /* Norrvägen */
   mc.fillRect(X(30),Y(102),166*k,7*k);       /* Älvvägen */
   mc.fillRect(X(156),Y(44),7*k,106*k);       /* Hamnvägen */
   mc.fillRect(X(56),Y(140),7*k,38*k);        /* Björkvägen */
   mc.fillRect(X(30),Y(172),31*k,7*k);
  }
  /* 6 koloniram under byggnaderna */
  if(Z.z==='norrhamn'){
   mc.strokeStyle='#ffd66a';mc.lineWidth=2;
   mc.strokeRect(X(386),Y(292),61*k,68*k);
   mc.fillStyle='#ffd66a';mc.font='700 10px system-ui';
   mc.textAlign='center';mc.textBaseline='alphabetic';
   mc.fillText('🏰',Math.max(10,Math.min(s-10,X(416))),
    Math.max(48,Math.min(s-34,Y(292)-3)));
  }
  /* 7 hus, huset man är i ljusare, basen guld med 🏠 */
  if(typeof slOutdoor==='function'&&slOutdoor()&&window.SL91H){
   const[a,b]=window.SL91H.range(Z.z),hi=window.SL91H.at();
   for(let i=a;i<b;i++){const H=window.SL91H.H[i];
    const rx=(H.x0-tx)*k+s/2,ry=(H.y0-ty)*k+s/2,rw=H.w*k,rh=H.h*k;
    if(rx+rw<0||ry+rh<0||rx>s||ry>s)continue;
    mc.fillStyle=i===SL2.baseHouse?'#ffd34d'
     :i===hi?'#ffe9c4':'rgba(240,220,180,.92)';
    mc.fillRect(rx,ry,rw,rh);
    mc.strokeStyle='rgba(40,26,14,.9)';mc.lineWidth=1.4;
    mc.strokeRect(rx,ry,rw,rh);
    if(i===SL2.baseHouse){mc.font='13px sans-serif';
     mc.textAlign='center';mc.textBaseline='middle';
     mc.fillText('🏠',rx+rw/2,ry+rh/2);mc.textBaseline='alphabetic'}
   }
  }
  /* 8 skyltpunkter */
  if(window.SL81&&SL81.signList){
   mc.fillStyle='#ffe9a8';
   for(const [z,sx,sy] of SL81.signList()){
    if(z!==Z.z)continue;
    const px=X(sx),py=Y(sy);
    if(px<-4||py<-4||px>s+4||py>s+4)continue;
    mc.beginPath();mc.arc(px,py,2.6,0,6.29);mc.fill();
   }
  }
  /* 9 zombies: röda med mörk kant, större, kluster störst.
     Inne i hus dolda tills spelaren ser dem (samma hus/kon). */
  let zomShown=0,zomHidden=0;
  if(typeof mobs!=='undefined')for(const m of mobs){
   if(!m||m.dead||m.stealth)continue;
   if(!(m.t===1||m.slTurned))continue;
   const dx=X(m.x/T),dy=Y(m.y/T);
   if(dx<-12||dx>s+12||dy<-12||dy>s+12)continue;
   if(window.SL91H&&SL91H.at(m.x,m.y)>=0
      &&window.SL59&&!SL59.visible(m.x,m.y)){zomHidden++;continue}
   const r=m.slCluster?9:m.wb?10:m.rare?7.5:6;
   mc.beginPath();mc.arc(dx,dy,r,0,6.29);
   mc.fillStyle=m.wb?'#ff2050':m.rare?'#ff8a1e':'#e0303f';mc.fill();
   mc.strokeStyle='rgba(30,0,6,.95)';mc.lineWidth=2;mc.stroke();
   zomShown++;
  }
  window.__sl92zom={shown:zomShown,hidden:zomHidden};
  /* 10 bilar */
  if(typeof SL2!=='undefined'&&SL2.jeeps
     &&typeof slOutdoor==='function'&&slOutdoor())
   for(const j of SL2.jeeps){if((j.z||'lindbyn')!==Z.z)continue;
    const bx=Math.max(13,Math.min(s-13,X(j.x/T)));
    const by=Math.max(76,Math.min(s-34,Y(j.y/T)));
    mc.beginPath();mc.arc(bx,by,12,0,6.29);
    mc.fillStyle='rgba(253,246,224,.94)';mc.fill();
    mc.strokeStyle=SLJEEP_COLS[j.col%SLJEEP_COLS.length][1];
    mc.lineWidth=3;mc.stroke();
    mc.font='13px sans-serif';mc.textAlign='center';
    mc.textBaseline='middle';mc.fillText('🚙',bx,by+1);
    mc.textBaseline='alphabetic'}
  /* 11 lagmedlemmar gröna, namn i stor karta; motståndare aldrig */
  const mates=new Set();
  try{for(const m of SL25.state().members)mates.add(m.uid)}catch(e){}
  const big=document.getElementById('mini')
   &&document.getElementById('mini').classList.contains('sl78Big');
  if(mates.size&&typeof peers!=='undefined')
   for(const q of peers.values()){
    if(!q||q.z!==Z.z||!mates.has(q.by))continue;
    if(window.SL59&&!SL59.visible(q.x,q.y))continue;
    const px=Math.max(8,Math.min(s-8,X(q.x/T))),
     py=Math.max(8,Math.min(s-8,Y(q.y/T)));
    mc.fillStyle='#7dff9a';mc.strokeStyle='#0c3a18';
    mc.lineWidth=1.6;mc.beginPath();mc.arc(px,py,5,0,6.29);
    mc.fill();mc.stroke();
    if(big&&q.n){mc.fillStyle='#dfffd8';
     mc.font='700 9px system-ui';mc.textAlign='center';
     mc.fillText(String(q.n).slice(0,10),px,py-8)}
   }
  /* 12 spelaren överst av figurerna */
  mc.fillStyle='#fff';mc.strokeStyle='#1c4a7a';mc.lineWidth=2;
  mc.beginPath();mc.arc(s/2,s/2,4.4,0,6.29);mc.fill();mc.stroke();
  /* 13 gatunamn */
  if(window.SL81){
   const st=SL81.streetAt(Z.z,tx,ty),cr=SL81.crossAt(Z.z,tx,ty);
   const label=cr||(st?st.n:null);
   if(label){
    mc.font='800 11px system-ui';mc.textAlign='center';
    mc.textBaseline='alphabetic';
    const w=mc.measureText(label).width+16;
    mc.fillStyle='rgba(16,24,18,.78)';
    mc.beginPath();mc.roundRect(s/2-w/2,42,w,18,9);mc.fill();
    mc.fillStyle='#eaf4e2';mc.fillText(label,s/2,55);
   }
  }
  /* 14 zonnamn + version upptill, ping/tid/fps nertill (v91-fälten) */
  const zk=String(Z.z||'');
  const name=((typeof ZN!=='undefined'&&ZN[zk])
   ||(zk.startsWith('lindhus')?'Lindbyn':zk)).toUpperCase();
  const gr=mc.createLinearGradient(0,0,0,40);
  gr.addColorStop(0,'rgba(5,3,4,.88)');
  gr.addColorStop(.78,'rgba(5,3,4,.72)');
  gr.addColorStop(1,'rgba(5,3,4,0)');
  mc.fillStyle=gr;mc.fillRect(0,0,s,40);
  mc.textAlign='center';mc.textBaseline='middle';
  try{mc.letterSpacing='2px'}catch(e){}
  let fs=17;mc.font='800 '+fs+'px Cinzel,serif';
  while(mc.measureText(name).width>186&&fs>10){
   fs--;mc.font='800 '+fs+'px Cinzel,serif'}
  mc.shadowColor='rgba(0,0,0,.9)';mc.shadowBlur=4;mc.shadowOffsetY=1;
  mc.lineWidth=4;mc.strokeStyle='#000';mc.lineJoin='round';
  mc.strokeText(name,104,13);
  const gg=mc.createLinearGradient(0,3,0,24);
  gg.addColorStop(0,'#ffe9a8');gg.addColorStop(.5,'#f6c453');
  gg.addColorStop(1,'#c98f1f');
  mc.fillStyle=gg;mc.fillText(name,104,13);
  try{mc.letterSpacing='1px'}catch(e){}
  mc.font='700 10px Cinzel,serif';mc.globalAlpha=.95;mc.lineWidth=3;
  const vt='v'+(typeof BUILD!=='undefined'?BUILD:'');
  mc.strokeText(vt,104,29);mc.fillStyle='#fff';mc.fillText(vt,104,29);
  mc.globalAlpha=1;mc.shadowBlur=0;mc.shadowOffsetY=0;
  const gr2=mc.createLinearGradient(0,s,0,s-30);
  gr2.addColorStop(0,'rgba(5,3,4,.88)');
  gr2.addColorStop(.72,'rgba(5,3,4,.72)');
  gr2.addColorStop(1,'rgba(5,3,4,0)');
  mc.fillStyle=gr2;mc.fillRect(0,s-30,s,30);
  let tid='--:--';try{const d=new Date();
   tid=String(d.getHours()).padStart(2,'0')+':'
    +String(d.getMinutes()).padStart(2,'0')}catch(e){}
  const pv=window.__pingVal||null,rv=window.__rtcVal||null;
  const rtcOn=!!(rv&&rv.ms!=null&&Date.now()-rv.at<6000);
  const pt=rtcOn?rv.ms+' ms':(pv?pv.text:'— ms');
  const pc=rtcOn?rv.color:(pv?pv.color:'#a89c88');
  const showFps=typeof SETG==='undefined'||SETG.fps;
  const ft=showFps?Math.round(typeof fpsA!=='undefined'?fpsA:0)+' fps':null;
  const fc=(typeof fpsA!=='undefined'&&fpsA<38)?'#ff8a8a':'#fff';
  const segs=[{t:pt,c:pc,fs:12}]; /* v99: tiden visas i klockan upptill, inte dubbelt i minimapen */
  if(ft)segs.push({t:ft,c:fc,fs:12});
  const sep=' · ';
  mc.font='700 12px Cinzel,serif';const sw=mc.measureText(sep).width;
  let tot=sw*(segs.length-1);
  for(const g2 of segs){mc.font='700 '+g2.fs+'px Cinzel,serif';
   g2.w=mc.measureText(g2.t).width;tot+=g2.w}
  let x0=104-tot/2;mc.textAlign='left';mc.strokeStyle='#000';
  mc.lineWidth=3.5;
  segs.forEach((g2,i)=>{
   if(i){mc.font='700 12px Cinzel,serif';
    mc.strokeText(sep,x0,s-13);mc.fillStyle='#fff';
    mc.fillText(sep,x0,s-13);x0+=sw}
   mc.font='700 '+g2.fs+'px Cinzel,serif';
   mc.strokeText(g2.t,x0,s-13);mc.fillStyle=g2.c;
   mc.fillText(g2.t,x0,s-13);x0+=g2.w});
  mc.restore();
 }catch(e){}
};
window.SL92={layerOrder:'hav>mark>vatten>grannzon>vagar>koloniram>hus>skyltar>zombies>bilar>lag>spelare>gatunamn>titel/ping',
 zom:()=>window.__sl92zom||null};


/* ===== v93 · SIKTVOBBEL + SKYTTEKUNSKAP + PILAR ALLA I NÄRHETEN
   (Robin 2026-12-28) "Siktar man på någon med pilbåge tex så
   börjar man vobbla med siktet efter någon sekund, även om man
   har siktet rätt finns det möjlighet att man missar och det
   beror på hur hög skill man har. Har man skjutit en zombie
   100 gånger och ska plocka upp pilarna så plockar man upp
   alla pilar i närheten. Interact knappen blir triangeln."
   - Håller man siktet (touch håll attack / R2 / musknapp nere)
     stadigt i ~1 s börjar aim-linjen vobbla, växande med
     hålltiden. Vobblet läggs ovanpå hunger/skada-svajet (v63)
     via SL63swayAmp, så spridningskonen och jitter-loopen
     visar/känner samma sak.
   - Vid avfyrning sprids skottet slumpmässigt runt siktet
     (sigma efter skill + vobbel): rätt sikte kan ändå missa.
     Headshot (v56) räknas på den spridda linjen, aldrig på
     det perfekta siktet.
   - Skyttekunskap SL2.aimSkill 0-10 växer med träffar med
     distansvapen (+0,04/träff, bok snabbar), nollas vid död
     som andra kunskaper, visas i väskans Kunskaper-flik.
     Högre skill = mindre vobbel och mindre misspridning.
   - Pilar: interact nära pilar blir "△ Alla pilar
     (N)" och plockar ALLA fastsittande pilar inom 160 px i
     ett tryck (trä/sten räknas var för sig), inte en i taget.
     Handkontroll: Triangel/Y gör det (loot öppen = Ta allt
     som förut, i bil = gå ur som förut). Levande zombies/
     spelares pilar rörs aldrig. Taket för fastsittande pilar
     höjt 60 -> 180 så 100 skott faktiskt ligger kvar. ===== */
(function(){
'use strict';
const save93=()=>{try{localStorage.setItem('sl_state_v4',
 JSON.stringify(window.SL2))}catch(e){}};
const skill93=()=>Math.max(0,Math.min(10,+(SL2.aimSkill||0)||0));
if(SL2.aimSkill==null)SL2.aimSkill=0;
/* --- hålltid: touch/kontroll-aim, eller musknapp nere --- */
let holdStart93=0,mouseDown93=false,lastDev93=null;
document.addEventListener('pointerdown',e=>{
 if(e.pointerType==='mouse'&&e.button===0)mouseDown93=true},true);
document.addEventListener('pointerup',e=>{
 if(e.pointerType==='mouse')mouseDown93=false},true);
function holding93(){
 const a=window.SLAim;
 if(!a||!a.on)return false;
 if(a.src==='touch'||a.src==='kontroll')return true;
 if(a.src==='mus'&&mouseDown93)return true;
 return false;
}
function holdSec93(){
 if(!holding93()){holdStart93=0;return 0}
 if(!holdStart93)holdStart93=Date.now();
 return (Date.now()-holdStart93)/1000;
}
/* vobbel-amplitud (radianer): 0 första sekunden, sedan växande.
   Skill 0: tak ~5,2 grader. Skill 10: tak ~1,4 grader. */
function holdAmp93(){
 const h=holdSec93();
 if(h<=1)return 0;
 const sk=skill93();
 const cap=.091-(sk/10)*.066;          /* .091 -> .025 */
 const rate=.045-(sk/10)*.03;          /* .045 -> .015 /s */
 return Math.min(cap,(h-1)*rate);
}
/* lägg hållvobblet ovanpå v63-svajet: kon + jitter följer med */
try{const _amp63=window.SL63swayAmp;
 window.SL63swayAmp=function(){
  return Math.min(.14,(_amp63?_amp63():0)+holdAmp93())}}catch(e){}
/* misspridning sigma vid skott: bas efter skill + vobbel.
   Skill 0 bas .035 rad, skill 10 bas .008 rad. */
function sigma93(){
 const sk=skill93();
 const base=.035-(sk/10)*.027;
 let cond=0;try{cond=window.SL63swayAmp?window.SL63swayAmp():0}catch(e){}
 return base+cond*.7;
}
function dev93(){
 /* normalfördelad-ish spridning, klippt vid 2,5 sigma */
 const sg=sigma93();
 let d=((Math.random()+Math.random()+Math.random())/1.5-1)*sg*1.4;
 d=Math.max(-2.5*sg,Math.min(2.5*sg,d));
 lastDev93={dev:Math.round(d*1000)/1000,sigma:Math.round(sg*1000)/1000,
  hold:Math.round(holdSec93()*10)/10,skill:Math.round(skill93()*100)/100,
  t:Date.now()};
 return d;
}
const ranged93=()=>{try{const w=window.SLWEAPONS[SL2.weapon.k];
 return w&&w.ammo?w:null}catch(e){return null}};
/* avfyrning: sprid runt siktet. Aimar man roteras aim-linjen
   före inre attack (headshot v56 räknas på spridda linjen),
   annars roteras projektilen efteråt och headshot-märket
   räknas om på spridda linjen. */
try{const _atk93=attack;attack=function(){
 const w=ranged93();
 if(!w)return _atk93.apply(this,arguments);
 const before=(typeof shots!=='undefined')?shots.length:0;
 const d=dev93();
 const aiming=!!(window.SLAim&&window.SLAim.on);
 const oldAng=aiming?window.SLAim.ang:null;
 if(aiming)window.SLAim.ang+=d;
 const r=_atk93.apply(this,arguments);
 if(aiming)window.SLAim.ang=oldAng;
 try{
  if(typeof shots!=='undefined')
   for(let i=before;i<shots.length;i++){
    const s=shots[i];if(!s||s.rm)continue;
    s.slAim93=1;
    if(!aiming){
     s.a+=d;const sp=Math.hypot(s.vx,s.vy);
     s.vx=Math.cos(s.a)*sp;s.vy=Math.sin(s.a)*sp;
     if(s.slHead56){
      const m=s.slHead56;
      const perp=Math.abs(Math.cos(s.a)*((m.y-18)-(P.y-18))
       -Math.sin(s.a)*(m.x-P.x));
      if(perp>8)s.slHead56=null;
     }
    }
   }
 }catch(e){}
 return r}}catch(e){}
/* skill växer med träffar med distansvapen */
function gain93(){
 const before=Math.floor(skill93());
 SL2.aimSkill=Math.min(10,skill93()+(SL2.book>0?.06:.04));
 if(Math.floor(skill93())>before)
  try{msg('🎯 Skytte '+Math.floor(skill93())
   +'/10 — siktet vobblar mindre och misspridningen krymper.')}catch(e){}
 save93();
}
function rangedHit93(target){
 try{
  if(typeof shots==='undefined')return false;
  return shots.some(s=>s.slAim93&&!s.slCounted93
   &&Math.hypot(target.x-s.x,target.y-12-s.y)<(target.r||16)+52
   &&(s.slCounted93=1));
 }catch(e){return false}
}
try{const _hm93=hitMob;hitMob=function(m){
 const hp0=m&&m.hp;const r=_hm93.apply(this,arguments);
 try{if(m&&m.t<=1&&hp0>m.hp&&rangedHit93(m))gain93()}catch(e){}
 return r}}catch(e){}
try{const _pv93=pvpHit;pvpHit=function(q){
 const r=_pv93.apply(this,arguments);
 try{if(q&&rangedHit93(q))gain93()}catch(e){}
 return r}}catch(e){}
/* död nollställer skyttekunskapen som andra kunskaper */
try{const _die93=die;die=function(){
 const r=_die93.apply(this,arguments);
 try{SL2.aimSkill=0;save93()}catch(e){}
 return r}}catch(e){}
/* --- pilar: alla i närheten, interact blir triangeln --- */
const PICK_R93=160;   /* plockradie runt spelaren */
const ACT_R93=95;     /* så nära närmaste pil för att visa knappen */
function arrowsNear93(){
 const out=[];
 try{
  if(!hero||P.dead>0)return out;
  if(typeof slInJeep!=='undefined'&&slInJeep>=0)return out;
  for(const a of (window.SLStuckArrows||[])){
   if(a.mob&&!a.mob.dead)continue;      /* levande zombie: för farligt */
   if(a.peer&&!a.peer.dead)continue;
   const x=a.mob?a.mob.x+a.dx:a.peer?a.peer.x+a.dx:a.x;
   const y=a.mob?a.mob.y-26+a.dy:a.peer?a.peer.y-28+a.dy:a.y;
   const d=Math.hypot(x-P.x,y-P.y);
   if(d<=PICK_R93)out.push({a,d});
  }
 }catch(e){}
 return out;
}
function pickAll93(){
 const near=arrowsNear93();
 if(!near.length)return 0;
 let tra=0,sten=0;
 for(const{a}of near){
  const i=window.SLStuckArrows.indexOf(a);
  if(i>=0)window.SLStuckArrows.splice(i,1);
  if(a.kind==='tra')tra++;else sten++;
 }
 SL2.arrowsWood=(SL2.arrowsWood||0)+tra;
 SL2.arrows=(SL2.arrows||0)+sten;
 try{msg('🏹 '+near.length+' pilar tillbaka i väskan'
  +(tra?' · trä +'+tra:'')+(sten?' · sten +'+sten:'')
  +' (trä '+(SL2.arrowsWood||0)+' · sten '+(SL2.arrows||0)+').')}catch(e){}
 try{if(window.SLItemSync)SLItemSync()}catch(e){}
 save93();
 try{if(window.SLdrawHUD)SLdrawHUD()}catch(e){}
 try{if(window.SLAtkBtnSync)SLAtkBtnSync()}catch(e){}
 return near.length;
}
try{const _fa93=findAct;findAct=function(){
 try{
  const near=arrowsNear93();
  if(near.length&&Math.min(...near.map(x=>x.d))<=ACT_R93)
   return{k:'sl',l:'△ Alla pilar ('+near.length+')',
    f:()=>{pickAll93()}};
 }catch(e){}
 return _fa93.apply(this,arguments)}}catch(e){}
/* handkontroll: Triangel/Y plockar pilarna när knappen visas.
   Loot öppen = Ta allt som förut. I bil = gå ur som förut. */
let triPrev93=false;
try{const _pp93=padPoll;padPoll=function(){
 let handled=false;
 try{
  const gp=typeof padPick==='function'?padPick():null;
  const pressed=!!(gp&&gp.buttons&&gp.buttons[13]
   &&gp.buttons[13].pressed);
  const edge=pressed&&!triPrev93;triPrev93=pressed;
  const lootOpen=typeof slLootEl!=='undefined'&&!!slLootEl;
  const bagOpen=!lootOpen&&typeof pnlK!=='undefined'&&pnlK==='inv';
  const inCar=typeof slInJeep!=='undefined'&&slInJeep>=0;
  if(edge&&!lootOpen&&!bagOpen&&!inCar
   &&document.body.classList.contains('playing')
   &&typeof ACT!=='undefined'&&ACT&&ACT.k==='sl'
   &&/^△ Alla pilar/.test(ACT.l||'')){
   doAct();handled=true;
   try{if(typeof padPrev!=='undefined')padPrev[13]=true}catch(e){}
  }
 }catch(e){}
 if(handled)return;   /* en frame: bil-toggle/läkedryck på samma knapp vilar */
 return _pp93.apply(this,arguments);
}}catch(e){}
window.SL93={skill:()=>Math.round(skill93()*100)/100,
 hold:()=>Math.round(holdSec93()*10)/10,
 holdAmp:()=>Math.round(holdAmp93()*1000)/1000,
 sigma:()=>Math.round(sigma93()*1000)/1000,
 lastDev:()=>lastDev93,
 arrowsNear:()=>arrowsNear93().length,
 pickAll:pickAll93,pickR:PICK_R93};
})();

/* ===== v94 · DAGBOK + FISKE/JAKT + HORDNATT + UI-TEXT
   (Robin valde 8, 9, 2 + gå igenom UI-text som skymmer)
   8 Dagbok: kolonins händelser (nivå upp/ner, kolonist lämnar,
     hyra/vräkning, byggen, mur/vakter, styrande lag, hord)
     i egen flik 📔 på anslagstavlan, delad i kolonidokumentet.
   9 Fiske: riktigt spö (2 pinnar + 1 material vid älven),
     bete (bär/svamp) ger större fångst, fiskekunskap växer.
     Jakt: rådjur/kanin/vildsvin i skog och utkanter, flyr
     ljud och spelare, smyg nära, kött = rå mat att laga.
   2 Hordnatt: vissa nätter drar en stor hord förbi. Göm dig
     inne i hus/bas/kolonin, tyst, ljus släckt, gardiner för,
     barrikader på — då passerar den. Ute/ljus/ljud = den
     vänder mot dig. Försvara eller göm dig.
   UI: text som skymde skärmen på mobil krympt/flyttad —
     meddelanderad, lagpill, klocka, lagerkoll, uppdragsrad,
     varningar, chatt, interact. Mitten ren, små rader. */
(function(){
'use strict';
const playing94=()=>document.body.classList.contains('playing')
 &&typeof P!=='undefined'&&P&&P.dead<=0;
const save94=()=>{try{localStorage.setItem('sl_state_v4',JSON.stringify(SL2))}catch(e){}};
function houseAt94(x,y){try{
 if(!Z||!['lindbyn','vagen','norrhamn'].includes(Z.z))return -1;
 const HS=window.SL31?SL31.houses():[];
 const tx=Math.floor((x==null?P.x:x)/T),ty=Math.floor((y==null?P.y:y)/T);
 const rg=Z.z==='lindbyn'?[0,30]:Z.z==='vagen'?[30,40]:[40,HS.length];
 for(let i=rg[0];i<rg[1];i++){const h=HS[i];if(!h)continue;
  if(tx>=h[0]&&tx<h[0]+h[2]&&ty>=h[1]&&ty<h[1]+h[3])return i}
 return -1}catch(e){return -1}}
const sync94=()=>{try{if(window.SLItemSync)SLItemSync()}catch(e){}
 try{if(window.SLdrawHUD)SLdrawHUD()}catch(e){}};
/* ---------- UI-text: mindre som skymmer ---------- */
try{const st=document.createElement('style');st.id='sl94Css';
st.textContent=
 /* meddelanderaden: smalare + mindre, aldrig över mitten */
 '#msg{max-width:min(46vw,230px)!important;font-size:10.5px!important;line-height:1.3!important;padding:3px 7px!important;opacity:.92}'
 + /* lagpillen upptill: liten, halvtransparent */
 'body #slTeamBtn{padding:3px 10px!important;min-height:24px!important;height:24px!important;font-size:11px!important;line-height:1.2!important;opacity:.88;top:calc(max(6px,env(safe-area-inset-top)) + 26px)!important}'
 + /* klocka/plundring + lagerkoll + uppdrag: små rader */
 +'#slClock{font-size:10.5px!important;padding:2px 8px!important;opacity:.92}'
 +'#sl78Stock{font-size:10.5px!important;padding:2px 8px!important;max-width:94vw;overflow:hidden;text-overflow:ellipsis;opacity:.92}'
 +'#sl78Quest{font-size:10.5px!important;max-width:min(52vw,220px)!important;padding:2px 7px!important;opacity:.92}'
 + /* varningar: smalare stapel */
 +'#slWarn,#slStatus26,#slBreachWarn,#slRaidWarn{max-width:min(46vw,230px)!important;font-size:10.5px!important}'
 + /* chatt: lägre och diskretare */
 +'.chw{max-height:42px!important;opacity:.68!important;font-size:10.5px!important}'
 + /* interact-knappen: texten klipps i stället för att växa */
 +'#act{max-width:46vw!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;font-size:12px!important}'
 + /* vapenraden: mindre knappar */
 +'#sl78Wep button{min-width:38px!important;min-height:29px!important;font-size:10.5px!important;padding:1px 6px!important}'
 + /* zonetiketten liten */
 +'.evt{font-size:9.5px!important;padding:2px 6px!important;opacity:.8}'
 + /* dagboksfliken */
 +'#sl94Diary .sl94Day{font:800 11px system-ui;color:#ffd66a;margin:10px 0 2px}'
 +'#sl94Diary .sl94Row{font:600 12.5px/1.45 system-ui;color:#ffe9c4;padding:3px 2px;border-bottom:1px solid rgba(255,210,120,.14)}';
document.head.append(st)}catch(e){}
/* långa meddelanden kortas — detaljen finns i paneler/dagbok */
try{const _msg94=msg;msg=function(t){
 try{
  const s0=String(t);
  diaryCapture94(s0);
  if(s0.length>80&&!/^💀|förlorat för gott/.test(s0))
   t=s0.slice(0,79).replace(/\s+\S*$/,'')+'…';
 }catch(e){}
 return _msg94.call(this,t)}}catch(e){}
/* lagpillen göms medan panel är öppen */
setInterval(()=>{try{
 const b=document.getElementById('slTeamBtn');if(!b)return;
 const open=[...document.querySelectorAll('.panel,#sl38Ov,#slTeamOv,#updBox,#start')]
  .some(e=>e&&getComputedStyle(e).display!=='none'
   &&e.getBoundingClientRect().width>0);
 b.style.visibility=open?'hidden':'';
}catch(e){}},400);
/* ---------- 8 · DAGBOK ---------- */
function diary94(){try{const c=SL38.get();
 if(!Array.isArray(c.diary))c.diary=[];return c.diary}catch(e){return[]}}
let diaryPushT94=0;
function logDiary94(txt){
 try{
  const d=diary94(),now=Date.now();
  const last=d[d.length-1];
  if(last&&last.txt===txt&&now-last.t<120000)return false;
  d.push({t:now,txt:String(txt).slice(0,160)});
  while(d.length>60)d.shift();
  if(now-diaryPushT94>1500){diaryPushT94=now;
   try{SL38.push()}catch(e){}}
  return true;
 }catch(e){return false}
}
function diaryCapture94(s){
 /* kolonihändelser som redan meddelas skrivs i dagboken */
 if(/Kolonilagret fick|levererad|Levererad|handelsorder|Hyran betald|laghus|Koloni.*nivå|kolonist lämnade|Vakterna är borta|Muren förfaller/.test(s))
  logDiary94(s.replace(/^🏰\s*/,''));
}
/* tillståndsändringar fångas genom jämförelse */
let snap94=null;
function snapState94(){
 try{
  const c=SL38.get(),r=c.r73||{};
  return{level:r.level|0||1,left:r.left|0,sick:r.sick|0,
   wall:r.wall==null?100:r.wall,guards:!!r.guardsGone,
   gen:r.genOn,ammo:r.guardAmmo,
   houses:Object.keys(r.houses||{}).sort().join(','),
   houseNames:Object.values(r.houses||{}).map(h=>h.name).join(','),
   built:JSON.stringify(r.built||{}),
   ruler:c.ruler?c.ruler.name:''};
 }catch(e){return null}
}
setInterval(()=>{try{
 const s=snapState94();if(!s)return;
 if(!snap94){snap94=s;
  if(!diary94().length)
   logDiary94('Dagboken började föras. Kolonin är nivå '+s.level+'.');
  return}
 const o=snap94;snap94=s;
 if(s.level>o.level)logDiary94('📈 Kolonin utvecklades till nivå '+s.level+'.');
 if(s.level<o.level)logDiary94('📉 Kolonin sjönk till nivå '+s.level+'.');
 if(s.left>o.left)logDiary94('En kolonist lämnade kolonin (underskott).');
 if(s.sick>o.sick)logDiary94('🤒 '+s.sick+' kolonister är sjuka.');
 if(s.wall<o.wall)logDiary94('🧱 Muren förfaller ('+s.wall+'% kvar).');
 if(s.guards&&!o.guards)logDiary94('🚨 Vakterna är borta och muren nere — zombies kan ta sig in!');
 if(!s.guards&&o.guards)logDiary94('Muren och vakterna är tillbaka. Kolonin är trygg igen.');
 if(s.gen===0&&o.gen!==0)logDiary94('Generatorn slocknade — bensinen är slut.');
 if(s.ammo===0&&o.ammo!==0)logDiary94('Vakterna är utan ammunition.');
 if(s.houses!==o.houses){
  const before=new Set(o.houses?o.houses.split(','):[]);
  const after=new Set(s.houses?s.houses.split(','):[]);
  for(const code of after)if(!before.has(code))
   logDiary94('🏠 Ett lag hyrde laghus i kolonin.');
  for(const code of before)if(!after.has(code))
   logDiary94('🏠 Ett lag förlorade eller lämnade sitt laghus.');
 }
 if(s.built!==o.built)logDiary94('🏗️ Nytt bygge i kolonin (odling/djur).');
 if(s.ruler!==o.ruler&&s.ruler)
  logDiary94('👑 '+s.ruler+' styr nu kolonin.');
}catch(e){}},4000);
/* dagboksflik på anslagstavlan */
let diaryShown94=-1;
function renderDiary94(sec){
 const d=diary94();
 if(diaryShown94===d.length&&sec.children.length)return;
 diaryShown94=d.length;sec.innerHTML='';
 const head=document.createElement('div');head.className='sl38Info';
 head.textContent='📔 Dagbok — kolonins händelser, nyast först. '
  +'Nivåer, kolonister som lämnar, hyra, byggen, mur och '
  +'hordnätter skrivs hit automatiskt.';
 sec.append(head);
 if(!d.length){const e=document.createElement('div');
  e.className='sl38Info';e.textContent='Inga händelser ännu.';
  sec.append(e);return}
 let lastDay='';
 for(const e of [...d].reverse()){
  const dt=new Date(e.t);
  const day=dt.toLocaleDateString('sv-SE',
   {weekday:'long',day:'numeric',month:'long'});
  if(day!==lastDay){lastDay=day;
   const h=document.createElement('div');h.className='sl94Day';
   h.textContent=day;sec.append(h)}
  const row=document.createElement('div');row.className='sl94Row';
  row.textContent=String(dt.getHours()).padStart(2,'0')+':'
   +String(dt.getMinutes()).padStart(2,'0')+' · '+e.txt;
  sec.append(row);
 }
}
setInterval(()=>{try{
 const panel=document.querySelector('#sl73Panel');
 if(!panel)return;
 const tabs=panel.querySelector('#sl74Tabs');if(!tabs)return;
 let sec=panel.querySelector('#sl94Diary');
 if(!sec){
  sec=document.createElement('div');
  sec.id='sl94Diary';sec.className='sl74Sec';
  sec.dataset.sec='dagbok';sec.style.display='none';
  panel.append(sec);
  const b=document.createElement('button');
  b.type='button';b.className='sl74Tab';b.dataset.tab='dagbok';
  b.textContent='📔 Dagbok';
  b.onclick=()=>{
   panel.querySelectorAll('.sl74Sec').forEach(x=>
    x.style.display=x===sec?'':'none');
   panel.querySelectorAll('.sl74Tab').forEach(x=>{
    const on=x===b;
    x.style.background=on?'rgba(255,210,120,.28)':'rgba(255,240,210,.06)';
    x.style.color=on?'#fff3d0':'#ffe9c4'});
   diaryShown94=-1;renderDiary94(sec);
  };
  tabs.append(b);
  /* andra flikar gömmer dagboken */
  tabs.querySelectorAll('.sl74Tab').forEach(x=>{
   if(x!==b)x.addEventListener('click',()=>{
    sec.style.display='none'})});
 }
 if(sec.style.display!=='none')renderDiary94(sec);
}catch(e){}},350);
/* ---------- 9a · FISKE med spö, bete, kunskap ---------- */
try{
 Object.assign(SLITEMS,{rod:{n:'Fiskespö',icon:'🎣',use:'',
  d:'Fiska i älven — bete (bär/svamp) ger större fångst'}});
 SLITEM_COUNTER.rod='rod';SLITEM_SLOT.rod='ring';
 SLITEM_BASE.rod='Amulett';
}catch(e){}
SL2.rod=SL2.rod||0;SL2.fishSkill=SL2.fishSkill||0;
let fishCd94=0;
function fish94(){
 const now=Date.now();
 if(now<fishCd94){msg('🎣 Fisken nappar inte än — vänta lite.');return false}
 const rod=(SL2.rod||0)>=1;
 const bait=(SL2.berry||0)>=1?'berry':(SL2.mushroom||0)>=1?'mushroom':null;
 fishCd94=now+(rod?6000:16000);
 if(bait)SL2[bait]--;
 const skill=Math.min(10,SL2.fishSkill||0);
 const chance=rod?(bait?.92:.78)+skill*.012:.42+skill*.01;
 if(Math.random()<chance){
  const big=rod&&bait&&Math.random()<.45+skill*.02;
  const n=big?2:1;SL2.fish=(SL2.fish||0)+n;
  SL2.fishSkill=Math.min(10,(SL2.fishSkill||0)+.15);
  msg('🎣 '+(big?'Stor fångst! ':'')+'Fisk ×'+n+' ('+SL2.fish
   +' i väskan). Laga vid elden. Fiskekunskap '
   +SL2.fishSkill.toFixed(1)+'/10.');
  try{snd('coin')}catch(e){}
 }else msg(rod?'🎣 Fisken smet. '+(bait?'Betet är borta.':'Bete (bär/svamp) hjälper.')
  :'🎣 För hand är det långsamt — fisken smet. Gör ett spö: 2 pinnar + 1 material.');
 sync94();save94();return true;
}
try{const _fa94=findAct;findAct=function(){
 try{
  if(playing94()&&(()=>{try{if(!Z||!Z.M)return false;
   const tx=Math.floor(P.x/T),ty=Math.floor(P.y/T);
   for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
    const x=tx+dx,y=ty+dy;
    if(x<0||y<0||x>=Z.N||y>=Z.N)continue;
    if(Z.M[y*Z.N+x]===3&&Math.hypot(dx,dy)<=2.2)return true}
   return false}catch(e){return false}})()
   &&(SL2.thirst||0)>=50&&!(typeof slInJeep!=='undefined'&&slInJeep>=0)){
   if((SL2.rod||0)<1&&(SL2.stick||0)>=2&&(SL2.mat||0)>=1)
    return{k:'sl',l:'🎣 Gör fiskespö (2 pinnar + 1 material)',
     f:()=>{SL2.stick-=2;SL2.mat--;SL2.rod=(SL2.rod||0)+1;
      msg('🎣 Fiskespö klart! Fiska vid älven, bete med bär/svamp ger större fångst.');
      sync94();save94()}};
   const bait=(SL2.berry||0)>=1||(SL2.mushroom||0)>=1;
   return{k:'sl',l:(SL2.rod||0)>=1
    ?'🎣 Fiska i älven'+(bait?' (bete)':' (utan bete)')
    :'🎣 Fiska för hand (långsamt)',f:()=>fish94()};
  }
 }catch(e){}
 return _fa94.apply(this,arguments)}}catch(e){}
/* ---------- 9b · JAKT: rådjur, kanin, vildsvin ---------- */
const SPECIES94={
 radjur:{n:'Rådjur',hp:30,meat:3,sp:150,scale:1,body:'#9a6a44',belly:'#c9a87a'},
 kanin:{n:'Kanin',hp:10,meat:1,sp:185,scale:.45,body:'#8a8078',belly:'#d8d0c4'},
 vildsvin:{n:'Vildsvin',hp:65,meat:4,sp:135,scale:.85,body:'#4a3a30',belly:'#6a5546'}};
let animals94=[];
function spawnAnimal94(force){
 try{
  if(!playing94()||typeof Z==='undefined'||!Z)return null;
  const kinds=Object.keys(SPECIES94);
  const kind=kinds[Math.floor(Math.random()*kinds.length)];
  for(let att=0;att<24;att++){
   const a=Math.random()*6.28,d=force?260:520+Math.random()*420;
   const x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;
   if(typeof blocked==='function'&&blocked(x,y,16))continue;
   if(houseAt94(x,y)>=0)continue;
   const sp=SPECIES94[kind];
   const an={kind,x,y,hx:x,hy:y,hp:sp.hp,face:a,state:'beta',
    t:Math.random()*4,zone:Z.z,dead:0};
   animals94.push(an);return an;
  }
 }catch(e){}
 return null;
}
function hurtAnimal94(an,dmg){
 if(!an||an.dead)return;
 an.hp-=dmg;an.state='fly';
 try{if(window.SLStain)SLStain(an.x,an.y)}catch(e){}
 if(an.hp<=0){
  an.dead=1;
  const sp=SPECIES94[an.kind];
  SL2.rawFood=(SL2.rawFood||0)+sp.meat;
  msg('🦌 '+sp.n+' fällt! Rå mat ×'+sp.meat+' ('+SL2.rawFood
   +' i väskan) — laga vid elden, eller lämna i kolonin.');
  try{snd('coin')}catch(e){}
  try{SL2.aimSkill=Math.min(10,(SL2.aimSkill||0)+.1)}catch(e){}
  sync94();save94();
 }else if(an.kind==='vildsvin'
   &&Math.hypot(an.x-P.x,an.y-P.y)<240){
  an.state='anfall';
  msg('🐗 Vildsvinet vänder och anfaller!');
 }
}
setInterval(()=>{try{
 if(!playing94())return;
 const outdoor=typeof slOutdoor!=='function'||slOutdoor();
 /* håll en liten stam i skog/utkanter, aldrig i kolonin */
 const inCol=typeof SL38!=='undefined'&&SL38.inColony();
 if(outdoor&&!inCol&&animals94.filter(a=>!a.dead).length<5
  &&Math.random()<.5)spawnAnimal94(false);
 const sneak=typeof window.SLSneak!=='undefined'&&window.SLSneak;
 const detect=sneak?95:235;
 for(const an of animals94){
  if(an.dead||an.zone!==(Z&&Z.z))continue;
  const sp=SPECIES94[an.kind];
  const dP=Math.hypot(an.x-P.x,an.y-P.y);
  an.t-=.25;
  if(an.state==='anfall'){
   const a=Math.atan2(P.y-an.y,P.x-an.x);
   an.x+=Math.cos(a)*sp.sp*.25;an.y+=Math.sin(a)*sp.sp*.25;
   an.face=a;
   if(dP<42&&Date.now()-(an.hitT||0)>1100){
    an.hitT=Date.now();
    try{hurtP(9,'vildsvin')}catch(e){}
    msg('🐗 Vildsvinet stångar dig!');
   }
   if(dP>420)an.state='beta';
  }else if(dP<detect||an.state==='fly'){
   const a=Math.atan2(an.y-P.y,an.x-P.x);
   an.x+=Math.cos(a)*sp.sp*.25;an.y+=Math.sin(a)*sp.sp*.25;
   an.face=a;an.state=dP<detect*1.8?'fly':'beta';
  }else{
   if(an.t<=0){an.t=2+Math.random()*4;
    const a=Math.random()*6.28;
    an.hx=an.x+Math.cos(a)*130;an.hy=an.y+Math.sin(a)*130}
   const a=Math.atan2(an.hy-an.y,an.hx-an.x);
   const dd=Math.hypot(an.hx-an.x,an.hy-an.y);
   if(dd>8){an.x+=Math.cos(a)*26*.25;an.y+=Math.sin(a)*26*.25;
    an.face=a}
  }
  if(dP>1500)an.dead=1; /* vandrat bort */
 }
 animals94=animals94.filter(a=>!a.dead);
 /* skott träffar djur */
 if(typeof shots!=='undefined')
  for(const s of [...shots]){
   for(const an of animals94){
    if(an.dead)continue;
    if(Math.hypot(an.x-s.x,an.y-14-s.y)<30*SPECIES94[an.kind].scale+14){
     shots.splice(shots.indexOf(s),1);
     hurtAnimal94(an,20);
     break;
    }
   }
  }
}catch(e){}},250);
/* närstrid mot djur */
try{const _atk94=attack;attack=function(){
 const r=_atk94.apply(this,arguments);
 try{
  if(playing94()){
   const w=SL2.weapon&&SLWEAPONS[SL2.weapon.k];
   if(w&&!w.ammo)for(const an of animals94){
    if(an.dead)continue;
    const d=Math.hypot(an.x-P.x,an.y-P.y);
    if(d<82){hurtAnimal94(an,Math.round(16*(w.dmg||1)));break}
   }
  }
 }catch(e){}
 return r}}catch(e){}
/* djur ritas i världen, y-sorterade med figurerna */
try{const _ve94=v6Ents;v6Ents=function(ents,vis,tm){
 const out=_ve94.apply(this,arguments);
 try{
  for(const an of animals94){
   if(an.dead||an.zone!==(Z&&Z.z))continue;
   if(!vis({x:an.x,y:an.y},950))continue;
   ents.push({y:an.y+4,d:()=>{
    const sp=SPECIES94[an.kind],s=sp.scale;
    const run=an.state==='fly'||an.state==='anfall';
    const bob=run?Math.abs(Math.sin(Date.now()/90))*5*s
     :Math.sin(Date.now()/700+an.x)*1.2;
    g.save();g.translate(an.x,an.y-bob);
    g.scale((Math.cos(an.face)<0?-1:1)*s,s);
    g.fillStyle='rgba(0,0,0,.28)';
    g.beginPath();g.ellipse(0,16+bob,34,8,0,0,7);g.fill();
    /* ben */
    g.strokeStyle=sp.body;g.lineWidth=6;g.lineCap='round';
    const lp=run?Math.sin(Date.now()/70)*14:0;
    for(const[lx,ph]of[[-20,0],[20,1],[-12,1],[26,0]]){
     g.beginPath();g.moveTo(lx,4);
     g.lineTo(lx+(ph?lp:-lp),20);g.stroke()}
    /* kropp */
    g.fillStyle=sp.body;
    g.beginPath();g.ellipse(0,-8,36,19,0,0,7);g.fill();
    g.fillStyle=sp.belly;
    g.beginPath();g.ellipse(2,0,28,11,0,0,7);g.fill();
    /* huvud */
    g.fillStyle=sp.body;
    g.beginPath();g.ellipse(38,-20,15,11,-.3,0,7);g.fill();
    g.beginPath();g.ellipse(50,-15,8,6,-.2,0,7);g.fill();
    g.fillStyle='#140b06';
    g.beginPath();g.arc(42,-23,2.6,0,7);g.fill();
    if(an.kind==='radjur'){
     g.strokeStyle='#d8c8a8';g.lineWidth=3;
     for(const dx of[-4,5]){
      g.beginPath();g.moveTo(34+dx,-29);
      g.lineTo(28+dx,-46);g.moveTo(31+dx,-38);
      g.lineTo(22+dx,-42);g.moveTo(30+dx,-42);
      g.lineTo(34+dx,-52);g.stroke()}
     g.fillStyle='#f2ead8';
     g.beginPath();g.ellipse(-36,-12,7,9,0,0,7);g.fill();
    }else if(an.kind==='kanin'){
     g.fillStyle=sp.body;
     for(const dx of[-3,6]){
      g.beginPath();g.ellipse(34+dx,-46,5,18,.15,0,7);g.fill()}
     g.fillStyle='#f2ead8';
     g.beginPath();g.arc(-36,-10,8,0,7);g.fill();
    }else{
     g.fillStyle='#e8e2d4';
     g.beginPath();g.moveTo(52,-9);g.lineTo(62,-14);
     g.lineTo(54,-4);g.fill();
     g.strokeStyle=sp.body;g.lineWidth=4;
     g.beginPath();g.moveTo(-36,-14);
     g.quadraticCurveTo(-48,-22,-44,-30);g.stroke();
    }
    g.restore();
   }});
  }
 }catch(e){}
 return out}}catch(e){}
/* ---------- 2 · HORDNATT ---------- */
let horde94={state:'idle',night:-1,warned:-1,mobs:[],passX:0,passY:0};
const nightIdx94=()=>Math.floor(Date.now()/(2*60*60*1000));
const isHordeNight94=n=>{let h=(n*2654435761)>>>0;h^=h>>13;
 return h%3===0};
function hidden94(){
 try{
  if(typeof SL38!=='undefined'&&SL38.inColony())
   return{hidden:true,why:'kolonin'};
  const hi=window.SL94&&SL94.houseAt?SL94.houseAt():-1;
  if(hi<0)return{hidden:false,why:'ute'};
  const torch=!!SL2.torchOn;
  const fire=!!(SL2.fire&&SL2.fire.until>Date.now()
   &&SL2.fire.house===hi);
  const gen=!!(SL2.gen&&SL2.baseHouse===hi);
  let curt=false;
  try{const c=SL2.houses27&&SL2.houses27[hi]
    &&SL2.houses27[hi].curt;
   curt=!!(c&&c.w0&&c.w1&&c.w2)}catch(e){}
  const noise=(typeof slInJeep!=='undefined'&&slInJeep>=0)?90:0;
  const light=(torch||fire||gen)&&!curt;
  if(light)return{hidden:false,why:'ljus läcker ut'};
  if(noise>=42)return{hidden:false,why:'ljud'};
  return{hidden:true,why:curt?'gardiner för, mörkt och tyst'
   :'mörkt och tyst inne'};
 }catch(e){return{hidden:false,why:'ute'}}
}
function startHorde94(force){
 try{
  if(horde94.state==='active')return horde94.mobs.length;
  if(!playing94()||typeof mobs==='undefined')return 0;
  const inCol=typeof SL38!=='undefined'&&SL38.inColony();
  /* horden kommer från ett håll och drar förbi spelaren */
  const a=Math.random()*6.28;
  const sx=P.x+Math.cos(a)*640,sy=P.y+Math.sin(a)*640;
  horde94.passX=P.x-Math.cos(a)*1400;
  horde94.passY=P.y-Math.sin(a)*1400;
  horde94.mobs=[];
  const N=force?14:18;
  for(let i=0;i<N;i++){
   const ox=(Math.random()-.5)*420,oy=(Math.random()-.5)*420;
   let x=sx+ox,y=sy+oy;
   if(typeof blocked==='function'&&blocked(x,y,16)){x=sx;y=sy}
   const m=mkMobFrom(1,3+(i%3),x,y,{cid:''});
   if(m){m.slHorde94=1;m.hx=horde94.passX;m.hy=horde94.passY;
    mobs.push(m);horde94.mobs.push(m)}
  }
  horde94.state='active';horde94.night=nightIdx94();
  const h=hidden94();
  msg(h.hidden
   ?'🌑 Hordnatt — horden drar förbi. Stanna gömd: tyst, ljus släckt.'
   :'🌑 Hordnatt! Stor hord på väg — göm dig inne, släck ljuset, gardiner för, eller försvara dig!');
  logDiary94('🌑 Hordnatt — en stor hord drog förbi'
   +(inCol?' kolonin':'')+'.');
  try{snd('alarm')}catch(e){}
  return horde94.mobs.length;
 }catch(e){return 0}
}
setInterval(()=>{try{
 if(!playing94()||typeof SL31==='undefined')return;
 const phase=SL31.state().phase,night=nightIdx94();
 const hordeNight=isHordeNight94(night);
 /* varning i skymningen */
 if(hordeNight&&phase>=.5&&phase<.62&&horde94.warned!==night){
  horde94.warned=night;
  msg('🌆 Det luktar död i vinden — hordnatt i natt. '
   +'Göm dig: hus/bas/kolonin, gardiner för, ljus släckt, tyst.');
 }
 if(hordeNight&&phase>=.62&&phase<.97
  &&horde94.state!=='active'&&horde94.night!==night)
  startHorde94(false);
 if(horde94.state==='active'){
  const h=hidden94();
  let alive=0;
  for(const m of horde94.mobs){
   if(!m||m.dead)continue;alive++;
   if(h.hidden){
    /* passerar: ingen aggro mot gömd spelare */
    m.aggro=0;m.hx=horde94.passX;m.hy=horde94.passY;
    if(m.slMem)m.slMem=null;
   }else{
    const d=Math.hypot(m.x-P.x,m.y-P.y);
    m.hx=P.x;m.hy=P.y;
    if(d<760){m.aggro=1;m.slMem={x:P.x,y:P.y,t:Date.now()}}
   }
  }
  const dawn=phase>=.97||phase<.06;
  if(dawn||alive===0){
   horde94.state='idle';
   for(const m of horde94.mobs){
    if(m&&!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)>700)m.gone=1}
   if(typeof mobs!=='undefined')mobs=mobs.filter(m=>!m.gone);
   horde94.mobs=[];
   msg('🌅 Horden har dragit förbi. Du överlevde hordnatten.');
   logDiary94('🌅 Hordnatten är över.');
  }
 }
}catch(e){}},1000);
window.SL94={diary:diary94,logDiary:logDiary94,
 animals:()=>animals94.filter(a=>!a.dead).length,
 animalList:()=>animals94.map(a=>({kind:a.kind,hp:a.hp,state:a.state})),
 spawnAnimal:()=>{const a=spawnAnimal94(true);
  return a?a.kind:null},
 hurtAnimal:(i,d)=>{const a=animals94.filter(x=>!x.dead)[i];
  if(a)hurtAnimal94(a,d||999);return !!a},
 fish:fish94,rod:()=>SL2.rod||0,fishSkill:()=>SL2.fishSkill||0,
 horde:()=>({state:horde94.state,
  alive:horde94.mobs.filter(m=>m&&!m.dead).length,
  tonight:isHordeNight94(nightIdx94())}),
 startHorde:()=>startHorde94(true),hidden:hidden94,houseAt:houseAt94};
})();


/* ===== v94b · HORD-BELÖNING + OFFLINE-KROPP (Robin) =====
   Belöning för att stanna online och klara hordnatten: loot +
   inflytande vid gryningen, mer om man slogs. Loggar man ut
   ligger kroppen kvar sovande där man var: hittas av andra,
   kan plundras/dödas under plundringstid eller hordnatt om
   den är oskyddad (ute eller i vanligt hus). Säker i egen
   bas (bara plundringsreglerna) och alltid säker i kolonin.
   Delas via event/sl94_sleepers (befintliga regler, Spark). */
(function(){
'use strict';
const playingB=()=>document.body.classList.contains('playing')
 &&typeof P!=='undefined'&&P&&P.dead<=0;
let sleepersB={},subB=false,appliedB=false;
const dbB=()=>{try{return (typeof db!=='undefined'&&db&&typeof uid!=='undefined'&&uid)?db:null}catch(e){return null}};
function mySleepB(){
 try{
  const hi=typeof inHouse==='function'?inHouse():-1;
  const inCol=typeof SL38!=='undefined'&&SL38.inColony();
  const inBase=hi>=0&&hi===SL2.baseHouse&&!SL2.baseLocked;
  return{uid:typeof uid!=='undefined'?uid:'',n:typeof sl25Name==='function'?sl25Name():'Överlevare',
   z:Z?Z.z:'lindbyn',x:Math.round(P.x),y:Math.round(P.y),
   house:hi,colony:inCol?1:0,base:inBase?1:0,
   protected:(inCol||inBase)?1:0,hp:Math.round(P.hp),dead:0,
   loot:{food:SL2.food|0,water:SL2.water|0,med:SL2.med|0,
    ammo:SL2.ammo|0,mat:SL2.mat|0,bandage:SL2.bandage|0},
   stolen:{},t:Date.now(),offline:1};
 }catch(e){return null}
}
async function publishSleepB(){
 const d=dbB(),me=mySleepB();
 if(!d||!me||!me.uid)return false;
 try{await d.doc('event/sl94_sleepers').update({[me.uid]:me});
  return true}catch(e){
  try{await d.doc('event/sl94_sleepers').set({[me.uid]:me});
   return true}catch(e2){return false}}
}
function subscribeB(){
 const d=dbB();if(!d||subB)return;subB=true;
 try{d.doc('event/sl94_sleepers').onSnapshot(s=>{
  const data=s&&s.exists?s.data()||{}:{};
  sleepersB=data||{};
  applyOwnB();
 },()=>{subB=false})}catch(e){subB=false}
}
function applyOwnB(){
 /* vid inloggning: vad hände med kroppen medan du var borta? */
 try{
  if(appliedB||!playingB())return;
  const me=typeof uid!=='undefined'?sleepersB[uid]:null;
  if(!me||!me.offline)return;
  appliedB=true;
  const stolen=me.stolen||{};
  const parts=[];
  for(const k in stolen)if(stolen[k]>0){
   SL2[k]=Math.max(0,(SL2[k]|0)-stolen[k]);
   parts.push(stolen[k]+' '+k)}
  const d=dbB();
  if(d&&uid)d.doc('event/sl94_sleepers')
   .update({[uid]:Object.assign({},me,{offline:0,t:Date.now()})})
   .catch(()=>{});
  if(me.dead){
   msg('💀 Din sovande kropp dödades medan du var borta'
    +(me.protected?'':' — den låg oskyddad')+'.');
   try{SL94.logDiary('💀 '+me.n+' dödades i sömnen'
    +(me.protected?'':' (oskyddad kropp)')+'.')}catch(e){}
   P.hp=0;try{die(false)}catch(e){}
  }else if(parts.length){
   msg('🏴‍☠️ Din sovande kropp plundrades medan du var borta: '
    +parts.join(', ')+' stulet.');
   try{localStorage.setItem('sl_state_v4',JSON.stringify(SL2))}catch(e){}
  }else if(me.hp<P.hp){
   P.hp=Math.max(1,me.hp);
   msg('💤 Du vaknar skadad — någon slog din sovande kropp ('
    +Math.round(P.hp)+' liv kvar).');
  }
 }catch(e){}
}
try{
 addEventListener('beforeunload',()=>{publishSleepB()});
 addEventListener('pagehide',()=>{publishSleepB()});
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)publishSleepB()});
}catch(e){}
setInterval(subscribeB,2500);
/* sovande kroppar i världen */
function visibleSleepersB(){
 const out=[];
 try{
  for(const id in sleepersB){
   const s=sleepersB[id];
   if(!s||id===(typeof uid!=='undefined'?uid:''))continue;
   if(!s.offline)continue;
   if(!Z||s.z!==Z.z)continue;
   out.push(Object.assign({id},s));
  }
 }catch(e){}
 return out;
}
try{const _veB=v6Ents;v6Ents=function(ents,vis,tm){
 const out=_veB.apply(this,arguments);
 try{
  for(const s of visibleSleepersB()){
   if(!vis({x:s.x,y:s.y},950))continue;
   ents.push({y:s.y+4,d:()=>{
    g.save();g.translate(s.x,s.y);
    g.fillStyle='rgba(0,0,0,.3)';
    g.beginPath();g.ellipse(0,8,34,9,0,0,7);g.fill();
    /* liggande figur under filt */
    g.fillStyle=s.dead?'#5a4a42':'#4a5a6d';
    g.beginPath();g.ellipse(0,0,36,13,0,0,7);g.fill();
    g.fillStyle='#d8b898';
    g.beginPath();g.arc(-34,-4,10,0,7);g.fill();
    g.fillStyle='#3a2c22';
    g.beginPath();g.arc(-36,-8,9,Math.PI,0);g.fill();
    g.font='700 11px system-ui';g.textAlign='center';
    g.lineWidth=3;g.strokeStyle='#000';
    const label=(s.dead?'💀 ':'💤 ')+s.n
     +(s.dead?' (död)':s.protected?' sover skyddad':' sover');
    g.strokeText(label,0,-26);
    g.fillStyle=s.protected?'#bfe3b8':'#ffe9c4';
    g.fillText(label,0,-26);
    g.restore();
   }});
  }
 }catch(e){}
 return out}}catch(e){}
/* interact: plundra/slå oskyddad sovande under plundring/hord */
const vulnerableB=s=>!s.protected
 &&((typeof raidOpen==='function'&&raidOpen())
  ||(window.SL94&&SL94.horde().state==='active'));
async function writeSleeperB(s){
 const d=dbB();if(!d)return;
 try{await d.doc('event/sl94_sleepers').update({[s.id]:s})}catch(e){}
}
try{const _faB=findAct;findAct=function(){
 try{
  if(playingB()){
   const s=visibleSleepersB().find(x=>!x.dead
    &&Math.hypot(x.x-P.x,x.y-P.y)<92);
   if(s){
    if(s.colony)return{k:'sl',
     l:'💤 '+s.n+' sover tryggt i kolonin',
     f:()=>msg('🛡️ '+s.n+' sover i kolonin — alltid säker där.')};
    if(s.base)return{k:'sl',
     l:'💤 '+s.n+' sover i sin bas',
     f:()=>msg('🛡️ '+s.n+' sover i sin bas — bara plundringsreglerna 20:00–22:30 gäller där.')};
    if(!vulnerableB(s))return{k:'sl',
     l:'💤 '+s.n+' sover oskyddad',
     f:()=>msg('💤 '+s.n+' sover oskyddad här. Under plundringstid eller hordnatt kan kroppen plundras och dödas.')};
    return{k:'sl',l:'🏴‍☠️ Plundra sovande '+s.n,
     f:()=>{
      const loot=s.loot||{},stolen=s.stolen||{},got=[];
      for(const k of['food','water','med','ammo','mat','bandage']){
       const take=Math.min(loot[k]|0,3);
       if(take>0){loot[k]-=take;stolen[k]=(stolen[k]|0)+take;
        SL2[k]=(SL2[k]|0)+take;got.push(take+' '+k)}}
      s.loot=loot;s.stolen=stolen;
      s.hp=Math.max(0,(s.hp|0)-25);
      if(s.hp<=0)s.dead=1;
      writeSleeperB(s);
      msg(s.dead?'💀 '+s.n+' dog i sömnen!'
       :'🏴‍☠️ Plundrade '+s.n+': '+(got.join(', ')||'inget kvar')
        +' · kroppen skadad ('+s.hp+' liv kvar).');
      try{snd('coin')}catch(e){}
      try{localStorage.setItem('sl_state_v4',JSON.stringify(SL2));if(window.SLdrawHUD)SLdrawHUD()}catch(e){}
     }};
   }
  }
 }catch(e){}
 return _faB.apply(this,arguments)}}catch(e){}
/* horden dödar oskyddade sovande den når */
setInterval(()=>{try{
 if(!window.SL94||SL94.horde().state!=='active')return;
 if(typeof mobs==='undefined')return;
 for(const s of visibleSleepersB()){
  if(s.dead||s.protected)continue;
  const near=mobs.some(m=>m&&!m.dead&&m.slHorde94
   &&Math.hypot(m.x-s.x,m.y-s.y)<70);
  if(near&&Date.now()-(s.hordeHitT||0)>4000){
   s.hordeHitT=Date.now();
   s.hp=Math.max(0,(s.hp|0)-30);
   if(s.hp<=0){s.dead=1;
    msg('💀 Horden dödade sovande '+s.n+'!');
    try{SL94.logDiary('💀 Horden dödade sovande '+s.n+'.')}catch(e){}}
   writeSleeperB(s);
  }
 }
}catch(e){}},1000);
/* belöning för klarad hordnatt online */
let hordeSeenB=false,hordeKillsB=0,hordeMobSetB=new Set();
setInterval(()=>{try{
 if(!window.SL94)return;
 const h=SL94.horde();
 if(h.state==='active'&&playingB()){
  hordeSeenB=true;
  if(typeof mobs!=='undefined')
   for(const m of mobs)if(m&&m.slHorde94){
    if(m.dead&&!hordeMobSetB.has(m)){
     hordeMobSetB.add(m);hordeKillsB++}}
 }else if(h.state!=='active'&&hordeSeenB){
  hordeSeenB=false;
  if(playingB()){
   const fought=hordeKillsB>=5;
   SL2.mat=(SL2.mat|0)+3;SL2.food=(SL2.food|0)+2;
   SL2.med=(SL2.med|0)+1;
   if(fought)SL2.ammo=(SL2.ammo|0)+4;
   let inf=15+(fought?10:0);
   try{if(window.SL40&&SL40.addInfluence)
    SL40.addInfluence(inf,'hordnatt')}catch(e){}
   msg('🎁 Hordnatt klarad online! Belöning: +3 material, '
    +'+2 mat, +1 medicin'+(fought?', +4 ammo (du slogs!)':'')
    +' · +'+inf+' inflytande.');
   try{SL94.logDiary('🎁 Hordnatt klarad — belöning delades ut'
    +(fought?' till dem som slogs':'')+'.')}catch(e){}
   try{snd('coin');localStorage.setItem('sl_state_v4',JSON.stringify(SL2));if(window.SLdrawHUD)SLdrawHUD()}catch(e){}
  }
  hordeKillsB=0;hordeMobSetB=new Set();
 }
}catch(e){}},1000);
window.SL94B={sleepers:visibleSleepersB,publish:publishSleepB,
 mySleep:mySleepB,vulnerable:vulnerableB,
 rewardSeen:()=>hordeSeenB};

/* ===== v99 · LAYOUT FIXA ALLT (Robin 2026-12-28 "Fixa")
   Granskningen v98: tom chatt mitt i synfältet, meddelanderad
   lång/kvar, dubblerad tid i minimapen, NYTT över klocka/minimap,
   stor minimap 27% av skärmen, väska sökfält/flikar/rubrik,
   meny med Mörkervalv-rester, inloggning fel text (klass/vagn)
   + överlapp porträtt + tom yta landskap. Allt åtgärdat nedan;
   mitten förblir ren, små rader i kanterna. */
(function(){
'use strict';
try{const st=document.createElement('style');st.id='sl99Css';
st.textContent=
 /* tom chatt = liten knapp nere vänster, ingen ruta i synfältet */
 '.chw.sl99Empty{display:block!important;width:40px!important;height:40px!important;left:max(8px,env(safe-area-inset-left))!important;bottom:max(8px,env(safe-area-inset-bottom))!important;max-width:none!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;opacity:1!important}'
 +'.chw.sl99Empty #clog,.chw.sl99Empty .cht span{display:none!important}'
 +'.chw.sl99Empty .cht{padding:0!important}'
 +'.chw.sl99Empty #bChat{display:grid!important;place-items:center!important;width:40px!important;height:40px!important;border-radius:12px!important;background:rgba(10,14,10,.55)!important;border:1px solid rgba(255,255,255,.28)!important}'
 /* chatt med innehåll: smal, låg, diskret */
 +'.chw:not(.sl99Empty){max-width:min(44vw,240px)!important;max-height:64px!important;opacity:.8!important}'
 /* meddelanderaden: kortare, smalare */
 +'#msg{max-width:min(38vw,190px)!important;font-size:10px!important;padding:2px 6px!important}'
 /* NYTT-märket innanför menyknappen, överlappar inget */
 +'#bMenu .updDot{top:auto!important;bottom:-5px!important;right:-3px!important;z-index:3}'
 /* stor minimap krympt: 300 -> 220 px */
 +'#mini.sl78Big{width:min(52vw,220px)!important;height:min(52vw,220px)!important}'
 /* panelrubrik krympt (var 73 px tom rad) */
 +'.panel header{padding:2px 0 4px!important;margin-bottom:2px!important}'
 +'.panel header h2{font-size:18px!important;margin:0!important;line-height:1.2!important}'
 +'.panel header .x{width:38px!important;height:38px!important;min-height:38px!important}'
 +'.panel header canvas,.panel header img{height:34px!important;width:auto!important}'
 /* väska: sökfält i flödet (aldrig över statistikraden), flikar en rad */
 +'#sl78BagTools{position:relative!important;z-index:1;margin:4px 0!important;flex-wrap:nowrap!important}'
 +'#sl78BagTools input{min-height:34px!important;min-width:0!important}'
 +'#sl78BagTools select{min-height:34px!important;max-width:42%}'
 +'#sl28Tabs{flex-wrap:nowrap!important;overflow-x:auto!important;padding-bottom:5px!important;scrollbar-width:none}'
 +'#sl28Tabs::-webkit-scrollbar{display:none}'
 +'#sl28Tabs button{flex:1 0 auto!important;min-height:36px!important;padding:3px 7px!important;font-size:12px!important}'
 +'#sl28BagHead{padding:0 4px 4px!important;font-size:12px!important}'
 +'#sl28BagFoot{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:3px 4px 1px!important}'
 /* meny: kompakt ruta i stället för helskärm med tre brickor */
 +'body.sl99Menu .panel{width:min(540px,94vw)!important;height:auto!important;max-height:92dvh!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;border-radius:16px!important;border:1px solid rgba(217,164,65,.5)!important;overflow-y:auto!important}'
 /* inloggning/start: ingen överlapp, ingen tom svart yta */
 +'#sfClasses{display:none!important}'
 +'#sfSteps{margin-top:8px!important}'
 +'.sfStep{padding:7px 6px!important;font-size:12px!important}'
 +'#start .lgHelp{position:static!important;margin-top:6px!important}'
 +'#lgVer{position:static!important;text-align:center;margin-top:2px}'
 +'#bOut{position:static!important}'
 +'@media (orientation:portrait){#sfSteps{flex-wrap:nowrap!important;gap:5px!important}'
 +'.sfStep{flex:1 1 0!important;min-width:0!important;font-size:11px!important}'
 +'#sfHero .sfLead{font-size:13.5px!important}'
 +'#start .lgHelp{margin-top:8px!important}}'
 +'@media (orientation:landscape) and (max-height:560px){'
 +'body #mvLogin .b{margin-left:auto!important}'
 +'#sfSteps{display:flex!important;flex-wrap:nowrap!important;gap:5px!important}'
 +'.sfStep{flex:1 1 0!important;min-width:0!important}'
 +'#start .lgHelp{margin-top:4px!important}'
 +'.sfStep{padding:5px 6px!important;font-size:11px!important}'
 +'#sfHero .sfLead{font-size:13px!important;margin-bottom:6px!important}'
 +'#sfCta{padding:11px 16px!important;min-height:48px!important;font-size:17px!important}}';
document.head.append(st)}catch(e){}
/* meddelanden: korta + snabbare bort (död/viktigt får stå) */
try{const _msg99=msg;msg=function(t){
 try{const s0=String(t);
  if(s0.length>64&&!/^💀|förlorat för gott/.test(s0))
   t=s0.slice(0,63).replace(/\s+\S*$/,'')+'…';
 }catch(e){}
 return _msg99.call(this,t)}}catch(e){}
let msgTxt99='',msgSince99=0;
const MENU99_BORT=['Lagarenan','Klankrig','Topplista','Värva vänner',
 'Emotes','Stridslogg','Fotoläge','Redigera zon','Se loren',
 'Arena 1 mot 1','Arena 1v1 · i kön','Färgning','GM Island','Botar'];
function tick99(){
 try{
  /* chatt: tom = liten knapp */
  const chw=document.querySelector('.chw'),clog=document.getElementById('clog');
  if(chw&&clog){
   const empty=!clog.textContent.trim();
   chw.classList.toggle('sl99Empty',empty);
  }
  /* meddelande försvinner snabbare */
  const m=document.getElementById('msg');
  if(m&&m.classList.contains('on')){
   if(m.textContent!==msgTxt99){msgTxt99=m.textContent;msgSince99=Date.now()}
   else if(Date.now()-msgSince99>1500
    &&!/^💀|förlorat för gott/.test(msgTxt99))
    m.classList.remove('on');
  }else msgTxt99='';
  /* meny kompakt + rester bort */
  const isMenu=typeof pnlK!=='undefined'&&pnlK==='meny'
   &&typeof pnlB!=='undefined'&&pnlB&&pnlB.offsetParent!==null;
  document.body.classList.toggle('sl99Menu',!!isMenu);
  if(isMenu){
   pnlB.querySelectorAll('button').forEach(b=>{
    const t=b.textContent.trim().replace(/ •$/,'');
    if(MENU99_BORT.some(x=>t===x||t.endsWith(x)))b.remove();
   });
   pnlB.querySelectorAll('.mg').forEach(g=>{
    const grid=g.nextElementSibling;
    if(grid&&!grid.querySelector('button')){g.remove();grid.remove()}
    else if(g.textContent.trim()==='PvP och socialt'
     &&grid&&!grid.querySelector('button')){g.remove();grid.remove()}
   });
  }
  /* väska: sökfältet före flikarna, aldrig över statistikraden */
  const tools=document.getElementById('sl78BagTools');
  const tabs=document.getElementById('sl28Tabs');
  if(tools&&tabs&&tools.nextElementSibling!==tabs)
   tabs.parentNode.insertBefore(tools,tabs);
  /* meny: PvP-kategorin är Mörkervalv-rest */
  if(isMenu)pnlB.querySelectorAll('button').forEach(b=>{
   if(b.textContent.trim()==='PvP och socialt')b.remove()});
  /* inloggning/start: rätt text för Sista Ljuset */
  const lead=document.querySelector('#sfHero .sfLead');
  if(lead&&/Mörkervalv|Lindbyn/.test(lead.textContent))
   lead.innerHTML='Välkommen till <b>Sista Ljuset</b> — överlev i '
    +'<b>Älvudden</b>. Loota hus, bygg bas, håll dig undan zombies '
    +'och andra spelare.';
  const steps=document.querySelectorAll('#sfSteps .sfStep');
  const stepTxt=['<i>1</i><b>Skapa överlevare</b>Välj namn och utseende',
   '<i>2</i><b>Vakna i Älvudden</b>Hitta mat, vatten och ett vapen',
   '<i>3</i><b>Överlev natten</b>Barrikadera basen — eller nå kolonin i Norrhamn'];
  steps.forEach((s,i)=>{if(stepTxt[i]&&s.dataset.sl99!=='1'){
   s.innerHTML=stepTxt[i];s.dataset.sl99='1'}});
  const cta=document.getElementById('sfCta');
  if(cta&&/hjälte/.test(cta.textContent))
   cta.textContent='🧟 Skapa din överlevare';
  const hint=document.getElementById('sfLoginHint');
  if(hint&&/Lindbyn|hjälte/.test(hint.textContent))
   hint.textContent='Ny här? Spela som gäst direkt — du skapar din överlevare i nästa steg och vaknar i Älvudden.';
  const help=document.getElementById('helpTxt');
  if(help&&/förmåga|teleport/.test(help.textContent))
   help.textContent='Spela i liggande läge. Vänster tumme går (halvt drag = smyg), höger tumme slåss. Interact-knappen dyker upp vid loot, dörrar och pilar. Håll attack för att sikta med pilbåge/pistol. Dator: WASD går, Shift smyger, F interact, Q byter vapen. Handkontroll: Fyrkant/X attack, Triangel/Y interact/bil, R2 sikta/gas. Logga ut i basen eller kolonin — kroppen sover kvar där du lämnade den.';
  const rot=document.querySelector('#rot p');
  if(rot&&/Mörkervalv/.test(rot.textContent))
   rot.textContent='Sista Ljuset spelas i liggande läge.';
 }catch(e){}
}
setInterval(tick99,350);tick99();
window.SL99={layout:'chatt-knapp,msg-kort,mini-220,nytt-innanfor,vaska-enrad,meny-kompakt,login-text'};
})();

})();

/* ===== v100 · RADIO + VERKSTAD NIVÅ 2 + KOLONISJUKDOM +
   SNABBVÅRD + LOOT EFTER BEHOV + MINIMAP-MARKÖRER +
   GÖMSTÄLLEN (Robin valde 4,5,6,7,8,9,10 2026-12-28)
   4 Radio: väder nu/nästa + hordvarning (väska + 📻-knapp).
   5 Verkstad nivå 2: uppgradera vapenverkstaden, full
     reparation till 100%, björnfällor.
   6 Sjukdom: sjuka kolonister (låg mat/vatten) botas med
     medicin vid anslagstavlan — medicin botar sjukdom,
     aldrig zombieinfektion.
   7 Snabbvård vid attackknappen: bandage vid rivsår,
     annars medicin vid infektion. Tangentbord G,
     handkontroll D-pad vänster (R/L1 är BLOCK, F/R3 lampa).
   8 Loot sorteras efter behov (⭐ Behövs nu överst).
   9 Minimap: kantmarkörer 🏠 bas, 📦 gömställe, 🚙 bil
     med avstånd när de är utanför kartan/annan zon.
   10 Gömställen: huvudbas + upp till 3 små gömställen
     med eget förråd. Mitten ren, små knappar i kanterna. */
(function(){
'use strict';
const saveSL=()=>{try{window.SLsave()}catch(e){}};
const slItemSync=()=>{try{window.SLItemSync()}catch(e){}};
const drawHUD=()=>{try{window.SLdrawHUD()}catch(e){}};
const HOUSES=window.SL100HOUSES||[];
const SLITEMS=window.SL100ITEMS||{};
const slHouseZone=i=>i<30?'lindbyn':i<40?'vagen':'norrhamn';
const slOutdoor100=()=>!!(typeof Z!=='undefined'&&Z&&['lindbyn','vagen','norrhamn'].includes(Z.z));
const inHouse100=()=>{try{return window.SL91H?SL91H.at():-1}catch(e){return -1}};
SL2.hides100=Array.isArray(SL2.hides100)?SL2.hides100:[];
SL2.workshop2=SL2.workshop2?1:0;
SL2.bearTraps=Array.isArray(SL2.bearTraps)?SL2.bearTraps:[];
const HIDE_KEYS=['food','water','med','bandage','mat','ammo',
 'fuelCan','arrows','arrowsWood','stick','stone','book','sheet'];
const hideAt=hi=>SL2.hides100.find(h=>h.house===hi)||null;

/* ---- 4 RADIO ---- */
function weatherAt(slot){
 try{if(window.SL31&&SL31.weather&&slot===Math.floor(Date.now()/600e3))
  return SL31.weather()}catch(e){}
 const r=((slot*2654435761)>>>0)%100;
 return r<16?'dimma':r<30?'snö':'klart';
}
function radioText(){
 const slot=Math.floor(Date.now()/600e3);
 const now=weatherAt(slot),next=weatherAt(slot+1);
 let horde=false,active=false;
 try{const h=window.SL94&&SL94.horde?SL94.horde():null;
  if(h){horde=!!h.tonight;active=h.state==='active'}}catch(e){}
 const mins=10-(Math.floor(Date.now()/60000)%10);
 return '📻 Radio: väder nu '+now+', om ~'+mins+' min '+next+'. '
  +(active?'🌑 HORDEN ÄR HÄR — göm dig tyst och mörkt!'
   :horde?'🌑 Hordnatt i natt — barrikadera, gardiner för, '
    +'släck ljuset innan mörkret.'
   :'Ingen hord väntad i natt.');
}
function radioListen(){msg(radioText());
 try{snd('coin')}catch(e){}return radioText()}
/* 📻 liten knapp nere vänster bredvid chattknappen */
let radioBtn=null;
setInterval(()=>{try{
 if(!document.body.classList.contains('playing')){
  if(radioBtn)radioBtn.style.display='none';return}
 if(!radioBtn){
  radioBtn=document.createElement('button');radioBtn.type='button';
  radioBtn.id='sl100Radio';radioBtn.textContent='📻';
  radioBtn.title='Radio: väder + hordvarning';
  radioBtn.setAttribute('aria-label','Radio, väder och hordvarning');
  radioBtn.style.cssText='position:fixed;z-index:41;width:40px;'
   +'height:40px;border-radius:12px;border:1px solid '
   +'rgba(255,255,255,.28);background:rgba(10,14,10,.55);'
   +'font-size:19px;cursor:pointer;'
   +'left:calc(max(8px,env(safe-area-inset-left)) + 48px);'
   +'bottom:max(8px,env(safe-area-inset-bottom))';
  radioBtn.onclick=e=>{e.stopPropagation();radioListen()};
  document.body.append(radioBtn);
 }
 radioBtn.style.display='block';
}catch(e){}},600);

/* ---- 5 VERKSTAD NIVÅ 2 + BJÖRNFÄLLOR ---- */
function upgradeWorkshop(){
 if(SL2.workshop2){msg('🔨 Vapenverkstaden är redan nivå 2.');return false}
 if((SL2.mat||0)<8||(SL2.stick||0)<4){
  msg('Verkstad nivå 2 kräver 8 material + 4 pinnar (har '
   +(SL2.mat||0)+' material, '+(SL2.stick||0)+' pinnar).');return false}
 SL2.mat-=8;SL2.stick-=4;SL2.workshop2=1;
 msg('🔨 Vapenverkstaden nivå 2! Full reparation till 100% '
  +'och björnfällor upplåsta.');
 try{snd('coin')}catch(e){}
 if(typeof sl26Gain==='function')window.SL26gain&&SL26gain('snick',.6);
 slItemSync();saveSL();drawHUD();return true;
}
function fullRepair(){
 if(!SL2.workshop2){msg('Full reparation kräver verkstad nivå 2.');return false}
 const k=SL2.weapon&&SL2.weapon.k;
 if(!k||k==='hander'){msg('Inget vapen equipat att reparera.');return false}
 if(SL2.weapon.dur>=100){msg(SLWEAPONS[k].n+' är redan i fullt skick.');return false}
 if((SL2.mat||0)<2){msg('Full reparation kräver 2 material.');return false}
 SL2.mat-=2;SL2.weapon.dur=100;
 try{const it=hero.eq&&hero.eq.vapen;
  if(it&&it.slW){it.dur=100;
   const rec=SL2.weapons.find(x=>x.id===it.id);
   if(rec)rec.dur=100}}catch(e){}
 msg('🔨 '+SLWEAPONS[k].n+' fullt reparerad — skick 100%.');
 try{snd('coin')}catch(e){}
 if(typeof sl26Gain==='function')window.SL26gain&&SL26gain('snick',.5);
 slItemSync();saveSL();drawHUD();
 try{window.SLAtkBtnSync()}catch(e){}
 return true;
}
function placeBearTrap(){
 if(!SL2.workshop2){msg('Björnfälla kräver verkstad nivå 2.');return false}
 if((SL2.mat||0)<2||(SL2.stick||0)<1){
  msg('Björnfälla kräver 2 material + 1 pinne.');return false}
 SL2.mat-=2;SL2.stick--;
 SL2.bearTraps.push({z:Z?Z.z:'lindbyn',x:Math.round(P.x),
  y:Math.round(P.y+26),hp:3});
 while(SL2.bearTraps.length>12)SL2.bearTraps.shift();
 msg('🪤 Björnfälla satt vid fötterna — zombie som kliver i '
  +'den skadas hårt och fastnar. ('+SL2.bearTraps.length+' satta)');
 try{snd('coin')}catch(e){}
 slItemSync();saveSL();drawHUD();return true;
}
setInterval(()=>{try{
 if(!hero||!P||P.dead>0||typeof mobs==='undefined'||!Z)return;
 let changed=false;
 for(const tr of SL2.bearTraps){
  if(tr.hp<=0||tr.z!==Z.z)continue;
  for(const m of mobs){
   if(!m||m.dead||m.t>1)continue;
   if(Math.hypot(m.x-tr.x,m.y-tr.y)<34){
    tr.hp--;changed=true;
    m.hp-=60;m.slStunUntil=Date.now()+4000;
    m.slTrapX=m.x;m.slTrapY=m.y;m.aggro=0;
    try{pop(m.x,m.y-60,'🪤 BJÖRNFÄLLA','#ffb84d')}catch(e){}
    msg('🪤 Björnfällan slog igen om en zombie! '
     +(m.hp<=0?'Den dog.':'Den sitter fast.')+' Fällan har '
     +tr.hp+' användningar kvar.');
    if(m.hp<=0){m.dead=1;try{killMob(m)}catch(e){}}
    break;
   }
  }
 }
 SL2.bearTraps=SL2.bearTraps.filter(t=>t.hp>0);
 if(changed)saveSL();
}catch(e){}},300);

/* ---- 6 SJUKDOM I KOLONIN: medicin botar ---- */
function cureSick(){
 let r=null;try{r=window.SL73&&SL73.get()}catch(e){}
 if(!r||!(r.sick>0)){msg('🤒 Inga sjuka kolonister just nu.');return false}
 if((SL2.med||0)<1){
  msg('🤒 '+r.sick+' kolonister sjuka — medicin behövs '
   +'(apotek/sjukhus). Fyll också mat/vatten så fler inte '
   +'blir sjuka.');return false}
 SL2.med--;r.sick=Math.max(0,r.sick-1);
 try{window.SL38.push('Medicin till sjuk kolonist')}catch(e){}
 try{if(window.SL94&&SL94.logDiary)
  SL94.logDiary('💊 En sjuk kolonist fick medicin och '
   +'tillfrisknar ('+r.sick+' sjuka kvar).')}catch(e){}
 msg('💊 Medicin given — kolonisten tillfrisknar. '
  +r.sick+' sjuka kvar, medicin kvar '+SL2.med+'.');
 try{snd('coin')}catch(e){}
 slItemSync();saveSL();drawHUD();return true;
}
/* knapp i kolonipanelen när någon är sjuk */
setInterval(()=>{try{
 const body=document.querySelector('#sl38Body');
 if(!body||body.querySelector('#sl100Cure'))return;
 const ov=document.querySelector('#sl38Ov');
 if(!ov||ov.style.display==='none')return;
 let sick=0;try{sick=window.SL73.state().sick|0}catch(e){}
 if(sick<=0)return;
 const b=document.createElement('button');b.type='button';
 b.id='sl100Cure';b.className='sl38Row';
 b.textContent='💊 Ge medicin till sjuk kolonist ('+sick
  +' sjuka · har '+((SL2.med|0))+' medicin)';
 b.style.cssText='display:block;width:100%;min-height:48px;'
  +'margin:6px 0;border:1px solid rgba(255,210,120,.55);'
  +'border-radius:12px;background:rgba(60,40,14,.85);'
  +'color:#ffe9c4;font-weight:800;font-size:14px;cursor:pointer';
 b.onclick=e=>{e.stopPropagation();cureSick();
  b.textContent='💊 Ge medicin till sjuk kolonist ('
   +((window.SL73.state().sick|0))+' sjuka · har '
   +((SL2.med|0))+' medicin)'};
 body.prepend(b);
}catch(e){}},400);

/* ---- 7 SNABBVÅRD ---- */
function quickCare(){
 if(!hero||!P||P.dead>0)return false;
 if((SL2.wounds||0)>0)return window.SLUseItem('bandage');
 if((SL2.inf||0)>0)return window.SLUseItem('med');
 msg('🩹 Ingen blödning eller infektion — spara bandage '
  +'och medicin. (Snabbvård: G / D-pad vänster)');
 return false;
}
let careBtn=null;
setInterval(()=>{try{
 const atk=document.querySelector('#bAtk');
 const playing=document.body.classList.contains('playing');
 if(!atk||!playing){if(careBtn)careBtn.style.display='none';return}
 if(!careBtn){
  careBtn=document.createElement('button');careBtn.type='button';
  careBtn.id='sl100Care';
  careBtn.title='Snabbvård: bandage/medicin (G / D-pad vänster)';
  careBtn.setAttribute('aria-label',
   'Snabbvård, bandage eller medicin');
  careBtn.style.cssText='position:fixed;z-index:41;width:46px;'
   +'height:46px;border-radius:50%;border:1px solid '
   +'rgba(255,255,255,.35);background:rgba(20,26,18,.62);'
   +'color:#ffe9c4;font-size:13px;font-weight:800;cursor:pointer';
  careBtn.onclick=e=>{e.stopPropagation();quickCare()};
  document.body.append(careBtn);
 }
 const r=atk.getBoundingClientRect();
 careBtn.style.left=Math.max(4,r.left-54)+'px';
 careBtn.style.top=(r.top-52)+'px';
 careBtn.style.display='block';
 const need=(SL2.wounds||0)>0?'🩹×'+(SL2.bandage|0)
  :(SL2.inf||0)>0?'💊×'+(SL2.med|0):'🩹';
 careBtn.textContent=need;
 careBtn.style.boxShadow=((SL2.wounds||0)>0||(SL2.inf||0)>0)
  ?'0 0 0 2px #ff8a5a,0 0 14px rgba(255,120,60,.7)':'';
 careBtn.style.opacity=((SL2.wounds||0)>0||(SL2.inf||0)>0)?1:.65;
}catch(e){}},350);
document.addEventListener('keydown',e=>{
 if(e.repeat)return;
 if((e.key==='g'||e.key==='G')
  &&document.body.classList.contains('playing')
  &&!(typeof pnlK!=='undefined'&&pnlK)
  &&!/INPUT|TEXTAREA/.test((e.target&&e.target.tagName)||''))
  quickCare();
});
let padCarePrev=false;
setInterval(()=>{try{
 const gp=navigator.getGamepads?[...navigator.getGamepads()]
  .find(g=>g&&g.connected):null;
 const on=!!(gp&&gp.buttons&&gp.buttons[14]
  &&gp.buttons[14].pressed); /* D-pad vänster */
 if(on&&!padCarePrev
  &&document.body.classList.contains('playing')
  &&!(typeof pnlK!=='undefined'&&pnlK))quickCare();
 padCarePrev=on;
}catch(e){}},80);

/* ---- 8 LOOT EFTER BEHOV + 5/10 RADER ---- */
function needScore(r){
 const k=r.kind||'';
 let s=0;
 if(k==='bandage'&&(SL2.wounds||0)>0)s+=100;
 if(k==='med'&&(SL2.inf||0)>0)s+=95;
 if((k==='food'||k==='cooked')&&(SL2.hunger||100)<35)s+=80;
 if((k==='water'||k==='safeWater')&&(SL2.thirst||100)<35)s+=80;
 if(k==='bandage'&&(SL2.bandage|0)<2)s+=40;
 if(k==='med'&&(SL2.med|0)<1)s+=38;
 if(k==='ammo'&&(SL2.ammo|0)<6)s+=35;
 if((k==='arrows'||k==='arrowsWood')
  &&((SL2.arrows|0)+(SL2.arrowsWood|0))<6)s+=33;
 if(k==='food'&&(SL2.food|0)<2)s+=30;
 if(k==='water'&&(SL2.water|0)<2)s+=30;
 if(k==='fuel'&&(SL2.fuelCan|0)<1)s+=25;
 if(r.weapon&&(!SL2.weapon||SL2.weapon.k==='hander'
  ||(SL2.weapon.dur||100)<35))s+=45;
 if(k==='mat'&&(SL2.mat|0)<4)s+=20;
 return s;
}
try{window.SLLootRowsWrap(function(_rows100,args100){
 const ctx=window.SLLootCtx?SLLootCtx():null;
 if(ctx&&ctx.kind==='hide100'){
  const h=hideAt(ctx.house);if(!h)return[];
  const rows=[];
  for(const k of HIDE_KEYS){
   const key=k==='fuelCan'?'fuel':k,def=SLITEMS[key];
   if(!def)continue;
   if((h.store[k]|0)>0)rows.push({kind:key,
    n:def.n+' (i gömstället)',
    sub:'×'+h.store[k]+' · tryck för att ta till väskan',
    take:()=>{SL2[k]=(SL2[k]||0)+h.store[k];h.store[k]=0;
     msg(def.icon+' '+def.n+' till väskan');
     slItemSync();saveSL();drawHUD();return true}});
   if((SL2[k]|0)>0)rows.push({kind:key,
    n:def.n+' (i väskan)',
    sub:'×'+SL2[k]+' · tryck för att lägga i gömstället',
    take:()=>{h.store[k]=(h.store[k]|0)+SL2[k];SL2[k]=0;
     msg(def.icon+' '+def.n+' lagt i gömstället');
     slItemSync();saveSL();drawHUD();return true}});
  }
  rows.push({kind:'mat',n:'🗑️ Överge gömstället',
   sub:'Förrådet töms tillbaka till väskan, platsen frigörs',
   take:()=>{for(const k of HIDE_KEYS)
     SL2[k]=(SL2[k]||0)+(h.store[k]|0);
    SL2.hides100=SL2.hides100.filter(x=>x.house!==ctx.house);
    msg('📦 Gömstället övergivet — allt tillbaka i väskan.');
    slItemSync();saveSL();drawHUD();
    try{window.SLLootClose()}catch(e){}return true}});
  return rows;
 }
 const rows=_rows100.apply(null,args100);
 if(ctx&&ctx.kind==='wep27'){
  rows.push(SL2.workshop2
   ?{kind:'mat',n:'🔨 Verkstad nivå 2 ✓',
     sub:'Full reparation + björnfällor upplåsta',
     take:()=>{msg('🔨 Vapenverkstaden är nivå 2.');return false}}
   :{kind:'mat',n:'⬆️ Uppgradera verkstaden till nivå 2',
     sub:'8 material + 4 pinnar · låser upp full reparation '
      +'till 100% och björnfällor · har material '
      +(SL2.mat|0)+' · pinnar '+(SL2.stick|0),
     take:()=>upgradeWorkshop()});
  if(SL2.workshop2){
   const wk=SL2.weapon&&SL2.weapon.k;
   rows.push({kind:'mat',n:'✨ Full reparation till 100%',
    sub:wk&&wk!=='hander'?SLWEAPONS[wk].n+' skick '
     +Math.round(SL2.weapon.dur)+'% · 2 material = 100%'
     :'Inget vapen equipat',
    take:()=>fullRepair()});
   rows.push({kind:'mat',n:'🪤 Sätt björnfälla vid fötterna',
    sub:'2 material + 1 pinne · zombie skadas hårt + fastnar '
     +'· 3 användningar · satta: '+SL2.bearTraps.length,
    take:()=>placeBearTrap()});
  }
  return rows;
 }
 if(ctx&&['loot','corpse','store','raidstore'].includes(ctx.kind)){
  for(const r of rows)r._need=needScore(r);
  rows.sort((a,b)=>(b._need||0)-(a._need||0));
  for(const r of rows)if(r._need>=40
   &&!/Behövs nu/.test(r.sub||''))
   r.sub='⭐ Behövs nu · '+(r.sub||'');
 }
 return rows;
})}catch(e){}

/* ---- 10 GÖMSTÄLLEN: interact i hus ---- */
try{const _fa100=findAct;findAct=function(){
 try{
  if(hero&&P.dead<=0&&Z
   &&!(typeof slInJeep!=='undefined'&&slInJeep>=0)){
   const hi=inHouse100();
   if(hi>=0&&hi<HOUSES.length-12&&SL2.baseHouse>=0
    &&hi!==SL2.baseHouse
    &&Math.hypot(6*T-P.x,9*T-P.y)<95){
    const h=hideAt(hi);
    if(h)return{k:'sl',
     l:'📦 Gömställets förråd ('+HOUSES[hi][4]+')',
     f:()=>window.SLLootOpen('hide100',{house:hi},
      'Gömställe — '+HOUSES[hi][4])};
    if(SL2.hides100.length<3)return{k:'sl',
     l:'📦 Gör '+HOUSES[hi][4]+' till gömställe ('
      +SL2.hides100.length+'/3)',
     f:()=>{SL2.hides100.push({house:hi,store:{}});
      msg('📦 '+HOUSES[hi][4]+' är ett gömställe. '
       +'Huvudbasen är kvar — lägg reservmat/medicin här '
       +'vid hyllorna. Barrikadera som vanligt.');
      try{snd('coin')}catch(e){}saveSL();drawHUD()}};
   }
  }
 }catch(e){}
 return _fa100.apply(this,arguments);
}}catch(e){}

/* ---- 9 MINIMAP KANTMARKÖRER ---- */
try{const _mini100=mini;mini=function(){
 const r=_mini100.apply(this,arguments);
 try{
  if(!Z||typeof mc==='undefined'||!P)return r;
  const s=208,span=40,k=s/span,tx=P.x/T,ty=P.y/T;
  const zoneOrder={lindbyn:0,vagen:1,norrhamn:2};
  const myZone=slOutdoor100()?(zoneOrder[Z.z]??0)
   :(zoneOrder[slHouseZone(Math.max(0,inHouse100()))]??0);
  const marks=[];
  const addMark=(icon,wx,wy,zone,label)=>{
   const zo=zoneOrder[zone]??myZone;
   let dx,dy,dist;
   if(zo===myZone&&slOutdoor100()){
    dx=(wx/T-tx)*k;dy=(wy/T-ty)*k;
    dist=Math.round(Math.hypot(wx-P.x,wy-P.y)/T);
    if(Math.abs(dx)<span*k/2-16&&Math.abs(dy)<span*k/2-16)
     return; /* syns redan på kartan */
   }else{
    dx=0;dy=zo>myZone?-1:1;dist=null;
    if(zo===myZone)return;
   }
   const ang=Math.atan2(dy,dx);
   const ex=s/2+Math.cos(ang)*(s/2-24);
   const ey=Math.max(52,Math.min(s-42,
    s/2+Math.sin(ang)*(s/2-24)));
   marks.push({icon,ex,ey,dist,label});
  };
  if(SL2.baseHouse>=0&&HOUSES[SL2.baseHouse]){
   const h=HOUSES[SL2.baseHouse];
   addMark('🏠',(h[0]+h[2]/2)*T,(h[1]+h[3]/2)*T,
    slHouseZone(SL2.baseHouse),'bas');
  }
  for(const hd of SL2.hides100){
   const h=HOUSES[hd.house];if(!h)continue;
   addMark('📦',(h[0]+h[2]/2)*T,(h[1]+h[3]/2)*T,
    slHouseZone(hd.house),'gömställe');
  }
  if(SL2.jeeps&&SL2.jeeps.length){
   let best=null,bd=1e18;
   for(const j of SL2.jeeps){
    const zo=zoneOrder[j.z||'lindbyn']??0;
    const d=Math.abs(zo-myZone)*1e6
     +Math.hypot(j.x-P.x,j.y-P.y);
    if(d<bd){bd=d;best=j}}
   if(best)addMark('🚙',best.x,best.y,best.z||'lindbyn','bil');
  }
  window.__sl100marks=marks.map(m=>m.label
   +(m.dist!=null?' '+m.dist+'m':' annan zon'));
  for(const m of marks){
   mc.save();
   mc.beginPath();mc.arc(m.ex,m.ey,13,0,6.29);
   mc.fillStyle='rgba(16,20,14,.88)';mc.fill();
   mc.strokeStyle='rgba(255,214,106,.9)';mc.lineWidth=1.6;
   mc.stroke();
   mc.font='12px sans-serif';mc.textAlign='center';
   mc.textBaseline='middle';mc.fillText(m.icon,m.ex,m.ey+1);
   if(m.dist!=null){
    mc.font='800 9px system-ui';mc.fillStyle='#ffe9c4';
    mc.strokeStyle='rgba(0,0,0,.9)';mc.lineWidth=3;
    mc.strokeText(m.dist+'m',m.ex,m.ey+20);
    mc.fillText(m.dist+'m',m.ex,m.ey+20);
   }
   mc.restore();
  }
 }catch(e){}
 return r;
}}catch(e){}

window.SL100={radio:radioText,listen:radioListen,
 workshop2:()=>!!SL2.workshop2,upgrade:upgradeWorkshop,
 fullRepair,bearTrap:placeBearTrap,cureSick,quickCare,
 needScore,hides:()=>SL2.hides100,
 marks:()=>window.__sl100marks||[]};
})();


/* ===== v101 · STÖKIG HUD STÄDAD + HELA UI-GENOMGÅNGEN
   (Robin skärmbild v100: "Detta ser inte stökigt ut?" + gå
   igenom ALLT ordentligt så han inte behöver be igen)
   Rotorsaker i bilden: lagerkoll-raden låg på samma höjd som
   lagpillen och över hela toppen; varningarna i två rader med
   stora ikoner; smygmeddelandet en stor tvåradersruta; vapen-
   info dubbelt (vapenraden 48%·34 OCH attackknappen
   48%·34 PILAR, plus ⟳ Byt); högerknapparna (Skåp, interact,
   vapenrad, block, rulla, attack) trånga och överlappande.
   Nu: lagerkoll liten pill UNDER lagpillen (bara i kolonin,
   orderraden under den), varningar en ikonrad (tryck=detalj
   under), smygtexten kort "🤫 Smyger", vapenraden bara
   ikon+skick utan ammo och utan Byt-knapp (skick+pilar/ammo
   står en gång på attackknappen), interact/skåp/vapenrad
   utspridda med luft på höger sida. Genomgång alla lägen:
   spawn, koloni, strid, bil, hus inne, paneler, loot, väska,
   meny, lag, anslagstavla, login/start, porträtt/landskap,
   varningar+meddelande+uppdrag samtidigt — mätt överlapp. */
(function(){
'use strict';
try{const st=document.createElement('style');st.id='sl101Css';
st.textContent=
 /* lagerkoll: liten, under lagpillen, aldrig över hela toppen */
 '#sl78Stock{top:calc(max(6px,env(safe-area-inset-top)) + 60px)!important;'
 +'font-size:10px!important;padding:2px 8px!important;'
 +'max-width:min(78vw,440px)!important;opacity:.9}'
 /* handelsorder under lagerkollen */
 +'#sl79Order{top:calc(max(6px,env(safe-area-inset-top)) + 84px)!important;'
 +'font-size:10.5px!important;padding:2px 8px!important;'
 +'max-width:92vw!important;overflow:hidden;text-overflow:ellipsis}'
 /* klocka + lagpill: fasta höjder, ingen krock */
 +'#slClock{top:max(6px,env(safe-area-inset-top))!important}'
 +'body #slTeamBtn{top:calc(max(6px,env(safe-area-inset-top)) + 30px)!important}'
 /* varningar: EN ikonrad, detalj under vid tryck */
 +'#slWarn{display:flex!important;flex-wrap:wrap!important;gap:4px!important;'
 +'align-items:center!important;background:transparent!important;'
 +'border:0!important;padding:0!important;max-width:min(60vw,240px)!important}'
 +'#slWarn .sl78Ico{width:24px!important;height:24px!important;'
 +'margin:0!important;font-size:13px!important;flex:0 0 auto}'
 +'#slWarn .sl78Detail{flex:1 1 100%!important;margin:0!important;'
 +'background:rgba(50,10,8,.55);border-radius:6px;padding:2px 6px;'
 +'font-size:10.5px}'
 +'#slWarn .slWarnRow{flex:1 1 100%}'
 /* meddelande: en kort rad, klipps aldrig till två rader */
 +'#msg{max-width:min(52vw,240px)!important;font-size:10.5px!important;'
 +'padding:3px 8px!important;white-space:nowrap!important;'
 +'overflow:hidden!important;text-overflow:ellipsis!important}'
 /* uppdragsrad under varningsstapeln, smal */
 +'#sl78Quest{max-width:min(48vw,210px)!important;font-size:10.5px!important}'
 /* höger sida med luft: skåp under minimapen, interact över
    rulla-knappen, vapenraden till vänster om interact */
 +'#sl79Btn{right:calc(max(8px,env(safe-area-inset-right)) + 2px)!important;'
 +'bottom:calc(max(6px,env(safe-area-inset-bottom)) + 226px)!important;'
 +'min-height:38px!important;font-size:12px!important;padding:3px 10px!important}'
 +'#act{right:calc(max(8px,env(safe-area-inset-right)) + 2px)!important;'
 +'bottom:calc(max(6px,env(safe-area-inset-bottom)) + 174px)!important;'
 +'max-width:min(24vw,170px)!important;min-height:38px!important;'
 +'font-size:12px!important;padding:0 12px!important}'
 +'#sl78Wep{right:calc(max(8px,env(safe-area-inset-right)) + 193px)!important;'
 +'bottom:calc(max(6px,env(safe-area-inset-bottom)) + 174px)!important;'
 +'gap:6px!important}'
 +'#sl78Wep button{min-width:42px!important;min-height:32px!important;'
 +'font-size:11px!important;padding:2px 7px!important}'
 /* snabbvård: liten, ur vägen för block/rulla */
 +'#sl100Care{width:42px!important;height:42px!important;font-size:12px!important;left:auto!important;top:auto!important;right:calc(max(8px,env(safe-area-inset-right)) + 212px)!important;bottom:calc(max(6px,env(safe-area-inset-bottom)) + 96px)!important}'+'#bPar{right:calc(max(8px,env(safe-area-inset-right)) + 150px)!important;bottom:calc(max(6px,env(safe-area-inset-bottom)) + 96px)!important}'
 /* statusikoner + raid/breach: samma smala stapel */
 +'#slStatus26,#slBreachWarn,#slRaidWarn{max-width:min(52vw,240px)!important;'
 +'font-size:10.5px!important;white-space:nowrap!important;'
 +'overflow:hidden!important;text-overflow:ellipsis!important}'
 /* porträtt: HUD-element får inte breda ut sig över chatten */
 +'body.sl101Panel #sl78Quest,body.sl101Panel #sl78Stock,body.sl101Panel #sl79Order,body.sl101Panel #slWarn,body.sl101Panel #slStatus26,body.sl101Panel #sl100Radio,body.sl101Panel .chw,body.sl101Panel #slClock,body.sl101Panel #sl100Care,body.sl101Panel #sl79Btn,body.sl101Panel #act{display:none!important}'
 +'@media (orientation:portrait){#sl78Stock{max-width:92vw!important}'
 +'#sl78Wep{right:calc(max(8px,env(safe-area-inset-right)) + 104px)!important}'
 +'#act{max-width:62vw!important}}';
document.head.append(st)}catch(e){}
/* smygtexten kort; andra långa hintar kortas till första delen */
try{const _msg101=msg;msg=function(t){
 try{const s=String(t);
  if(/^🤫 Du smyger/.test(s))t='🤫 Smyger';
  else if(/^🤫/.test(s)&&s.length>40)t='🤫 Smyger tyst';
 }catch(e){}
 return _msg101.call(this,t)}}catch(e){}
/* vapenraden: ta bort ammo-dubbletten + ⟳ Byt (tryck på
   aktuellt vapen/Q/pil höger cirkulerar som förut) */
function tidy101(){
 try{
  const panelOpen=[...document.querySelectorAll('.panel,#sl38Ov,#slTeamOv,#sl73Panel,.slLootOv')]
   .some(e=>e&&getComputedStyle(e).display!=='none'
    &&e.getBoundingClientRect().width>0);
  document.body.classList.toggle('sl101Panel',panelOpen);
  const wep=document.getElementById('sl78Wep');
  if(wep)wep.querySelectorAll('button').forEach(b=>{
   if(/⟳\s*Byt/.test(b.textContent)){b.style.display='none';return}
   const t=b.textContent.replace(/\s*·\s*(🏹|🔸)\d+/,'');
   if(t!==b.textContent)b.textContent=t;
  });
  /* lagerkoll: dygn kortas till d, hela texten i title */
  const stock=document.getElementById('sl78Stock');
  if(stock&&stock.style.display!=='none'&&/dygn/.test(stock.textContent)){
   if(!stock.dataset.full101)stock.dataset.full101=stock.textContent;
   stock.title=stock.dataset.full101;
   stock.innerHTML=stock.innerHTML
    .replace(/\s*\((\d+) dygn\)/g,'·$1d');
  }
  if(stock&&!/dygn|·\d+d/.test(stock.textContent))
   delete stock.dataset.full101;
 }catch(e){}
}
setInterval(tidy101,250);
window.SL101={tidy:tidy101};
})();
