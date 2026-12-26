'use strict';
const cv=document.getElementById('game'),ctx=cv.getContext('2d');
let W=0,H=0,DPR=1;
function resize(){DPR=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0)}
addEventListener('resize',resize);resize();
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const world={w:1800,h:1200};
const houses=[
 {x:180,y:150,w:300,h:210,name:'Villa Björk',color:'#6b4a35',roof:'#3d2b2b'},
 {x:620,y:130,w:320,h:220,name:'Mataffären',color:'#7a6a4a',roof:'#333d4a'},
 {x:1080,y:150,w:330,h:230,name:'Apoteket',color:'#5d6d63',roof:'#2f3a35'},
 {x:250,y:760,w:340,h:240,name:'Bas-huset',color:'#75513a',roof:'#4a2f28',base:true},
 {x:760,y:790,w:330,h:230,name:'Biblioteket',color:'#66536e',roof:'#342b3d'},
 {x:1240,y:770,w:340,h:240,name:'Verkstaden',color:'#5b5f66',roof:'#2d3138'}
];
const trees=[];for(let i=0;i<90;i++){const x=40+((i*173)%1720),y=40+((i*271)%1120);if(y>520&&y<680)continue;trees.push({x,y,r:18+(i%3)*5})}
const lootTypes={food:{icon:'🥫',name:'mat'},water:{icon:'💧',name:'vatten'},med:{icon:'💊',name:'medicin'},mat:{icon:'🪵',name:'material'},book:{icon:'📖',name:'bok'}};
let loot=[];
function seedLoot(){loot=[];const spots=[[300,430,'food'],[520,470,'water'],[760,430,'food'],[980,470,'mat'],[1220,430,'med'],[1450,470,'med'],[420,690,'mat'],[900,690,'book'],[1320,690,'mat'],[1600,300,'food'],[1600,900,'water'],[120,900,'mat']];for(const [x,y,t] of spots)loot.push({x,y,type:t,taken:false})}
seedLoot();
const colony={x:900,y:600,name:'Kolonin'};
const baseDoor={x:420,y:1000};
let zombies=[];
function seedZombies(){zombies=[];const pts=[[520,500],[1280,500],[1500,560],[420,680],[1380,700],[1620,650],[700,330],[1500,330]];for(const [x,y] of pts)zombies.push({x,y,hp:60,max:60,sp:34+Math.random()*10,hitCd:0,phase:Math.random()*6})}
seedZombies();
const P={x:colony.x,y:colony.y+70,r:18,hp:100,hunger:88,thirst:88,infection:0,level:1,xp:0,melee:1,bookBoost:0,food:1,water:1,med:0,mat:0,base:false,barricade:0,face:1,attackCd:0,dead:0};
let dropPile=null,msg='',msgT=0,last=performance.now(),keys={},joy={x:0,y:0};
function say(s){msg=s;msgT=4}
function save(){try{localStorage.setItem('sista-ljuset-testyta-v1',JSON.stringify({level:P.level,xp:P.xp,base:P.base,barricade:P.barricade}))}catch(e){}}
function load(){try{const s=JSON.parse(localStorage.getItem('sista-ljuset-testyta-v1')||'null');if(s){P.level=s.level||1;P.xp=s.xp||0;P.base=!!s.base;P.barricade=s.barricade||0}}catch(e){}}
load();
function gainXp(n){P.xp+=n;if(P.xp>=100){P.xp-=100;P.level++;say('Level '+P.level+'!')} }
function learnMelee(){const gain=P.bookBoost>0?0.16:0.08;P.melee=Math.min(10,P.melee+gain);if(P.bookBoost>0)P.bookBoost--}
function collide(nx,ny){for(const h of houses){if(nx>h.x-14&&nx<h.x+h.w+14&&ny>h.y-14&&ny<h.y+h.h+14)return true}return nx<25||ny<25||nx>world.w-25||ny>world.h-25}
function attack(){if(P.attackCd>0||P.dead>0)return;P.attackCd=0.38;learnMelee();let hit=false;for(const z of zombies){if(dist(P,z)<72){z.hp-=18+P.melee*3;hit=true;z.x+=(z.x-P.x)*0.08;z.y+=(z.y-P.y)*0.08;if(z.hp<=0){gainXp(18);say('Zombie död. +18 XP');z.x=-9999;z.y=-9999}}}if(!hit)say('Du svingar yxan.')}
function eatDrink(){if(P.food>0&&P.hunger<92){P.food--;P.hunger=clamp(P.hunger+38,0,100);say('Du äter. Hunger upp.')}else if(P.water>0&&P.thirst<92){P.water--;P.thirst=clamp(P.thirst+42,0,100);say('Du dricker. Törst upp.')}else say('Ingen mat/vatten eller redan mätt.')}
function heal(){if(P.med>0){P.med--;P.infection=clamp(P.infection-55,0,100);P.hp=clamp(P.hp+25,0,100);say('Medicin hjälper mot infektion.')}else say('Ingen medicin. Leta vid Apoteket.')}
function use(){ 
 if(dist(P,baseDoor)<95){if(!P.base){P.base=true;say('Du tog över Bas-huset! Verkstaden är din.');save()}else if(P.mat>=2){P.mat-=2;P.barricade++;say('Verkstad: barrikad byggd ('+P.barricade+'). Material -2.')}else if(P.mat>=1){P.mat--;P.food++;say('Verkstad: du lagade hållbar mat. Material -1.')}else say('Verkstad: samla material 🪵 för barrikad/mat.');return}
 for(const l of loot){if(!l.taken&&dist(P,l)<52){l.taken=true;if(l.type==='food')P.food++;else if(l.type==='water')P.water++;else if(l.type==='med')P.med++;else if(l.type==='mat')P.mat++;else if(l.type==='book'){P.bookBoost+=12;say('Bok läst: kunskaper lärs snabbare en stund.');gainXp(8);return}say('Plockade upp '+lootTypes[l.type].name+'.');gainXp(5);return}}
 if(dropPile&&dist(P,dropPile)<58){P.food+=dropPile.food;P.water+=dropPile.water;P.med+=dropPile.med;P.mat+=dropPile.mat;say('Du tog tillbaka dina tappade saker.');dropPile=null;return}
 say('Inget att använda här. Gå till loot eller Bas-husets dörr.');
}
function die(){dropPile={x:P.x,y:P.y,food:P.food,water:P.water,med:P.med,mat:P.mat};P.food=0;P.water=0;P.med=0;P.mat=0;P.melee=1;P.hp=100;P.hunger=70;P.thirst=70;P.infection=0;P.dead=1.2;if(P.base){P.x=baseDoor.x;P.y=baseDoor.y+45;say('Du dog, tappade allt och vaknade i basen. Level behålls, kunskaper om.')}else{P.x=colony.x;P.y=colony.y+70;say('Du dog, tappade allt och vaknade i kolonin. Level behålls, kunskaper om.')}save()}
function update(dt){
 if(msgT>0)msgT-=dt;
 if(P.dead>0)P.dead-=dt;
 P.attackCd=Math.max(0,P.attackCd-dt);
 let dx=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0)+joy.x;
 let dy=(keys.ArrowDown||keys.KeyS?1:0)-(keys.ArrowUp||keys.KeyW?1:0)+joy.y;
 const len=Math.hypot(dx,dy);if(len>0.1&&P.dead<=0){dx/=Math.max(1,len);dy/=Math.max(1,len);const sp=205;const nx=P.x+dx*sp*dt,ny=P.y+dy*sp*dt;if(!collide(nx,P.y))P.x=nx;if(!collide(P.x,ny))P.y=ny;if(dx)P.face=dx>0?1:-1}
 P.hunger=clamp(P.hunger-dt*0.55,0,100);P.thirst=clamp(P.thirst-dt*0.75,0,100);
 if(P.hunger<=0||P.thirst<=0)P.hp-=dt*2.2;
 if(P.infection>0)P.hp-=dt*(P.infection/55);
 for(const z of zombies){if(z.hp<=0)continue;z.phase+=dt*4;z.hitCd=Math.max(0,z.hitCd-dt);const d=dist(P,z);if(d<330&&P.dead<=0){const vx=(P.x-z.x)/Math.max(1,d),vy=(P.y-z.y)/Math.max(1,d);const nx=z.x+vx*z.sp*dt,ny=z.y+vy*z.sp*dt;if(!collide(nx,z.y))z.x=nx;if(!collide(z.x,ny))z.y=ny}if(d<42&&z.hitCd<=0&&P.dead<=0){z.hitCd=0.9;P.hp-=9;P.infection=clamp(P.infection+14,0,100);say('Zombiebet! Infektion ökar — hitta medicin.')}}
 if(P.hp<=0)die();
 updateHud();
}
function updateHud(){
 const set=(id,v)=>document.getElementById(id).style.width=clamp(v,0,100)+'%';
 set('hp',P.hp);set('hunger',P.hunger);set('thirst',P.thirst);set('infection',P.infection);
 document.getElementById('stats').textContent=`Nv ${P.level} · XP ${Math.floor(P.xp)} · Närstrid ${P.melee.toFixed(1)} · 🥫${P.food} 💧${P.water} 💊${P.med} 🪵${P.mat} · Bas ${P.base?'din':'ej tagen'} · Barrikader ${P.barricade}`;
 document.getElementById('msg').textContent=msgT>0?msg:'';
}
function draw(){
 const camX=clamp(P.x-W/2,0,Math.max(0,world.w-W)),camY=clamp(P.y-H/2,0,Math.max(0,world.h-H));
 ctx.fillStyle='#24301f';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.translate(-camX,-camY);
 ctx.fillStyle='#2e4027';ctx.fillRect(0,0,world.w,world.h);
 ctx.fillStyle='#3a3f45';ctx.fillRect(0,540,world.w,120);ctx.fillRect(840,0,120,world.h);
 ctx.strokeStyle='rgba(255,255,255,.35)';ctx.setLineDash([28,24]);ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,600);ctx.lineTo(world.w,600);ctx.moveTo(900,0);ctx.lineTo(900,world.h);ctx.stroke();ctx.setLineDash([]);
 ctx.fillStyle='#274b63';ctx.beginPath();ctx.ellipse(1640,1020,150,80,0,0,7);ctx.fill();
 ctx.fillStyle='#d9e6ef';ctx.font='700 16px system-ui';ctx.fillText('Älven',1600,1025);
 for(const t of trees){ctx.fillStyle='#17351d';ctx.beginPath();ctx.arc(t.x,t.y,t.r,0,7);ctx.fill();ctx.fillStyle='#245c31';ctx.beginPath();ctx.arc(t.x-5,t.y-6,t.r*0.65,0,7);ctx.fill()}
 for(const h of houses){ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(h.x+10,h.y+14,h.w,h.h);ctx.fillStyle=h.color;ctx.fillRect(h.x,h.y,h.w,h.h);ctx.fillStyle=h.roof;ctx.beginPath();ctx.moveTo(h.x-12,h.y+18);ctx.lineTo(h.x+h.w/2,h.y-48);ctx.lineTo(h.x+h.w+12,h.y+18);ctx.closePath();ctx.fill();ctx.fillStyle='#ffe9a8';for(let i=0;i<4;i++)ctx.fillRect(h.x+35+i*68,h.y+70,34,42);ctx.fillStyle='#2b1d16';ctx.fillRect(h.x+h.w/2-24,h.y+h.h-68,48,68);ctx.fillStyle='#fff';ctx.font='800 18px system-ui';ctx.textAlign='center';ctx.fillText(h.name+(h.base&&P.base?' · DIN BAS':''),h.x+h.w/2,h.y-58);ctx.textAlign='left'}
 ctx.strokeStyle='#ffd977';ctx.lineWidth=4;ctx.beginPath();ctx.arc(colony.x,colony.y,82,0,7);ctx.stroke();ctx.fillStyle='#ffd977';ctx.font='900 20px system-ui';ctx.textAlign='center';ctx.fillText('KOLONIN',colony.x,colony.y-95);ctx.font='28px system-ui';ctx.fillText('🔥',colony.x,colony.y+10);ctx.textAlign='left';
 ctx.fillStyle='#ffd977';ctx.beginPath();ctx.arc(baseDoor.x,baseDoor.y,12,0,7);ctx.fill();ctx.fillStyle='#111';ctx.font='900 12px system-ui';ctx.textAlign='center';ctx.fillText('E',baseDoor.x,baseDoor.y+4);ctx.textAlign='left';
 for(let i=0;i<P.barricade;i++){ctx.fillStyle='#8a613c';ctx.fillRect(300+i*42,1028,36,16)}
 for(const l of loot){if(l.taken)continue;ctx.font='30px system-ui';ctx.fillText(lootTypes[l.type].icon,l.x-15,l.y+10);ctx.strokeStyle='rgba(255,217,119,.7)';ctx.beginPath();ctx.arc(l.x,l.y,24+Math.sin(performance.now()/300)*3,0,7);ctx.stroke()}
 if(dropPile){ctx.font='34px system-ui';ctx.fillText('🎒',dropPile.x-17,dropPile.y+12)}
 for(const z of zombies){if(z.hp<=0)continue;const bob=Math.sin(z.phase)*3;ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(z.x,z.y+24,20,7,0,0,7);ctx.fill();ctx.fillStyle='#5d7a4a';ctx.beginPath();ctx.arc(z.x,z.y-18+bob,15,0,7);ctx.fill();ctx.fillStyle='#46543d';ctx.fillRect(z.x-15,z.y-4+bob,30,42);ctx.strokeStyle='#5d7a4a';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(z.x-14,z.y+8+bob);ctx.lineTo(z.x-34,z.y+20+bob);ctx.moveTo(z.x+14,z.y+8+bob);ctx.lineTo(z.x+34,z.y+20+bob);ctx.stroke();ctx.fillStyle='#111';ctx.fillRect(z.x-22,z.y-48,44,6);ctx.fillStyle='#b6ff5e';ctx.fillRect(z.x-22,z.y-48,44*clamp(z.hp/z.max,0,1),6)}
 const bob=(keys.KeyW||keys.KeyA||keys.KeyS||keys.KeyD||Math.abs(joy.x)+Math.abs(joy.y)>0.1)?Math.sin(performance.now()/110)*3:0;
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(P.x,P.y+26,22,8,0,0,7);ctx.fill();
 ctx.fillStyle='#e8b98a';ctx.beginPath();ctx.arc(P.x,P.y-20+bob,16,0,7);ctx.fill();
 ctx.fillStyle='#315a7a';ctx.fillRect(P.x-16,P.y-5+bob,32,44);
 ctx.strokeStyle='#e8b98a';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(P.x+14*P.face,P.y+8+bob);ctx.lineTo(P.x+38*P.face,P.y+2+bob);ctx.stroke();
 ctx.strokeStyle='#d8d8d8';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(P.x+38*P.face,P.y+2+bob);ctx.lineTo(P.x+58*P.face,P.y-18+bob);ctx.stroke();
 ctx.fillStyle='#fff';ctx.font='800 13px system-ui';ctx.textAlign='center';ctx.fillText('Du · nv '+P.level,P.x,P.y-48);ctx.textAlign='left';
 ctx.restore();
 const vg=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*0.35,W/2,H/2,Math.max(W,H)*0.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.42)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
 if(P.dead>0){ctx.fillStyle='rgba(80,0,0,.45)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#fff';ctx.font='900 34px system-ui';ctx.textAlign='center';ctx.fillText('DU DOG',W/2,H/2);ctx.textAlign='left'}
}
function frame(now){const dt=Math.min(0.05,(now-last)/1000);last=now;update(dt);draw();requestAnimationFrame(frame)}
requestAnimationFrame(frame);
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='Space'){e.preventDefault();attack()}if(e.code==='KeyE')use();if(e.code==='KeyF')eatDrink();if(e.code==='KeyH')heal()});
addEventListener('keyup',e=>keys[e.code]=false);
const bind=(id,fn)=>{const el=document.getElementById(id);el.addEventListener('pointerdown',e=>{e.preventDefault();fn()})};
bind('btnAttack',attack);bind('btnUse',use);bind('btnEat',eatDrink);bind('btnHeal',heal);
const stick=document.getElementById('stick'),knob=document.getElementById('knob');let stickId=null;
function stickMove(e){const r=stick.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=(e.clientX-cx)/42,dy=(e.clientY-cy)/42;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}joy.x=dx;joy.y=dy;knob.style.left=(32+dx*32)+'px';knob.style.top=(32+dy*32)+'px'}
stick.addEventListener('pointerdown',e=>{stickId=e.pointerId;stick.setPointerCapture(stickId);stickMove(e)});
stick.addEventListener('pointermove',e=>{if(e.pointerId===stickId)stickMove(e)});
const stickEnd=()=>{stickId=null;joy.x=0;joy.y=0;knob.style.left='32px';knob.style.top='32px'};
stick.addEventListener('pointerup',stickEnd);stick.addEventListener('pointercancel',stickEnd);
say('Välkommen till Älvudden. Leta loot, undvik zombies och ta över Bas-huset söderut.');
window.SL={P,zombies,loot,attack,use,eatDrink,heal,die,baseDoor,colony,seedZombies,seedLoot};
