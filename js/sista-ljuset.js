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
SL2.weapon=Object.assign({k:'hander',dur:100},SL2.weapon||{});SL2.arrows=SL2.arrows||0;SL2.cloth=SL2.cloth||0;
const saveSL=()=>{try{localStorage.setItem(SL_KEY,JSON.stringify(SL2))}catch(e){}};
window.SL2=SL2;
const START={x:34.5,y:176.5};
const HOUSES=[
 [52,52,7,5,'Villa','villa'],[64,50,7,5,'Villa','villa'],[76,52,7,5,'Villa','villa'],
 [52,64,7,5,'Villa','villa'],[64,66,7,5,'Villa','villa'],[76,64,7,5,'Villa','villa'],
 [58,78,7,5,'Villa','villa'],[72,78,7,5,'Villa','villa'],
 [88,88,12,7,'Mataffären','mat'],[104,88,9,6,'Apoteket','med'],
 [88,102,11,7,'Skolan','skola'],[103,101,10,6,'Biblioteket','bok'],
 [88,116,10,6,'Polisstationen','polis'],[102,114,11,6,'Centrumhuset','villa'],
 [92,128,8,5,'Villa','villa'],[104,128,8,5,'Villa','villa'],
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
 MT[1].n='Zombie';MT[1].sp=46;MT[1].col='#5f7a3a';MT[0].n='Zombie';MT[0].sp=44;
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
 rect(94,8,100,44);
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
 if(fromZ==='lindbyn'&&typeof to==='string'&&to.startsWith('lindhus:')){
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
   const nz=kind==='sjukhus'||kind==='mat'?2:(i%2===0?1:0);
   for(let k=0;k<nz;k++)Zi.camps.push({id:'alv:hus'+i+':'+k,x:(5+k*8)*T,y:6*T,t:1,lv:2});
   Zi.labels.push({x:10*T,y:3.4*T,t:(HOUSES[i]||[])[4]||'Hus'});
   if(SL2.baseHouse===i&&!SL2.baseLocked)Zi.camps=[]; /* säkrad bas: inga nya zombies inne */
   ZONES[to]=Zi;
  }
 }
 if(typeof to==='string'&&to!=='lindbyn'&&!to.startsWith('lindhus:')){
  try{msg('Vägen mot Norrhamn är låst ännu. Älvudden är världen — tills vidare.')}catch(e){}
  return _tr.call(this,'lindbyn',{x:START.x*T,y:START.y*T});
 }
 const r=_tr.apply(this,arguments);
 try{
  if(fromZ&&String(fromZ).startsWith('lindhus:')&&to==='lindbyn'&&slOutMobs&&slOutMobs.length){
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
  if(Z.z!=='lindbyn'&&inHouse()<0)return;
  SL2.pos={z:Z.z,x:Math.round(P.x),y:Math.round(P.y),t:Date.now(),
   jeep:(typeof slInJeep!=='undefined'?slInJeep:-1)};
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
  if(saved&&(saved.z==='lindbyn'||String(saved.z).startsWith('lindhus:'))){
   travel(saved.z,{x:saved.x,y:saved.y});
   if(saved.jeep>=0&&SL2.jeeps&&SL2.jeeps[saved.jeep]&&
      Math.hypot(SL2.jeeps[saved.jeep].x-P.x,SL2.jeeps[saved.jeep].y-P.y)<160)
    slInJeep=saved.jeep;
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
const inHouse=()=>Z&&String(Z.z).startsWith('lindhus:')?+String(Z.z).slice(8):-1;
function nearLoot(){if(!Z)return null;
 for(const l of LOOT){if(l.z!==Z.z||!lootReady(l))continue;
  if(Math.hypot(l.x*T-P.x,l.y*T-P.y)<70)return l}return null}
try{const _fa=findAct;findAct=function(){
 try{
  if(hero&&P.dead<=0&&Z&&(Z.z==='lindbyn'||inHouse()>=0)){
   const l=nearLoot();
   if(l)return{k:'sl',l:l.n,f:()=>{SL2.lootTaken[l.id]=Date.now();
     if(l.k==='weapon'){SL2.weapon={k:l.w,dur:100};msg('Vapen: '+SLWEAPONS[l.w].n+' — '+SLWEAPONS[l.w].d)}
     else if(l.k==='arrows'){SL2.arrows+=3;msg('Du tog 3 pilar · pilar kan återanvändas')}
     else if(l.k==='cloth'){SL2.cloth=Math.min(3,SL2.cloth+1);msg('Tjocka kläder på — bett gör mindre skada ('+SL2.cloth+'/3)')}
     else if(l.k==='fuel'){SL2.fuelCan=(SL2.fuelCan||0)+1;msg('Du tog en bensindunk · dunkar '+SL2.fuelCan+' · fyll jeepen vid bilen')}
     else{SL2[l.k]=(SL2[l.k]||0)+1;
     msg('Du tog: '+({food:'mat',water:'vatten',med:'medicin',mat:'material',book:'bok',ammo:'ammunition',fuel:'bensindunk'}[l.k]||l.k)
       +' · loot kommer tillbaka långsamt')}
     try{snd('coin')}catch(e){}saveSL();drawHUD()}};
   if(SL2.weapon.k==='yxa'&&Z.z==='lindbyn'&&Z.decor){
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
       return{k:'sl',l:'Förråd: lägg in mat/vatten/medicin/material',f:()=>{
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
 if(!pvp&&!dot&&SL2.cloth>0&&typeof mobs!=='undefined'&&mobs.some(m=>!m.dead&&m.t<=1&&Math.hypot(m.x-P.x,m.y-P.y)<95))d=d*(1-.12*SL2.cloth);
 const r=_hp.call(this,d,pvp,src,dot);
 try{if(!dot&&!slBiting&&typeof mobs!=='undefined'&&mobs.some(m=>!m.dead&&m.t===1&&Math.hypot(m.x-P.x,m.y-P.y)<95)&&P.hp<before){
   const now=Date.now();if(now-slClawMsg>9000){slClawMsg=now;msg('Klösning! Skada men ingen infektion — bett sker bara om zombien får grepp om dig.')}}}catch(e){}
 return r}}catch(e){}
try{const _hm=hitMob;hitMob=function(m,d,o){
 const hp0=m&&m.hp;const r=_hm.apply(this,arguments);
 try{if(m&&m.t===1&&hp0>m.hp){SL2.skill=Math.min(10,SL2.skill+(SL2.book>0?.16:.08));saveSL()}}catch(e){}
 return r}}catch(e){}
try{const _die=die;die=function(pvp){
 try{
  /* v8: kropp + bag lämnas exakt där man dog, pil tillbaka efter respawn */
  if(!Array.isArray(SL2.corpses))SL2.corpses=[];
  const corpse={z:Z?Z.z:'lindbyn',x:P.x,y:P.y,t:Date.now(),own:1,
   items:{food:SL2.food||0,water:SL2.water||0,med:SL2.med||0,mat:SL2.mat||0,
    book:SL2.book||0,ammo:SL2.ammo||0,arrows:SL2.arrows||0,cloth:SL2.cloth||0,
    fuelCan:SL2.fuelCan||0},
   weapon:SL2.weapon&&SL2.weapon.k!=='hander'?{k:SL2.weapon.k,dur:SL2.weapon.dur}:null,
   bag:(hero&&hero.bag)?hero.bag.splice(0):[]};
  SL2.corpses.push(corpse);if(SL2.corpses.length>3)SL2.corpses.shift();
  SL2.food=0;SL2.water=0;SL2.med=0;SL2.mat=0;SL2.book=0;SL2.ammo=0;SL2.arrows=0;
  SL2.cloth=0;SL2.fuelCan=0;SL2.weapon={k:'hander',dur:100};
  SL2.skill=1;SL2.inf=Math.min(SL2.inf,25);
  const partyAlive=!!(P.party&&P.party.mem&&P.party.mem.length>1);
  if(SL2.baseHouse>=0&&!partyAlive){SL2.baseLocked=1;SL2.gen=0}
  saveSL();
 }catch(e){}
 const r=_die.apply(this,arguments);
 try{msg('Du dog. Din kropp och bag ligger kvar där du föll — följ pilen tillbaka inom 20 minuter för att återfå en del. Andra kan plundra den!')}catch(e){}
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
  SL2.hunger=Math.max(SL2.hunger,45);SL2.thirst=Math.max(SL2.thirst,45);SL2.pos={z:Z.z,x:Math.round(P.x),y:Math.round(P.y),t:Date.now(),jeep:-1};saveSL();drawHUD();
 }catch(e){}
 return r}}catch(e){}
let hudEl=null,slBars={},slClock=null,slClawMsg=0,slBiting=0,slGrabT=0,slGrabCd=0,slLastPos=null,slGrabWarn=0;
function slUse(k){
 const info={food:['Hunger',SL2.hunger,'mat'],water:['Törst',SL2.thirst,'vatten'],med:['Infektion',SL2.inf,'medicin']}[k];
 if(k==='food'&&SL2.food>0){SL2.food--;SL2.hunger=Math.min(100,SL2.hunger+38);msg('Du äter. Hunger '+Math.round(SL2.hunger)+'% · mat kvar '+SL2.food)}
 else if(k==='water'&&SL2.water>0){SL2.water--;SL2.thirst=Math.min(100,SL2.thirst+42);msg('Du dricker. Törst '+Math.round(SL2.thirst)+'% · vatten kvar '+SL2.water)}
 else if(k==='med'&&SL2.med>0){SL2.med--;SL2.inf=Math.max(0,SL2.inf-55);msg('Medicin tagen. Infektion '+Math.round(SL2.inf)+'% · medicin kvar '+SL2.med)}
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
   +'<div id="slWep"></div>';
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
 const wepEl=hudEl.querySelector('#slWep');if(wepEl){const w=SLWEAPONS[SL2.weapon.k]||SLWEAPONS.hander;
  wepEl.style.display=SL2.weapon.k==='hander'?'none':'';
  wepEl.textContent=w.icon+' '+w.n+' '+Math.round(SL2.weapon.dur)+'%'
   +(w.ammo==='arrows'?' · pilar '+SL2.arrows:w.ammo==='ammo'?' · ammo '+SL2.ammo:'')}
 if(slClock){slClock.textContent=raidOpen()?'⚠️🕗 20:00–22:30':'🕗 20:00–22:30';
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
   if(n.nodeValue&&/Mörkervalv|Lindbyn|Kronstad|kolonin|Kolonin|Demoninvasion|Molntopparna/.test(n.nodeValue))
    n.nodeValue=n.nodeValue.replace(/MÖRKERVALV/g,'SISTA LJUSET').replace(/Mörkervalv/g,'Sista Ljuset')
     .replace(/Lindbyn/g,'Älvudden').replace(/Kronstad/g,'Älvudden')
     .replace(/kolonin/g,'Älvudden').replace(/Kolonin/g,'Älvudden')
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
   SL2.hunger=Math.max(0,SL2.hunger-.045);SL2.thirst=Math.max(0,SL2.thirst-.065);
   if(SL2.inf>0)SL2.inf=Math.min(100,SL2.inf+.02);
   if((SL2.hunger<=0||SL2.thirst<=0||SL2.inf>=100)&&tick%4===0){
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
 if(SL2.weapon.dur<=0){msg(w.n+' gick sönder! Attackknappen knuffar/slår tills du hittar ett nytt vapen.');
  SL2.weapon={k:'hander',dur:100}}
 saveSL();
}
try{const _atk=attack;attack=function(tg){
 try{
  if(!hero||!Z||(Z.z!=='lindbyn'&&inHouse()<0))return _atk.apply(this,arguments);
  if(P.cd>0||P.dead>0||P.db.freeze||P.db.stun||P.db.fear)return;
  const w=SLWEAPONS[SL2.weapon.k]||SLWEAPONS.hander;
  const know=1+Math.min(.4,(SL2.skill-1)*.04);
  if(w.ammo){
   const have=w.ammo==='arrows'?SL2.arrows:SL2.ammo;
   if(have<=0){msg('Ingen '+(w.ammo==='arrows'?'pil':'ammunition')+' kvar — '+w.n+' är tyst nu. Ammo kommer nästan aldrig tillbaka i Älvudden.');
    P.cd=.4;return}
   if(w.ammo==='arrows')SL2.arrows--;else SL2.ammo--;
   aim(w.rng);P.cd=w.cd;P.swing=.25;P.swc++;actBreak();
   const D=dmgNow()*w.dmg*know;
   const n=w.pellets||1;
   for(let i=0;i<n;i++)shoot(P.face+(n>1?(i-(n-1)/2)*.09:0),w.shot,D,'#ffd97a','#ff8a2e');
   if(w.ammo==='arrows'&&Math.random()<.5){SL2.arrows++;msg('Pilen gick att återanvända.')}
   slNoise(w.noise);slWear(w);drawHUD();return;
  }
  aim(w.rng+40);P.cd=w.cd;P.swing=.25;P.swc++;actBreak();
  try{snd('swing')}catch(e){}
  fxAdd({k:'arc',x:P.x,y:P.y,a:P.face,r:w.rng+10,t:.2,m:.2});
  const D=dmgNow()*w.dmg*know;let hit=0;
  for(const m of sphMobs(P.x,P.y,w.rng))if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<w.rng+m.r
    &&Math.abs(angDiff(Math.atan2(m.y-P.y,m.x-P.x),P.face))<1.2&&losClear(P.x,P.y,m.x,m.y)){
   hitMob(m,D);hit++;
   if(!m.dead&&w.knock){const a=Math.atan2(m.y-P.y,m.x-P.x);
    for(let i=0;i<6;i++)move(m,Math.cos(a)*w.knock/6,Math.sin(a)*w.knock/6,1);m.hit=.2}}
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
try{const _dh=drawHero;drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 if(ref===P&&typeof slInJeep!=='undefined'&&slInJeep>=0)return;
 const poison=!dead&&((ref===P&&SL2.inf>0)||(lk&&lk.slInf>0));
 if(!poison)return _dh.apply(this,arguments);
 try{
  /* grön Poison-kontur på själva figuren — ingen oval/markering runt kroppen */
  const pu=.7+.3*Math.sin(tm*5);
  g.save();g.globalAlpha=.5*pu;g.shadowColor='#39ff4d';g.shadowBlur=6;
  for(const [dx,dy] of [[2,0],[-2,0],[0,2],[0,-2]]){
   const a=[...arguments];a[0]=x+dx;a[1]=y+dy;_dh.apply(this,a)}
  g.restore();
  g.save();g.shadowColor='rgba(57,255,77,'+(.9*pu)+')';g.shadowBlur=14;
  const r=_dh.apply(this,arguments);g.restore();return r;
 }catch(e){return _dh.apply(this,arguments)}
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
st2.textContent='.evt{top:calc(max(8px,env(safe-area-inset-top)) + 118px)!important}.chw{max-height:64px!important;opacity:.85}';
document.head.appendChild(st2);
/* v7 städning: inga Mörkervalv-rester i HUD/chatt/menyer/systemmeddelanden */
const SL_BAD=/demoninvasion|mal'?zareth|molntopparna|kronstad|lindbyn|valvmonster|demoner invaderar|ärkedemon|valvets|arena|raid|dungeon|topplista/i;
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
 if(typeof mobs!=='undefined')for(const m of mobs){
  if(m.dead||m.t>1||Math.hypot(m.x-P.x,m.y-P.y)>=130)continue;
  const a=Math.atan2(m.y-P.y,m.x-P.x);
  for(let i=0;i<7;i++)move(m,Math.cos(a)*20,Math.sin(a)*20,1)}
 msg('BLOCK! Du knuffade zombien tillbaka och bröt greppet — ingen infektion. Ork '+Math.round(SL2.stam)+'%');
 try{snd('ready')}catch(e){}saveSL();drawHUD();return true;
}
window.SLblockPress=function(){slBlockHeld=true;slBlocking=true;slBreakGrab()};
window.SLblockRelease=function(){slBlockHeld=false;slBlocking=false};
try{const _par=parry;parry=function(){window.SLblockPress();
 setTimeout(()=>{if(!slBlockHeld)slBlocking=false},350)}}catch(e){}
(function slBlockInit(){
 const b=document.querySelector('#bPar');if(!b){setTimeout(slBlockInit,500);return}
 b.setAttribute('aria-label','BLOCK');b.title='BLOCK (R / handkontroll LB)';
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
   if(gp&&gp.buttons[10]){if(gp.buttons[10].pressed&&!slBlockHeld)window.SLblockPress();
    else if(!gp.buttons[10].pressed&&slBlockHeld&&!document.querySelector('#bPar:active'))window.SLblockRelease()}}catch(e){}
  const near=(typeof mobs!=='undefined')?mobs.filter(m=>!m.dead&&m.t<=1&&Math.hypot(m.x-P.x,m.y-P.y)<130).length:0;
  if(slBlocking){
   if(slGrabT>.25)slBreakGrab();
   SL2.stam=Math.max(0,(SL2.stam??100)-(near>=2?4.2:2.8)); /* ~28-42 ork/s hållen */
   if(SL2.stam<=0){slBlocking=false;msg('Orken är slut — BLOCK faller!')}
  }else SL2.stam=Math.min(100,(SL2.stam??100)+1.8);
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
   ||typeof mobs==='undefined'||!Z||(Z.z!=='lindbyn'&&inHouse()<0)){slGrabT=0;return}
  const now=Date.now();
  let speed=999;
  if(slLastPos)speed=Math.hypot(P.x-slLastPos.x,P.y-slLastPos.y)/Math.max(.05,(now-slLastPos.t)/1000);
  slLastPos={x:P.x,y:P.y,t:now};
  const near=mobs.filter(m=>!m.dead&&m.t<=1&&Math.hypot(m.x-P.x,m.y-P.y)<105);
  const grabEl=hudEl?hudEl.querySelector('#slGrab'):null;
  if(now<slGrabCd||!near.length){slGrabT=Math.max(0,slGrabT-.3);
   if(grabEl&&slGrabT<=.2)grabEl.hidden=true;return}
  const surrounded=near.length>=2, still=speed<35, weak=P.hp<(typeof S!=='undefined'&&S.mhp?S.mhp*.3:40);
  if(surrounded||still||weak){
   const rate=(near.length>=3?1.7:near.length===2?1.25:.75)*(weak?1.3:1)/(1+.3*SL2.cloth);
   slGrabT+=.2*rate;
  }else slGrabT=Math.max(0,slGrabT-.2); /* rör du dig/knuffar dig loss bryts greppet */
  if(grabEl)grabEl.hidden=slGrabT<=.25;
  if(slGrabT>.25&&now-slGrabWarn>3500){slGrabWarn=now;
   msg('Zombien greppar dig — Tryck BLOCK innan den biter!')}
  if(slGrabT>=3.0){
   slGrabT=0;slGrabCd=now+4500;if(grabEl)grabEl.hidden=true;
   SL2.inf=Math.min(100,SL2.inf+18);
   slBiting=1;try{hurtP(6,false)}catch(e){}slBiting=0;
   msg('Zombie-bett! Infektion '+Math.round(SL2.inf)+'% — grön silhuett, ta medicin.');
   try{snd('hurt')}catch(e){}
   for(const m of near){const a=Math.atan2(m.y-P.y,m.x-P.x);
    for(let i=0;i<4;i++)move(m,Math.cos(a)*16,Math.sin(a)*16,1)}
   saveSL();drawHUD();
  }
 }catch(e){}
},200);
/* v7 jeep (Robin): sällsynta jeepar i olika färger, bensin + dunkar + mack. */
SL2.fuelCan=SL2.fuelCan||0;
const SLJEEP_COLS=[['militärgrön','#5a6e3a'],['röd','#a83a32'],['blå','#3a5a8a'],['sand','#c2a878'],['svart','#2e2e34']];
if(!Array.isArray(SL2.jeeps)||!SL2.jeeps.length){
 SL2.jeeps=[[154,102,0],[172,102,1],[40,44,2],[172,122,3],[92,124,4],[39,174,0]].map(([x,y,c],i)=>
  ({x:x*T,y:y*T,a:i%2?Math.PI/2:0,col:c,fuel:35+((i*17)%45),hp:100}));
}
/* v12: jeep bredvid startplatsen (Robin) — läggs även till i befintliga sparningar */
if(!SL2.jeeps.some(j=>Math.hypot(j.x-START.x*T,j.y-START.y*T)<12*T))
 SL2.jeeps.push({x:39*T,y:174*T,a:0,col:0,fuel:65,hp:100});
let slInJeep=-1,slJeepV=0;
window.SLjeeps=()=>SL2.jeeps;window.SLinJeep=()=>slInJeep;
LOOT.push({id:'fuel_verkstad',z:'lindhus:18',x:6,y:9,k:'fuel',n:'Ta bensindunk · Verkstaden'});
LOOT.push({id:'fuel_industri',z:'lindhus:19',x:9,y:9,k:'fuel',n:'Ta bensindunk · Industrihallen'});
LOOT.push({id:'fuel_hamn',z:'lindhus:21',x:6,y:9,k:'fuel',n:'Ta bensindunk · Hamnhuset'});
LOOT.push({id:'fuel_gard',z:'lindhus:24',x:12,y:9,k:'fuel',n:'Ta bensindunk · Bondgården'});
LOOT.push({id:'fuel_mack',z:'lindbyn',x:158,y:108,k:'fuel',n:'Fyll bensindunk · Bensinmacken'});
RESPAWN_H.fuel=24;
try{const _gen=GEN11.lindbyn;GEN11.lindbyn=function(Z,R,carve,P2){_gen.apply(this,arguments);
 Z.labels.push({x:158*T,y:106.4*T,t:'⛽ Bensinmack'});}}catch(e){}
function drawJeep(j){
 const col=SLJEEP_COLS[j.col%SLJEEP_COLS.length][1];
 g.save();g.translate(j.x,j.y);
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,16,52,16,0,0,6.29);g.fill();
 g.rotate(j.a);
 const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
 /* hjul */
 g.fillStyle='#17181a';
 for(const [wx,wy] of [[-34,-26],[26,-26],[-34,16],[26,16]]){rr(wx,wy,24,11,4);g.fill();
  g.fillStyle='#3c3f44';g.beginPath();g.arc(wx+12,wy+5.5,4,0,6.29);g.fill();g.fillStyle='#17181a'}
 /* kaross */
 const gr=g.createLinearGradient(0,-24,0,24);gr.addColorStop(0,col);gr.addColorStop(.5,col);gr.addColorStop(1,'#00000055');
 g.fillStyle=col;rr(-52,-23,104,46,10);g.fill();
 g.fillStyle=gr;rr(-52,-23,104,46,10);g.fill();
 g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=2;rr(-52,-23,104,46,10);g.stroke();
 /* motorhuv + grill + strålkastare */
 g.fillStyle='rgba(255,255,255,.14)';rr(18,-20,30,40,7);g.fill();
 g.fillStyle='#22242a';rr(46,-15,7,30,3);g.fill();
 g.fillStyle='#ffe9a8';g.beginPath();g.arc(50,-16,4.5,0,6.29);g.arc(50,16,4.5,0,6.29);g.fill();
 /* hytt med vindruta */
 g.fillStyle='#1d2126';rr(-14,-19,34,38,7);g.fill();
 g.fillStyle='rgba(160,210,235,.75)';rr(8,-16,10,32,4);g.fill();
 g.fillStyle='rgba(120,170,200,.55)';rr(-12,-16,8,32,3);g.fill();
 g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=2;rr(-14,-19,34,38,7);g.stroke();
 /* flak + reservhjul bak */
 g.fillStyle='rgba(0,0,0,.28)';rr(-48,-18,30,36,6);g.fill();
 g.fillStyle='#17181a';g.beginPath();g.arc(-52,0,11,0,6.29);g.fill();
 g.fillStyle='#3c3f44';g.beginPath();g.arc(-52,0,5,0,6.29);g.fill();
 /* skador */
 if(j.hp<60){g.strokeStyle='rgba(20,16,12,.7)';g.lineWidth=2;
  g.beginPath();g.moveTo(-30,-14);g.lineTo(-12,2);g.lineTo(-26,14);g.stroke();
  if(j.hp<30){g.beginPath();g.moveTo(24,-16);g.lineTo(38,0);g.lineTo(26,16);g.stroke()}}
 g.restore();
 if(slInJeep>=0&&SL2.jeeps[slInJeep]===j){
  g.save();g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.roundRect(j.x-34,j.y-58,68,13,6);g.fill();
  g.fillStyle=j.fuel<15?'#ff5a4d':'#ffb03a';
  g.beginPath();g.roundRect(j.x-31,j.y-55,62*Math.max(0,Math.min(100,j.fuel))/100,7,4);g.fill();
  g.fillStyle='#fff';g.font='700 9px system-ui';g.textAlign='center';
  g.fillText('⛽ '+Math.round(j.fuel)+'%',j.x,j.y-47);g.restore();
 }
}
try{const _ve=v5Ents;v5Ents=function(ents,vis,tm){_ve.apply(this,arguments);
 try{if(Z&&Z.z==='lindbyn')for(const j of SL2.jeeps)
  if(vis({x:j.x,y:j.y},140))ents.push({y:j.y+22,d:()=>drawJeep(j)})}catch(e){}}}catch(e){}
try{const _fa2=findAct;findAct=function(){
 try{
  if(hero&&P.dead<=0&&Z&&Z.z==='lindbyn'){
   if(slInJeep>=0){const j=SL2.jeeps[slInJeep];
    return{k:'sl',l:'Gå ur jeepen ('+SLJEEP_COLS[j.col][0]+') · ⛽ '+Math.round(j.fuel)+'%',f:()=>{
     slInJeep=-1;slJeepV=0;P.x=j.x+Math.cos(j.a+Math.PI/2)*52;P.y=j.y+Math.sin(j.a+Math.PI/2)*52;
     msg('Du gick ur jeepen. Den står kvar här med '+Math.round(j.fuel)+'% bensin.');saveSL();drawHUD()}}}
   let best=-1,bd=1e9;
   SL2.jeeps.forEach((j,i)=>{const d=Math.hypot(j.x-P.x,j.y-P.y);if(d<bd){bd=d;best=i}});
   if(best>=0&&bd<95){const j=SL2.jeeps[best];
    if(SL2.fuelCan>0&&j.fuel<85)
     return{k:'sl',l:'Fyll bensin från dunk ('+SL2.fuelCan+' dunkar) · tank '+Math.round(j.fuel)+'%',f:()=>{
      SL2.fuelCan--;j.fuel=Math.min(100,j.fuel+45);
      msg('Tankat! Bensin '+Math.round(j.fuel)+'% · dunkar kvar '+SL2.fuelCan);
      try{snd('coin')}catch(e){}saveSL();drawHUD()}};
    return{k:'sl',l:'Sätt dig i jeepen ('+SLJEEP_COLS[j.col][0]+') · ⛽ '+Math.round(j.fuel)+'%',f:()=>{
     slInJeep=best;slJeepV=0;P.x=j.x;P.y=j.y;
     msg(j.fuel>0?'Jeep igång — kör med joystick/WASD. Den låter mycket, zombies hör den!'
      :'Tanken är tom! Hämta en bensindunk i verkstad/industri/hamn/bondgård eller vid macken.');
     saveSL();drawHUD()}}}
  }
 }catch(e){}
 return _fa2.apply(this,arguments);
}}catch(e){}
setInterval(()=>{
 try{
  if(slInJeep<0||!hero||!P||P.dead>0||!Z||Z.z!=='lindbyn')return;
  const j=SL2.jeeps[slInJeep];if(!j){slInJeep=-1;return}
  let mx=0,my=0;
  if(typeof joy!=='undefined'&&joy){mx=joy.dx/56;my=joy.dy/56}
  if(typeof keys!=='undefined'){if(keys.has('a')||keys.has('arrowleft'))mx-=1;
   if(keys.has('d')||keys.has('arrowright'))mx+=1;
   if(keys.has('w')||keys.has('arrowup'))my-=1;
   if(keys.has('s')||keys.has('arrowdown'))my+=1}
  const l=Math.hypot(mx,my),dt=.05;
  if(l>.15&&j.fuel>0){
   const ta=Math.atan2(my,mx);
   let da=ta-j.a;while(da>Math.PI)da-=6.283;while(da<-Math.PI)da+=6.283;
   j.a+=Math.max(-3.2*dt,Math.min(3.2*dt,da));
   slJeepV=Math.min(430,slJeepV+520*dt*Math.min(1,l));
  }else slJeepV=Math.max(0,slJeepV-600*dt);
  if(j.fuel<=0){slJeepV=Math.max(0,slJeepV-500*dt);
   if(slJeepV>0&&Math.random()<.1)msg('Tanken är tom — jeepen rullar ut. Fyll en bensindunk!')}
  if(slJeepV>2){
   const nx=j.x+Math.cos(j.a)*slJeepV*dt,ny=j.y+Math.sin(j.a)*slJeepV*dt;
   const corners=[[42,18],[42,-18],[-42,18],[-42,-18]].map(([cx,cy])=>{
    const ca=Math.cos(j.a),sa=Math.sin(j.a);
    return[nx+cx*ca-cy*sa,ny+cx*sa+cy*ca]});
   if(corners.some(([cx,cy])=>blocked(cx,cy,10)||inWater(cx,cy))){
    if(slJeepV>150){j.hp=Math.max(0,j.hp-8);try{snd('hurt')}catch(e){}
     msg('Krock! Jeepens skick '+Math.round(j.hp)+'%')}
    slJeepV=0;
   }else{
    j.x=nx;j.y=ny;j.fuel=Math.max(0,j.fuel-dt*.55);
    if(Math.random()<.25)slNoise(700);
    if(typeof mobs!=='undefined')for(const m of mobs){
     if(m.dead||m.t>1)continue;
     if(Math.hypot(m.x-j.x,m.y-j.y)<72&&slJeepV>90){
      hitMob(m,26);j.hp=Math.max(0,j.hp-2);
      if(!m.dead){const a=Math.atan2(m.y-j.y,m.x-j.x);
       for(let i=0;i<6;i++)move(m,Math.cos(a)*22,Math.sin(a)*22,1)}
      msg('Du körde på en zombie! Jeepens skick '+Math.round(j.hp)+'%');
     }}
    saveSL();
   }
  }
  P.x=j.x;P.y=j.y;P.face=j.a;P.px=P.x;P.py=P.y;
  if(Math.random()<.3)drawHUD();
 }catch(e){}
},50);
/* jeep-bensin sparas exakt: utgång, utloggning, omladdning */
try{addEventListener('beforeunload',()=>saveSL());
 document.addEventListener('visibilitychange',()=>{if(document.hidden)saveSL()});
 setInterval(()=>{if(slInJeep>=0)saveSL()},1000);}catch(e){}



/* v11 jeep-markörer på minimapen (Robin frågade vart jeeparna är):
   🚙 i jeepens färg, klämd till minimap-kanten om den är utanför vyn */
try{const _mini=mini;mini=function(){_mini.apply(this,arguments);
 try{if(!Z||Z.z!=='lindbyn'||typeof mc==='undefined')return;
  const s=208,tx=P.x/T,ty=P.y/T,span=40,k=s/span;
  for(const j of SL2.jeeps){
   const bx=Math.max(13,Math.min(s-13,(j.x/T-tx)*k+s/2));
   const by=Math.max(13,Math.min(s-13,(j.y/T-ty)*k+s/2));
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
 g.font='700 11px system-ui';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.75)';
 const _l=slCorpseLeft(c),_t=Math.floor(_l/60000)+':'+String(Math.floor(_l%60000/1000)).padStart(2,'0');
 g.strokeText('Din kropp · bag · '+_t,0,-22);g.fillStyle=_l<60000?'#ff8a7a':'#ffd97a';
 g.fillText('Din kropp · bag · '+_t,0,-22);
 g.restore();
}
try{const _ve2=v5Ents;v5Ents=function(ents,vis,tm){_ve2.apply(this,arguments);
 try{slPruneCorpses();if(Z)for(const c of SL2.corpses)if(c.z===Z.z&&!slCorpseEmpty(c)&&vis({x:c.x,y:c.y},160))
  ents.push({y:c.y+20,d:()=>drawCorpse(c)})}catch(e){}}}catch(e){}
try{const _fa3=findAct;findAct=function(){
 try{
  if(hero&&P.dead<=0&&Z){
   slPruneCorpses();const c=SL2.corpses.find(c=>c.z===Z.z&&!slCorpseEmpty(c)&&Math.hypot(c.x-P.x,c.y-P.y)<85);
   if(c)return{k:'sl',l:'Plocka upp din bag vid kroppen',f:()=>{
    const got=[];
    for(const k of['food','water','med','mat','book','ammo','arrows','fuelCan']){
     if(c.items[k]>0){SL2[k]=(SL2[k]||0)+c.items[k];got.push(c.items[k]+' '+k);c.items[k]=0}}
    if(c.items.cloth>0){const take=Math.min(3-(SL2.cloth||0),c.items.cloth);
     if(take>0){SL2.cloth+=take;c.items.cloth-=take;got.push(take+' kläder')}}
    if(c.weapon&&SL2.weapon.k==='hander'){SL2.weapon=c.weapon;
     got.push(SLWEAPONS[c.weapon.k]?SLWEAPONS[c.weapon.k].n:c.weapon.k);c.weapon=null}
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
   SL2.corpses.filter(x=>x.own&&!slCorpseEmpty(x))
    .sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0]:null;
  if(!c){if(slArrowEl)slArrowEl.style.display='none';return}
  if(!slArrowEl){slArrowEl=document.createElement('div');slArrowEl.id='slCorpseArrow';
   slArrowEl.style.cssText='position:fixed;z-index:45;pointer-events:none;background:rgba(20,12,8,.82);border:1px solid #c9a26a;border-radius:999px;padding:5px 11px;color:#ffd97a;font:800 14px system-ui;transform:translate(-50%,-50%);white-space:nowrap;text-shadow:0 1px 2px #000';
   document.body.append(slArrowEl)}
  const sameZone=c.z===Z.z;
  const dx=sameZone?c.x-P.x:0,dy=sameZone?c.y-P.y:-1;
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

})();
