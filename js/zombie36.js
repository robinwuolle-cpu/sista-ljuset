/* ===== v103 · Zombies 36 vinklar, pixelstil (Robin 2026-12-28) =====
   Robins bilder: brandman, kvinna i vit skjorta, gul skyddsdräkt —
   sprite-ark med idle/walk/attack/hurt/dead. Egna sprites inspirerade
   av arken (ingen kopia): figuren ritas i låg upplösning och skalas
   upp med nearest-neighbour = pixelstil. 36 vinklar (10° steg), alla
   11 varianter (8 gamla + 3 nya), kluster med blandade varianter,
   lik i dead-pose. Poser: idle, walk, attack (utfall/klösning),
   hurt (träff), dead. */
(function(){
'use strict';
var VAR={
 sjukskoterska:{skin:'#a8b09a',skinD:'#7d8a72',cloth:'#8fa39e',clothD:'#5a6a67',pants:'#6b7a76',hair:'#4a3826',style:'bun',extra:'nurse',build:.92,tilt:.16,wound:'neck'},
 polis:{skin:'#9aa48c',skinD:'#707a62',cloth:'#333d4d',clothD:'#232b38',pants:'#2b3342',hair:'#2a2a2a',style:'cap',extra:'police',build:1.06,tilt:-.12,wound:'arm'},
 bonde:{skin:'#a3a184',skinD:'#7a775f',cloth:'#6e5a43',clothD:'#4f4030',pants:'#4c5a6b',hair:'#5c4a33',style:'hat',extra:'farmer',build:1.04,tilt:.10,wound:'cheek'},
 vanlig_kvinna:{skin:'#abb39b',skinD:'#828c74',cloth:'#6b5560',clothD:'#4d3d45',pants:'#4a4a52',hair:'#3a2c22',style:'long',extra:'dress',build:.90,tilt:-.18,wound:'mouth'},
 vanlig_man:{skin:'#9da58e',skinD:'#747e66',cloth:'#5c6156',clothD:'#41463d',pants:'#3f454e',hair:'#33302b',style:'messy',extra:'hoodie',build:1,tilt:.13,wound:'arm'},
 aldre_man:{skin:'#a9ab97',skinD:'#7f816d',cloth:'#5e5648',clothD:'#443e33',pants:'#54504a',hair:'#8a8a82',style:'bald',extra:'cardigan',build:.94,tilt:.20,wound:'neck'},
 arbetare:{skin:'#98a184',skinD:'#6e775c',cloth:'#8a6f35',clothD:'#665227',pants:'#4e4a42',hair:'#2e2620',style:'messy',extra:'vest',build:1.08,tilt:-.09,wound:'cheek'},
 tonaring:{skin:'#aeb59e',skinD:'#858d76',cloth:'#54606e',clothD:'#3d4652',pants:'#3c4148',hair:'#241d18',style:'messy',extra:'hoodie',build:.86,tilt:.15,wound:'mouth'},
 /* nya från Robins ark */
 brandman:{skin:'#a9b198',skinD:'#7c8670',cloth:'#232b38',clothD:'#161c26',pants:'#232b38',hair:'#2a2a2a',style:'helmet',extra:'fire',build:1.1,tilt:.08,wound:'cheek'},
 skjortkvinna:{skin:'#b3bba2',skinD:'#868f76',cloth:'#e8e6da',clothD:'#b9b6a6',pants:'#2e4038',hair:'#4a2c1e',style:'bob',extra:'shirt',build:.9,tilt:-.2,wound:'mouth',barefoot:1},
 skyddsdrakt:{skin:'#9aa48c',skinD:'#707a62',cloth:'#e8a81c',clothD:'#b97e10',pants:'#e8a81c',hair:'#2a2a2a',style:'hood',extra:'hazmat',build:1.04,tilt:.12,wound:'arm'}};
var KEYS=Object.keys(VAR);
var CLUSTER=[['brandman',15,-17,0,1],['sjukskoterska',17,0,2.1,.97],['skyddsdrakt',15,17,4,1.02],
 ['skjortkvinna',1,-25,1.2,.96],['bonde',2,-8,3.3,1],['vanlig_man',1,9,5.1,.99],
 ['tonaring',0,25,.7,.94],['aldre_man',-13,0,2.8,.98]];
var FALL=[7,6,3,5,4,2,0,1];
var INK='#1c1a16';
function shade(hex,f){var n=parseInt(hex.slice(1),16),r=n>>16&255,g=n>>8&255,b=n&255;
 if(f<0){r*=1+f;g*=1+f;b*=1+f}else{r+=(255-r)*f;g+=(255-g)*f;b+=(255-b)*f}
 return 'rgb('+(r|0)+','+(g|0)+','+(b|0)+')'}

/* En zombie, lågupplöst pixelcanvas. idx 0..35 (10°), pose, frame.
   Koordinater: lon framåt, lat sida, h höjd; total ~36 enheter. */
function figure(q,cx,cy,idx,pose,frame,v,phase,scale,olon,olat){
 var th=Math.PI-idx*Math.PI/18,cf=Math.cos(th),sf=Math.sin(th),K=.45;
 var S=scale||1,ph=phase||0;
 var dead=pose==='dead',hurt=pose==='hurt',atk=pose==='attack',idle=pose==='idle';
 var bob=idle?Math.sin(frame*Math.PI)*.3:(dead?0:Math.abs(Math.sin(ph))*.7-.25);
 var sway=Math.sin(ph)*.9+(hurt?frame*1.2:0);
 var lean=atk?2.2:(hurt?-1.4:.7);
 function P(lon,lat,h){lon=(lon+lean*(h/36))+(olon||0);lat+=(olat||0);
  return[cx+(lon*cf-lat*sf)*S,cy+((lon*sf+lat*cf)*K-h-bob)*S]}
 function D(lon,lat){return(lon+(olon||0))*sf+(lat+(olat||0))*cf}
 var skin=v.skin,skinD=v.skinD,cloth=v.cloth,clothD=v.clothD,pants=v.pants,hair=v.hair,b=v.build;
 function line(a,b2,col,w){q.strokeStyle=col;q.lineWidth=Math.max(1,w);q.lineCap='square';
  q.beginPath();q.moveTo(a[0],a[1]);q.lineTo(b2[0],b2[1]);q.stroke()}
 function limb(a,b2,col,w){line(a,b2,INK,w+1.6*S);line(a,b2,col,w)}
 function ell(p,rx,ry,col,ol){q.beginPath();q.ellipse(p[0],p[1],Math.max(.4,rx),Math.max(.4,ry),0,0,6.29);
  q.fillStyle=col;q.fill();if(ol){q.strokeStyle=INK;q.lineWidth=Math.max(.7,.8*S);q.stroke()}}
 function poly(pts,col,ol){q.beginPath();pts.forEach(function(p,i){i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1])});
  q.closePath();q.fillStyle=col;q.fill();
  if(ol){q.strokeStyle=INK;q.lineWidth=Math.max(.7,.8*S);q.lineJoin='miter';q.stroke()}}
 function rect(x,y,w,h,col){q.fillStyle=col;q.fillRect(x,y,w,h)}
 var parts=[];function part(d,fn){parts.push([d,fn])}
 if(dead){ /* liggande på sidan, skärmrymd: ben-torso-huvud */
  var dir=cf>=0?1:-1,gy=cy;
  part(0,function(){
   ell([cx,gy+3*S],17*S,3.2*S,'rgba(64,6,10,.55)');
   var hip=[cx-dir*4*S,gy-2*S],sh=[cx+dir*6*S,gy-3.5*S];
   limb(hip,[cx-dir*15*S,gy-1*S],pants,4.4*b*S);
   limb([cx-dir*3*S,gy+1.5*S],[cx-dir*13*S,gy+3.5*S],shade(pants,-.2),4*b*S);
   ell([cx-dir*16.5*S,gy-1.5*S],2.4*S,1.4*S,v.barefoot?skin:'#2e2a24',1);
   ell([cx-dir*14.5*S,gy+4*S],2.4*S,1.4*S,v.barefoot?skinD:'#2e2a24',1);
   limb(hip,sh,cloth,7.5*b*S);
   if(v.extra==='fire'){line([cx,gy-6*S],[cx+dir*2*S,gy-6.5*S],'#e8c81c',2*S);
    line([cx-dir*12*S,gy-2.5*S],[cx-dir*10*S,gy-3*S],'#e8c81c',1.6*S)}
   if(v.extra==='hazmat')line([cx,gy-6*S],[cx+dir*2*S,gy-6.5*S],'#b97e10',2*S);
   limb(sh,[cx+dir*11*S,gy+2.5*S],cloth,3.6*b*S);
   limb([cx+dir*11*S,gy+2.5*S],[cx+dir*16*S,gy+4.5*S],(v.extra==='fire'||v.extra==='hazmat')?'#2e2a24':skin,2.8*S);
   ell([cx+dir*17*S,gy+5*S],2*S,1.6*S,(v.extra==='fire'||v.extra==='hazmat')?'#2e2a24':skin,1);
   var hc=[cx+dir*11*S,gy-4.5*S];
   ell(hc,4.2*b*S,3.8*b*S,skin,1);
   if(v.style==='helmet'){ell([hc[0],hc[1]-2*S],4.8*S,2.8*S,'#a81c22',1);
    ell([hc[0]+dir*2*S,hc[1]-.8*S],4.6*S,1.2*S,'#8c141c',1)}
   else if(v.style==='hood'){ell(hc,4.8*S,4.3*S,cloth,1);
    ell([hc[0]+dir*1.8*S,hc[1]+.5*S],2.4*S,2.4*S,'#3d4a52',1);
    ell([hc[0]+dir*3*S,hc[1]+1.2*S],1.2*S,1.2*S,'#5a6a72',1)}
   else{ell([hc[0]-dir*1.4*S,hc[1]-1.8*S],3.8*S,2.8*S,hair);
    ell([hc[0]+dir*1.8*S,hc[1]-.6*S],.9*S,.9*S,'#22241f');
    ell([hc[0]+dir*2.6*S,hc[1]+1.6*S],1.4*S,1*S,'#38120f');
    line([hc[0]+dir*2.6*S,hc[1]+2.4*S],[hc[0]+dir*3*S,hc[1]+5*S],'#4e1f1c',1.1*S)}
  });
  parts.sort(function(a,b2){return a[0]-b2[0]});parts.forEach(function(p){p[1]()});return;
 }
 /* ben: släpande gång, ena foten dras */
 [-1,1].forEach(function(sd){
  var sw=idle?sd*1.2:Math.sin(ph+(sd<0?0:Math.PI));
  var lift=idle?0:Math.max(0,Math.cos(ph+(sd<0?0:Math.PI)))*1.4;
  var drag=sd>0?1:0;
  var hip=P(-.3,sd*2.7*b,17),knee=P(sw*2.6-drag,sd*2.9*b,9+lift*.4),
   foot=P(sw*4-drag+ .8,sd*3*b,lift),dep=D(0,sd*3);
  part(dep-.5,function(){
   var col=dep>-1.2?pants:shade(pants,-.25);
   limb(hip,knee,col,4.6*b*S);limb(knee,foot,col,3.8*b*S);
   if(v.extra==='fire'){line([knee[0],knee[1]+2*S],[foot[0],foot[1]-1*S],'#e8c81c',1.3*S)}
   if(v.extra==='hazmat'){line([knee[0],knee[1]+2*S],[foot[0],foot[1]-1*S],'#b97e10',1.1*S)}
   var fc=v.barefoot?skin:(sd>0?skinD:'#2e2a24');
   ell([foot[0]+cf*1.6*S,foot[1]+.6*S],2.6*S,1.3*S,fc,1);
  });
 });
 if(v.style==='long'||v.style==='bob')part(D(-2.5,0)-1,function(){
  var hw=(3.2+2.6*Math.abs(sf))*b*S,top=P(-1.5,sway*.2,33);
  var len=v.style==='long'?12:7;
  poly([[top[0]-hw*.85,top[1]+1*S],[top[0]+hw*.85,top[1]+1*S],
   [top[0]+hw*.7,top[1]+len*S],[top[0]+hw*.3,top[1]+(len-2)*S],
   [top[0],top[1]+(len+1)*S],[top[0]-hw*.35,top[1]+(len-2)*S],
   [top[0]-hw*.72,top[1]+(len-1)*S]],hair,1);
 });
 /* torso */
 part(0,function(){
  var hw=(3.6+4.1*Math.abs(sf))*b,cxp=P(.5,sway*.15,0)[0];
  var shY=P(0,0,27)[1],hipY=P(0,0,16)[1],ln=cf*1.3*S;
  poly([[cxp-hw*.72*S+ln,shY-1*S],[cxp-hw*S+ln,shY+2*S],
   [cxp-hw*.92*S,(shY+hipY)/2],[cxp-hw*.8*S,hipY],[cxp+hw*.8*S,hipY],
   [cxp+hw*.92*S,(shY+hipY)/2],[cxp+hw*S+ln,shY+2*S],
   [cxp+hw*.72*S+ln,shY-1*S]],cloth,1);
  poly([[cxp+hw*.35*S+ln,shY],[cxp+hw*S+ln,shY],
   [cxp+hw*.82*S,hipY],[cxp+hw*.3*S,hipY]],clothD);
  /* smuts + blod */
  [[-.4,.35,1.3,'#4a4238'],[.45,.7,1.1,'#3f382f'],[.1,.55,.9,'#5a2320']].forEach(function(s){
   ell([cxp+s[0]*hw*S,shY+(hipY-shY)*s[1]],s[2]*S,s[2]*.75*S,s[3])});
  var front=sf>.18;
  if(Math.abs(sf)>.2){
   if(v.extra==='fire'){ /* reflexband */
    [.3,.62].forEach(function(f){var y=shY+(hipY-shY)*f;
     rect(cxp-hw*.9*S,y,hw*1.8*S,1.5*S,'#e8c81c');
     rect(cxp-hw*.9*S,y+.5*S,hw*1.8*S,.5*S,'#c9ccd2')});
    if(front)line([cxp,shY+1*S],[cxp,hipY-1*S],'#10141c',1.2*S)}
   if(v.extra==='hazmat'){
    [.45].forEach(function(f){var y=shY+(hipY-shY)*f;
     rect(cxp-hw*.9*S,y,hw*1.8*S,1.2*S,'#b97e10')});
    if(front)line([cxp,shY+1*S],[cxp,hipY-1*S],'#8a5f08',1.2*S)}
   if(v.extra==='shirt'&&front){
    line([cxp,shY+1*S],[cxp,hipY-1*S],clothD,1*S);
    poly([[cxp-1.6*S,shY],[cxp,shY+3*S],[cxp+1.6*S,shY]],skinD)}
   if(v.extra==='nurse'&&front){
    line([cxp,shY+2*S],[cxp,hipY-2*S],clothD,1*S);
    ell([cxp+hw*.45*S,shY+3.5*S],1.1*S,1.1*S,'#8c2f2a');
    line([cxp+hw*.45*S-.7*S,shY+3.5*S],[cxp+hw*.45*S+.7*S,shY+3.5*S],'#d8d4c8',.8*S);
    line([cxp+hw*.45*S,shY+2.8*S],[cxp+hw*.45*S,shY+4.2*S],'#d8d4c8',.8*S)}
   if(v.extra==='police'){
    line([cxp-hw*.8*S,shY+2.5*S],[cxp+hw*.8*S,shY+2.5*S],clothD,1.1*S);
    if(front){ell([cxp-hw*.45*S,shY+4.5*S],1*S,1.2*S,'#a8894a');
     line([cxp,shY+2*S],[cxp,hipY-1*S],'#1d232e',1.2*S)}
    else for(var i=0;i<3;i++)line([cxp-hw*.55*S,shY+(4+i*2.2)*S],
     [cxp+hw*.55*S,shY+(4+i*2.2)*S],'#c9c4b4',1.1*S)}
   if(v.extra==='farmer'&&front){
    poly([[cxp-hw*.55*S,shY+5*S],[cxp+hw*.55*S,shY+5*S],
     [cxp+hw*.7*S,hipY],[cxp-hw*.7*S,hipY]],'#46586a');
    line([cxp-hw*.5*S,shY],[cxp-hw*.5*S,shY+5*S],'#46586a',1.6*S);
    line([cxp+hw*.5*S,shY],[cxp+hw*.5*S,shY+5*S],'#46586a',1.6*S)}
   if(v.extra==='vest'){
    poly([[cxp-hw*.75*S,shY],[cxp+hw*.75*S,shY],
     [cxp+hw*.65*S,hipY-2.5*S],[cxp-hw*.65*S,hipY-2.5*S]],'#9a7a30');
    line([cxp-hw*.7*S,shY+5.5*S],[cxp+hw*.7*S,shY+5.5*S],'#b9bcc0',1.3*S);
    line([cxp-hw*.68*S,shY+8.5*S],[cxp+hw*.68*S,shY+8.5*S],'#b9bcc0',1.3*S)}
   if(v.extra==='hoodie'&&front)line([cxp,shY+3*S],[cxp,hipY-2*S],clothD,1*S);
   if(v.extra==='cardigan'&&front){
    line([cxp,shY+1*S],[cxp,hipY-1*S],shade(cloth,.22),1.4*S);
    for(var j=0;j<3;j++)ell([cxp,shY+(4+j*3)*S],.5*S,.5*S,'#2e2a24')}
   if(v.extra==='dress')
    poly([[cxp-hw*.85*S,hipY-3.5*S],[cxp+hw*.85*S,hipY-3.5*S],
     [cxp+hw*1.05*S,hipY+3*S],[cxp-hw*1.05*S,hipY+3*S]],clothD,1);
   if(!front&&v.extra!=='fire'&&v.extra!=='hazmat'){ /* riven rygg */
    ell([cxp,shY+5.5*S],hw*.28*S,1.7*S,'#5a2320');
    line([cxp,shY+7*S],[cxp+.5*S,shY+10*S],'#4e1f1c',1*S)}
  }
 });
 /* armar: framåt sträckta; attack = höjda + svep; hurt = ryck bakåt */
 [-1,1].forEach(function(sd){
  var asw=Math.sin(ph*.9+sd*1.7)*1.5;
  var sh=P(1,sd*5.8*b,26),el,ha;
  if(atk){var sw2=Math.sin(frame*Math.PI);
   el=P(6,sd*6.8*b,27+sw2*3);ha=P(11+sw2*2,sd*5.2*b,24+sw2*6)}
  else if(hurt){el=P(3,sd*7.4*b,23);ha=P(7,sd*8.4*b,26+frame*2)}
  else if(idle){el=P(4.5,sd*6.6*b,22+asw*.3);ha=P(9.5,sd*6.4*b,20.5+asw*.5)}
  else{el=P(6.5,sd*6.6*b,23+asw*.4);ha=P(12,sd*6.4*b,21.5+asw)}
  if(sf>.55&&!atk){el=[el[0]-sd*1.2*S,el[1]+1*S];ha=[ha[0]+sd*2.6*S,ha[1]+4*S]}
  var dep=D(8,sd*5);
  part(dep,function(){
   var sleeve=(v.extra==='shirt'||v.extra==='dress')?cloth:cloth;
   limb(sh,el,dep>-2?sleeve:clothD,4.2*b*S);
   if(v.extra==='fire')line([el[0],el[1]-1*S],[el[0],el[1]+1*S],'#e8c81c',1.4*S);
   var fore=(v.extra==='fire'||v.extra==='hazmat')?cloth:(dep>-2?skin:skinD);
   limb(el,ha,fore,3.4*b*S);
   if(v.wound==='arm'&&sd>0&&fore===skin){
    var mid=[(el[0]+ha[0])/2,(el[1]+ha[1])/2];
    ell(mid,1.2*S,.9*S,'#5a2320');
    line([mid[0],mid[1]+.5*S],[mid[0]+.4*S,mid[1]+2.5*S],'#4e1f1c',.9*S)}
   var handCol=(v.extra==='fire'||v.extra==='hazmat')?'#2e2a24':skin;
   ell(ha,(sf>.55?2.9:2)*S,(sf>.55?2.7:1.8)*S,handCol,1);
   for(var fi=0;fi<4;fi++){var spread=(fi-1.5);
    var tip=atk?P(15,sd*4*b+spread,23+Math.sin(frame*Math.PI)*6-spread*.3)
      :P(15.5,sd*5*b+spread,21+asw-spread*.3);
    if(sf>.55&&!atk)tip=[ha[0]+spread*1.5*S,ha[1]+(4.2+(fi===1||fi===2?1:0))*S];
    line(ha,tip,INK,1.7*S);line(ha,tip,handCol,1.1*S)}
  });
 });
 /* huvud */
 part(D(2,0)+2,function(){
  var tilt=v.tilt+Math.sin(ph*.7)*.04+(hurt?.15:0),hc=P(2,sway*.2,31.5);
  var hx=hc[0]+tilt*4.5*S,hy=hc[1]+Math.abs(tilt)*2*S;
  var rx=(3.5+2*Math.abs(sf))*b*S,ry=5.4*b*S;
  var neck=P(1.4,sway*.2,27.5);
  limb(neck,[hx,hy+ry*.7],skinD,3.8*b*S);
  if(v.wound==='neck'&&sf>-.4){
   ell([neck[0]+1.5*S,neck[1]-.5*S],1.1*S,.9*S,'#5a2320');
   line([neck[0]+1.5*S,neck[1]],[neck[0]+2*S,neck[1]+3*S],'#4e1f1c',1*S)}
  var front=sf>.2,profile=Math.abs(sf)<=.55,back=sf<-.35,style=v.style;
  if(style==='hood'){ /* gul huva + gasmask */
   ell([hx,hy],rx*1.18,ry*1.08,cloth,1);
   ell([hx+rx*.3,hy+ry*.25],rx*.85,ry*.8,clothD);
   if(!back){
    var mx=hx+cf*rx*.45,my=hy+ry*.18;
    ell([mx,my],rx*.72,ry*.62,'#3d4a52',1);
    ell([mx+cf*rx*.3,my+ry*.28],1.5*S,1.5*S,'#5a6a72',1);
    ell([mx+cf*rx*.3,my+ry*.28],.8*S,.8*S,'#22282e');
    if(front){ell([hx-rx*.38,hy-ry*.22],1.1*S,1.1*S,'#9fb4ba',1);
     ell([hx+rx*.38,hy-ry*.22],1.1*S,1.1*S,'#9fb4ba',1)}
    else ell([mx,hy-ry*.22],1.1*S,1.1*S,'#9fb4ba',1);
    line([mx,my-ry*.5],[mx,my+ry*.5],'#22282e',1*S)}
   return}
  ell([hx,hy],rx,ry,skin,1);
  ell([hx+rx*.42,hy+ry*.15],rx*.6,ry*.8,shade(skin,-.13));
  if(style==='messy'||style==='bun'||style==='long'||style==='bob'){
   q.beginPath();q.ellipse(hx,hy-ry*.08,rx*1.04,ry,0,Math.PI,2*Math.PI);
   q.strokeStyle=hair;q.lineWidth=4.6*b*S;q.lineCap='square';q.stroke();
   for(var i=0;i<5;i++){var fx=-.8+.4*i;
    line([hx+fx*rx,hy-ry*.95+Math.abs(fx)*ry*.35],
     [hx+fx*rx*1.05,hy-ry*.3+((i*37)%3)*.8*S],hair,1.4*S)}
   if(style==='bun')ell([hx-cf*rx*.85,hy-ry*.85],1.7*S,1.6*S,hair,1);
   if(back){ell([hx,hy+ry*.05],rx*.98,ry*.95,hair);
    for(var k=-2;k<=2;k++)line([hx+k*rx*.35,hy-ry*.8],
     [hx+k*rx*.4,hy+ry*.75],shade(hair,.16),.7*S)}}
  else if(style==='bald'){
   q.beginPath();q.ellipse(hx,hy,rx,ry*.98,0,Math.PI*.92,Math.PI*1.42);
   q.strokeStyle=hair;q.lineWidth=1.8*b*S;q.stroke();
   q.beginPath();q.ellipse(hx,hy,rx,ry*.98,0,Math.PI*1.58,Math.PI*2.08);
   q.strokeStyle=hair;q.lineWidth=1.8*b*S;q.stroke()}
  else if(style==='cap'){
   ell([hx,hy-ry*.72],rx*1.08,ry*.52,'#2b3342',1);
   ell([hx+cf*rx*1.1,hy-ry*.45],rx*.65,1*S,'#1d232e',1);
   if(front)ell([hx,hy-ry*.78],.9*S,.9*S,'#a8894a')}
  else if(style==='hat'){
   ell([hx,hy-ry*.62],rx*1.7,1.4*S,'#9a8552',1);
   ell([hx,hy-ry*.9],rx*.95,ry*.5,'#8a7648',1)}
  else if(style==='helmet'){ /* röd brandhjälm med brätte + nackskydd */
   ell([hx,hy-ry*.55],rx*1.22,ry*.72,'#a81c22',1);
   ell([hx-rx*.35,hy-ry*.85],rx*.5,ry*.32,'#d83840');
   ell([hx+cf*rx*.35,hy-ry*.28],rx*1.35,1.3*S,'#8c141c',1);
   if(back||profile)poly([[hx-cf*rx*1.1,hy-ry*.3],[hx-cf*rx*.7,hy-ry*.3],
     [hx-cf*rx*.85,hy+ry*.55],[hx-cf*rx*1.2,hy+ry*.5]],'#6e2a1e',1);
   if(front)ell([hx,hy-ry*.72],1*S,1.2*S,'#e8c81c',1)}
  if(style==='bun'&&v.extra==='nurse'&&!back){
   poly([[hx-rx*.75,hy-ry*.95],[hx+rx*.75,hy-ry*.95],
    [hx+rx*.55,hy-ry*1.32],[hx-rx*.55,hy-ry*1.32]],'#c9ccc2',1);
   line([hx-.8*S,hy-ry*1.13],[hx+.8*S,hy-ry*1.13],'#8c2f2a',.9*S);
   line([hx,hy-ry*1.13-.8*S],[hx,hy-ry*1.13+.8*S],'#8c2f2a',.9*S)}
  if((style==='bob'||style==='long')&&!back){line([hx-rx*.92,hy-ry*.5],[hx-rx*.98,hy+ry*(style==='long'?1.5:.75)],hair,2.6*S);line([hx+rx*.92,hy-ry*.5],[hx+rx*.98,hy+ry*(style==='long'?1.5:.75)],hair,2.6*S)}
  if(back){ell([hx+rx*.9,hy+ry*.05],.9*S,1.3*S,skinD);return}
  var eyeY=hy-ry*.12;
  function eye(ex,ey,r){r=r||.95;
   ell([ex,ey],r*1.2*S,r*S,'#3d4038');
   ell([ex,ey+.15*S],r*.62*S,r*.55*S,'#c9cdb2');
   ell([ex,ey],r*.32*S,r*.32*S,'#22241f')}
  if(front){
   ell([hx-rx*.98,hy+ry*.08],1*S,1.6*S,skinD,1);ell([hx+rx*.98,hy+ry*.08],1*S,1.6*S,skinD,1);
   poly([[hx-rx*.62,hy+ry*.55],[hx+rx*.62,hy+ry*.55],[hx+rx*.3,hy+ry*.98],[hx-rx*.3,hy+ry*.98]],shade(skin,-.1));
   var sep=rx*.42;
   eye(hx-sep,eyeY+tilt*2.5*S,1.3);eye(hx+sep,eyeY-tilt*2.5*S,1.3);
   line([hx-sep-1.3*S,eyeY-1.9*S],[hx-sep+1.3*S,eyeY-1.6*S],shade(hair,-.1),1.1*S);line([hx+sep-1.3*S,eyeY-1.6*S],[hx+sep+1.3*S,eyeY-1.9*S],shade(hair,-.1),1.1*S);
   line([hx,eyeY+.6*S],[hx-.7*S,eyeY+2.9*S],skinD,1.2*S);ell([hx,eyeY+3.1*S],1.1*S,.8*S,skinD);
   var my=hy+ry*.58,mw=rx*.34;
   ell([hx,my],mw,ry*.27,'#38120f',1);
   for(var t2=0;t2<4;t2++){var tx=hx-mw*.75+t2*mw*.5;
    poly([[tx,my-ry*.2],[tx+mw*.34,my-ry*.2],[tx+mw*.17,my-ry*.02]],'#b8b096')}
   line([hx-mw*.5,my+ry*.3],[hx-mw*.42,my+ry*.8],'#4e1f1c',1.1*S);
   if(v.wound==='cheek')line([hx+rx*.55,eyeY+2*S],[hx+rx*.8,eyeY+4.5*S],'#5a2320',1.1*S);
  }else if(profile){
   eye(hx+cf*rx*.55,eyeY,1.05);
   line([hx+cf*rx*.75,eyeY+1.2*S],[hx+cf*rx*1.08,eyeY+2.8*S],skinD,1.2*S);
   var my2=hy+ry*.58;
   ell([hx+cf*rx*.72,my2],rx*.34,ry*.25,'#38120f',1);
   line([hx+cf*rx*.8,my2+ry*.28],[hx+cf*rx*.85,my2+ry*.85],'#4e1f1c',1.1*S);
   ell([hx-cf*rx*.55,hy+ry*.05],.9*S,1.3*S,skinD);
  }else{eye(hx+cf*rx*.7,eyeY,.9);
   ell([hx+cf*rx*.8,hy+ry*.58],rx*.26,ry*.2,'#38120f')}
 });
 parts.sort(function(a,b2){return a[0]-b2[0]});
 parts.forEach(function(p){p[1]()});
}

/* sprite-cache: lågupplöst -> uppskalad pixelstil */
var cache=new Map();
function sprite(key,w,h,drawFn){
 var c=cache.get(key);
 if(c){cache.delete(key);cache.set(key,c);return c}
 c=document.createElement('canvas');c.width=w;c.height=h;
 drawFn(c.getContext('2d'));
 cache.set(key,c);
 while(cache.size>420)cache.delete(cache.keys().next().value);
 return c}
var LW=84,LH=72,UP=2; /* logisk 56x48 -> 168x144 */
function zombieSprite(varKey,idx,pose,frame,flash){
 var base=sprite('z36|'+varKey+'|'+idx+'|'+pose+'|'+frame,LW*UP,LH*UP,function(q){
  var lo=document.createElement('canvas');lo.width=LW;lo.height=LH;
  var lq=lo.getContext('2d');
  var ph=pose==='walk'?frame/8*Math.PI*2:(pose==='idle'?frame*1.7:frame*.9);
  figure(lq,LW/2,pose==='dead'?LH-20:LH-5,idx,pose,frame,VAR[varKey]||VAR.vanlig_man,ph,pose==='dead'?2.3:1.7,0,0);
  q.imageSmoothingEnabled=false;q.drawImage(lo,0,0,LW*UP,LH*UP)});
 if(!flash)return base;
 return sprite('z36f|'+varKey+'|'+idx+'|'+pose+'|'+frame,LW*UP,LH*UP,function(q){
  q.drawImage(base,0,0);q.globalCompositeOperation='source-in';
  q.fillStyle='rgba(255,246,230,.92)';q.fillRect(0,0,LW*UP,LH*UP)})}
function aliveMembers(count){
 var gone={};FALL.slice(0,8-count).forEach(function(i){gone[i]=1});
 return CLUSTER.map(function(m,i){return[m,i]}).filter(function(x){return!gone[x[1]]})}
function clusterSprite(count,idx,pose,frame,flash){
 var base=sprite('k36|'+count+'|'+idx+'|'+pose+'|'+frame,126*UP,78*UP,function(q){
  var lo=document.createElement('canvas');lo.width=126;lo.height=78;
  var lq=lo.getContext('2d');
  var th=Math.PI-idx*Math.PI/18,cf=Math.cos(th),sf=Math.sin(th);
  var ph=pose==='walk'?frame/8*Math.PI*2:frame*.9;
  var squeeze=1-.05*(.5+.5*Math.sin(ph*.8));
  var order=aliveMembers(count).slice()
   .sort(function(a,b2){return(a[0][1]*sf+a[0][2]*cf)-(b2[0][1]*sf+b2[0][2]*cf)});
  order.forEach(function(x){var m=x[0];
   figure(lq,63,73,idx,pose,frame,VAR[m[0]],ph+m[3],m[4]*1.7,m[1]*.62*squeeze,m[2]*.62*squeeze)});
  q.imageSmoothingEnabled=false;q.drawImage(lo,0,0,126*UP,78*UP)});
 if(!flash)return base;
 return sprite('k36f|'+count+'|'+idx+'|'+pose+'|'+frame,126*UP,78*UP,function(q){
  q.drawImage(base,0,0);q.globalCompositeOperation='source-in';
  q.fillStyle='rgba(255,246,230,.92)';q.fillRect(0,0,126*UP,78*UP)})}

function hash(s){var h=0,str=String(s||'');
 for(var i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))|0;return Math.abs(h)}
/* platsvarianter (polis/sjukhus/bonde/skola) behålls; övriga blandas
   med de tre nya så brandman/skjortkvinna/skyddsdräkt syns i världen */
function variantFor(m){
 if(m.slVar36&&VAR[m.slVar36])return m.slVar36;
 var base=(typeof slzVariantFor==='function')?slzVariantFor(m):'vanlig_man';
 if(['polis','sjukskoterska','bonde','arbetare','tonaring'].indexOf(base)>=0)
  return m.slVar36=base;
 var mix=['vanlig_kvinna','vanlig_man','aldre_man','brandman','skjortkvinna','skyddsdrakt','brandman','skjortkvinna'];
 return m.slVar36=mix[hash(m.cid||(Math.round(m.x)+'_'+Math.round(m.y)))%mix.length]}
function count(m){return m&&m.slCluster?
 Math.max(1,Math.min(8,Math.ceil(Math.max(0,m.hp)/Math.max(1,m.mhp)*8))):1}

/* ritning ytterst: ersätter v18-zombien, behåller knuff/träff/damm */
try{
 var _dm=drawMob;
 drawMob=function(m,tm){
  if(!m||m.t>1||m.arb)return _dm.apply(this,arguments);
  try{
   var now=Date.now();
   var f=m.slFace!=null?m.slFace:(m.aggro?Math.atan2(P.y-m.y,P.x-m.x):(m.wa||0));
   var idx=((18-Math.round(f/(Math.PI/18)))%36+36)%36;
   var dist=m.slPx36==null?0:Math.hypot(m.x-m.slPx36,m.y-m.slPy36);
   m.slPx36=m.x;m.slPy36=m.y;
   if(m.slPhase36==null)m.slPhase36=(m.ph||0);
   m.slPhase36+=Math.min(dist,3)*(Math.PI*2/44);
   var flash=(m.hit>0)||(m.slHitT&&now-m.slHitT<130);
   var hurtAge=m.slHitT?now-m.slHitT:1e9;
   var pose,frame;
   if(m.lunge>0){pose='attack';frame=Math.max(0,Math.min(3,Math.round((1-m.lunge/.25)*3)))}
   else if(hurtAge<420){pose='hurt';frame=hurtAge<210?0:1}
   else if(dist>.05){pose='walk';frame=((Math.floor(m.slPhase36/(Math.PI*2)*8)%8)+8)%8}
   else{pose='idle';frame=Math.floor(tm*1.4+(m.ph||0))%2}
   if(m.slCluster){
    var cnt=count(m);
    if(m.slShown==null)m.slShown=cnt;
    if(cnt<m.slShown){
     FALL.slice(8-m.slShown,8-cnt).forEach(function(fi){
      var mem=CLUSTER[fi],a=f;
      var ox=Math.cos(a)*mem[1]-Math.sin(a)*mem[2],
          oy=(Math.sin(a)*mem[1]+Math.cos(a)*mem[2])*.7;
      slCorpses.push({x:m.x+ox,y:m.y+oy,ang:a,f:a,t0:now,
       seed:Math.random(),slVar:mem[0],slVar36:mem[0]});
      if(typeof slBloodSpray==='function')slBloodSpray(m,a,14,true)});
     while(slCorpses.length>28)slCorpses.shift();
     pop(m.x,m.y-96,'En zombie föll ur klustret!','#ffb08a');
     m.slShown=cnt;
    }else if(cnt>m.slShown)m.slShown=cnt;
   }
   g.save();
   g.fillStyle='rgba(0,0,0,.32)';g.beginPath();
   g.ellipse(m.x,m.y+3,m.slCluster?56:20,m.slCluster?13:6,0,0,7);g.fill();
   var dx=0,dy=0,rot=0;
   var k=m.slKnock,kAge=k?now-k.t0:1e9;
   if(kAge<760){var p=kAge/760,back=Math.sin(Math.min(1,p)*Math.PI)*(m.slCluster?10:26);
    dx+=Math.cos(k.ang)*back;dy+=Math.sin(k.ang)*back*.7;
    rot+=Math.sin(Math.min(1,p*1.15)*Math.PI)*(m.slCluster?.18:.5)
     *(Math.cos(k.ang)>=0?1:-1)}
   if(hurtAge<420){var kk=Math.sin(hurtAge/420*Math.PI);
    rot+=Math.cos(m.slHitAng||0)*.2*kk;
    dx+=Math.cos(m.slHitAng||0)*6*kk;dy+=-3*kk}
   if(m.lunge>0){dx+=Math.cos(f)*7;dy+=Math.sin(f)*4}
   g.translate(m.x+dx,m.y+dy);g.rotate(rot);
   g.imageSmoothingEnabled=false;
   if(m.slCluster)g.drawImage(clusterSprite(count(m),idx,pose,frame,flash),-126,-148,252,156);
   else g.drawImage(zombieSprite(variantFor(m),idx,pose,frame,flash),-84,-136);
   g.restore();
   if(kAge<760){
    g.save();g.fillStyle='#ffe38a';g.font='900 15px system-ui';
    g.textAlign='center';
    g.fillText('✦ ✦',m.x+dx,m.y-92-Math.sin(kAge/760*Math.PI)*8);
    g.restore()}
   try{for(var i=slDust.length-1;i>=0;i--){var d=slDust[i];
    var pp=(now-d.t0)/d.life;if(pp>=1){slDust.splice(i,1);continue}
    g.save();g.globalAlpha=.34*(1-pp);g.fillStyle='#c9b18a';g.beginPath();
    g.arc(d.x+d.vx*pp*.6,d.y+d.vy*pp*.6,d.r*(1+pp*1.6),0,6.29);g.fill();g.restore()}}catch(e){}
   return;
  }catch(e){return _dm.apply(this,arguments)}
 };
}catch(e){}

/* lik i dead-pose, rätt variant */
try{
 slzDrawCorpse=function(c,now){
  var age=(now-c.t0)/1000;
  var fade=age>5?Math.max(0,1-(age-5)/1.5):1;
  var idx=((18-Math.round((c.f||0)/(Math.PI/18)))%36+36)%36;
  function drawOne(x,y,varKey,ang,seed){
   g.save();g.globalAlpha=fade;
   var pr=10+Math.min(26,age*7);
   g.fillStyle='rgba(64,6,10,.55)';g.beginPath();
   g.ellipse(x+Math.cos(ang)*14,y+6,pr,pr*.42,ang,0,7);g.fill();
   var tw=age<1.4?Math.sin(age*22+seed*7)*2.2*(1-age/1.4):0;
   g.translate(x+tw,y);g.imageSmoothingEnabled=false;
   g.drawImage(zombieSprite(VAR[varKey]?varKey:'vanlig_man',idx,'dead',0,false),-84,-136);
   g.restore()}
  if(c.slClusterCorpse){
   aliveMembers(c.slClusterCorpse).forEach(function(x,i,arr){
    var a=(c.ang||0)+(i-(arr.length-1)/2)*.5;
    drawOne(c.x+Math.cos(a)*(10+i*4),c.y+Math.sin(a)*12+(i%3)*7,x[0][0],a,c.seed+i)});
  }else drawOne(c.x,c.y,c.slVar36||c.slVar||'vanlig_man',c.ang||0,c.seed||0);
 };
}catch(e){}
/* fönsteransikte i inbrott: nya spriten (18-index -> 36) */
try{
 var _oldSpr=slzZombieSprite;
 slzZombieSprite=function(varKey,idx,phaseB,flash){
  return zombieSprite(VAR[varKey]?varKey:'vanlig_man',((idx*2)%36+36)%36,
   'walk',((phaseB%8)+8)%8,flash)};
}catch(e){}

window.SLZ36={variants:VAR,keys:KEYS,cluster:CLUSTER,count:count,
 variantFor:variantFor,zombieSprite:zombieSprite,clusterSprite:clusterSprite,
 figure:figure,cacheSize:function(){return cache.size}};
})();
