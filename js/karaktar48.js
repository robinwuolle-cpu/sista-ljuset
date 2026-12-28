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
 const skinD=shade(skin,-.22),skinL=shade(skin,.18);
 const hair=(typeof HC!=='undefined'&&HC[ap[1]|0])||'#5a3a22';
 const hairD=shade(hair,-.35),hairL=shade(hair,.3);
 const eye=(typeof EC!=='undefined'&&EC[ap[4]|0])||'#1a1010';
 const tank=lk.dy||(lk.a&&typeof ACOL!=='undefined'&&ACOL[lk.a])||'#93a5b8';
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
 g.scale(1.12,1.12);
 if(lk.st)g.globalAlpha=.3;
 /* skugga */
 g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(0,2,13,4.4,0,0,7);g.fill();
 if(dead){g.globalAlpha=.65;g.rotate(c<0?-1.35:1.35);g.translate(0,-4)}
 if(sleep){g.translate(0,-3);g.rotate(1.45)}
 if(em==='dans')g.rotate(Math.sin(tm*8)*.16);
 if(em==='skratta')g.translate(Math.sin(tm*40)*1.1,0);
 if(em==='buga')g.rotate((c<0?-1:1)*.4);
 g.translate(0,bob);
 /* projektion: u=lateral(höger), v=framåt, yy=höjd(negativ upp) */
 const P=(u,v,yy)=>({x:-u*s+v*c,y:yy+v*1.1,d:v*s+u*c});
 const hipY=sit?-22:-34, shoY=sit?-44:-56, headY=sit?-55:-66;
 const hipW=fem?6.4:5.6, shoW=fem?8.6:10, waistW=fem?6.2:7.4, chestW=fem?9:9.8;
 const depthT=3.4; /* torso djup halv */
 /* ---- ben ---- */
 const legs=[];
 for(const sd of[-1,1]){
  const off=sd>0?0:Math.PI;
  let v=0,lift=0,knee=0;
  if(mv&&!sit){v=Math.sin(ph+off)*11*amp;lift=Math.max(0,Math.sin(ph+off+1.9))*4.5*amp;
   knee=Math.max(0,-Math.sin(ph+off+.7))*7*amp}
  if(sit){v=13;knee=2}
  const hip=P(sd*hipW*.72,0,hipY);
  const foot=P(sd*hipW*.8,v,sit?-1:-lift);
  const kneeP=P(sd*hipW*.78,v*.45+knee*.7,(hipY+foot.y)/2+2);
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
  const bend=elb*5.5;
  const elbP={x:mx-dy/len*bend*(sd>0?1:-1)*Math.sign(c||1)*0+ (sd*c)*bend*.55,
              y:my+Math.abs(dx)/len*bend*.8+1.5,d:sho.d};
  return{sd,sho,elb:elbP,hand:hp,handUV:hand,d:sho.d};
 };
 const armR=armOf(1,handR,elbR),armL=armOf(-1,handL,elbL);
 /* ---- rit-hjälp ---- */
 const seg=(a,b,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';
  g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()};
 const limb=(a,b,c2,w1,w2,col,colD)=>{
  seg(a,b,w1,colD);seg(a,b,w1-1.6,col);
  seg(b,c2,w2,colD);seg(b,c2,w2-1.4,col);
 };
 const poly=(pts,col,edge)=>{g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y));
  g.closePath();g.fillStyle=col;g.fill();
  if(edge){g.strokeStyle=edge;g.lineWidth=1.1;g.stroke()}};
 /* långt hår bakom kroppen (framifrån) / framför ryggen (bakifrån) */
 const hs=ap[0]|0;
 const hairBack=(front)=>{
  if(hs!==1&&hs!==6&&hs!==5)return;
  const len=hs===1?30:hs===6?26:15;
  const wdt=(hs===5?7.6:6.8)*(0.55+0.45*Math.abs(s));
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
  limb(L.hip,L.knee,L.foot,7.8,6,pants,pantsD);
  /* sko */
  const toe=P(L.sd*hipW*.8,(mv?Math.sin(ph+(L.sd>0?0:Math.PI))*11*amp:0)+4.6,L.foot.y+1);
  seg({x:L.foot.x,y:L.foot.y+1},toe,4.4,shoe);
 }});
 const drawArm=A=>()=>{
  const sleeve=!!lk.a;
  limb(A.sho,A.elb,A.hand,6.4,5.2,skin,skinD);
  if(sleeve)seg(A.sho,{x:lerp(A.sho.x,A.elb.x,.55),y:lerp(A.sho.y,A.elb.y,.55)},6,tank);
  g.fillStyle=lk.hd?'#6a3a22':skin;
  g.beginPath();g.arc(A.hand.x,A.hand.y,3,0,7);g.fill();
  g.strokeStyle=skinD;g.lineWidth=.8;g.stroke();
 };
 parts.push({d:armL.d-1,fn:drawArm(armL)});
 parts.push({d:armR.d-1,fn:drawArm(armR)});
 /* torso: linne med axelband, midja, bälte */
 const torso=()=>{
  const leanX=c*lean*10, leanV=s*lean*6;
  const shL=P(-shoW,leanV,shoY),shR=P(shoW,leanV,shoY);
  const chL=P(-chestW,depthT*.55+leanV*.7,shoY+7),chR=P(chestW,depthT*.55+leanV*.7,shoY+7);
  const waL=P(-waistW,depthT*.4,hipY+2),waR=P(waistW,depthT*.4,hipY+2);
  const hiL=P(-hipW,0,hipY+6),hiR=P(hipW,0,hipY+6);
  /* bäcken/byxor upptill */
  poly([waL,waR,hiR,hiL],pants,pantsD);
  /* linne */
  const grad=g.createLinearGradient(-chestW,0,chestW,0);
  grad.addColorStop(0,tankD);grad.addColorStop(.45,tankL);grad.addColorStop(1,tankD);
  poly([shL,shR,chR,waR,waL,chL],grad,shade(tank,-.45));
  /* axelband + halsringning fram, rygg bak */
  if(frontView||Math.abs(c)>.7){
   const nL=P(-3.4,depthT*.8+leanV,shoY+1),nR=P(3.4,depthT*.8+leanV,shoY+1);
   const nC=P(0,depthT*.95+leanV,shoY+(fem?6.5:4.5));
   g.beginPath();g.moveTo(nL.x,nL.y);g.quadraticCurveTo(nC.x,nC.y,nR.x,nR.y);
   g.strokeStyle=shade(tank,-.45);g.lineWidth=1.4;g.stroke();
   /* hud i halsringningen */
   poly([nL,nR,nC],skin,null);
  }
  if(backView){ /* linne-rygg + skulderblad */
   g.strokeStyle=tankD;g.lineWidth=1;
   const b1=P(-3.6,-depthT*.8,shoY+4),b2=P(3.6,-depthT*.8,shoY+4);
   g.beginPath();g.moveTo(b1.x,b1.y);g.lineTo(b2.x,b2.y);g.stroke();
  }
  /* bälte + spänne */
  const beL=P(-waistW-.3,depthT*.45,hipY+1),beR=P(waistW+.3,depthT*.45,hipY+1);
  seg(beL,beR,2.6,'#3a2c20');
  if(frontView){const bk=P(0,depthT*.8,hipY+1);
   g.fillStyle='#c9a24d';g.fillRect(bk.x-1.8,bk.y-1.4,3.6,2.8);
   g.strokeStyle='#7a5c1e';g.lineWidth=.7;g.strokeRect(bk.x-1.8,bk.y-1.4,3.6,2.8)}
  /* fickor */
  if(frontView)for(const sd of[-1,1]){
   const pk=P(sd*hipW*.62,depthT*.75,hipY+5);
   g.strokeStyle=pantsD;g.lineWidth=.9;
   g.beginPath();g.moveTo(pk.x-2,pk.y-2);g.lineTo(pk.x+2*sd,pk.y+1);g.stroke()}
 };
 parts.push({d:0,fn:torso});
 /* huvud */
 const head=()=>{
  const leanV=s*lean*7;
  const hc=P(0,leanV,headY);
  /* hals */
  seg(P(0,leanV*.8,shoY+2),{x:hc.x,y:hc.y+5.5},5,skinD);
  seg(P(0,leanV*.8,shoY+2),{x:hc.x,y:hc.y+5.5},3.8,skin);
  const hw=6.6+1.2*Math.abs(s), hh=8;
  /* ansikte/skalle */
  g.beginPath();g.ellipse(hc.x,hc.y,hw,hh,0,0,7);
  const fg=g.createLinearGradient(hc.x-hw,0,hc.x+hw,0);
  fg.addColorStop(0,skinD);fg.addColorStop(.5,skinL);fg.addColorStop(1,skinD);
  g.fillStyle=backView?hair:fg;g.fill();
  g.strokeStyle=shade(skin,-.45);g.lineWidth=1;g.stroke();
  /* öron */
  for(const sd of[-1,1]){
   const e=P(sd*5.4,leanV,headY+1);
   if(e.d>-1.5){g.fillStyle=skin;g.beginPath();
    g.ellipse(e.x,e.y,1.3,1.9,0,0,7);g.fill();
    g.strokeStyle=skinD;g.lineWidth=.7;g.stroke()}
  }
  if(!backView){
   /* ögon med ögonfärg */
   for(const sd of[-1,1]){
    const e=P(sd*2.5,5.2+leanV,headY-.4);
    if(e.d<1.2)continue;
    const ew=clamp(e.d/5.2,0,1)*1.35;
    g.fillStyle='#f4efe6';g.beginPath();g.ellipse(e.x,e.y,ew,1.05,0,0,7);g.fill();
    g.fillStyle=eye;g.beginPath();g.arc(e.x+c*.3,e.y,.72,0,7);g.fill();
    g.fillStyle='#14100e';g.beginPath();g.arc(e.x+c*.3,e.y,.34,0,7);g.fill();
    /* bryn */
    g.strokeStyle=hairD;g.lineWidth=1;
    g.beginPath();g.moveTo(e.x-ew,e.y-2.1);g.lineTo(e.x+ew,e.y-2.3);g.stroke();
    if(fem){g.strokeStyle='#2a1c16';g.lineWidth=.7;
     g.beginPath();g.moveTo(e.x-ew,e.y-.8);g.quadraticCurveTo(e.x,e.y-1.5,e.x+ew,e.y-.8);g.stroke()}
   }
   /* näsa + mun */
   const nose=P(0,6+leanV,headY+2.2);
   if(nose.d>2){g.strokeStyle=skinD;g.lineWidth=.9;
    g.beginPath();g.moveTo(nose.x,nose.y-1.6);g.lineTo(nose.x+c*.8,nose.y+1);g.stroke()}
   const mouth=P(0,5.4+leanV,headY+4.4);
   if(mouth.d>2.4){g.strokeStyle=fem?'#a8505a':'#814a35';g.lineWidth=1.1;
    g.beginPath();g.moveTo(mouth.x-1.7,mouth.y);
    g.quadraticCurveTo(mouth.x,mouth.y+.8,mouth.x+1.7,mouth.y);g.stroke()}
  }
  /* skägg (man) */
  const bd=fem?0:(ap[2]|0);
  if(bd&&!backView){
   const jaw=P(0,4.6+leanV,headY+4.6);
   const jw=hw*.92;
   g.fillStyle=hair;
   if(bd===4){ /* mustasch */
    g.beginPath();g.ellipse(jaw.x,jaw.y-1.2,jw*.55,1.3,0,0,7);g.fill();
   }else if(bd===6){ /* stubb */
    g.globalAlpha*=.45;
    g.beginPath();g.ellipse(jaw.x,jaw.y+.6,jw,3.4,0,0,Math.PI);g.fill();
    g.globalAlpha/=.45;
   }else{
    const bl=bd===2?11:bd===3?8:bd===5?6:4.2;
    g.beginPath();
    g.moveTo(hc.x-jw,headY+1.5);
    g.quadraticCurveTo(hc.x-jw*.9,headY+4+bl*.6,hc.x+(bd===5?0:-jw*.25),headY+5+bl);
    if(bd!==5){g.lineTo(hc.x,headY+4+bl*.82);g.lineTo(hc.x+jw*.25,headY+5+bl)}
    g.quadraticCurveTo(hc.x+jw*.9,headY+4+bl*.6,hc.x+jw,headY+1.5);
    g.quadraticCurveTo(hc.x,headY+6.4,hc.x-jw,headY+1.5);
    g.closePath();g.fill();
    g.strokeStyle=hairD;g.lineWidth=.9;g.stroke();
    g.strokeStyle=hairL;g.lineWidth=.7;
    for(const k of[-.45,0,.45]){g.beginPath();
     g.moveTo(hc.x+k*jw,headY+4.5);
     g.lineTo(hc.x+k*jw*.7,headY+4+bl*.85);g.stroke()}
    /* mun syns i skägget */
    if(mouthVisible(s)){g.strokeStyle='#5e3226';g.lineWidth=1.1;
     g.beginPath();g.moveTo(jaw.x-1.6,jaw.y-.6);
     g.quadraticCurveTo(jaw.x,jaw.y+.2,jaw.x+1.6,jaw.y-.6);g.stroke()}
   }
  }
  function mouthVisible(sv){return sv>.3}
  /* frisyr */
  const cap=(top,side)=>{
   g.beginPath();
   g.ellipse(hc.x,hc.y-1.2,hw+.7,hh*.92,0,Math.PI,0);
   g.quadraticCurveTo(hc.x+hw*.8,hc.y+side,hc.x+hw*.45,hc.y+top);
   g.quadraticCurveTo(hc.x,hc.y+top-1.6,hc.x-hw*.45,hc.y+top);
   g.quadraticCurveTo(hc.x-hw*.8,hc.y+side,hc.x-hw-.7,hc.y-1.2);
   g.closePath();g.fillStyle=hair;g.fill();
   g.strokeStyle=hairD;g.lineWidth=1;g.stroke();
   g.strokeStyle=hairL;g.lineWidth=.8;
   g.beginPath();g.ellipse(hc.x-1,hc.y-3.4,hw*.62,hh*.5,0,Math.PI*1.05,Math.PI*1.75);g.stroke();
  };
  if(hs===0)cap(-3.4,1.5);                    /* kort */
  else if(hs===8){cap(-2.6,2.4);              /* sidbena */
   g.strokeStyle=hairD;g.lineWidth=1.1;
   g.beginPath();g.moveTo(hc.x-hw*.55,hc.y-6.4);
   g.quadraticCurveTo(hc.x-hw*.2,hc.y-3,hc.x-hw*.5,hc.y-.5);g.stroke()}
  else if(hs===9){                            /* buzz */
   g.globalAlpha*=.75;cap(-4.4,-.5);g.globalAlpha/=.75}
  else if(hs===3){                            /* mohikan */
   g.beginPath();
   const mw=2.2+2.6*Math.abs(c);
   g.moveTo(hc.x-mw,hc.y-3);
   g.lineTo(hc.x-mw*.7,hc.y-13);g.lineTo(hc.x-mw*.25,hc.y-8);
   g.lineTo(hc.x,hc.y-14.5);g.lineTo(hc.x+mw*.3,hc.y-8);
   g.lineTo(hc.x+mw*.75,hc.y-12.5);g.lineTo(hc.x+mw,hc.y-3);
   g.quadraticCurveTo(hc.x,hc.y-5.5,hc.x-mw,hc.y-3);
   g.closePath();g.fillStyle=hair;g.fill();
   g.strokeStyle=hairD;g.lineWidth=1;g.stroke()}
  else if(hs===4){ /* kal: blank */
   g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1.4;
   g.beginPath();g.ellipse(hc.x-1.6,hc.y-3.6,2.6,1.7,-.5,Math.PI,Math.PI*1.8);g.stroke()}
  else if(hs===2){cap(-3,2);                  /* hästsvans */
   const sway=mv?Math.sin(ph)*2:Math.sin(tm*2)*.8;
   const root=P(0,-5.6+leanV,headY-4);
   g.strokeStyle=hair;g.lineWidth=4.6;g.lineCap='round';
   g.beginPath();g.moveTo(root.x,root.y);
   g.quadraticCurveTo(root.x-c*3+sway,root.y+12,root.x-c*2+sway*1.4,root.y+24);g.stroke();
   g.strokeStyle=hairL;g.lineWidth=1.4;
   g.beginPath();g.moveTo(root.x,root.y);
   g.quadraticCurveTo(root.x-c*3+sway,root.y+12,root.x-c*2+sway*1.4,root.y+23);g.stroke();
   g.fillStyle='#c9a24d';g.beginPath();g.arc(root.x,root.y,1.9,0,7);g.fill()}
  else if(hs===7){cap(-3.2,1.8);              /* knut */
   const bun=P(0,-4.6+leanV,headY-7.5);
   g.fillStyle=hair;g.beginPath();g.arc(bun.x,bun.y,3.6,0,7);g.fill();
   g.strokeStyle=hairD;g.lineWidth=1;g.stroke();
   g.strokeStyle=hairL;g.beginPath();g.arc(bun.x-1,bun.y-1,2,Math.PI,Math.PI*1.7);g.stroke()}
  else if(hs===1||hs===5||hs===6){            /* långt/bob/flätor: topp + sidor */
   cap(hs===5?-2.2:-3,hs===5?6:3);
   if(hs===6){ /* flätor fram över axlarna */
    for(const sd of[-1,1]){
     const root=P(sd*5.6,2.6+leanV,headY+2);
     if(root.d<-2)continue;
     const sway=mv?Math.sin(ph+sd)*1.4:0;
     for(let j=0;j<7;j++){
      const yy=root.y+j*3.6,xx=root.x+Math.sin(j*1.4)*1.1+sway*(j/7);
      g.fillStyle=j%2?hair:hairL;
      g.beginPath();g.ellipse(xx,yy,2.3-j*.14,2.5,(j%2?.5:-.5),0,7);g.fill();
      g.strokeStyle=hairD;g.lineWidth=.7;g.stroke();
     }
     g.fillStyle='#c9a24d';
     g.fillRect(root.x-2+sway,root.y+25,4,2.2);
    }
   }
  }
  /* hatt/hjälm om buren */
  if(lk.h){g.fillStyle='#4a4438';
   g.beginPath();g.ellipse(hc.x,hc.y-3.4,hw+1.6,4.6,0,Math.PI,0);g.fill();
   g.strokeStyle='#2c2820';g.lineWidth=1;g.stroke();
   g.beginPath();g.ellipse(hc.x+c*3,hc.y-3.2,hw+2.6,1.7,0,0,7);g.fill()}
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
