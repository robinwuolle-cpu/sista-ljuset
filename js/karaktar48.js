/* ===== Karaktär 48 vinklar (Robin 2026-12-28) =====
   Project Zomboid-inspirerad överlevare, egen design: realistiska
   proportioner, linne + byxor + bälte, man/kvinna, frisyrer, skägg,
   ögonfärg, hudton. Figuren projiceras i 48 vinklar (7,5° steg):
   gång, löpning, idle, smyg (wrapper), block, närstridssving,
   sikta/skjuta med pilbåge/armborst/pistol/hagelgevär/gevär,
   hålla varje vapen, sitt, sov, död, skadad. Ersätter drawHero-
   dispatchern efter 10-v11; omslagen i 11-start/sista-ljuset
   (väska, block, smyg, blod, infektion, haltning, bil) ligger kvar
   ovanpå. Monster/form/riddjur/simning faller tillbaka på gamla. */
(function(){
'use strict';
/* fler val i skaparen/barberaren (listorna läses vid anrop) */
try{
 if(typeof HS!=='undefined'&&HS.length===5)HS.push('Bob','Flätor','Knut','Sidbena','Buzz');
 if(typeof BD!=='undefined'&&BD.length===4)BD.push('Mustasch','Get','Stubb');
 if(typeof EC!=='undefined'&&EC.length===7)EC.push('#6b4423','#8a8d90');
 if(typeof HC!=='undefined'&&HC.length===9)HC.push('#3a2a1a','#b8b0a4');
}catch(e){}
const SKIN=['#e0b896','#f2c9a4','#c98e69','#8a5a3b'];
const oldDraw=(typeof drawHero==='function')?drawHero:null;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
function shade(hex,k){try{return shadeC(hex,k)}catch(e){return hex}}

function draw48(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 lk=lk||{};
 if(lk.mon||lk.fo||lk.mo||lk.sw||lk.wg||lk.ins||lk.gx||lk.set||lk.m!=null||lk.hs==='l')
  return oldDraw?oldDraw.apply(this,arguments):undefined;
 const ap=lk.ap||[0,1,0,0,0,0,0,0,0,0];
 const fem=(ap[9]|0)===1;
 const skin=SKIN[clamp(ap[3]|0,0,3)]||SKIN[0];
 const skinD=shade(skin,-.16),skinL=shade(skin,.1);
 const hair=(typeof HC!=='undefined'&&HC[ap[1]|0])||'#5a3a22';
 const hairD=shade(hair,-.35),hairL=shade(hair,.3);
 const eye=(typeof EC!=='undefined'&&EC[ap[4]|0])||'#1a1010';
 const tank=lk.dy||(lk.a&&typeof ACOL!=='undefined'&&ACOL[lk.a])||'#7f90a4';
 const tankD=shade(tank,-.28),tankL=shade(tank,.2);
 const pants=lk.a?'#4c4a44':'#5d6066',pantsD=shade(pants,-.3);
 const shoe='#23201d';
 const wep=lk.slWep||null;
 const ranged=wep==='bage'||wep==='armborst'||wep==='pistol'||wep==='hagel'||wep==='gevar';
 const gun=wep==='pistol'||wep==='hagel'||wep==='gevar';
 const bow=wep==='bage'||wep==='armborst';
 /* 48 vinklar: kvantisera facing till 7,5° */
 const step=Math.PI/24;
 let fq=Math.round((f||0)/step)*step;
 /* mjuk vridning mot kvantiserad vinkel så det inte hackar */
 if(ref&&!dead){
  if(ref._f48==null||!(tm-(ref._f48t||0)<1))ref._f48=fq;
  else{const dt=clamp(tm-ref._f48t,0,.1);
   let d=Math.atan2(Math.sin(fq-ref._f48),Math.cos(fq-ref._f48));
   ref._f48+=d*Math.min(1,dt*(sw>0?30:16));
   if(Math.abs(d)<.004)ref._f48=fq;}
  ref._f48t=tm;fq=ref._f48;
 }
 const s=Math.sin(fq),c=Math.cos(fq); /* s: fram(+mot kamera), c: höger */
 /* rörelse */
 let mv=false,rate=0;
 if(ref){if(ref._lwk48!==wk){rate=Math.abs(wk-(ref._lwk48||wk));ref._lwk48=wk;ref._mvt48=tm}
  mv=tm-(ref._mvt48||-9)<.14}
 const run=mv&&rate>.16;
 const em=lk.em||'';
 const sit=em==='sitt'&&!dead, sleep=em==='sova'&&!dead;
 const block=!!(lk.slBlk||lk.pb)&&!dead;
 const aiming=!dead&&ranged&&((ref&&typeof P!=='undefined'&&ref===P&&window.SLAim&&window.SLAim.on)||sw>0);
 const att=sw>0&&!dead, p=att?clamp(1-sw/.27,0,1):-1;
 const ph=wk||0;
 const amp=mv?(run?1:.72):0;
 const bob=sit?10:mv?-Math.abs(Math.sin(ph))*(run?2.4:1.4):Math.sin(tm*2.1)*.5;
 const lean=(mv?(run?.16:.07):0)+(att&&!ranged?Math.sin(Math.min(1,p*1.5)*Math.PI)*.1:0);
 g.save();g.translate(x,y);
 g.scale(1.16,1.16);
 if(lk.st)g.globalAlpha=.3;
 /* skugga */
 g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(0,2,16,5,0,0,7);g.fill();
 if(dead){g.globalAlpha=.65;g.rotate(c<0?-1.35:1.35);g.translate(0,-4)}
 if(sleep){g.translate(0,-3);g.rotate(1.45)}
 if(em==='dans')g.rotate(Math.sin(tm*8)*.16);
 if(em==='skratta')g.translate(Math.sin(tm*40)*1.1,0);
 if(em==='buga')g.rotate((c<0?-1:1)*.4);
 g.translate(0,bob);
 /* projektion: u=lateral(höger), v=framåt, yy=höjd(negativ upp) */
 const P=(u,v,yy)=>({x:-u*s+v*c,y:yy+v*1.1,d:v*s+u*c});
 const hipY=sit?-25:-38, shoY=sit?-49:-63, headY=sit?-61:-74;
 const hipW=fem?11.6:10.2, shoW=fem?11.8:13.8, waistW=fem?7.9:9.2, chestW=fem?12.2:12.8;
 const depthT=5.2; /* torso djup halv */
 /* ---- ben ---- */
 const legs=[];
 for(const sd of[-1,1]){
  const off=sd>0?0:Math.PI;
  let v=0,lift=0,knee=0;
  if(mv&&!sit){v=Math.sin(ph+off)*11*amp;lift=Math.max(0,Math.sin(ph+off+1.9))*4.5*amp;
   knee=Math.max(0,-Math.sin(ph+off+.7))*7*amp}
  if(sit){v=13;knee=2}
  const hip=P(sd*(fem?5.8:5.2),0,hipY+1);
  const foot=P(sd*(fem?6.6:6.2),v,sit?-1:-lift);
  const kneeP=P(sd*(fem?6.2:5.8),v*.45+knee*.7,(hipY+foot.y)/2+1);
  legs.push({sd,hip,knee:kneeP,foot,d:hip.d});
 }
 /* ---- armar + vapenläge ---- */
 const swingArm=sd=>mv?Math.sin(ph+(sd>0?Math.PI:0))*8*amp:Math.sin(tm*2.1+sd)*.7;
 /* handmål i (u,v,yy) */
 let handR,handL,elbR=.5,elbL=.5; /* höger = vapenhand */
 const idleR={u:shoW+1.6,v:swingArm(1)*.55,yy:hipY+3};
 const idleL={u:-shoW-1.6,v:swingArm(-1)*.55,yy:hipY+3};
 handR={...idleR};handL={...idleL};
 if(wep&&!ranged&&!block){ /* närstridsvapen i höger hand, lågt */
  handR={u:shoW+2.2,v:2+swingArm(1)*.3,yy:hipY+1};elbR=.35;
 }
 if(bow&&!aiming){handL={u:-shoW-1,v:3,yy:hipY+2};elbL=.3}
 if(gun&&!aiming){handR={u:shoW+1,v:3,yy:hipY+2};elbR=.4}
 if(aiming){ /* båda händer fram, vapnet pekar framåt */
  if(bow){handL={u:-2,v:17,yy:shoY+3};handR={u:2.5,v:8,yy:shoY+3};elbL=.08;elbR=.9}
  else if(wep==='pistol'){handR={u:1.6,v:16,yy:shoY+4};handL={u:-1.2,v:14.5,yy:shoY+5};elbR=.1;elbL=.25}
  else{handR={u:2.6,v:9,yy:shoY+6};handL={u:-1.6,v:17,yy:shoY+5};elbR=.8;elbL=.12}
 }
 if(att&&!ranged){ /* sving: höj bak, hugg fram/ned */
  const wind=p<.32?p/.32:1, chop=p<.32?0:(p-.32)/.68;
  const e=chop*chop*(3-2*chop);
  handR={u:lerp(shoW+3,1.5,e),v:lerp(-9,17,e),yy:lerp(shoY-13,shoY+8,e)};
  if(p<.32)handR={u:shoW+3*wind,v:-9*wind,yy:lerp(hipY,shoY-13,wind)};
  elbR=lerp(.9,.12,e);
  handL={u:-shoW-2,v:-4*e,yy:hipY+2};
 }
 if(att&&ranged&&!aiming){handR.v+=3}
 if(block){ /* underarmar korsade framför ansiktet */
  handR={u:-3.4,v:9,yy:headY+6};handL={u:3.4,v:9,yy:headY+4};elbR=1;elbL=1;
 }
 if(em==='vinka'||em==='jubla'){handR={u:shoW+3,v:2,yy:headY-8+Math.sin(tm*10)*2};elbR=.25}
 if(sit){handR={u:shoW,v:7,yy:hipY+4};handL={u:-shoW,v:7,yy:hipY+4}}
 const armOf=(sd,hand,elb)=>{
  const sho=P(sd*shoW,0,shoY+1);
  const hp=P(hand.u,hand.v,hand.yy);
  const mx=(sho.x+hp.x)/2,my=(sho.y+hp.y)/2;
  const dx=hp.x-sho.x,dy=hp.y-sho.y,len=Math.hypot(dx,dy)||1;
  const bend=elb*7;
  const elbP={x:mx-dy/len*bend*(sd>0?1:-1)*Math.sign(c||1)*0+ (sd*c)*bend*.55,
              y:my+Math.abs(dx)/len*bend*.8+1.5,d:sho.d};
  return{sd,sho,elb:elbP,hand:hp,handUV:hand,d:sho.d};
 };
 const armR=armOf(1,handR,elbR),armL=armOf(-1,handL,elbL);
 /* ---- rit-hjälp ---- */
 const seg=(a,b,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';
  g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()};
 const limb=(a,b,c2,w1,w2,col,colD)=>{
  /* fylld avsmalnande form med skuggsida, ingen streckfigur */
  const part=(p1,p2,wa,wb)=>{
   const dx=p2.x-p1.x,dy=p2.y-p1.y,len=Math.hypot(dx,dy)||1;
   const nx=-dy/len,ny=dx/len;
   g.beginPath();
   g.moveTo(p1.x+nx*wa/2,p1.y+ny*wa/2);
   g.quadraticCurveTo((p1.x+p2.x)/2+nx*(wa+wb)/4*1.12,(p1.y+p2.y)/2+ny*(wa+wb)/4*1.12,p2.x+nx*wb/2,p2.y+ny*wb/2);
   g.quadraticCurveTo(p2.x+dx/len*wb*.32,p2.y+dy/len*wb*.32,p2.x-nx*wb/2,p2.y-ny*wb/2);
   g.quadraticCurveTo((p1.x+p2.x)/2-nx*(wa+wb)/4*1.05,(p1.y+p2.y)/2-ny*(wa+wb)/4*1.05,p1.x-nx*wa/2,p1.y-ny*wa/2);
   g.quadraticCurveTo(p1.x-dx/len*wa*.3,p1.y-dy/len*wa*.3,p1.x+nx*wa/2,p1.y+ny*wa/2);
   g.closePath();g.fillStyle=col;g.fill();
   g.strokeStyle=colD;g.lineWidth=1.1;g.stroke();
   /* ljussida */
   g.beginPath();
   g.moveTo(p1.x+nx*wa*.18,p1.y+ny*wa*.18);
   g.quadraticCurveTo((p1.x+p2.x)/2+nx*(wa+wb)*.16,(p1.y+p2.y)/2+ny*(wa+wb)*.16,p2.x+nx*wb*.15,p2.y+ny*wb*.15);
   g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=Math.max(1.4,wa*.22);g.lineCap='round';g.stroke();
  };
  part(a,b,w1,w1*.78);part(b,c2,w2*1.18,w2*.82);
 };
 const poly=(pts,col,edge)=>{g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y));
  g.closePath();g.fillStyle=col;g.fill();
  if(edge){g.strokeStyle=edge;g.lineWidth=1.1;g.stroke()}};
 /* långt hår bakom kroppen (framifrån) / framför ryggen (bakifrån) */
 const hs=ap[0]|0;
 const hairBack=(front)=>{
  if(hs!==1&&hs!==6&&hs!==5)return;
  const len=hs===1?38:hs===6?32:19;
  const wdt=(hs===5?10.5:9.6)*(0.62+0.38*Math.abs(s));
  const sway=mv?Math.sin(ph)*1.6:Math.sin(tm*2)*.5;
  const cx=P(0,front?-depthT-1:depthT+1,0).x;
  g.beginPath();
  g.moveTo(cx-wdt,headY-4);
  g.quadraticCurveTo(cx-wdt-1.5,headY+len*.6,cx-wdt*.55+sway,headY+len);
  g.lineTo(cx-wdt*.2+sway,headY+len-4);g.lineTo(cx+sway,headY+len);
  g.lineTo(cx+wdt*.25+sway,headY+len-4);g.lineTo(cx+wdt*.6+sway,headY+len);
  g.quadraticCurveTo(cx+wdt+1.5,headY+len*.6,cx+wdt,headY-4);
  g.quadraticCurveTo(cx,headY-11,cx-wdt,headY-4);
  g.closePath();g.fillStyle=hair;g.fill();
  g.strokeStyle=hairD;g.lineWidth=1;g.stroke();
  g.strokeStyle=hairL;g.lineWidth=.8;
  for(const k of[-.5,0,.5]){g.beginPath();
   g.moveTo(cx+k*wdt,headY-6);
   g.quadraticCurveTo(cx+k*wdt*1.1+sway*.6,headY+len*.5,cx+k*wdt*.7+sway,headY+len-3);g.stroke()}
 };
 const backView=s<-.25, frontView=s>.25;
 if(frontView)hairBack(true);
 /* ordning: bortre ben/arm, torso, huvud, nära ben/arm, vapen */
 const parts=[];
 for(const L of legs)parts.push({d:L.d-2,fn:()=>{
  limb(L.hip,L.knee,L.foot,11.6,8.2,pants,pantsD);
  /* sko */
  const toe=P(L.sd*(fem?6.6:6.2),(mv?Math.sin(ph+(L.sd>0?0:Math.PI))*11*amp:0)+4.6,L.foot.y+1);
  seg({x:L.foot.x,y:L.foot.y+1},toe,5.6,shoe);seg({x:L.foot.x,y:L.foot.y+3.2},{x:toe.x,y:toe.y+2.2},2.2,'#171412');
 }});
 const drawArm=A=>()=>{
  const sleeve=!!lk.a;
  limb(A.sho,A.elb,A.hand,8.4,6,skin,skinD);
  if(sleeve)seg(A.sho,{x:lerp(A.sho.x,A.elb.x,.5),y:lerp(A.sho.y,A.elb.y,.5)},10.6,tank);
  g.fillStyle=lk.hd?'#6a3a22':skin;
  g.beginPath();g.ellipse(A.hand.x,A.hand.y,3.1,3.9,0,0,7);g.fill();
  g.strokeStyle=skinD;g.lineWidth=.8;g.stroke();
 };
 parts.push({d:armL.d-1,fn:drawArm(armL)});
 parts.push({d:armR.d-1,fn:drawArm(armR)});
 /* torso: linne med axelband, midja, bälte */
 const torso=()=>{
  const leanV=s*lean*6;
  const shL=P(-shoW,leanV,shoY+2),shR=P(shoW,leanV,shoY+2);
  const neckL=P(-4.6,leanV,shoY-1),neckR=P(4.6,leanV,shoY-1);
  const chL=P(-chestW,depthT*.5+leanV*.7,shoY+11),chR=P(chestW,depthT*.5+leanV*.7,shoY+11);
  const waL=P(-waistW,depthT*.35,hipY+3),waR=P(waistW,depthT*.35,hipY+3);
  const hiL=P(-hipW,0,hipY+7),hiR=P(hipW,0,hipY+7);
  const cr=P(0,depthT*.55,hipY+11);
  /* bäcken: byxor med höfter och säte */
  g.beginPath();
  g.moveTo(waL.x,waL.y);
  g.quadraticCurveTo(hiL.x-1.5,hipY+3,hiL.x,hiL.y);
  g.quadraticCurveTo(hiL.x+2,hipY+12,cr.x-2.5,cr.y);
  g.lineTo(cr.x,cr.y-3);g.lineTo(cr.x+2.5,cr.y);
  g.quadraticCurveTo(hiR.x-2,hipY+12,hiR.x,hiR.y);
  g.quadraticCurveTo(hiR.x+1.5,hipY+3,waR.x,waR.y);
  g.closePath();g.fillStyle=pants;g.fill();
  g.strokeStyle=pantsD;g.lineWidth=1.2;g.stroke();
  /* linne: axelband, bröst, midja */
  const grad=g.createLinearGradient(-chestW,0,chestW,0);
  grad.addColorStop(0,tankD);grad.addColorStop(.42,tankL);grad.addColorStop(.72,tank);grad.addColorStop(1,tankD);
  g.beginPath();
  g.moveTo(neckL.x,neckL.y);
  g.quadraticCurveTo(shL.x+2,shoY-1,shL.x,shL.y+3);
  g.quadraticCurveTo(chL.x-1,shoY+8,chL.x,chL.y);
  g.quadraticCurveTo(waL.x-1.2,(chL.y+waL.y)/2,waL.x,waL.y);
  g.lineTo(waR.x,waR.y);
  g.quadraticCurveTo(waR.x+1.2,(chR.y+waR.y)/2,chR.x,chR.y);
  g.quadraticCurveTo(chR.x+1,shoY+8,shR.x,shR.y+3);
  g.quadraticCurveTo(shR.x-2,shoY-1,neckR.x,neckR.y);
  g.quadraticCurveTo(0,shoY+(fem?7:5),neckL.x,neckL.y);
  g.closePath();g.fillStyle=grad;g.fill();
  g.strokeStyle=shade(tank,-.48);g.lineWidth=1.2;g.stroke();
  /* hud: halsringning + axlar/deltoider utanför banden */
  if(!backView){
   g.beginPath();g.moveTo(neckL.x,neckL.y);
   g.quadraticCurveTo(0,shoY+(fem?7:5),neckR.x,neckR.y);
   g.quadraticCurveTo(0,shoY+1.5,neckL.x,neckL.y);
   g.closePath();g.fillStyle=skin;g.fill();
   g.strokeStyle=skinD;g.lineWidth=.9;g.stroke();
   /* nyckelben + bröstskugga */
   g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;
   for(const sd of[-1,1]){const a=P(sd*2,depthT,shoY+4),b=P(sd*7.5,depthT*.8,shoY+5.5);
    g.beginPath();g.moveTo(a.x,a.y);g.quadraticCurveTo((a.x+b.x)/2,a.y+1.6,b.x,b.y);g.stroke()}
   if(fem)for(const sd of[-1,1]){const a=P(sd*5.6,depthT*.9,shoY+13);
    g.beginPath();g.ellipse(a.x,a.y,4.6,3.4,sd*.25,Math.PI*.15,Math.PI*.95);
    g.strokeStyle='rgba(0,0,0,.20)';g.lineWidth=1.2;g.stroke()}
  }
  for(const sd of[-1,1]){const d=P(sd*(shoW-.5),leanV,shoY+4);
   g.beginPath();g.ellipse(d.x,d.y,4.7,5.8,sd*.2,0,7);
   g.fillStyle=skin;g.fill();g.strokeStyle=skinD;g.lineWidth=1;g.stroke();
   g.beginPath();g.ellipse(d.x-1.4,d.y-2,2.6,3.4,sd*.2,0,7);
   g.fillStyle='rgba(255,255,255,.14)';g.fill()}
  if(backView){g.strokeStyle=tankD;g.lineWidth=1.1;
   const b1=P(-5,-depthT*.8,shoY+6),b2=P(5,-depthT*.8,shoY+6);
   g.beginPath();g.moveTo(b1.x,b1.y);g.quadraticCurveTo(0,shoY+10,b2.x,b2.y);g.stroke();
   g.beginPath();g.moveTo(0,shoY+10);g.lineTo(0,hipY);g.stroke()}
  /* veck i linnet */
  g.strokeStyle='rgba(0,0,0,.14)';g.lineWidth=1;
  for(const k of[-.55,-.2,.25,.6]){const a=P(k*chestW,depthT*.7,shoY+15),b=P(k*waistW,depthT*.6,hipY+1);
   g.beginPath();g.moveTo(a.x,a.y);g.quadraticCurveTo(a.x+1,(a.y+b.y)/2,b.x,b.y);g.stroke()}
  /* bälte + spänne + hällor */
  const beL=P(-waistW-.6,depthT*.45,hipY+2),beR=P(waistW+.6,depthT*.45,hipY+2);
  seg(beL,beR,3.6,'#38291c');seg(beL,beR,1.2,'#5a4230');
  if(frontView){const bk=P(0,depthT*.85,hipY+2);
   g.fillStyle='#c9a24d';g.fillRect(bk.x-2.6,bk.y-2,5.2,4);
   g.strokeStyle='#7a5c1e';g.lineWidth=.9;g.strokeRect(bk.x-2.6,bk.y-2,5.2,4);
   g.fillStyle='#38291c';g.fillRect(bk.x-1.2,bk.y-1,2.4,2);
   for(const sd of[-1,1]){const pk=P(sd*hipW*.66,depthT*.8,hipY+6);
    g.strokeStyle=pantsD;g.lineWidth=1.1;
    g.beginPath();g.moveTo(pk.x-3.4*sd,pk.y-2.6);g.quadraticCurveTo(pk.x,pk.y+2.4,pk.x+2.6*sd,pk.y+3.4);g.stroke()}
   const fly=P(0,depthT*.9,hipY+8);
   g.strokeStyle=pantsD;g.beginPath();g.moveTo(fly.x,fly.y-4);g.lineTo(fly.x,fly.y+3);g.stroke()}
 };
 parts.push({d:0,fn:torso});
 /* huvud */
 const head=()=>{
  const leanV=s*lean*7;
  const hc=P(0,leanV,headY);
  /* tjock hals + trapezius */
  g.beginPath();
  const nL=P(-4.8,leanV*.8,shoY+3),nR=P(4.8,leanV*.8,shoY+3);
  g.moveTo(nL.x,nL.y);g.lineTo(hc.x-3.6,hc.y+7.5);g.lineTo(hc.x+3.6,hc.y+7.5);g.lineTo(nR.x,nR.y);
  g.quadraticCurveTo(hc.x,shoY+6,nL.x,nL.y);g.closePath();
  g.fillStyle=skinD;g.fill();
  g.beginPath();g.moveTo(hc.x-3.4,hc.y+7.5);g.lineTo(hc.x+1,hc.y+7.5);g.lineTo(hc.x+3.4,shoY+3);g.lineTo(hc.x-1,shoY+3);g.closePath();
  g.fillStyle=skin;g.fill();
  const hw=7.4+2.1*Math.abs(s), hh=10.6;
  const jawW=hw*(fem?.68:.78), chinY=hc.y+hh*.92;
  /* skalle med käke och haka, inte ellips */
  g.beginPath();
  g.moveTo(hc.x-hw,hc.y-1);
  g.quadraticCurveTo(hc.x-hw,hc.y-hh,hc.x,hc.y-hh);
  g.quadraticCurveTo(hc.x+hw,hc.y-hh,hc.x+hw,hc.y-1);
  g.quadraticCurveTo(hc.x+hw*.96,hc.y+hh*.42,hc.x+jawW,hc.y+hh*.72);
  g.quadraticCurveTo(hc.x+jawW*.55,chinY,hc.x,chinY);
  g.quadraticCurveTo(hc.x-jawW*.55,chinY,hc.x-jawW,hc.y+hh*.72);
  g.quadraticCurveTo(hc.x-hw*.96,hc.y+hh*.42,hc.x-hw,hc.y-1);
  g.closePath();
  const fg=g.createLinearGradient(hc.x-hw,0,hc.x+hw,0);
  fg.addColorStop(0,skinD);fg.addColorStop(.38,skinL);fg.addColorStop(.75,skin);fg.addColorStop(1,skinD);
  g.fillStyle=backView?hair:fg;g.fill();
  g.strokeStyle=shade(skin,-.5);g.lineWidth=1.1;g.stroke();
  /* öron med inneröra, på skallens sidor */
  for(const sd of[-1,1]){
   const e=P(sd*7.6,leanV-.4,headY+1.2);
   if(e.d>-2.2){g.fillStyle=skin;g.beginPath();
    g.ellipse(e.x,e.y,1.7,2.6,sd*.12,0,7);g.fill();
    g.strokeStyle=skinD;g.lineWidth=.9;g.stroke();
    g.beginPath();g.ellipse(e.x,e.y+.2,1,1.8,sd*.12,0,7);
    g.strokeStyle=shade(skin,-.38);g.lineWidth=.8;g.stroke()}
  }
  if(!backView){
   /* kindben + käkskugga */
   g.strokeStyle='rgba(120,60,35,.20)';g.lineWidth=1.1;
   for(const sd of[-1,1]){const a=P(sd*6.4,4.6+leanV,headY+3.4);
    if(a.d>1){g.beginPath();g.moveTo(a.x-2*sd,a.y);g.quadraticCurveTo(a.x,a.y+1.4,a.x+1.6*sd,a.y+2.6);g.stroke()}}
   /* ögon: ögonlock, vita, iris, pupill, bryn */
   for(const sd of[-1,1]){
    const e=P(sd*3.4,6.4+leanV,headY-.6);
    if(e.d<1.4)continue;
    const ew=clamp(e.d/6.4,0,1)*1.65;
    g.fillStyle='#f6f1e7';g.beginPath();g.ellipse(e.x,e.y,ew,1.1,0,0,7);g.fill();
    g.strokeStyle='rgba(60,35,25,.55)';g.lineWidth=.8;g.stroke();
    g.fillStyle=eye;g.beginPath();g.arc(e.x+c*.45,e.y,.72,0,7);g.fill();
    g.fillStyle='#120d0b';g.beginPath();g.arc(e.x+c*.45,e.y,.45,0,7);g.fill();
    g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(e.x+c*.45-.3,e.y-.35,.28,0,7);g.fill();
    g.strokeStyle=hairD;g.lineWidth=fem?1.1:1.5;g.lineCap='round';
    g.beginPath();g.moveTo(e.x-ew*1.05,e.y-2.9);
    g.quadraticCurveTo(e.x,e.y-3.7,e.x+ew*1.05,e.y-3);g.stroke();
    if(fem){g.strokeStyle='#241612';g.lineWidth=.9;
     g.beginPath();g.moveTo(e.x-ew,e.y-.9);g.quadraticCurveTo(e.x,e.y-1.9,e.x+ew,e.y-.9);g.stroke()}
   }
   /* näsa: brygga, spets, näsvinge */
   const nose=P(0,7.4+leanV,headY+2.8);
   if(nose.d>2.4){
    g.strokeStyle=shade(skin,-.42);g.lineWidth=1.1;g.lineCap='round';
    g.beginPath();g.moveTo(nose.x-c*1.1,nose.y-3.2);
    g.quadraticCurveTo(nose.x+c*1.3,nose.y-.4,nose.x+c*1.5,nose.y+1.2);g.stroke();
    g.beginPath();g.moveTo(nose.x+c*1.5,nose.y+1.2);
    g.quadraticCurveTo(nose.x,nose.y+2.1,nose.x-c*1.7,nose.y+1.5);g.stroke();
    g.fillStyle='rgba(90,45,30,.5)';
    g.beginPath();g.ellipse(nose.x-c*.7,nose.y+1.45,.55,.38,0,0,7);g.fill();
   }
   /* mun med läppar */
   const mouth=P(0,6.6+leanV,headY+6);
   if(mouth.d>3){
    g.fillStyle=fem?'#b45a63':'#96543f';
    g.beginPath();g.ellipse(mouth.x,mouth.y,2.5,1.05,0,0,7);g.fill();
    g.strokeStyle='rgba(70,30,25,.65)';g.lineWidth=.9;
    g.beginPath();g.moveTo(mouth.x-2.5,mouth.y);
    g.quadraticCurveTo(mouth.x,mouth.y+.55,mouth.x+2.5,mouth.y);g.stroke();
   }
  }
  /* skägg följer käken */
  const bd=fem?0:(ap[2]|0);
  if(bd&&!backView){
   const jaw=P(0,5.6+leanV,headY+6);
   if(bd===4){
    g.fillStyle=hair;g.beginPath();
    g.ellipse(jaw.x,jaw.y-1.7,jawW*.62,1.8,0,0,7);g.fill();
    g.strokeStyle=hairD;g.lineWidth=.8;g.stroke();
   }else if(bd===6){
    g.globalAlpha*=.5;g.fillStyle=hair;
    g.beginPath();g.ellipse(hc.x,hc.y+hh*.62,jawW*1.08,hh*.42,0,0,Math.PI);g.fill();
    g.globalAlpha/=.5;
   }else{
    const bl=bd===2?13:bd===3?9.5:bd===5?7:4.5;
    g.beginPath();
    g.moveTo(hc.x-hw*.94,hc.y+1);
    g.quadraticCurveTo(hc.x-hw*.9,hc.y+hh*.75,hc.x-jawW*.72,chinY+bl*.55);
    g.quadraticCurveTo(hc.x-jawW*.3,chinY+bl,hc.x,chinY+bl*.88);
    g.quadraticCurveTo(hc.x+jawW*.3,chinY+bl,hc.x+jawW*.72,chinY+bl*.55);
    g.quadraticCurveTo(hc.x+hw*.9,hc.y+hh*.75,hc.x+hw*.94,hc.y+1);
    g.quadraticCurveTo(hc.x+hw*.55,hc.y+hh*.52,jaw.x+3,hc.y+hh*.5);
    g.quadraticCurveTo(jaw.x,hc.y+hh*.66,jaw.x-3,hc.y+hh*.5);
    g.quadraticCurveTo(hc.x-hw*.55,hc.y+hh*.52,hc.x-hw*.94,hc.y+1);
    g.closePath();g.fillStyle=hair;g.fill();
    g.strokeStyle=hairD;g.lineWidth=1;g.stroke();
    g.strokeStyle=hairL;g.lineWidth=.9;
    for(const k of[-.62,-.3,0,.3,.62]){g.beginPath();
     g.moveTo(hc.x+k*jawW,hc.y+hh*.62);
     g.quadraticCurveTo(hc.x+k*jawW*.92,chinY+bl*.5,hc.x+k*jawW*.66,chinY+bl*.86);g.stroke()}
    if(s>.3){g.strokeStyle='#5e3226';g.lineWidth=1.2;
     g.beginPath();g.moveTo(jaw.x-2.2,jaw.y-.4);
     g.quadraticCurveTo(jaw.x,jaw.y+.5,jaw.x+2.2,jaw.y-.4);g.stroke()}
   }
  }
  /* frisyr med volym */
  const cap=(top,side)=>{
   g.beginPath();
   g.ellipse(hc.x,hc.y-1.6,hw+1.5,hh*.98,0,Math.PI,0);
   g.quadraticCurveTo(hc.x+hw+1.2,hc.y+side,hc.x+hw*.52,hc.y+top);
   g.quadraticCurveTo(hc.x+hw*.2,hc.y+top-2.6,hc.x,hc.y+top-1.4);
   g.quadraticCurveTo(hc.x-hw*.25,hc.y+top-3,hc.x-hw*.55,hc.y+top);
   g.quadraticCurveTo(hc.x-hw-1.2,hc.y+side,hc.x-hw-1.5,hc.y-1.6);
   g.closePath();g.fillStyle=hair;g.fill();
   g.strokeStyle=hairD;g.lineWidth=1.1;g.stroke();
   g.strokeStyle=hairL;g.lineWidth=1;
   for(const k of[-.55,-.15,.3]){g.beginPath();
    g.ellipse(hc.x+k*hw,hc.y-4.6,hw*.5,hh*.48,0,Math.PI*1.08,Math.PI*1.72);g.stroke()}
   /* polisonger */
   if(!fem&&hs!==4&&hs!==9)for(const sd of[-1,1]){
    const sb=P(sd*7.2,leanV,headY+3.4);
    if(sb.d>-2){g.fillStyle=hair;g.fillRect(sb.x-1.3,sb.y-2.6,2.6,5.4)}}
  };
  if(hs===0)cap(-5,1.6);
  else if(hs===8){cap(-3.2,3.2);
   g.strokeStyle=hairD;g.lineWidth=1.4;
   g.beginPath();g.moveTo(hc.x-hw*.62,hc.y-8.6);
   g.quadraticCurveTo(hc.x-hw*.25,hc.y-4,hc.x-hw*.58,hc.y-.6);g.stroke()}
  else if(hs===9){g.globalAlpha*=.8;cap(-5.6,-.6);g.globalAlpha/=.8}
  else if(hs===3){
   g.beginPath();
   const mw=2.8+3.4*Math.abs(c);
   g.moveTo(hc.x-mw,hc.y-3.6);
   g.lineTo(hc.x-mw*.75,hc.y-16);g.lineTo(hc.x-mw*.28,hc.y-9.6);
   g.lineTo(hc.x,hc.y-17.6);g.lineTo(hc.x+mw*.32,hc.y-9.6);
   g.lineTo(hc.x+mw*.8,hc.y-15.4);g.lineTo(hc.x+mw,hc.y-3.6);
   g.quadraticCurveTo(hc.x,hc.y-6.8,hc.x-mw,hc.y-3.6);
   g.closePath();g.fillStyle=hair;g.fill();
   g.strokeStyle=hairD;g.lineWidth=1.1;g.stroke();
   g.strokeStyle=hairL;g.beginPath();g.moveTo(hc.x-mw*.4,hc.y-5);g.lineTo(hc.x,hc.y-15);g.stroke()}
  else if(hs===4){
   g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.8;
   g.beginPath();g.ellipse(hc.x-2,hc.y-4.8,3.4,2.2,-.5,Math.PI,Math.PI*1.8);g.stroke()}
  else if(hs===2){cap(-3.8,2.8);
   const sway=mv?Math.sin(ph)*2.4:Math.sin(tm*2)*1;
   const root=P(0,-6.8+leanV,headY-5);
   g.strokeStyle=hair;g.lineWidth=6.4;g.lineCap='round';
   g.beginPath();g.moveTo(root.x,root.y);
   g.quadraticCurveTo(root.x-c*4+sway,root.y+15,root.x-c*2.6+sway*1.4,root.y+30);g.stroke();
   g.strokeStyle=hairL;g.lineWidth=1.8;
   g.beginPath();g.moveTo(root.x-1,root.y);
   g.quadraticCurveTo(root.x-c*4+sway-1,root.y+15,root.x-c*2.6+sway*1.4-1,root.y+29);g.stroke();
   g.fillStyle='#c9a24d';g.beginPath();g.arc(root.x,root.y,2.5,0,7);g.fill()}
  else if(hs===7){cap(-4,2.6);
   const bun=P(0,-5.6+leanV,headY-9.2);
   g.fillStyle=hair;g.beginPath();g.arc(bun.x,bun.y,4.8,0,7);g.fill();
   g.strokeStyle=hairD;g.lineWidth=1.1;g.stroke();
   g.strokeStyle=hairL;g.beginPath();g.arc(bun.x-1.3,bun.y-1.3,2.8,Math.PI,Math.PI*1.7);g.stroke()}
  else if(hs===1||hs===5||hs===6){
   cap(hs===5?-2.8:-3.8,hs===5?8:4.4);
   if(hs===6)for(const sd of[-1,1]){
    const root=P(sd*7.2,3.2+leanV,headY+2.6);
    if(root.d<-2.4)continue;
    const sway=mv?Math.sin(ph+sd)*1.7:0;
    for(let j=0;j<8;j++){
     const yy=root.y+j*4.4,xx=root.x+Math.sin(j*1.4)*1.4+sway*(j/8);
     g.fillStyle=j%2?hair:hairL;
     g.beginPath();g.ellipse(xx,yy,3.1-j*.18,3.3,(j%2?.5:-.5),0,7);g.fill();
     g.strokeStyle=hairD;g.lineWidth=.8;g.stroke();
    }
    g.fillStyle='#c9a24d';g.fillRect(root.x-2.6+sway,root.y+34,5.2,2.8);
   }
  }
  if(lk.h){g.fillStyle='#4a4438';
   g.beginPath();g.ellipse(hc.x,hc.y-4.4,hw+2.2,5.8,0,Math.PI,0);g.fill();
   g.strokeStyle='#2c2820';g.lineWidth=1.1;g.stroke();
   g.beginPath();g.ellipse(hc.x+c*3.6,hc.y-4.2,hw+3.4,2.1,0,0,7);g.fill()}
  if(hurt>0){g.globalAlpha*=.35;g.fillStyle='#fff';
   g.beginPath();g.ellipse(hc.x,hc.y,hw,hh,0,0,7);g.fill();g.globalAlpha/=.35}
 };
 parts.push({d:1.5,fn:head});
 /* vapen */
 const weapon=()=>{
  if(!wep||dead)return;
  const hand=bow?armL.hand:armR.hand;
  const hu=bow?handL:handR;
  /* vapenriktning i (u,v,yy)-rummet */
  let dir,len=20;
  if(aiming)dir={u:0,v:1,yy:-.04};
  else if(att&&!ranged){const e=clamp(p,0,1);
   dir={u:lerp(.5,-.1,e),v:lerp(-.8,1,e),yy:lerp(-1,.25,e)}}
  else dir={u:.3,v:.35,yy:.62}; /* hänger nedåt vid sidan */
  if(wep==='kniv'||wep==='machete')len=wep==='kniv'?11:17;
  if(wep==='kofot')len=15; if(wep==='tra')len=19;
  if(wep==='hammare')len=15; if(wep==='yxa')len=18;
  const tip=P(hu.u+dir.u*len,hu.v+dir.v*len,hu.yy+dir.yy*len);
  const grip=P(hu.u-dir.u*3,hu.v-dir.v*3,hu.yy-dir.yy*3);
  const wood='#8a5f36',woodD='#5e3f22',steel='#b9c1c9',steelD='#6e767e';
  if(bow){
   /* båge: båge vinkelrätt mot siktet, sträng + pil vid sikte */
   const up={u:0,v:0,yy:-1};
   const top=P(hu.u+up.u*19,hu.v+(aiming?2:-4),hu.yy-19);
   const bot=P(hu.u,hu.v+(aiming?2:-4),hu.yy+19);
   const belly=P(hu.u+(aiming?0:3),hu.v+(aiming?7:3),hu.yy);
   g.strokeStyle=woodD;g.lineWidth=2.6;g.lineCap='round';
   g.beginPath();g.moveTo(top.x,top.y);
   g.quadraticCurveTo(belly.x,belly.y,bot.x,bot.y);g.stroke();
   g.strokeStyle=wood;g.lineWidth=1.3;
   g.beginPath();g.moveTo(top.x,top.y);
   g.quadraticCurveTo(belly.x,belly.y,bot.x,bot.y);g.stroke();
   const pull=aiming?P(handR.u,handR.v,handR.yy):hand;
   g.strokeStyle='rgba(240,235,220,.85)';g.lineWidth=.9;
   g.beginPath();g.moveTo(top.x,top.y);g.lineTo(pull.x,pull.y);
   g.lineTo(bot.x,bot.y);g.stroke();
   if(aiming){const at=P(hu.u,hu.v+22,hu.yy);
    seg(pull,at,1.4,'#d8c9a8');
    g.fillStyle=steel;g.beginPath();
    g.moveTo(at.x,at.y);g.lineTo(at.x-c*4-2,at.y-1.6);
    g.lineTo(at.x-c*4-2,at.y+1.6);g.closePath();g.fill()}
   return;
  }
  if(gun){
   const gl=wep==='pistol'?10:24;
   const gt=P(hu.u+dir.u*gl,hu.v+dir.v*gl,hu.yy+dir.yy*gl);
   seg(grip,gt,wep==='pistol'?3.4:4.2,'#33373c');
   seg(grip,gt,1.6,'#565d64');
   if(wep!=='pistol'){ /* kolv + magasin */
    const stock=P(hu.u-dir.u*7,hu.v-dir.v*7,hu.yy-dir.yy*7+2);
    seg(grip,stock,4.6,'#5e4630');
    const mag=P(hu.u+dir.u*7,hu.v+dir.v*7,hu.yy+dir.yy*7+5);
    seg(P(hu.u+dir.u*7,hu.v+dir.v*7,hu.yy+dir.yy*7),mag,3,'#26292e');
   }else{ /* pistolgrepp */
    seg(hand,{x:hand.x-c*2,y:hand.y+5},3.4,'#26292e');
   }
   if(att){ /* mynningsflamma */
    g.fillStyle='rgba(255,190,80,.9)';
    g.beginPath();g.arc(gt.x+c*4,gt.y,3.6,0,7);g.fill();
    g.fillStyle='rgba(255,240,190,.95)';
    g.beginPath();g.arc(gt.x+c*4,gt.y,1.8,0,7);g.fill();
   }
   return;
  }
  /* närstrid */
  if(wep==='kniv'||wep==='machete'){
   seg(grip,hand,3,'#2c2620');
   seg(hand,tip,wep==='kniv'?2.6:3.6,steel);
   seg(hand,tip,1.1,'#e8edf2');
  }else if(wep==='tra'){
   seg(grip,tip,4.6,wood);seg(grip,tip,2,shade(wood,.25));
   g.fillStyle=woodD;g.beginPath();g.arc(tip.x,tip.y,2.6,0,7);g.fill();
  }else if(wep==='kofot'){
   seg(grip,tip,3,steelD);seg(grip,tip,1.3,steel);
   seg(tip,{x:tip.x+3,y:tip.y+3.4},2.6,steelD);
  }else if(wep==='hammare'){
   seg(grip,tip,3.2,wood);
   g.save();g.translate(tip.x,tip.y);
   g.rotate(Math.atan2(tip.y-hand.y,tip.x-hand.x));
   g.fillStyle=steelD;g.fillRect(-2.4,-4.6,5,9.2);
   g.fillStyle=steel;g.fillRect(-2.4,-4.6,5,2.4);g.restore();
  }else if(wep==='yxa'){
   seg(grip,tip,3.4,wood);seg(grip,tip,1.5,shade(wood,.25));
   g.save();g.translate(tip.x,tip.y);
   g.rotate(Math.atan2(tip.y-hand.y,tip.x-hand.x));
   g.beginPath();g.moveTo(0,-7);g.quadraticCurveTo(7,-6,7.6,0);
   g.quadraticCurveTo(7,6,0,7);g.lineTo(0,-7);g.closePath();
   g.fillStyle=steel;g.fill();g.strokeStyle=steelD;g.lineWidth=1;g.stroke();
   g.restore();
  }
  if(att&&!ranged){ /* svingspår */
   g.strokeStyle='rgba(255,240,210,.35)';g.lineWidth=3;g.lineCap='round';
   g.beginPath();g.arc(hand.x,hand.y,len*.92,
    Math.atan2(tip.y-hand.y,tip.x-hand.x)-.7,
    Math.atan2(tip.y-hand.y,tip.x-hand.x));g.stroke();
  }
 };
 parts.push({d:3,fn:weapon});
 parts.sort((a,b)=>a.d-b.d).forEach(q=>q.fn());
 if(backView)hairBack(false);
 if(hurt>0){g.globalAlpha*=.18;g.fillStyle='#fff';
  g.beginPath();g.ellipse(0,-38,15,38,0,0,7);g.fill();g.globalAlpha/=.18}
 g.restore();
}
drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 try{return draw48.apply(this,arguments)}
 catch(e){return oldDraw?oldDraw.apply(this,arguments):undefined}
};
window.SL48={draw:draw48,angles:48,
 hairs:(typeof HS!=='undefined'?HS:[]),beards:(typeof BD!=='undefined'?BD:[])};
})();
