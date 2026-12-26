/* Sista Ljuset v3: Morkervalvs motor/karaktarer, Alvudden testyta.
   Eget Firebase (sista-ljuset) for konton/sparfiler/chatt/multiplayer. Inga valvmonster/foljeslagare. */
(function(){
'use strict';
const SL_KEY='sl_state_v2';
let SL2={hunger:82,thirst:76,inf:0,food:1,water:1,med:0,mat:0,book:0,base:0,barr:0,skill:1,lootTaken:{}};
try{const r=localStorage.getItem(SL_KEY);if(r)SL2=Object.assign(SL2,JSON.parse(r))}catch(e){}
const saveSL=()=>{try{localStorage.setItem(SL_KEY,JSON.stringify(SL2))}catch(e){}};
window.SL2=SL2;
/* namn/varld */
try{ZN.lindbyn='Älvudden';ZN.stad='Älvudden · kolonin';}catch(e){}
try{MT[1].n='Zombie';MT[1].sp=46;MT[1].col='#5f7a3a';MT[0].n='Zombie';MT[0].sp=44;}catch(e){}
const HOUSE_NAMES={'Astas bageri':'Mataffären','Borgmästarens hus':'Kolonin','Smedjan':'Verkstaden','Värdshuset Linden':'Apoteket','Ylvas örtstuga':'Biblioteket','Jägaren Björns stuga':'Villa','Majas hus':'Villa','Den övergivna stugan':'Bas-huset','Lindbyn':'Älvudden','Dammen':'Älven'};
const NPC_NAMES={'Mormor Asta':['Kolonisten Asta','Maten räcker om vi delar. Hämta mer i mataffären, men gå inte ensam i mörkret.'],'Borgmästare Lind':['Koloniledaren Lind','Kolonin är säker innanför ljuset. Utanför gäller dina egna regler — och zombierna.'],'Jägaren Björn':['Vakten Björn','De är långsamma. Låt dem aldrig omringa dig, då spelar det ingen roll.'],'Lilla Maja':['Maja','Mamma säger att man inte ska gå till apoteket själv. Det bor någon där som inte längre är någon.'],'Smeden Torvald':['Mekanikern Torvald','Ta material till verkstaden så bygger vi barrikader. Bas-huset söderut står tomt — ta det.'],'Örtkvinnan Ylva':['Sjuksköterskan Ylva','Blir du biten: medicin snabbt. Infektionen väntar inte på någon.'],'Gamle Ebbe':['Gamle Ebbe','Ingen vet varifrån de kom. Ingen. Sluta fråga och håll dig vid ljuset.'],'Värdshusvärden Holger':['Handlaren Holger','Mat, vatten, medicin — allt har ett pris nu. Mest mod.'],'Plupp':['Hunden Plupp','Voff!']};
const LOOT=[
 {id:'mat1',x:95,y:99,k:'food',n:'Plocka mat · Mataffären'},
 {id:'mat2',x:99,y:99,k:'food',n:'Plocka mat · Mataffären'},
 {id:'vatten1',x:88,y:120,k:'water',n:'Fyll vatten · Älven'},
 {id:'med1',x:115,y:119,k:'med',n:'Ta medicin · Apoteket'},
 {id:'med2',x:118,y:119,k:'med',n:'Ta medicin · Apoteket'},
 {id:'bok1',x:86,y:114,k:'book',n:'Ta bok · Biblioteket'},
 {id:'matrl1',x:94,y:119,k:'mat',n:'Ta material · Verkstaden'},
 {id:'matrl2',x:97,y:119,k:'mat',n:'Ta material · Verkstaden'},
 {id:'matrl3',x:126,y:114,k:'mat',n:'Ta material · Villa'},
 {id:'mat3',x:100,y:87,k:'food',n:'Plocka mat · Villa'}];
const BASE={x:112.5,y:129.6};
function patchZone(){
 try{
  if(typeof Z==='undefined'||!Z||Z.z!=='lindbyn'||Z.slPatched)return;
  Z.slPatched=1;
  for(const l of Z.labels||[])if(HOUSE_NAMES[l.t])l.t=HOUSE_NAMES[l.t];
  for(const d of Z.doors||[]){if(HOUSE_NAMES[d.n]){d.n=HOUSE_NAMES[d.n];d.l='Gå in · '+d.n}}
  for(const n of Z.npcs||[]){const m=NPC_NAMES[n.n||n.name];if(m){n.n=m[0];n.name=m[0];n.lines=[m[1]]}}
  for(const c of Z.camps||[]){c.t=1;c.lv=Math.min(5,Math.max(1,c.lv||1));delete c.rare}
  for(const s of Z.st||[]){const m=NPC_NAMES[s.n];if(m)s.n=m[0]}
  Z.labels.push({x:105*T,y:92*T,t:'Älvudden · kolonin'});
 }catch(e){}
}
/* resa: bara testytan i v2 */
try{const _tr=travel;travel=function(to,o){
 if(typeof to==='string'&&to!=='lindbyn'&&!to.startsWith('lindhus:')){
   try{msg('Älvudden testyta: Norrhamn och resten av världen öppnar i nästa fas')}catch(e){}
   return _tr.call(this,'lindbyn',{x:105.5*T,y:109.5*T});
 }
 const r=_tr.apply(this,arguments);patchZone();return r;
}}catch(e){}
/* interaktion: loot, bas, verkstad, ata/dricka/medicin */
function nearLoot(){if(typeof Z==='undefined'||!Z||Z.z!=='lindbyn')return null;
 for(const l of LOOT){if(SL2.lootTaken[l.id])continue;
  if(Math.hypot(l.x*T-P.x,l.y*T-P.y)<64)return l}return null}
try{const _fa=findAct;findAct=function(){
 try{
  if(typeof hero!=='undefined'&&hero&&typeof P!=='undefined'&&P.dead<=0&&typeof Z!=='undefined'&&Z&&Z.z==='lindbyn'){
   const l=nearLoot();
   if(l)return{k:'sl',l:l.n,f:()=>{SL2.lootTaken[l.id]=1;SL2[l.k]=(SL2[l.k]||0)+1;
     msg('Du tog: '+({food:'mat',water:'vatten',med:'medicin',mat:'material',book:'bok'}[l.k]||l.k));
     try{snd('coin')}catch(e){} saveSL();drawHUD()}};
   if(Math.hypot(BASE.x*T-P.x,BASE.y*T-P.y)<78){
     if(!SL2.base)return{k:'sl',l:'Ta över Bas-huset',f:()=>{SL2.base=1;msg('Bas-huset är ditt. Här vaknar du om du dör — så länge basen står.');try{snd('coin')}catch(e){}saveSL();drawHUD()}};
     return{k:'sl',l:'Verkstad: bygg barrikad (2 material)',f:()=>{
       if(SL2.mat>=2){SL2.mat-=2;SL2.barr++;msg('Barrikad byggd ('+SL2.barr+' st). Basen håller bättre.')}
       else if(SL2.food>0&&SL2.mat>=1){SL2.mat--;SL2.food--;SL2.food+=2;msg('Verkstad: hållbar mat lagad (+1 mat).')}
       else msg('Verkstaden behöver 2 material för en barrikad. Leta i Verkstaden och villorna.');
       saveSL();drawHUD()}};
   }
  }
 }catch(e){}
 return _fa.apply(this,arguments);
}}catch(e){}
try{const _da=doAct;doAct=function(){if(typeof ACT!=='undefined'&&ACT&&ACT.k==='sl'){ACT.f();return}return _da.apply(this,arguments)}}catch(e){}
/* zombie-bett ger infektion; narstridskunskap vaxer genom att gora */
try{const _hp=hurtP;hurtP=function(d,pvp,src,dot){
 const before=(typeof P!=='undefined')?P.hp:0;const r=_hp.apply(this,arguments);
 try{if(!dot&&typeof mobs!=='undefined'&&mobs.some(m=>!m.dead&&m.t===1&&Math.hypot(m.x-P.x,m.y-P.y)<95)&&P.hp<before){
   SL2.inf=Math.min(100,SL2.inf+9);msg('Zombie-bett! Infektion '+Math.round(SL2.inf)+'% — ta medicin.');saveSL();drawHUD()}}catch(e){}
 return r;
}}catch(e){}
try{const _hm=hitMob;hitMob=function(m,d,o){
 const hp0=m&&m.hp;const r=_hm.apply(this,arguments);
 try{if(m&&m.t===1&&hp0>m.hp){SL2.skill=Math.min(10,SL2.skill+(SL2.book>0?.16:.08));saveSL()}}catch(e){}
 return r;
}}catch(e){}
/* dod: tappa loot, behall level, kunskap nollstalls; vakna i bas/koloni */
let deathPos=null;
try{const _die=die;die=function(pvp){
 try{deathPos={x:P.x,y:P.y};
  if(typeof hero!=='undefined'&&hero&&hero.bag&&hero.bag.length){
   for(const it of hero.bag)loot.push({x:P.x+(Math.random()-.5)*70,y:P.y+(Math.random()-.5)*70,k:'sak',it});
   hero.bag=[];}
  SL2.food=0;SL2.water=0;SL2.med=0;SL2.mat=0;SL2.skill=1;SL2.inf=Math.min(SL2.inf,25);
  saveSL();
 }catch(e){}
 const r=_die.apply(this,arguments);
 try{msg('Du dog. Looten ligger kvar där du föll · level behålls · kunskapen är borta')}catch(e){}
 return r;
}}catch(e){}
try{const _rs=respawn;respawn=function(){
 const r=_rs.apply(this,arguments);
 try{
  if(typeof Z!=='undefined'&&Z&&(Z.z==='lindbyn'||String(Z.z).startsWith('lindhus:'))){
   if(SL2.base){P.x=BASE.x*T;P.y=(BASE.y+1.2)*T;msg('Du vaknar i Bas-huset')}
   else{P.x=105.5*T;P.y=109.5*T;msg('Du vaknar i kolonin')}
   SL2.hunger=Math.max(SL2.hunger,45);SL2.thirst=Math.max(SL2.thirst,45);saveSL();drawHUD();
  }
 }catch(e){}
 return r;
}}catch(e){}
/* HUD: hunger/torst/infektion + forrad */
let hudEl=null;
function drawHUD(){
 if(!hudEl){
  hudEl=document.createElement('div');hudEl.id='slHud';
  hudEl.style.cssText='position:fixed;left:8px;top:118px;z-index:60;background:rgba(10,14,10,.72);border:1px solid rgba(255,210,120,.45);border-radius:10px;padding:7px 9px;color:#ffe9c4;font:600 12px system-ui;min-width:168px;pointer-events:auto';
  document.body.appendChild(hudEl);
 }
 const bar=(label,v,col)=>'<div style="display:flex;align-items:center;gap:6px;margin:2px 0"><span style="width:62px">'+label+'</span><span style="flex:1;height:8px;background:#222;border-radius:4px;overflow:hidden"><span style="display:block;height:100%;width:'+Math.max(0,Math.min(100,v))+'%;background:'+col+'"></span></span><span style="width:30px;text-align:right">'+Math.round(v)+'</span></div>';
 hudEl.innerHTML='<div style="font-weight:800;letter-spacing:.04em">SISTA LJUSET · ÄLVUDDEN</div>'
  +bar('🍞 Hunger',SL2.hunger,'#e8a33d')+bar('💧 Törst',SL2.thirst,'#4aa3d8')+bar('☣ Infektion',SL2.inf,'#8fd14a')
  +'<div style="margin-top:4px">Mat '+SL2.food+' · Vatten '+SL2.water+' · Medicin '+SL2.med+' · Material '+SL2.mat+' · Bok '+SL2.book+'</div>'
  +'<div>Bas: '+(SL2.base?'tagen · barrikader '+SL2.barr:'inte tagen (söderut)')+' · Närstrid '+SL2.skill.toFixed(1)+'</div>'
  +'<div style="display:flex;gap:5px;margin-top:5px">'
  +'<button data-sl="food" style="flex:1">Ät</button><button data-sl="water" style="flex:1">Drick</button><button data-sl="med" style="flex:1">Medicin</button></div>';
 hudEl.querySelectorAll('button').forEach(b=>b.onclick=()=>{
  const k=b.dataset.sl;
  if(k==='food'&&SL2.food>0){SL2.food--;SL2.hunger=Math.min(100,SL2.hunger+38);msg('Du äter. Hunger '+Math.round(SL2.hunger))}
  else if(k==='water'&&SL2.water>0){SL2.water--;SL2.thirst=Math.min(100,SL2.thirst+42);msg('Du dricker. Törst '+Math.round(SL2.thirst))}
  else if(k==='med'&&SL2.med>0){SL2.med--;SL2.inf=Math.max(0,SL2.inf-55);msg('Medicin tagen. Infektion '+Math.round(SL2.inf)+'%')}
  else msg('Du har inget att använda. Loota mataffären, apoteket och älven.');
  saveSL();drawHUD();
 });
}
window.SLdrawHUD=drawHUD;
/* tick: overlevnad + branding + zonpatch */
let tick=0;
setInterval(()=>{
 tick++;
 try{
  document.title='Sista Ljuset';
  const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let n;while(n=walk.nextNode()){
   if(n.nodeValue&&/Mörkervalv|Lindbyn|Kronstad/.test(n.nodeValue))
    n.nodeValue=n.nodeValue.replace(/MÖRKERVALV/g,'SISTA LJUSET').replace(/Mörkervalv/g,'Sista Ljuset').replace(/Lindbyn/g,'Älvudden').replace(/Kronstad/g,'Älvudden');
  }
 }catch(e){}
 patchZone();
 try{
  if(typeof hero!=='undefined'&&hero&&typeof P!=='undefined'&&P.dead<=0&&document.body.classList.contains('playing')){
   if(!hudEl)drawHUD();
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
setInterval(()=>{const e=document.querySelector('#lindIntro,#loreOv');if(e)e.remove()},400);
const st=document.createElement('style');st.textContent='#chat,#bChat{display:none!important}';document.head.appendChild(st);
drawHUD();
})();
