/* ===== Huvudkaraktär 36 vinklar, detaljpass v106 =====
   Fasetterad sprite efter Robins referens: mörk t-shirt med grå
   kant, jeans, sneakers, muskulös man och kvinnlig figur i samma
   stil. Ansikte/hår/händer byggs av anatomiska landmärken som
   projiceras i 36 vinklar (10°), med mjuk vridning. Frisyrer,
   hårfärg, skägg, ögonfärg och hudton; gång/löpning/idle/block/
   sving/sikte/skott/sitt/sov/död och alla vapen i handen. */
(function(){
'use strict';
try{
 if(typeof HS!=='undefined'&&HS.length===5)HS.push('Bob','Flätor','Knut','Sidbena','Buzz');
 if(typeof BD!=='undefined'&&BD.length===4)BD.push('Mustasch','Get','Stubb');
 if(typeof EC!=='undefined'&&EC.length===7)EC.push('#6b4423','#8a8d90');
 if(typeof HC!=='undefined'&&HC.length===9)HC.push('#3a2a1a','#b8b0a4');
}catch(e){}
const SKIN=['#dfae87','#f0c39c','#c98a63','#875638'];
const oldDraw=(typeof drawHero==='function')?drawHero:null;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
function shade(hex,k){try{return shadeC(hex,k)}catch(e){return hex}}
function draw48Raw(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 lk=lk||{};
 if(lk.mon||lk.fo||lk.mo||lk.sw||lk.wg||lk.ins||lk.gx||lk.set||lk.m!=null||lk.hs==='l')
  return oldDraw?oldDraw.apply(this,arguments):undefined;
 const ap=lk.ap||[0,1,0,0,0,0,0,0,0,0];
 const fem=(ap[9]|0)===1, hs=ap[0]|0;
 const skin=SKIN[clamp(ap[3]|0,0,3)]||SKIN[0];
 const skinD=shade(skin,-.22),skinDD=shade(skin,-.42),skinL=shade(skin,.13);
 const hair=(typeof HC!=='undefined'&&HC[ap[1]|0])||'#5a3a22';
 const hairD=shade(hair,-.42),hairL=shade(hair,.34);
 const eye=(typeof EC!=='undefined'&&EC[ap[4]|0])||'#1a1010';
 const shirt='#252d34',shirtD=shade(shirt,-.34),shirtL=shade(shirt,.24);
 const trim='#77837a',trimD='#4d5850';
 const pants='#2b333f',pantsD=shade(pants,-.36),pantsL=shade(pants,.25);
 const shoe='#1d2329',sole='#a7ada2';
 const wep=lk.slWep||null;
 const ranged=wep==='bage'||wep==='armborst'||wep==='pistol'||wep==='hagel'||wep==='gevar';
 const gun=wep==='pistol'||wep==='hagel'||wep==='gevar';
 const bow=wep==='bage'||wep==='armborst';
 const step=Math.PI/18;
 let fq=Math.round((f||0)/step)*step;
 if(ref&&!dead){
  if(ref._f36==null||!(tm-(ref._f36t||0)<1))ref._f36=fq;
  else{const dt=clamp(tm-ref._f36t,0,.1);
   let d=Math.atan2(Math.sin(fq-ref._f36),Math.cos(fq-ref._f36));
   ref._f36+=d*Math.min(1,dt*(sw>0?30:16));
   if(Math.abs(d)<.004)ref._f36=fq;}
  ref._f36t=tm;fq=ref._f36;
 }
 const s=Math.sin(fq),c=Math.cos(fq);
 let mv=false,rate=0;
 if(ref){if(ref._lwk36!==wk){rate=Math.abs(wk-(ref._lwk36||wk));ref._lwk36=wk;ref._mvt36=tm}
  mv=tm-(ref._mvt36||-9)<.14}
 const run=mv&&rate>.16, em=lk.em||'';
 const sit=em==='sitt'&&!dead, sleep=em==='sova'&&!dead;
 const block=!!(lk.slBlk||lk.pb)&&!dead;
 const aiming=!dead&&ranged&&((ref&&typeof P!=='undefined'&&ref===P&&window.SLAim&&window.SLAim.on)||sw>0);
 const att=sw>0&&!dead, p=att?clamp(1-sw/.27,0,1):-1;
 const ph=wk||0, amp=mv?(run?1:.72):0;
 const bob=sit?11:mv?-Math.abs(Math.sin(ph))*(run?2.5:1.45):Math.sin(tm*2.1)*.45;
 const lean=(mv?(run?.15:.065):0)+(att&&!ranged?Math.sin(Math.min(1,p*1.5)*Math.PI)*.09:0);
 g.save();g.translate(x,y);g.scale(1.25,1.25);
 if(lk.st)g.globalAlpha=.3;
 g.fillStyle='rgba(0,0,0,.42)';g.beginPath();g.ellipse(0,2.5,17,5.2,0,0,7);g.fill();
 if(dead){g.globalAlpha=.68;g.rotate(c<0?-1.34:1.34);g.translate(0,-4)}
 if(sleep){g.translate(0,-3);g.rotate(1.45)}
 if(em==='dans')g.rotate(Math.sin(tm*8)*.16);
 if(em==='skratta')g.translate(Math.sin(tm*40)*1.1,0);
 if(em==='buga')g.rotate((c<0?-1:1)*.4);
 g.translate(0,bob);
 const PR=(u,v,yy)=>({x:-u*s+v*c,y:yy+v*.62,d:v*s+u*c,u,v,yy});
 const hipY=sit?-28:-42, shoY=sit?-54:-68, headY=sit?-67:-82;
 const hipW=fem?11.8:10.6, shoW=fem?11.8:13.3, waistW=fem?8:9.3, chestW=fem?12.3:13.1;
 const depthT=5.4, frontView=s>.22, backView=s<-.22;
 const path=pts=>{g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y));g.closePath()};
 const smooth=pts=>{const n=pts.length;g.beginPath();
  let m={x:(pts[n-1].x+pts[0].x)/2,y:(pts[n-1].y+pts[0].y)/2};g.moveTo(m.x,m.y);
  for(let i=0;i<n;i++){const q=pts[i],r=pts[(i+1)%n];
   g.quadraticCurveTo(q.x,q.y,(q.x+r.x)/2,(q.y+r.y)/2)}g.closePath()};
 const fill=(pts,col,edge,w)=>{path(pts);g.fillStyle=col;g.fill();
  if(edge){g.strokeStyle=edge;g.lineWidth=w||1;g.lineJoin='round';g.stroke()}};
 const fillS=(pts,col,edge,w)=>{smooth(pts);g.fillStyle=col;g.fill();
  if(edge){g.strokeStyle=edge;g.lineWidth=w||1;g.lineJoin='round';g.stroke()}};
 const hull=pts=>{const q=pts.slice().sort((a,b)=>a.x-b.x||a.y-b.y);
  if(q.length<3)return q;const cross=(o,a,b)=>(a.x-o.x)*(b.y-o.y)-(a.y-o.y)*(b.x-o.x);
  const lo=[],hi=[];
  for(const pt of q){while(lo.length>=2&&cross(lo[lo.length-2],lo[lo.length-1],pt)<=0)lo.pop();lo.push(pt)}
  for(let i=q.length-1;i>=0;i--){const pt=q[i];
   while(hi.length>=2&&cross(hi[hi.length-2],hi[hi.length-1],pt)<=0)hi.pop();hi.push(pt)}
  lo.pop();hi.pop();return lo.concat(hi)};
 const fillHull=(pts,col,edge,w)=>fillS(hull(pts),col,edge,w);
 const seg=(a,b,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';
  g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()};
 const curve=(pts,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';
  g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y));g.stroke()};
 const ribbon=(pts,widths,col,colD,colL)=>{
  const L=[],R=[];
  for(let i=0;i<pts.length;i++){
   const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];
   let dx=b.x-a.x,dy=b.y-a.y;const len=Math.hypot(dx,dy)||1;dx/=len;dy/=len;
   const w=widths[i]/2;
   L.push({x:pts[i].x-dy*w,y:pts[i].y+dx*w});
   R.push({x:pts[i].x+dy*w,y:pts[i].y-dx*w});
  }
  fillS(L.concat(R.reverse()),col,colD,1.05);
  const sh=L.map((q,i)=>({x:lerp(q.x,pts[i].x,.48),y:lerp(q.y,pts[i].y,.48)}));
  curve(sh,Math.max(1.1,widths[0]*.17),'rgba(0,0,0,.11)');
  const hi=R.slice().reverse().map((q,i)=>({x:lerp(q.x,pts[pts.length-1-i].x,.55),
   y:lerp(q.y,pts[pts.length-1-i].y,.55)}));
  curve(hi,Math.max(.9,widths[0]*.12),colL||'rgba(255,255,255,.13)');
 };
 const legs=[];
 for(const sd of[-1,1]){
  const off=sd>0?0:Math.PI;let v=0,lift=0,knee=0;
  if(mv&&!sit){v=Math.sin(ph+off)*11.5*amp;lift=Math.max(0,Math.sin(ph+off+1.9))*4.6*amp;
   knee=Math.max(0,-Math.sin(ph+off+.7))*7.5*amp}
  if(sit){v=14;knee=2}
  const hip=PR(sd*(fem?6.1:5.5),0,hipY+2);
  const foot=PR(sd*(fem?6.9:6.5),v,sit?-1:-lift);
  const kneeP=PR(sd*(fem?6.5:6.1),v*.42+knee*.72,(hipY+foot.y)/2+2);
  const calf=PR(sd*(fem?6.7:6.3),v*.72+knee*.35,lerp(kneeP.y,foot.y,.55));
  legs.push({sd,hip,knee:kneeP,calf,foot,v,d:hip.d});
 }
 const swingArm=sd=>mv?Math.sin(ph+(sd>0?Math.PI:0))*8.5*amp:Math.sin(tm*2.1+sd)*.65;
 let handR,handL,elbR=.5,elbL=.5;
 handR={u:shoW+3.2,v:swingArm(1)*.55,yy:hipY+4};
 handL={u:-shoW-3.2,v:swingArm(-1)*.55,yy:hipY+4};
 if(wep&&!ranged&&!block){handR={u:shoW+2.4,v:2.4+swingArm(1)*.3,yy:hipY+2};elbR=.34}
 if(bow&&!aiming){handL={u:-shoW-1.2,v:3,yy:hipY+3};elbL=.3}
 if(gun&&!aiming){handR={u:shoW+1.2,v:3,yy:hipY+3};elbR=.4}
 if(aiming){
  if(bow){handL={u:-2,v:17.5,yy:shoY+3};handR={u:2.6,v:8,yy:shoY+3};elbL=.08;elbR=.92}
  else if(wep==='pistol'){handR={u:1.7,v:16.5,yy:shoY+4};handL={u:-1.3,v:15,yy:shoY+5};elbR=.1;elbL=.25}
  else{handR={u:2.7,v:9,yy:shoY+6};handL={u:-1.7,v:17.5,yy:shoY+5};elbR=.82;elbL=.12}
 }
 if(att&&!ranged){
  const wind=p<.32?p/.32:1,chop=p<.32?0:(p-.32)/.68,e=chop*chop*(3-2*chop);
  handR={u:lerp(shoW+3,1.5,e),v:lerp(-9,17.5,e),yy:lerp(shoY-14,shoY+8,e)};
  if(p<.32)handR={u:(shoW+3)*wind,v:-9*wind,yy:lerp(hipY,shoY-14,wind)};
  elbR=lerp(.92,.12,e);handL={u:-shoW-2,v:-4*e,yy:hipY+3};
 }
 if(att&&ranged&&!aiming)handR.v+=3;
 if(block){handR={u:-3.6,v:9.5,yy:headY+7};handL={u:3.6,v:9.5,yy:headY+5};elbR=1;elbL=1}
 if(em==='vinka'||em==='jubla'){handR={u:shoW+3.4,v:2,yy:headY-9+Math.sin(tm*10)*2};elbR=.25}
 if(sit){handR={u:shoW,v:7.5,yy:hipY+5};handL={u:-shoW,v:7.5,yy:hipY+5}}
 const armOf=(sd,hand,elb)=>{
  const sho=PR(sd*shoW,0,shoY+2),hp=PR(hand.u,hand.v,hand.yy);
  const midU=(sd*shoW+hand.u)/2+sd*elb*2.4;
  const midV=hand.v/2-elb*5.2;
  const midY=(shoY+2+hand.yy)/2+elb*2.2;
  const elbP=PR(midU,midV,midY);
  const fore=PR(lerp(midU,hand.u,.55),lerp(midV,hand.v,.55),lerp(midY,hand.yy,.55));
  const upper=PR(lerp(sd*shoW,midU,.45),lerp(0,midV,.45),lerp(shoY+2,midY,.45));
  return{sd,sho,upper,elb:elbP,fore,hand:hp,handUV:hand,shoUV:{u:sd*shoW,v:0,yy:shoY+2},elbUV:{u:midU,v:midV,yy:midY},d:sho.d};
 };
 const armR=armOf(1,handR,elbR),armL=armOf(-1,handL,elbL);
 const drawHand=(A,grip)=>{
  const h=A.hand;
  let dx=h.x-A.fore.x,dy=h.y-A.fore.y;const len=Math.hypot(dx,dy)||1;dx/=len;dy/=len;
  const nx=-dy,ny=dx,sd=A.sd;
  const palmC={x:h.x+dx*1.6,y:h.y+dy*1.6};
  const wrist={x:h.x-dx*2.6,y:h.y-dy*2.6};
  fillS([
   {x:wrist.x+nx*2.5,y:wrist.y+ny*2.5},
   {x:palmC.x+nx*2.9,y:palmC.y+ny*2.9},
   {x:palmC.x+dx*2.3+nx*2.7,y:palmC.y+dy*2.3+ny*2.7},
   {x:palmC.x+dx*3.1,y:palmC.y+dy*3.1},
   {x:palmC.x+dx*2.3-nx*2.7,y:palmC.y+dy*2.3-ny*2.7},
   {x:palmC.x-nx*2.9,y:palmC.y-ny*2.9},
   {x:wrist.x-nx*2.5,y:wrist.y-ny*2.5}],lk.hd?'#6a3a22':skin,skinDD,.85);
  if(grip){
   for(let i=0;i<4;i++){
    const t=-2.4+i*1.6;
    const a={x:palmC.x+dx*2.2+nx*t,y:palmC.y+dy*2.2+ny*t};
    const b={x:a.x+dx*2.5-nx*sd*1.1,y:a.y+dy*2.5-ny*sd*1.1};
    const q={x:b.x-dx*1.5-nx*sd*1.7,y:b.y-dy*1.5-ny*sd*1.7};
    curve([a,b,q],2.05,skin);curve([a,b],.75,skinL);
   }
   const ta={x:palmC.x-nx*sd*3.1,y:palmC.y-ny*sd*3.1};
   curve([ta,{x:ta.x+dx*3.4+nx*sd*1.4,y:ta.y+dy*3.4+ny*sd*1.4}],2.3,skin);
  }else{
   const fl=[3.3,4.1,3.9,3.1];
   for(let i=0;i<4;i++){
    const t=-2.15+i*1.43,spread=(i-1.5)*.045;
    const a={x:palmC.x+dx*2.7+nx*t,y:palmC.y+dy*2.7+ny*t};
    const mid={x:a.x+(dx+nx*spread)*fl[i]*.55,y:a.y+(dy+ny*spread)*fl[i]*.55};
    const tip={x:a.x+(dx+nx*spread*1.5)*fl[i],y:a.y+(dy+ny*spread*1.5)*fl[i]+.7};
    curve([a,mid,tip],1.95,skin);curve([a,mid],.65,skinL);
    g.fillStyle=skinDD;g.beginPath();g.arc(a.x,a.y,.55,0,7);g.fill();
   }
   const ta={x:palmC.x-nx*sd*3.2+dx*.6,y:palmC.y-ny*sd*3.2+dy*.6};
   const tm2={x:ta.x+dx*2.7-nx*sd*2.2,y:ta.y+dy*2.7-ny*sd*2.2};
   const tt={x:tm2.x+dx*2.5-nx*sd*1.1,y:tm2.y+dy*2.5-ny*sd*1.1};
   curve([ta,tm2,tt],2.35,skin);curve([ta,tm2],.7,skinL);
  }
  curve([{x:wrist.x,y:wrist.y},{x:palmC.x,y:palmC.y}],.8,'rgba(110,55,32,.35)');
 };
 const hairBack=front=>{
  if(hs!==1&&hs!==6&&hs!==5)return;
  const len=hs===1?40:hs===6?34:20;
  const wdt=(hs===5?9.6:7.9)*(.6+.4*Math.abs(s));
  const sway=mv?Math.sin(ph)*1.7:Math.sin(tm*2)*.5;
  const cx=PR(0,front?-depthT-1.2:depthT+1.2,0).x;
  const pts=[];
  for(let i=0;i<=6;i++){const t=i/6;
   pts.push({x:cx-wdt*(1-.55*t)+Math.sin(t*5)*.9+sway*t,y:headY-5+len*t})}
  pts.push({x:cx-wdt*.25+sway,y:headY+len-4},{x:cx+sway,y:headY+len+1},
           {x:cx+wdt*.3+sway,y:headY+len-4});
  for(let i=6;i>=0;i--){const t=i/6;
   pts.push({x:cx+wdt*(1-.55*t)-Math.sin(t*5)*.9+sway*t,y:headY-5+len*t})}
  fillS(pts,hair,hairD,1);
  for(const k of[-.55,-.18,.22,.58])
   fillS([{x:cx+k*wdt-1.7,y:headY-6},{x:cx+k*wdt+1.7,y:headY-6},
          {x:cx+k*wdt*.62+sway+1.2,y:headY+len-5},
          {x:cx+k*wdt*.62+sway-1.2,y:headY+len-5}],
         k<0?shade(hair,.16):shade(hair,-.14),null);
 };
 if(frontView)hairBack(true);
 const parts=[];
 for(const L of legs)parts.push({d:L.d-2.2,fn:()=>{
  ribbon([L.hip,L.knee,L.calf,L.foot],
   [fem?13.4:14.2,10.4,9.2,7.2],pants,pantsD,'rgba(190,205,225,.20)');
  curve([{x:L.hip.x-2,y:L.hip.y+3},{x:L.knee.x-2.2,y:L.knee.y-2}],1.5,'rgba(185,200,220,.22)');
  curve([{x:L.knee.x-3.4,y:L.knee.y+1},{x:L.knee.x+3.2,y:L.knee.y+2}],1,pantsD);
  curve([{x:L.calf.x+3,y:L.calf.y-4},{x:L.foot.x+2.6,y:L.foot.y-3}],1,pantsL);
  seg({x:L.foot.x-3.6,y:L.foot.y-2.4},{x:L.foot.x+3.6,y:L.foot.y-2.4},2.2,trimD);
  const toe={x:L.foot.x+c*7.2,y:L.foot.y+1.15+s*1.7};
  const heel={x:L.foot.x-c*4,y:L.foot.y+1-s*.9};
  const up1={x:lerp(heel.x,toe.x,.22),y:Math.min(heel.y,toe.y)-5.6};
  const up2={x:lerp(heel.x,toe.x,.62),y:Math.min(heel.y,toe.y)-3.6};
  let sdx=toe.x-heel.x,sdy=toe.y-heel.y;const sdl=Math.hypot(sdx,sdy)||1;sdx/=sdl;sdy/=sdl;
  const snx=-sdy,sny=sdx,shw=2.9+1.25*Math.abs(s);
  fillS([{x:heel.x+snx*shw,y:heel.y-1+sny*shw},up1,up2,
         {x:toe.x+snx*shw*.82,y:toe.y-1.2+sny*shw*.82},
         {x:toe.x-snx*shw*.82,y:toe.y+1.6-sny*shw*.82},
         {x:heel.x-snx*shw,y:heel.y+1.8-sny*shw}],shoe,'#0d1114',1);
  seg({x:heel.x,y:heel.y+2.2},{x:toe.x,y:toe.y+2.2},2.7,sole);
  seg({x:heel.x,y:heel.y+3.4},{x:toe.x,y:toe.y+3.4},.9,'#6d7468');
  for(let q=0;q<3;q++){const t=.34+q*.17;
   const lx=lerp(up1.x,up2.x,t),ly=lerp(up1.y,up2.y,t)+.7;
   seg({x:lx-1.8,y:ly-1.1},{x:lx+1.8,y:ly+.8},.95,'#cfd4ca')}
 }});
 const drawArm=A=>()=>{
  ribbon([A.sho,A.upper,A.elb],[fem?9:10.6,fem?9.4:11,7.6],skin,'rgba(105,52,34,.38)','rgba(255,235,215,.28)');
  ribbon([A.elb,A.fore,A.hand],[7.8,fem?7.4:8.1,5.6],skin,'rgba(105,52,34,.38)','rgba(255,235,215,.25)');
  curve([{x:A.upper.x-A.sd*2.6,y:A.upper.y-1},{x:A.elb.x-A.sd*2.2,y:A.elb.y-1}],1.35,'rgba(115,55,32,.32)');
  curve([{x:A.fore.x+1.8,y:A.fore.y},{x:A.hand.x+1.2,y:A.hand.y-1}],1,'rgba(115,55,32,.28)');
  const slU=lerp(A.shoUV.u,A.elbUV.u,.34),slV=lerp(A.shoUV.v,A.elbUV.v,.34),
        slY=lerp(A.shoUV.yy,A.elbUV.yy,.34),sd=A.sd;
  const sleeve=[
   PR(A.shoUV.u-sd*4.6,3.2,A.shoUV.yy-2.2),PR(A.shoUV.u+sd*2.1,.4,A.shoUV.yy+1.6),
   PR(slU+sd*3.1,slV,slY),PR(slU+sd*1.2,slV+3.4,slY+1.2),
   PR(slU-sd*3.8,slV+2.6,slY+.8),PR(A.shoUV.u-sd*4.2,-2.6,A.shoUV.yy+5)];
  fillHull(sleeve,shirt,shirtD,1);
  curve([PR(slU+sd*3.1,slV,slY),PR(slU+sd*1.2,slV+3.4,slY+1.2),
         PR(slU-sd*3.8,slV+2.6,slY+.8)],2.15,trimD);
  curve([PR(slU+sd*3,slV,slY-1.1),PR(slU+sd*1.1,slV+3.2,slY),
         PR(slU-sd*3.6,slV+2.5,slY-.3)],.85,trim);
  if(A.sd<0){const wb={x:lerp(A.fore.x,A.hand.x,.72),y:lerp(A.fore.y,A.hand.y,.72)};
   seg(wb,{x:lerp(A.fore.x,A.hand.x,.92),y:lerp(A.fore.y,A.hand.y,.92)},6.8,'#14171a')}
  drawHand(A,!!wep&&((bow&&A.sd<0)||(!bow&&A.sd>0)||(aiming)));
 };
 parts.push({d:armL.d-1.2,fn:drawArm(armL)});
 parts.push({d:armR.d-1.2,fn:drawArm(armR)});
 const torso=()=>{
  const leanV=s*lean*6;
  const P=(u,v,yy)=>PR(u,v+leanV*(yy<shoY+14?1:.45),yy);
  const pelvis=[
   P(-waistW-.4,depthT*.3,hipY+2),P(-hipW,0,hipY+5),P(-hipW+.6,-depthT*.4,hipY+10),
   P(-5.4,depthT*.45,hipY+13),P(0,depthT*.62,hipY+10.5),P(5.4,depthT*.45,hipY+13),
   P(hipW-.6,-depthT*.4,hipY+10),P(hipW,0,hipY+5),P(waistW+.4,depthT*.3,hipY+2)];
  fillHull(pelvis,pants,pantsD,1.15);
  const outline=[
   P(-4.9,depthT*.55,shoY-1.5),P(-shoW+1.2,depthT*.25,shoY+1.5),
   P(-shoW-.6,0,shoY+7),P(-chestW,depthT*.55,shoY+14),
   P(-waistW-1.1,depthT*.45,hipY-3),P(-waistW-.7,depthT*.5,hipY+3.4),
   P(0,depthT*.78,hipY+4.6),
   P(waistW+.7,depthT*.5,hipY+3.4),P(waistW+1.1,depthT*.45,hipY-3),
   P(chestW,depthT*.55,shoY+14),P(shoW+.6,0,shoY+7),
   P(shoW-1.2,depthT*.25,shoY+1.5),P(4.9,depthT*.55,shoY-1.5),
   P(0,depthT*.9,shoY+(fem?1.7:.9))];
  const grad=g.createLinearGradient(-chestW,0,chestW,0);
  grad.addColorStop(0,shirtD);grad.addColorStop(.4,shirtL);
  grad.addColorStop(.74,shirt);grad.addColorStop(1,shirtD);
  smooth(Math.abs(c)>.45?hull(outline):outline);g.fillStyle=grad;g.fill();
  g.strokeStyle=shade(shirt,-.52);g.lineWidth=1.15;g.lineJoin='round';g.stroke();
  g.save();smooth(Math.abs(c)>.45?hull(outline):outline);g.clip();
  for(const q of[[-.72,.2],[-.38,-.12],[.05,.28],[.48,-.18],[.8,.14]]){
   const a=P(q[0]*chestW,depthT*.85,shoY+15),b=P((q[0]+q[1])*waistW,depthT*.8,hipY+3);
   curve([a,{x:(a.x+b.x)/2+1.4,y:(a.y+b.y)/2},b],1.05,'rgba(0,0,0,.13)');
   curve([{x:a.x+1.6,y:a.y},{x:b.x+1.6,y:b.y}],.8,'rgba(210,225,220,.13)');
  }
  if(fem&&frontView)for(const sd of[-1,1]){
   const a=P(sd*5.8,depthT*.95,shoY+15.5);
   g.beginPath();g.ellipse(a.x,a.y,4.9,3.6,sd*.28,Math.PI*.12,Math.PI*.96);
   g.strokeStyle='rgba(0,0,0,.13)';g.lineWidth=1.1;g.stroke();
   g.beginPath();g.ellipse(a.x-1,a.y-1.4,3.6,2.4,sd*.28,Math.PI*1.05,Math.PI*1.75);
   g.strokeStyle='rgba(220,235,230,.16)';g.lineWidth=1.1;g.stroke();
  }
  if(backView){
   for(const sd of[-1,1]){
    const a=P(sd*6.4,-depthT*.8,shoY+8),b=P(sd*4.6,-depthT*.85,shoY+18);
    curve([a,b],1.3,'rgba(0,0,0,.22)');
   }
   curve([P(0,-depthT*.9,shoY+7),P(0,-depthT*.8,hipY)],1.1,'rgba(0,0,0,.18)');
  }
  g.restore();
  if(!backView){
   const nl=P(-4.9,depthT*.55,shoY-1.5),nr=P(4.9,depthT*.55,shoY-1.5);
   const dip=P(0,depthT*.9,shoY+(fem?1.7:.9));
   fillS([nl,dip,nr,P(0,depthT*.55,shoY+.4)],skin,skinD,.85);
   curve([nl,dip,nr],1.9,trim);curve([nl,dip,nr],.75,trimD);
   for(const sd of[-1,1]){
    const a=P(sd*1.8,depthT*.95,shoY+4.6),b=P(sd*8,depthT*.75,shoY+5.8);
    curve([a,{x:(a.x+b.x)/2,y:a.y+1.7},b],1.05,'rgba(110,55,32,.30)');
   }
  }else{
   const nl=P(-4.9,-depthT*.4,shoY-1.2),nr=P(4.9,-depthT*.4,shoY-1.2);
   curve([nl,P(0,-depthT*.65,shoY+1.6),nr],2.3,trim);
  }
  curve([P(-waistW-.7,depthT*.55,hipY+3.4),P(0,depthT*.82,hipY+4.6),
         P(waistW+.7,depthT*.55,hipY+3.4)],2.5,trimD);
  const beL=P(-waistW-.8,depthT*.5,hipY+4.8),beR=P(waistW+.8,depthT*.5,hipY+4.8);
  seg(beL,beR,3.7,'#38291c');seg(beL,beR,1.15,'#5d4430');
  if(frontView){
   const bk=P(0,depthT*.92,hipY+4.8);
   g.fillStyle='#c9a24d';g.fillRect(bk.x-2.7,bk.y-2.05,5.4,4.1);
   g.strokeStyle='#7a5c1e';g.lineWidth=.9;g.strokeRect(bk.x-2.7,bk.y-2.05,5.4,4.1);
   g.fillStyle='#38291c';g.fillRect(bk.x-1.25,bk.y-1.05,2.5,2.1);
   for(const sd of[-1,1]){
    const pk=P(sd*hipW*.68,depthT*.85,hipY+8);
    curve([{x:pk.x-3.6*sd,y:pk.y-2.8},{x:pk.x,y:pk.y+2.2},{x:pk.x+2.8*sd,y:pk.y+3.6}],1.15,pantsD);
    const loop=P(sd*waistW*.62,depthT*.8,hipY+4.8);
    seg({x:loop.x,y:loop.y-2.4},{x:loop.x,y:loop.y+2.4},1.5,pantsD);
   }
   const fly=P(0,depthT*.95,hipY+9.5);
   curve([{x:fly.x,y:fly.y-4.2},{x:fly.x,y:fly.y+3.2}],1.1,pantsD);
  }
 };
 parts.push({d:0,fn:torso});
 const head=()=>{
  const leanV=s*lean*7;
  const H=(u,v,dy)=>PR(u,v+leanV,headY+dy-v*.62);
  const hc=H(0,0,0);
  fillHull([H(-5.2,-3.4,12.5),H(-4.1,3.2,6.8),H(4.1,3.2,6.8),H(5.2,-3.4,12.5),
         H(0,-4.2,14.2),H(0,4.2,13.6)],skinD,skinDD,.9);
  fillHull([H(-3.7,3.4,7),H(1.2,4.1,7.2),H(3.9,-1,12.4),H(-.8,3.8,13)],skin,null);
  curve([H(-3.8,2.6,8.6),H(0,3.6,10.4),H(3.8,2.6,8.6)],1.1,'rgba(110,55,32,.30)');
  const jaw=fem?.78:.88;
  const skullPts=[
   [0,-5.8,-11.4],[4.8,-6.4,-10.6],[7.8,-4.8,-8],[8.8,-1.2,-3.8],
   [8.5,2.8,.6],[7.6,5.4,3.8],[6.4*jaw+.7,6.1,7.2],[3.7*jaw+.5,6.7,9.8],
   [0,6.9,10.7],[-3.7*jaw-.5,6.7,9.8],[-6.4*jaw-.7,6.1,7.2],
   [-7.6,5.4,3.8],[-8.5,2.8,.6],[-8.8,-1.2,-3.8],[-7.8,-4.8,-8],[-4.8,-6.4,-10.6],[0,-8.6,-2],[0,-8,4],[0,-6.8,8.5]
  ].map(q=>H(q[0],q[1],q[2]));
  const fg=g.createLinearGradient(hc.x-10,0,hc.x+10,0);
  fg.addColorStop(0,skinD);fg.addColorStop(.36,skinL);
  fg.addColorStop(.74,skin);fg.addColorStop(1,skinD);
  smooth(hull(skullPts));g.fillStyle=backView?hair:fg;g.fill();
  g.strokeStyle=skinDD;g.lineWidth=1.1;g.lineJoin='round';g.stroke();
  if(!backView){
   const plane=[H(-5.8,5.4,-5.2),H(5.8,5.4,-5.2),H(6.6,5.8,2.6),
                H(4.9*jaw+.6,6.2,8.2),H(0,6.7,10.6),H(-4.9*jaw-.6,6.2,8.2),H(-6.6,5.8,2.6)];
   g.save();smooth(hull(skullPts));g.clip();
   fillS(plane,'rgba(255,238,220,.20)');
   fillS([H(2.8,6,-5),H(7.8,3.4,-1),H(6.4,5.8,7.8),H(2.4,6.5,10.4)],
         'rgba(120,58,34,.16)');
   fillS([H(-7.8,3.4,-1),H(-3,6,-5),H(-2.6,6.5,10.4),H(-6.4,5.8,7.8)],
         'rgba(255,244,228,.13)');
   for(const sd of[-1,1]){
    curve([H(sd*7.4,3.6,-3.4),H(sd*6.7,5.4,1.2),H(sd*5.2*jaw,6,7.6)],
          .85,'rgba(115,55,32,.17)');
    curve([H(sd*6.9,4.8,2.2),H(sd*5.4,6.1,4.1)],1,'rgba(115,55,32,.24)');
   }
   g.restore();
  }
  if(Math.abs(c)>.35&&!backView){ /* explicit profil: panna-näsa-läppar-haka */
   const dir=c>=0?1:-1,alpha=clamp((Math.abs(c)-.35)/.3,0,1);
   g.save();g.globalAlpha*=alpha;
   const prof=[[6,-5.2],[6.8,-2.5],[6.1,-1],[9.7,2.2],[6.8,4.4],[7.15,6.1],
               [6.55,10.5],[2,11.2],[-5,8.4],[-8.2,2],[-6.4,-8.8],[0,-11.6]]
    .map(q=>({x:hc.x+dir*q[0],y:hc.y+q[1]}));
   fillS(prof,skin,skinDD,1.05);
   fillS([{x:hc.x+dir*1,y:hc.y-5},{x:hc.x+dir*6,y:hc.y-5.2},
          {x:hc.x+dir*6.4,y:hc.y+3.8},{x:hc.x+dir*2,y:hc.y+10.6},
          {x:hc.x-dir*3,y:hc.y+7}],'rgba(255,238,220,.18)');
   curve([{x:hc.x+dir*6.8,y:hc.y-2.5},{x:hc.x+dir*6.1,y:hc.y-1},
          {x:hc.x+dir*9.7,y:hc.y+2.2},{x:hc.x+dir*6.8,y:hc.y+4.4},
          {x:hc.x+dir*7.15,y:hc.y+6.1},{x:hc.x+dir*6.55,y:hc.y+10.5}],
         1.15,skinDD);
   g.restore();
  }
  for(const sd of[-1,1]){
   const e=H(sd*8.05,.2,.6);
   if(e.d<-2.6||(Math.abs(c)>.45&&sd*c<0))continue;
   const dir=sd*c>=0?1:-1;
   fillS([
    {x:e.x-dir*.6,y:e.y-2.7},{x:e.x+dir*1.55,y:e.y-2.15},
    {x:e.x+dir*1.9,y:e.y+.2},{x:e.x+dir*1.25,y:e.y+2.55},
    {x:e.x-dir*.45,y:e.y+2.9},{x:e.x-dir*.95,y:e.y+.4}],skin,skinDD,.9);
   curve([{x:e.x+dir*.9,y:e.y-2},{x:e.x+dir*1.55,y:e.y},{x:e.x+dir*.8,y:e.y+2}],
         .95,skinDD);
   g.fillStyle='rgba(90,45,28,.55)';
   g.beginPath();g.ellipse(e.x+dir*.45,e.y+.25,.72,1.15,0,0,7);g.fill();
  }
  if(!backView){
   for(const sd of[-1,1]){
    const e=H(sd*3.45,5.7,-1.1);
    if(e.d<1.2)continue;
    const vis=clamp(e.d/5.7,0,1),ew=.5+vis*1.22,eh=.62+vis*.34;
    const look=c*1.05;
    fillS([{x:e.x-ew,y:e.y},{x:e.x-ew*.35,y:e.y-eh},{x:e.x+ew*.45,y:e.y-eh*.92},
           {x:e.x+ew,y:e.y},{x:e.x+ew*.35,y:e.y+eh*.72},{x:e.x-ew*.45,y:e.y+eh*.72}],
          '#f7f1e6','rgba(64,38,28,.65)',.75);
    g.save();g.beginPath();g.ellipse(e.x,e.y,ew,eh,0,0,7);g.clip();
    g.fillStyle=eye;g.beginPath();g.arc(e.x+look,e.y,.64,0,7);g.fill();
    g.fillStyle='#100c0a';g.beginPath();g.arc(e.x+look,e.y,.44,0,7);g.fill();
    g.fillStyle='rgba(255,255,255,.95)';
    g.beginPath();g.arc(e.x+look-.3,e.y-.34,.27,0,7);g.fill();
    g.restore();
    curve([{x:e.x-ew*1.02,y:e.y-eh*.72},{x:e.x,y:e.y-eh*1.28},{x:e.x+ew*1.02,y:e.y-eh*.72}],
          fem?1.05:1.25,'rgba(45,26,20,.78)');
    curve([{x:e.x-ew*.9,y:e.y-eh*1.65},{x:e.x+ew*.15,y:e.y-eh*2.05},{x:e.x+ew*.95,y:e.y-eh*1.8}],
          .7,'rgba(115,55,32,.30)');
    const browY=e.y-3.15;
    fillS([{x:e.x-ew*1.18,y:browY+.55},{x:e.x-ew*.25,y:browY-.55},
           {x:e.x+ew*1.08,y:browY-.15},{x:e.x+ew*1.18,y:browY+.5},
           {x:e.x+ew*.2,y:browY+.72},{x:e.x-ew*.7,y:browY+.95}],hairD,null);
   }
   const nb=H(0,6.7,-2.6),nt=H(0,9.4,2.3),nu=H(0,7.2,4.5);
   if(nt.d>2.2){
    fillS([{x:nb.x-c*1.5,y:nb.y},{x:nt.x+c*1.15,y:nt.y-.7},
           {x:nu.x+c*1.9,y:nu.y},{x:nu.x-c*1.9,y:nu.y+.25},
           {x:nb.x-c*1.1,y:nb.y+2.2}],shade(skin,-.08),null);
    curve([{x:nb.x-c*.8,y:nb.y},{x:nt.x+c*.9,y:nt.y-.5},{x:nu.x+c*1.65,y:nu.y}],
          .95,'rgba(105,52,34,.55)');
    curve([{x:nu.x+c*1.65,y:nu.y},{x:nu.x,y:nu.y+.85},{x:nu.x-c*1.75,y:nu.y+.2}],
          1.05,skinDD);
    curve([{x:nb.x-c*1.25,y:nb.y+.4},{x:nu.x-c*1.65,y:nu.y+.1}],.85,'rgba(115,55,32,.30)');
    for(const sd of[-1,1]){
     const no=H(sd*1.05,7.6,4.25);
     if(no.d>2.4){g.fillStyle='rgba(82,40,27,.72)';
      g.beginPath();g.ellipse(no.x,no.y,.58,.4,sd*.25,0,7);g.fill()}
    }
    g.fillStyle='rgba(255,242,226,.55)';
    g.beginPath();g.ellipse(nt.x+c*.35,nt.y-.85,.75,.5,0,0,7);g.fill();
   }
   const mo=H(0,6.45,6.55),mw=.95+1.65*Math.abs(s);
   if(mo.d>2.7){
    fillS([{x:mo.x-mw,y:mo.y},{x:mo.x-mw*.38,y:mo.y-1.05},{x:mo.x,y:mo.y-.55},
           {x:mo.x+mw*.38,y:mo.y-1.05},{x:mo.x+mw,y:mo.y},
           {x:mo.x+mw*.45,y:mo.y+1.25},{x:mo.x,y:mo.y+1.55},
           {x:mo.x-mw*.45,y:mo.y+1.25}],fem?'#a95760':'#8f5240','rgba(82,38,30,.55)',.7);
    curve([{x:mo.x-mw,y:mo.y},{x:mo.x,y:mo.y+.42},{x:mo.x+mw,y:mo.y}],
          1,'rgba(72,31,26,.78)');
    curve([{x:mo.x-mw*.55,y:mo.y+2.25},{x:mo.x,y:mo.y+2.65},{x:mo.x+mw*.55,y:mo.y+2.25}],
          .8,'rgba(115,55,32,.28)');
   }
  }
  const bd=fem?0:(ap[2]|0);
  if(bd&&!backView){
   const chin=H(0,6.6,11),mo=H(0,6.5,6.55);
   if(bd===4){
    for(const sd of[-1,1])
     fillS([{x:mo.x,y:mo.y-1.65},{x:mo.x+sd*3.7,y:mo.y-1.25},
            {x:mo.x+sd*4.25,y:mo.y+.15},{x:mo.x+sd*1.5,y:mo.y-.45}],hair,hairD,.7);
   }else if(bd===6){
    g.save();smooth(hull(skullPts));g.clip();g.globalAlpha*=.34;
    fillS([H(-7.4,4.4,3.4),H(7.4,4.4,3.4),H(5.6,6.2,9.6),H(0,6.8,11.4),H(-5.6,6.2,9.6)],hair);
    g.restore();
   }else{
    const bl=bd===2?8.6:bd===3?6.4:bd===5?4.4:1.9;
    const topY=bd===1?5:4.2;
    const beardPts=[
     H(-7.9,3.4,topY),H(-7.2,5.4,7.2),H(-5.4*jaw-.4,6.1,10),
     {x:chin.x-3.4,y:chin.y+bl*.62},{x:chin.x,y:chin.y+bl},
     {x:chin.x+3.4,y:chin.y+bl*.62},H(5.4*jaw+.4,6.1,10),
     H(7.2,5.4,7.2),H(7.9,3.4,topY),
     H(4.7,6.35,7.5),{x:mo.x+3.15,y:mo.y+1.55},
     {x:mo.x,y:mo.y+2.15},{x:mo.x-3.15,y:mo.y+1.55},H(-4.7,6.35,7.5)];
    fillS(beardPts,hair,hairD,1);
    for(let i=-4;i<=4;i++){
     const a=H(i*1.35,6.55,8.6),b={x:chin.x+i*1.05,y:chin.y+bl*.88-Math.abs(i)*.55};
     curve([a,{x:(a.x+b.x)/2+(i%2?.7:-.7),y:(a.y+b.y)/2},b],.85,i%2?hairD:hairL);
    }
    if(bd===3){
     g.fillStyle='#c9a24d';g.fillRect(chin.x-2.7,chin.y+bl*.48,5.4,2.5);
     g.strokeStyle=hairD;g.lineWidth=.8;g.strokeRect(chin.x-2.7,chin.y+bl*.48,5.4,2.5);
    }
    curve([{x:mo.x-2.55,y:mo.y},{x:mo.x,y:mo.y+.45},{x:mo.x+2.55,y:mo.y}],
          1.35,'#7e4636');
   }
  }
  const hairClumps=spiky=>{
   if(Math.abs(s)<=.35)return;
   const cl=spiky?
    [[-8.2,-1.8,-6.4,-10.4],[-5.4,-3.8,-2.4,-13.6],[-1.4,-4.8,1.8,-14.6],
     [2.8,-4.8,6.8,-12.4],[6.2,-3.2,9.2,-8.2],[-7.4,-3.2,-2,-6.4],
     [-2.2,-5,4.2,-7.2],[4,-5,8.4,-4.2]]:
    [[-8,-2,-5.6,-9.6],[-4.8,-4.2,-1.4,-12.2],[-.6,-5,3.4,-12.4],
     [3.6,-4.6,7.4,-9.8],[-6.8,-3.4,-1.8,-6.2],[.4,-5.2,6.8,-6]];
   cl.forEach((q,i)=>{
    const rx=hc.x+q[0],ry=hc.y+q[1],tx=hc.x+q[2],ty=hc.y+(s<0?(-q[3]-7)*.72:q[3]);
    const mx=(rx+tx)/2,my=(ry+ty)/2;
    fillS([{x:rx-2.15,y:ry+1.15},{x:mx-2.5,y:my},{x:tx,y:ty},
           {x:mx+2.15,y:my+1.1},{x:rx+2.3,y:ry+1.5}],
          i%3===1?shade(hair,.2):i%3===2?shade(hair,-.16):hair,null);
   });
  };
  const profileHair=(spiky,backLen)=>{
   const dir=c>=0?1:-1;
   const base=spiky?
    [[-8.6,4.6],[-9.4,-2],[-7.6,-5],[-9,-9.6],[-5.8,-8.2],[-6.4,-13.2],
     [-3.2,-10],[-2.2,-14.8],[.6,-11],[2.6,-15],[4.2,-10.8],[7.2,-12.8],
     [7.4,-8.6],[9.6,-9.8],[8.2,-5.4],[6.8,-3.2],[3.8,-4.6],[.8,-3.2],
     [-2.6,-4.2],[-5.6,-1.6]]:
    [[-8.6,backLen],[-9.2,-2],[-7.8,-7.6],[-4.6,-11.2],[0,-12.4],
     [4.8,-11.4],[7.8,-8.2],[8.6,-4.6],[6.4,-3.4],[3.4,-4.8],[0,-3.6],
     [-3.8,-4.4],[-6.6,-1.4]];
   const pts=base.map(q=>({x:hc.x+dir*q[0],y:hc.y+q[1]}));
   fillS(pts,hair,hairD,1.1);
   for(const q of[[-6.6,-3.8,-4.2,-10.6],[-3,-5.8,-.8,-12.6],
                   [.8,-6.2,3.2,-12.4],[4,-5.6,6.6,-9.8]]){
    fillS([{x:hc.x+dir*q[0],y:hc.y+q[1]},{x:hc.x+dir*q[2],y:hc.y+q[3]},
           {x:hc.x+dir*(q[2]+1.8),y:hc.y+q[3]+2.7},
           {x:hc.x+dir*(q[0]+1.9),y:hc.y+q[1]+2.3}],shade(hair,.18),null);
   }
   if(!fem&&hs!==4&&hs!==9)
    fillS([{x:hc.x-dir*1.7,y:hc.y-.6},{x:hc.x+dir*.7,y:hc.y-.6},
           {x:hc.x+dir*.45,y:hc.y+4.6},{x:hc.x-dir*1.45,y:hc.y+4.6}],hair,hairD,.75);
  };
  const hairShell=(top,side,fringe)=>{
   if(Math.abs(c)>.45){profileHair(false,Math.max(4.6,side+2));return}
   const pts=[
    H(-8.9,-1.2,side),H(-9.2,-3.4,-3.5),H(-7.9,-6,-8.2),H(-4.4,-7.2,-11.2),
    H(0,-7.4,-12),H(4.7,-7,-11.1),H(7.9,-5.8,-8.1),H(9.2,-3.2,-3.4),
    H(8.9,.4,side),H(7.4,3.4,top+1.2),H(4.6,5.2,top+fringe),
    H(1.4,6,top-1.2),H(-2.2,6,top+fringe*.55),H(-5.4,5.2,top-.4),
    H(-7.6,3.2,top+1.5)];
   g.save();g.beginPath();g.rect(hc.x-17,hc.y-19,34,16.6);g.clip();
   fillHull(pts,hair,hairD,1.05);
   for(const q of[[-6.8,-4.6,-3.4,-10.6],[-3.2,-6.2,.8,-11.6],
                   [.8,-6.4,4.8,-10.2],[4.6,-5.4,7.6,-6.4]]){
    fillS([H(q[0],3.4,q[1]),H(q[2],3.8,q[3]),H(q[2]+1.7,2.2,q[3]+2.6),
           H(q[0]+1.8,2.6,q[1]+2.2)],shade(hair,.18),null);
    curve([H(q[0]+.6,3.8,q[1]+1),H(q[2]+.8,3.4,q[3]+2)],.9,hairD);
   }
   g.restore();hairClumps(false);
   if(hs===5)for(const sd of[-1,1]){ /* bob-sidor */
    const a=H(sd*8.3,1.4,-2),b=H(sd*8.6,.4,7.6);
    if(a.d>-2.6)fillS([{x:a.x-2.5,y:a.y},{x:a.x+2.5,y:a.y},
                       {x:b.x+2.1,y:b.y},{x:b.x-2.1,y:b.y}],hair,hairD,.85);
   }
   if(!fem&&hs!==4&&hs!==9)for(const sd of[-1,1]){
    const sb=H(sd*8.15,2.2,2.8);
    if(sb.d>-2.4)fillS([{x:sb.x-1.35,y:sb.y-2.8},{x:sb.x+1.35,y:sb.y-2.8},
                        {x:sb.x+1.05,y:sb.y+2.9},{x:sb.x-1.05,y:sb.y+2.9}],hair,hairD,.7);
   }
  };
  if(hs===0&&Math.abs(c)>.45){profileHair(true,4.6)}
  else if(hs===0){
   const pts=[
    H(-8.9,-.6,3.6),H(-9.6,-3.2,-1.6),H(-8.4,-5,-4.2),H(-9.4,-6.8,-8),
    H(-6.4,-7,-6.8),H(-7,-7.8,-11.4),H(-3.8,-7.6,-9.2),H(-3,-8,-13.8),
    H(.2,-7.8,-10.2),H(2.3,-8,-14.4),H(4,-7.6,-10.3),H(7,-7.2,-12.6),
    H(7.6,-6.4,-8.8),H(9.7,-5.2,-10),H(9.3,-3,-5),H(9.6,-.8,-1.2),
    H(8.9,.2,3.8),H(7.3,3.6,-1.8),H(4.5,5.8,-3.8),H(1.3,6.3,-2.4),
    H(-2.4,6.2,-4.2),H(-5.7,5.2,-2.8),H(-7.8,3,-1)];
   g.save();g.beginPath();g.rect(hc.x-17,hc.y-20,34,17.4);g.clip();
   fillHull(pts,hair,hairD,1.1);
   for(const q of[[-7.2,-3.8,-5,-10.4],[-3.8,-5.6,-1.6,-12.8],
                   [.2,-6,2.2,-13.4],[4,-5.8,6.4,-11.6],[6.8,-3.8,8.7,-8.8]]){
    fillS([H(q[0],3.6,q[1]),H(q[2],3.4,q[3]),H(q[2]+1.9,1.8,q[3]+2.8),
           H(q[0]+2,2.4,q[1]+2.4)],shade(hair,.18),null);
    curve([H(q[0]+.8,4,q[1]+1.1),H(q[2]+1,3.2,q[3]+2.4)],.95,hairD);
   }
   g.restore();hairClumps(true);
   if(!fem)for(const sd of[-1,1]){
    const sb=H(sd*8.2,2.4,3);
    if(sb.d>-2.4)fillS([{x:sb.x-1.3,y:sb.y-2.7},{x:sb.x+1.3,y:sb.y-2.7},
                        {x:sb.x+1,y:sb.y+3},{x:sb.x-1,y:sb.y+3}],hair,hairD,.7);
   }
  }
  else if(hs===8){hairShell(-3.4,3.4,1.6);
   curve([H(-5.6,4.8,-9.2),H(-3.4,6.1,-5.2),H(-5.2,6.2,-1.2)],1.55,hairD)}
  else if(hs===9){g.globalAlpha*=.82;hairShell(-5.8,-.8,.4);g.globalAlpha/=.82}
  else if(hs===3){
   const mw=3+3.6*Math.abs(c);
   fillS([{x:hc.x-mw,y:hc.y-3.8},{x:hc.x-mw*.8,y:hc.y-16.5},
          {x:hc.x-mw*.3,y:hc.y-10.2},{x:hc.x,y:hc.y-18.2},
          {x:hc.x+mw*.34,y:hc.y-10.2},{x:hc.x+mw*.84,y:hc.y-15.8},
          {x:hc.x+mw,y:hc.y-3.8},{x:hc.x,y:hc.y-7}],hair,hairD,1.05);
   curve([{x:hc.x-mw*.42,y:hc.y-5.2},{x:hc.x,y:hc.y-15.6}],1.5,hairL);
  }
  else if(hs===4){
   curve([H(-4.6,3.4,-9.8),H(-1.4,5.2,-11.8),H(2.6,4.4,-10.6)],
         1.9,'rgba(255,255,255,.5)');
  }
  else if(hs===2){hairShell(-3.9,3,1);
   const sway=mv?Math.sin(ph)*2.5:Math.sin(tm*2)*1;
   const root=H(0,-7.2,-5.4);
   curve([root,{x:root.x-c*4.4+sway,y:root.y+15},
          {x:root.x-c*2.8+sway*1.45,y:root.y+31}],6.8,hair);
   curve([{x:root.x-1.2,y:root.y},{x:root.x-c*4.4+sway-1.2,y:root.y+15},
          {x:root.x-c*2.8+sway*1.45-1.2,y:root.y+30}],1.9,hairL);
   g.fillStyle='#c9a24d';g.beginPath();g.arc(root.x,root.y,2.6,0,7);g.fill();
  }
  else if(hs===7){hairShell(-4.1,2.8,.8);
   const bun=H(0,-6,-9.6);
   fillS([{x:bun.x-5,y:bun.y},{x:bun.x-3.4,y:bun.y-4.4},{x:bun.x+2.8,y:bun.y-4.8},
          {x:bun.x+5,y:bun.y-.6},{x:bun.x+3.2,y:bun.y+4.2},{x:bun.x-3,y:bun.y+4.4}],
         hair,hairD,1);
   curve([{x:bun.x-3.4,y:bun.y-2.4},{x:bun.x,y:bun.y-4.2},{x:bun.x+3.4,y:bun.y-2.2}],1.5,hairL);
  }
  else if(hs===1||hs===5||hs===6){
   hairShell(hs===5?-2.9:-3.9,hs===5?8.4:4.6,1.1);
   if(hs===6)for(const sd of[-1,1]){
    const root=H(sd*7.5,3.6,2.8);
    if(root.d<-2.6)continue;
    const sway=mv?Math.sin(ph+sd)*1.8:0;
    for(let j=0;j<8;j++){
     const yy=root.y+j*4.5,xx=root.x+Math.sin(j*1.4)*1.45+sway*(j/8);
     fillS([{x:xx-3.15+j*.17,y:yy},{x:xx,y:yy-3.3},{x:xx+3.15-j*.17,y:yy},
            {x:xx,y:yy+3.3}],j%2?hair:hairL,hairD,.75);
    }
    g.fillStyle='#c9a24d';g.fillRect(root.x-2.7+sway,root.y+34.5,5.4,2.9);
   }
  }
  if(lk.h){
   fillS([H(-9.4,0,-4.8),H(-7,-2,-10.6),H(0,-2.6,-12.2),H(7,-2,-10.6),
          H(9.4,0,-4.8),H(0,3.4,-3.4)],'#4a4438','#2c2820',1.05);
   g.beginPath();g.ellipse(hc.x+c*3.8,hc.y-4.5,12.4,2.25,0,0,7);
   g.fillStyle='#4a4438';g.fill();g.strokeStyle='#2c2820';g.lineWidth=1;g.stroke();
  }
  if(hurt>0){g.globalAlpha*=.32;g.fillStyle='#fff';
   smooth(hull(skullPts));g.fill();g.globalAlpha/=.32}
 };
 parts.push({d:1.6,fn:head});
 const weapon=()=>{
  if(!wep||dead)return;
  const hand=bow?armL.hand:armR.hand,hu=bow?handL:handR;
  let dir,len=20;
  if(aiming)dir={u:0,v:1,yy:-.04};
  else if(att&&!ranged){const e=clamp(p,0,1);
   dir={u:lerp(.5,-.1,e),v:lerp(-.8,1,e),yy:lerp(-1,.25,e)}}
  else dir={u:.3,v:.35,yy:.62};
  if(wep==='kniv')len=11;else if(wep==='machete')len=17;
  else if(wep==='kofot'||wep==='hammare')len=15;
  else if(wep==='tra')len=19;else if(wep==='yxa')len=18;
  const tip=PR(hu.u+dir.u*len,hu.v+dir.v*len,hu.yy+dir.yy*len);
  const grip=PR(hu.u-dir.u*3,hu.v-dir.v*3,hu.yy-dir.yy*3);
  const wood='#8a5f36',woodD='#5e3f22',steel='#bcc4cc',steelD='#6e767e';
  if(bow){
   const top=PR(hu.u,hu.v+(aiming?2:-4),hu.yy-19.5);
   const bot=PR(hu.u,hu.v+(aiming?2:-4),hu.yy+19.5);
   const belly=PR(hu.u+(aiming?0:3),hu.v+(aiming?7.2:3),hu.yy);
   curve([top,belly,bot],2.7,woodD);curve([top,belly,bot],1.35,wood);
   const pull=aiming?armR.hand:hand;
   curve([top,pull,bot],.95,'rgba(240,235,220,.88)');
   if(aiming){const at=PR(hu.u,hu.v+22.5,hu.yy);
    seg(pull,at,1.45,'#d8c9a8');
    fill([{x:at.x,y:at.y},{x:at.x-c*4.2-2,y:at.y-1.7},{x:at.x-c*4.2-2,y:at.y+1.7}],steel,steelD,.7)}
   return;
  }
  if(gun){
   const gl=wep==='pistol'?10.5:24.5;
   const gt=PR(hu.u+dir.u*gl,hu.v+dir.v*gl,hu.yy+dir.yy*gl);
   seg(grip,gt,wep==='pistol'?3.5:4.3,'#33373c');
   seg(grip,gt,1.65,'#5a626a');
   if(wep!=='pistol'){
    const stock=PR(hu.u-dir.u*7.2,hu.v-dir.v*7.2,hu.yy-dir.yy*7.2+2);
    seg(grip,stock,4.7,'#5e4630');
    const magA=PR(hu.u+dir.u*7,hu.v+dir.v*7,hu.yy+dir.yy*7);
    seg(magA,{x:magA.x,y:magA.y+5.2},3.05,'#26292e');
   }else seg(hand,{x:hand.x-c*2.1,y:hand.y+5.2},3.5,'#26292e');
   if(att){
    g.fillStyle='rgba(255,190,80,.92)';
    g.beginPath();g.arc(gt.x+c*4.2,gt.y,3.7,0,7);g.fill();
    g.fillStyle='rgba(255,240,190,.96)';
    g.beginPath();g.arc(gt.x+c*4.2,gt.y,1.85,0,7);g.fill();
   }
   return;
  }
  if(wep==='kniv'||wep==='machete'){
   seg(grip,hand,3.05,'#2c2620');
   seg(hand,tip,wep==='kniv'?2.7:3.7,steel);seg(hand,tip,1.15,'#e9eef3');
  }else if(wep==='tra'){
   seg(grip,tip,4.7,wood);seg(grip,tip,2.05,shade(wood,.25));
   g.fillStyle=woodD;g.beginPath();g.arc(tip.x,tip.y,2.65,0,7);g.fill();
  }else if(wep==='kofot'){
   seg(grip,tip,3.05,steelD);seg(grip,tip,1.35,steel);
   seg(tip,{x:tip.x+3.1,y:tip.y+3.5},2.65,steelD);
  }else if(wep==='hammare'){
   seg(grip,tip,3.25,wood);
   g.save();g.translate(tip.x,tip.y);
   g.rotate(Math.atan2(tip.y-hand.y,tip.x-hand.x));
   g.fillStyle=steelD;g.fillRect(-2.45,-4.7,5.1,9.4);
   g.fillStyle=steel;g.fillRect(-2.45,-4.7,5.1,2.45);g.restore();
  }else if(wep==='yxa'){
   seg(grip,tip,3.45,wood);seg(grip,tip,1.55,shade(wood,.25));
   g.save();g.translate(tip.x,tip.y);
   g.rotate(Math.atan2(tip.y-hand.y,tip.x-hand.x));
   g.beginPath();g.moveTo(0,-7.2);g.quadraticCurveTo(7.2,-6.2,7.8,0);
   g.quadraticCurveTo(7.2,6.2,0,7.2);g.closePath();
   g.fillStyle=steel;g.fill();g.strokeStyle=steelD;g.lineWidth=1;g.stroke();
   g.restore();
  }
  if(att&&!ranged){
   g.strokeStyle='rgba(255,240,210,.36)';g.lineWidth=3.1;g.lineCap='round';
   const a0=Math.atan2(tip.y-hand.y,tip.x-hand.x);
   g.beginPath();g.arc(hand.x,hand.y,len*.92,a0-.72,a0);g.stroke();
  }
 };
 parts.push({d:3.2,fn:weapon});
 parts.sort((a,b)=>a.d-b.d).forEach(q=>q.fn());
 if(backView)hairBack(false);
 if(hurt>0){g.globalAlpha*=.17;g.fillStyle='#fff';
  g.beginPath();g.ellipse(0,-40,16,40,0,0,7);g.fill();g.globalAlpha/=.17}
 g.restore();
}
/* Pixel-yta som referensen: figuren ritas i lägre upplösning och
   skalas upp nearest-neighbour, cachad per utseende/vinkel/pose. */
const spriteCache=new Map();
function draw48(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 lk=lk||{};
 if(lk.mon||lk.fo||lk.mo||lk.sw||lk.wg||lk.ins||lk.gx||lk.set||lk.m!=null||lk.hs==='l')
  return draw48Raw.apply(this,arguments);
 const aiming=!!(lk.slWep&&ref&&typeof P!=='undefined'&&ref===P&&window.SLAim&&window.SLAim.on);
 const key=[(lk.ap||[]).join(','),lk.slWep||'',Math.round((f||0)/(Math.PI/18)),
  Math.round((wk||0)*2.6),Math.round((sw||0)*36),lk.em||'',lk.slBlk||lk.pb?1:0,
  aiming?1:0,dead?1:0,hurt>0?1:0,lk.h?1:0,lk.hd?1:0,
  lk.em==='vinka'||lk.em==='jubla'||lk.em==='dans'?Math.round(tm*9):Math.round(tm*4)].join('|');
 let cv=spriteCache.get(key);
 if(!cv){
  const W=176,H=162,K=.8;
  cv=document.createElement('canvas');cv.width=Math.round(W*K);cv.height=Math.round(H*K);
  const q=cv.getContext('2d');q.imageSmoothingEnabled=false;
  const old=g;g=q;q.scale(K,K);q.translate(W/2,H-16);
  try{draw48Raw(0,0,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref)}finally{g=old}
  if(spriteCache.size>320)spriteCache.delete(spriteCache.keys().next().value);
  spriteCache.set(key,cv);
 }
 const oldSmooth=g.imageSmoothingEnabled;
 g.imageSmoothingEnabled=false;
 if(lk.st)g.globalAlpha*=.3;
 g.drawImage(cv,x-88,y-146,176,162);
 if(lk.st)g.globalAlpha/=.3;
 g.imageSmoothingEnabled=oldSmooth;
}
drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 try{return draw48.apply(this,arguments)}
 catch(e){return oldDraw?oldDraw.apply(this,arguments):undefined}
};
window.SL48={draw:draw48,angles:36,main:true,detail:106,
 hairs:(typeof HS!=='undefined'?HS:[]),beards:(typeof BD!=='undefined'?BD:[])};
})();
