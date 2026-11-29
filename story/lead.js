/* Story: "Can you blow up lead?"  Conservation of mass, mass percent and particle settling, told as one story: the Army's
   detonation of nearly 5 tons of degraded lead azide at the Iowa Army Ammunition Plant (Middletown, Iowa, Nov 25, 2026).
   Written Nov 29, 2026. Sister page: Raider AnatomyLab "How does lead get into a kid's bones?" (what the lead does in a body).
   True to the real thing: lead azide is Pb(N₃)₂, a lead ion with two azide ions (three nitrogen atoms in a line). When it
   goes off it becomes lead and nitrogen gas: Pb(N₃)₂ → Pb + 3 N₂. Molar masses Pb 207.2, N 14.007 g/mol, so lead is 71.1%
   of the mass. About 10,000 lb in 68 barrels → about 7,100 lb of lead. Fall speeds use Stokes' law for lead spheres in air
   (density 11,340 kg/m³, air viscosity 1.8 × 10⁻⁵ Pa·s), so they are a model: real smoke particles are lead oxides, not
   spheres, and clump. Plume height (300 m) is my round number.
   Facts about the event: 68 barrels, nearly 5 tons, stored 20+ years, too unstable to move (Army/EPA via news reports);
   EPA air monitors reported zero detected airborne lead after the blast, with soil, dust and water results still coming
   (EPA updates Nov 25-27, 2026); the Iowa HHS fact sheet's cleaning advice (wet-clean with soap and water, no dry sweeping).
   Pueblo, Colorado: 2,613 tons of mustard agent in about 780,000 WWII-era and later rounds destroyed 2015 to June 22, 2023,
   mostly by neutralization (hot water, then a caustic) followed by biotreatment (microbes), Army / Bechtel.
   Nothing on this page explains how to make, handle or neutralize an explosive; the chemistry shown is what happens after. */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const W=1200,H=600;
const C={ink:'#26262b',soft:'#62626a',rj:'#C11430',pb:'#6f7781',pbHi:'#c3c9d0',n:'#2f63d6',nHi:'#9db8f2',gas:'#5b8be0',dust:'#5a5e66',grass:'#7aa35a',sky:'#cfe3f2'};
const BARRELS=68,LB=10000,PB=207.2,N=14.007,MPB=PB+6*N,FPB=PB/MPB;
const bg=(ctx,c)=>{ctx.fillStyle=c||'#f4f6f8';ctx.fillRect(0,0,W,H);};

/* ---------- shared drawings ---------- */
function atom(ctx,x,y,r,base,hi,a){ctx.save();ctx.globalAlpha=a==null?1:a;const g=ctx.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,hi);g.addColorStop(1,base);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=1;ctx.stroke();ctx.restore();}
function barrel(ctx,x,y,s,a,rust){ctx.save();ctx.globalAlpha=a==null?1:a;ctx.translate(x,y);ctx.scale(s,s);
  const g=ctx.createLinearGradient(-22,0,22,0);g.addColorStop(0,'#3f5a3a');g.addColorStop(.45,'#6f8f5f');g.addColorStop(1,'#33492f');ctx.fillStyle=g;rr(ctx,-22,-30,44,60,5);ctx.fill();
  ctx.strokeStyle='#29391f';ctx.lineWidth=2;[-18,0,18].forEach(yy=>{ctx.beginPath();ctx.moveTo(-22,yy);ctx.lineTo(22,yy);ctx.stroke();});
  if(rust){ctx.fillStyle='rgba(140,70,30,.55)';[[-10,-20,6],[8,6,5],[-4,20,4]].forEach(([a1,b,r])=>{ctx.beginPath();ctx.arc(a1,b,r,0,7);ctx.fill();});}
  ctx.fillStyle='#d8d2b0';ctx.fillRect(-12,-8,24,14);ctx.fillStyle='#222';ctx.font='700 7px "Segoe UI",sans-serif';ctx.textAlign='center';ctx.fillText('Pb(N₃)₂',0,2);ctx.restore();}
function field(ctx,x,y,w,h){const sk=ctx.createLinearGradient(0,y,0,y+h*.55);sk.addColorStop(0,'#a9cbe6');sk.addColorStop(1,'#e8f1f7');ctx.fillStyle=sk;ctx.fillRect(x,y,w,h*.6);
  const gr=ctx.createLinearGradient(0,y+h*.55,0,y+h);gr.addColorStop(0,'#8fae64');gr.addColorStop(1,'#5f7f3f');ctx.fillStyle=gr;ctx.fillRect(x,y+h*.55,w,h*.45);
  ctx.fillStyle='rgba(90,120,60,.35)';for(let i=0;i<w;i+=36){ctx.fillRect(x+i,y+h*.55,18,h*.45);}  // crop rows
  ctx.fillStyle='#4f6b3a';for(let i=0;i<9;i++){const tx=x+30+i*w/9,ty=y+h*.55;ctx.beginPath();ctx.arc(tx,ty-8,12,0,7);ctx.fill();}}
/* Stokes' law fall speed for a lead sphere in air, diameter in micrometers → m/s */
const vfall=d=>{const r=d*1e-6/2;return 2/9*(11340-1.2)*9.81*r*r/1.8e-5;};
const PLUME=300;   // m, model
const fmtKm=k=>k<1?Math.round(k*1000)+' m':k<10?k.toFixed(1)+' km':k<1000?Math.round(k)+' km':Math.round(k/100)*100+' km';
const SIZES=[{v:50,l:'coarse grit, 50 µm'},{v:10,l:'dust, 10 µm'},{v:2,l:'smoke, 2 µm'}];

/* ---------- step 2: the ion picture ---------- */
const CX=440,CY=300;
function ionLayout(){const L=[[CX-230,CY],[CX-182,CY],[CX-134,CY]],R=[[CX+134,CY],[CX+182,CY],[CX+230,CY]];return L.concat(R);}
const PAIRS=[[0,1],[2,3],[4,5]];
function newBlast(){return {go:false,t:0,done:false};}
function drawIons(ctx,S,x0,y0,s,tt){ctx.save();ctx.translate(x0,y0);ctx.scale(s,s);ctx.translate(-CX,-CY);
  const B=S&&S.bl?S.bl:{go:tt!=null,t:tt||0};const t=B.go?B.t:0,u=ease(t/1.6),fly=ease((t-1.6)/2.2);
  const N6=ionLayout();
  // bonds inside each azide before the blast
  if(u<.5){ctx.save();ctx.globalAlpha=1-u*2;ctx.strokeStyle='#7a8fc4';ctx.lineWidth=7;[[0,2],[3,5]].forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(N6[a][0],CY);ctx.lineTo(N6[b][0],CY);ctx.stroke();});ctx.restore();}
  // the nitrogen atoms: pair up, then fly off as N₂ gas
  const dest=[[CX-200,CY-150],[CX+10,CY-190],[CX+210,CY-150]];
  PAIRS.forEach(([a,b],k)=>{const mx=(N6[a][0]+N6[b][0])/2,tx=lerp(mx,dest[k][0],u)+fly*(k-1)*90,ty=lerp(CY,dest[k][1],u)-fly*70;
    const sep=lerp(N6[b][0]-N6[a][0],34,u)/2;
    if(u>.6){ctx.save();ctx.globalAlpha=Math.min(1,(u-.6)*3);ctx.strokeStyle='#7a8fc4';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(tx-sep,ty-4);ctx.lineTo(tx+sep,ty-4);ctx.moveTo(tx-sep,ty+4);ctx.lineTo(tx+sep,ty+4);ctx.stroke();ctx.restore();}
    const ax=lerp(N6[a][0],tx-sep,u),bx=lerp(N6[b][0],tx+sep,u),ay=lerp(CY,ty,u);
    atom(ctx,ax,ay,22,C.n,C.nHi);atom(ctx,bx,ay,22,C.n,C.nHi);
    if(u>.95)txt(ctx,fly>.5?'N₂ gas':'N₂',tx,ty-34,{s:18,w:700,c:C.n,a:'center',halo:4});});
  // the electrons the lead ion takes back
  if(B.go&&t<2){for(let k=0;k<2;k++){const sx=k?CX+182:CX-182,e=ease(t/1.2);ctx.fillStyle='#f2b705';ctx.beginPath();ctx.arc(lerp(sx,CX+(k?18:-18),e),CY-lerp(40,0,e),7,0,7);ctx.fill();}}
  // lead: an ion (2+) that becomes a lead atom, then drifts away as dust
  const py=CY+fly*120,px=CX+fly*40;atom(ctx,px,py,60,u>.7?'#56606b':C.pb,u>.7?'#e2e6ea':C.pbHi);
  txt(ctx,'Pb',px,py+9,{s:30,w:800,c:'#fff',a:'center'});
  if(u<.7)txt(ctx,'2+',px+42,py-38,{s:20,w:800,c:C.rj,a:'center',halo:4});
  if(u<.5){[-182,182].forEach(dx=>txt(ctx,'−',CX+dx,CY-36,{s:26,w:800,c:C.rj,a:'center',halo:4}));txt(ctx,'azide ion N₃⁻',CX-182,CY+56,{s:15,w:600,c:C.n,a:'center'});txt(ctx,'azide ion N₃⁻',CX+182,CY+56,{s:15,w:600,c:C.n,a:'center'});txt(ctx,'lead ion Pb²⁺',CX,CY+90,{s:15,w:600,c:C.soft,a:'center'});}
  if(fly>.5)txt(ctx,'lead atom: still lead',px,py+90,{s:16,w:700,c:C.ink,a:'center',halo:4});
  ctx.restore();}

/* ---------- step 3: mass bar ---------- */
function massPanel(ctx,S,nb){const lb=LB*nb/BARRELS,pb=lb*FPB,n2=lb-pb;
  // the barrels
  for(let i=0;i<BARRELS;i++){const col=i%17,row=Math.floor(i/17);barrel(ctx,60+col*46,70+row*66,.62,i<nb?1:.18,i%5===2);}
  // the bar: lead vs nitrogen
  const x=60,y=380,w=760,h=70,sp=S.v.split||0;txt(ctx,Math.round(lb).toLocaleString()+' lb of lead azide',x,y-14,{s:18,w:700,c:C.ink});
  ctx.fillStyle='#e7e9ec';rr(ctx,x,y,w,h,10);ctx.fill();
  const g1=ctx.createLinearGradient(0,y,0,y+h);g1.addColorStop(0,'#9aa2ab');g1.addColorStop(1,'#56606b');ctx.fillStyle=g1;rr(ctx,x,y+sp*0,w*FPB,h,10);ctx.fill();
  const g2=ctx.createLinearGradient(0,y,0,y+h);g2.addColorStop(0,'#9db8f2');g2.addColorStop(1,'#2f63d6');ctx.fillStyle=g2;rr(ctx,x+w*FPB+sp*30,y-sp*40,w*(1-FPB),h,10);ctx.fill();
  txt(ctx,'lead '+(FPB*100).toFixed(1)+'%',x+16,y+44,{s:20,w:800,c:'#fff'});txt(ctx,'nitrogen '+((1-FPB)*100).toFixed(1)+'%',x+w*FPB+sp*30+12,y-sp*40+44,{s:17,w:800,c:'#fff'});
  txt(ctx,Math.round(pb).toLocaleString()+' lb of lead → dust that falls back to Earth',x,y+h+34,{s:17,w:700,c:'#3d444c'});
  txt(ctx,Math.round(n2).toLocaleString()+' lb of nitrogen → N₂ gas, the same gas that is 78% of the air',x,y+h+62,{s:16,w:600,c:C.n});
  if(sp>.5){arrow(ctx,x+w*FPB+sp*30+w*(1-FPB)/2,y-sp*40-6,x+w*FPB+sp*30+w*(1-FPB)/2+30,y-sp*40-50,{c:C.n,lw:3});}}

/* ---------- step 4: the plume ---------- */
const GX0=70,GX1=860,GY=470;
const xKm=k=>GX0+(GX1-GX0)*clamp((Math.log10(Math.max(k,.05))+1.3)/(Math.log10(3000)+1.3),0,1);   // log scale 0.05 to 3000 km
function plumeState(){return {puffs:[],landed:{},tried:{},t:0};}
function puff(P,d,wind){const v=vfall(d),tf=PLUME/v,km=tf*wind/1000;for(let i=0;i<26;i++)P.puffs.push({d,km:km*(.75+Math.random()*.5),h0:PLUME*(.8+Math.random()*.4),u:0,dur:2.6+Math.random()*.8});P.tried[d]=true;P.last={d,v,tf,km,wind};}
function plumeTick(P,dt){P.t+=dt;P.puffs.forEach(p=>{p.u=Math.min(1,p.u+dt/p.dur);if(p.u>=1&&!p.land){p.land=1;const k=Math.round(xKm(p.km));P.landed[k]=(P.landed[k]||0)+1;}});}
function drawPlume(ctx,S){const P=S.pl;const sk=ctx.createLinearGradient(0,0,0,GY);sk.addColorStop(0,'#a9cbe6');sk.addColorStop(1,'#eef4f8');ctx.fillStyle=sk;ctx.fillRect(0,0,880,GY);
  const gr=ctx.createLinearGradient(0,GY,0,H);gr.addColorStop(0,'#8fae64');gr.addColorStop(1,'#5f7f3f');ctx.fillStyle=gr;ctx.fillRect(0,GY,880,H-GY);
  // distance marks on a log scale
  [[.1,'100 m'],[1,'1 km'],[10,'10 km'],[100,'100 km'],[1000,'1,000 km']].forEach(([k,l])=>{const x=xKm(k);ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x,GY);ctx.lineTo(x,GY+14);ctx.stroke();txt(ctx,l,x,GY+32,{s:13,w:600,c:'#fff',a:'center',halo:3,hc:'rgba(40,60,30,.6)'});});
  txt(ctx,'distance downwind (each mark is 10× farther)',470,H-14,{s:13,c:'#f4f6f8',a:'center'});
  const x160=xKm(160);ctx.setLineDash([5,4]);ctx.strokeStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.moveTo(x160,GY-60);ctx.lineTo(x160,GY);ctx.stroke();ctx.setLineDash([]);txt(ctx,'100 miles',x160,GY-66,{s:12,w:700,c:'#3b4a2c',a:'center'});
  // the plant and the plume column
  ctx.fillStyle='#b8bfc6';ctx.fillRect(GX0-30,GY-26,46,26);ctx.fillStyle='#8a929a';ctx.fillRect(GX0-36,GY-32,58,8);
  const top=GY-PLUME/300*300;const col=ctx.createLinearGradient(0,top,0,GY);col.addColorStop(0,'rgba(120,120,125,.0)');col.addColorStop(.3,'rgba(120,120,125,.35)');col.addColorStop(1,'rgba(120,120,125,.15)');
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(GX0-14,GY);ctx.bezierCurveTo(GX0-40,GY-160,GX0-50,top+60,GX0-10,top+30);ctx.bezierCurveTo(GX0+40,top,GX0+70,top+50,GX0+16,GY);ctx.fill();
  txt(ctx,'≈ 300 m up (model)',GX0+40,top+24,{s:13,w:600,c:C.soft});
  // wind
  const wv=S.v.wind;for(let k=0;k<3;k++){const y=90+k*40,x=200+((S.t*wv*14+k*90)%520);arrow(ctx,x,y,x+40+wv*4,y,{c:'rgba(60,80,100,.55)',lw:2});}
  txt(ctx,'wind '+wv+' m/s',840,60,{s:16,w:700,c:'#2f4656',a:'right'});
  // falling grains
  P.puffs.forEach(p=>{const x=lerp(GX0,xKm(p.km),p.u),y=lerp(GY-p.h0,GY-3,p.u),r=p.d>=50?4:p.d>=10?2.6:1.6;ctx.fillStyle=p.land?'rgba(60,62,68,.9)':'rgba(70,72,78,.85)';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();});
  // dust on the ground
  for(const k in P.landed){const n=P.landed[k];ctx.fillStyle='rgba(55,58,64,.55)';ctx.fillRect(+k-6,GY-Math.min(30,n*1.2),12,Math.min(30,n*1.2));}}

/* ---------- step 5: the yard ---------- */
const SURF=[{k:'slide',l:'slide',x:120,y:250,w:170,h:120,touch:true},{k:'sill',l:'windowsill',x:520,y:212,w:150,h:20,touch:true},{k:'car',l:'car',x:560,y:380,w:250,h:80,touch:false},{k:'toys',l:'toy truck',x:340,y:440,w:90,h:40,touch:true}];
function newYard(){const Y={dust:{},air:[],swept:0,wet:0};SURF.forEach(s=>Y.dust[s.k]=[...Array(26)].map(()=>({x:s.x+8+Math.random()*(s.w-16),y:s.y+4+Math.random()*(s.h-8)})));return Y;}
function yardHit(x,y){return SURF.find(s=>x>s.x-10&&x<s.x+s.w+10&&y>s.y-14&&y<s.y+s.h+14)||null;}
function clean(Y,s,tool){const d=Y.dust[s.k];if(!d.length)return;if(tool==='wet'){Y.dust[s.k]=[];Y.wet++;Y[s.k]=1;}else{
    // a broom lifts the dust back into the air; most of it lands again nearby
    d.splice(0,d.length).forEach(p=>Y.air.push({x:p.x,y:p.y,vx:(Math.random()-.5)*60,vy:-40-Math.random()*40,t:0}));Y.swept++;}}
function yardTick(Y,dt){Y.air.forEach(p=>{p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=30*dt;});
  Y.air=Y.air.filter(p=>{if(p.t<2.2)return true;const s=SURF[Math.floor(Math.random()*SURF.length)];Y.dust[s.k].push({x:s.x+8+Math.random()*(s.w-16),y:s.y+4+Math.random()*(s.h-8)});return false;});}
function touchable(Y){return SURF.filter(s=>s.touch).reduce((a,s)=>a+Y.dust[s.k].length,0)+Y.air.length;}
function drawYard(ctx,S){const Y=S.yd;const sk=ctx.createLinearGradient(0,0,0,300);sk.addColorStop(0,'#b9d4ea');sk.addColorStop(1,'#eef4f8');ctx.fillStyle=sk;ctx.fillRect(0,0,880,H);
  ctx.fillStyle=C.grass;ctx.fillRect(0,340,880,260);
  // the house
  ctx.fillStyle='#e8dcc6';ctx.fillRect(440,90,320,280);ctx.fillStyle='#7d4b3a';ctx.beginPath();ctx.moveTo(420,96);ctx.lineTo(600,20);ctx.lineTo(780,96);ctx.closePath();ctx.fill();
  ctx.fillStyle='#bcd8ec';ctx.fillRect(530,120,130,92);ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.strokeRect(530,120,130,92);ctx.beginPath();ctx.moveTo(595,120);ctx.lineTo(595,212);ctx.stroke();
  ctx.fillStyle='#f4f1ea';ctx.fillRect(520,212,150,20);ctx.fillStyle='#6b4a32';ctx.fillRect(470,250,50,120);
  // the slide
  ctx.strokeStyle='#c43c2c';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(130,370);ctx.lineTo(130,250);ctx.moveTo(170,370);ctx.lineTo(170,250);ctx.stroke();
  ctx.fillStyle='#e7b22b';ctx.beginPath();ctx.moveTo(170,250);ctx.lineTo(290,360);ctx.lineTo(290,372);ctx.lineTo(166,262);ctx.closePath();ctx.fill();ctx.fillStyle='#c43c2c';ctx.fillRect(120,246,60,10);
  // the car
  ctx.fillStyle='#3b6aa8';rr(ctx,560,400,250,52,14);ctx.fill();ctx.beginPath();ctx.moveTo(610,400);ctx.lineTo(650,362);ctx.lineTo(740,362);ctx.lineTo(780,400);ctx.closePath();ctx.fill();
  ctx.fillStyle='#cfe1f0';ctx.beginPath();ctx.moveTo(624,398);ctx.lineTo(656,370);ctx.lineTo(734,370);ctx.lineTo(764,398);ctx.closePath();ctx.fill();
  ctx.fillStyle='#222';[610,760].forEach(x=>{ctx.beginPath();ctx.arc(x,454,20,0,7);ctx.fill();});
  // the toy truck
  ctx.fillStyle='#e04f3a';ctx.fillRect(340,446,60,24);ctx.fillRect(400,452,28,18);ctx.fillStyle='#222';[356,414].forEach(x=>{ctx.beginPath();ctx.arc(x,474,7,0,7);ctx.fill();});
  // dust
  ctx.fillStyle='rgba(70,72,78,.8)';for(const k in Y.dust)Y.dust[k].forEach(p=>{ctx.beginPath();ctx.arc(p.x,p.y,2.2,0,7);ctx.fill();});
  ctx.fillStyle='rgba(90,92,98,.55)';Y.air.forEach(p=>{ctx.beginPath();ctx.arc(p.x,p.y,2.2,0,7);ctx.fill();});
  SURF.forEach(s=>{if(Y.dust[s.k].length)pill(ctx,'tap: '+s.l,s.x+s.w/2,s.y-12,{s:12,bg:'rgba(255,255,255,.9)',bd:'#aab'});else pill(ctx,'✓ '+s.l,s.x+s.w/2,s.y-12,{s:12,bg:'#e3f4e6',bd:'#3a8a4f',c:'#1f6b35'});});
  // the cursor tool
  if(S.mouse.in){txt(ctx,S.v.tool==='wet'?'🧽':'🧹',S.mouse.x,S.mouse.y,{s:30,a:'center',b:'middle'});}}

/* ---------- step 6: two ways ---------- */
function drawTwo(ctx,S){const W2=S.tw;bg(ctx,'#f4f6f8');const pick=W2.pick;
  // the question
  txt(ctx,'Can the stockpile be moved and opened safely?',440,40,{s:20,w:700,c:C.ink,a:'center'});
  // left card: no → blast where it sits, with monitors
  const L={x:20,y:70,w:420,h:420},R={x:460,y:70,w:420,h:420};
  [[L,'no'],[R,'yes']].forEach(([b,v])=>{rr(ctx,b.x,b.y,b.w,b.h,14);ctx.fillStyle=pick===v?'#fff8dc':'#fff';ctx.fill();ctx.lineWidth=pick===v?3:1.5;ctx.strokeStyle=pick===v?'#c79a00':'#cfd4da';ctx.stroke();});
  txt(ctx,'NO: too unstable to move',L.x+L.w/2,L.y+30,{s:17,w:800,c:C.rj,a:'center'});txt(ctx,'Iowa, Nov 25, 2026',L.x+L.w/2,L.y+52,{s:14,c:C.soft,a:'center'});
  txt(ctx,'YES: it can be opened by robots',R.x+R.w/2,R.y+30,{s:17,w:800,c:'#1f6b35',a:'center'});txt(ctx,'Pueblo, Colorado, 2015–2023',R.x+R.w/2,R.y+52,{s:14,c:C.soft,a:'center'});
  const t=W2.t;
  // Iowa: barrels in the field, the blast, the monitors reading zero
  ctx.save();ctx.beginPath();rr(ctx,L.x+10,L.y+66,L.w-20,250,10);ctx.clip();field(ctx,L.x+10,L.y+66,L.w-20,250);
  const on=pick==='no',bt=on?(t%6):0;
  if(!on||bt<1.2)for(let i=0;i<6;i++)barrel(ctx,L.x+150+i*24,L.y+250,.45,1,i%2);
  if(on&&bt>1.2){const k=ease((bt-1.2)/1.5);ctx.fillStyle='rgba(130,130,135,'+(.6*(1-ease((bt-3)/3)))+')';ctx.beginPath();ctx.ellipse(L.x+210,L.y+250-k*90,30+k*90,20+k*70,0,0,7);ctx.fill();
    if(bt<1.6){ctx.fillStyle='rgba(255,200,80,.9)';ctx.beginPath();ctx.arc(L.x+210,L.y+246,40*(bt-1.2)/.4+10,0,7);ctx.fill();}}
  [[L.x+50,L.y+300],[L.x+340,L.y+295],[L.x+380,L.y+240],[L.x+80,L.y+236]].forEach(([x,y],k)=>{ctx.fillStyle='#e9edf1';rr(ctx,x-14,y-24,28,30,4);ctx.fill();ctx.strokeStyle='#7d858d';ctx.stroke();ctx.fillStyle='#1d2228';rr(ctx,x-10,y-20,20,10,2);ctx.fill();txt(ctx,on&&bt>2?'0':'–',x,y-12,{s:10,w:800,c:'#5ee08a',a:'center'});});
  ctx.restore();
  txt(ctx,'air monitors: "0 lead detected"',L.x+L.w/2,L.y+340,{s:15,w:700,c:C.ink,a:'center'});
  txt(ctx,'1,500+ samples before, 1,000+ after',L.x+L.w/2,L.y+364,{s:14,c:C.soft,a:'center'});
  txt(ctx,'soil, dust, water results still coming',L.x+L.w/2,L.y+386,{s:14,c:C.soft,a:'center'});
  txt(ctx,'the lead: scattered, as thin as possible',L.x+L.w/2,L.y+410,{s:14,w:700,c:'#3d444c',a:'center'});
  // Pueblo: robot opens a shell, hot water + caustic, microbes, salt and water out
  const pon=pick==='yes',pt=pon?(t%7):0,px=R.x+20,py=R.y+90;
  ctx.fillStyle='#d9dde2';rr(ctx,px,py,380,220,10);ctx.fill();
  // shell on a conveyor
  const sx=px+30+Math.min(1,pt/1.5)*80;ctx.fillStyle='#8a8f74';rr(ctx,sx,py+150,60,22,8);ctx.fill();ctx.fillStyle='#6b705a';ctx.fillRect(sx+52,py+152,10,18);ctx.fillStyle='#555';ctx.fillRect(px+10,py+174,180,6);
  // robot arm
  ctx.strokeStyle='#e08a1e';ctx.lineWidth=10;ctx.lineCap='round';const ang=pon?Math.sin(pt*2)*.3:0;ctx.beginPath();ctx.moveTo(px+40,py+40);ctx.lineTo(px+90,py+90+ang*30);ctx.lineTo(sx+30,py+140);ctx.stroke();ctx.lineCap='butt';
  // the tank: hot water, then caustic
  ctx.fillStyle='#b9c4cf';rr(ctx,px+200,py+70,70,110,10);ctx.fill();const lev=pon?Math.min(1,Math.max(0,(pt-1.5)/1.5)):0;ctx.fillStyle='rgba(120,170,210,.85)';rr(ctx,px+204,py+176-100*lev,62,100*lev,6);ctx.fill();
  txt(ctx,'hot water',px+235,py+60,{s:12,w:700,c:C.ink,a:'center'});txt(ctx,'+ caustic',px+235,py+196,{s:12,w:700,c:C.ink,a:'center'});
  // bioreactor with microbes
  ctx.fillStyle='#c9d7c2';rr(ctx,px+290,py+50,78,130,10);ctx.fill();if(pon&&pt>3)for(let i=0;i<10;i++){const mx=px+300+((i*23+pt*20)%60),my=py+70+((i*37)%96);ctx.fillStyle='#4d8a3b';ctx.beginPath();ctx.ellipse(mx,my,6,3,(i+pt)%3,0,7);ctx.fill();}
  txt(ctx,'microbes',px+329,py+40,{s:12,w:700,c:C.ink,a:'center'});
  if(pon&&pt>4.5){txt(ctx,'→ salt, water, simple carbon compounds',px+190,py+212,{s:13,w:700,c:'#1f6b35',a:'center'});}
  txt(ctx,'2,613 tons of mustard agent',R.x+R.w/2,R.y+340,{s:15,w:700,c:C.ink,a:'center'});
  txt(ctx,'about 780,000 shells, 2015 to 2023',R.x+R.w/2,R.y+364,{s:14,c:C.soft,a:'center'});
  txt(ctx,'destroyed inside the plant, nothing spread',R.x+R.w/2,R.y+386,{s:14,c:C.soft,a:'center'});
  txt(ctx,'the hazard: kept in, then broken down',R.x+R.w/2,R.y+410,{s:14,w:700,c:'#3d444c',a:'center'});
  if(!pick){ctx.save();ctx.globalAlpha=.55+.45*Math.sin(S.t*4);txt(ctx,'👆 tap a card',440,560,{s:20,w:700,a:'center',c:C.ink});ctx.restore();}
  else txt(ctx,'Same goal both times: keep the dangerous part away from people.',440,560,{s:17,w:700,a:'center',c:C.ink});
  Who.panel(ctx,'Two ways to destroy it',[['🇺🇸','Iowa: 68 barrels'],['⚠️','stored 20+ years'],['🚫','too unstable to move'],['📡','EPA air monitors'],['🦠','Pueblo: neutralize'],['♻️','then microbes'],['✅','done June 2023']],['Sources: EPA, Army, Iowa HHS (2026);','Army ACWA / Bechtel (2023).']);}

/* ---------- tell-it pictures ---------- */
const fr=fn=>ctx=>{ctx.save();ctx.beginPath();ctx.rect(0,0,300,193.3);ctx.clip();ctx.fillStyle='#f4f6f8';ctx.fillRect(0,0,300,194);fn(ctx);ctx.restore();};
const FRAMES=[
 {label:'68 old barrels of lead azide are too unstable to move',draw:fr(ctx=>{field(ctx,0,0,300,194);for(let i=0;i<7;i++)barrel(ctx,60+i*30,140,.7,1,i%2);})},
 {label:'The blast turns the azide into nitrogen gas, but the lead stays lead',draw:fr(ctx=>drawIons(ctx,null,150,110,.32,5))},
 {label:'Lead is 71% of the mass, so about 7,100 lb of lead is set loose',draw:fr(ctx=>{ctx.fillStyle='#6f7781';rr(ctx,20,80,260*FPB,40,6);ctx.fill();ctx.fillStyle=C.n;rr(ctx,20+260*FPB+4,80,260*(1-FPB)-4,40,6);ctx.fill();txt(ctx,'Pb 71%',30,106,{s:16,w:800,c:'#fff'});txt(ctx,'N 29%',214,106,{s:13,w:800,c:'#fff'});})},
 {label:'Big grains fall close; tiny ones ride the wind far and thin',draw:fr(ctx=>{ctx.fillStyle='#cfe3f2';ctx.fillRect(0,0,300,150);ctx.fillStyle=C.grass;ctx.fillRect(0,150,300,44);[[4,40],[2.5,140],[1.5,260]].forEach(([r,x],k)=>{for(let i=0;i<8;i++){ctx.fillStyle='rgba(60,62,68,.85)';ctx.beginPath();ctx.arc(lerp(20,x,i/7),lerp(30,148,i/7),r,0,7);ctx.fill();}});})},
 {label:'Wet-clean what kids touch; never dry-sweep lead dust',draw:fr(ctx=>{ctx.fillStyle=C.grass;ctx.fillRect(0,120,300,74);ctx.fillStyle='#e7b22b';ctx.beginPath();ctx.moveTo(80,60);ctx.lineTo(200,150);ctx.lineTo(196,158);ctx.lineTo(76,68);ctx.fill();txt(ctx,'🧽',150,92,{s:38,a:'center',b:'middle'});})},
 {label:'Monitors check the air, soil and water afterward',draw:fr(ctx=>{field(ctx,0,0,300,194);[[60,150],[150,130],[240,150]].forEach(([x,y])=>{ctx.fillStyle='#e9edf1';rr(ctx,x-16,y-30,32,34,4);ctx.fill();ctx.strokeStyle='#7d858d';ctx.stroke();ctx.fillStyle='#1d2228';rr(ctx,x-12,y-26,24,12,2);ctx.fill();txt(ctx,'0',x,y-16,{s:11,w:800,c:'#5ee08a',a:'center'});});})}];

/* ---------- chapters ---------- */
const PICK=['None: the explosion destroyed it','Less: most of it burned away like fuel','All of it, now as tiny bits of lead dust','None: it turned into a new, safe element'];
Story.start({
  id:'lead',title:'Can you blow up lead?',W,H,labHref:'../index.html#percentcomp',
  about:'<p><b>What is real.</b> Lead azide is Pb(N₃)₂: a lead ion with two azide ions. When it goes off it becomes lead and nitrogen gas, Pb(N₃)₂ → Pb + 3 N₂. With Pb = 207.2 and N = 14.007 g/mol, lead is 71.1% of the mass. The Iowa stockpile was nearly 5 tons (about 10,000 lb) in 68 barrels, detonated where it sat on Nov 25, 2026 because it was too unstable to move. The cleaning advice is from the Iowa HHS fact sheet. EPA reported no airborne lead detected by its monitors after the blast; soil, dust and water results were still coming when this page was written (Nov 29, 2026).</p><p><b>What is simplified.</b> The ion picture is not to scale and one drawing stands for an enormous number of formula units. Fall speeds use Stokes’ law for lead spheres in still air; real smoke is lead oxide, irregular and clumped, and the 300 m plume height is a round number, so the distances in step 4 are a model, not the Army’s plume forecast. The Pueblo plant handled mustard agent, not lead azide; it is shown as the other way a dangerous stockpile can be destroyed when it can be handled safely.</p>',
  tell:{frames:FRAMES,terms:['lead|Pb','nitrogen|N₂','conservation|conserved|cannot be destroyed|can’t be destroyed','71|percent|mass','dust|particle','wind','wet|soap'],
    nudge:'For each picture ask: what had to happen just before this could happen?',
    done:'<b>That is the story.</b> Now tell it in your own words.',
    prompt:'The Army blew up 5 tons of lead azide. Where did the lead go, and what keeps people safe from it? Tell the story. Use “because” and “so”.',placeholder:'Lead azide is lead plus nitrogen… when it goes off… because… so…'},
  chapters:[
  {rail:'The question',title:'Nearly 5 tons, blown up on purpose',
   predict:{key:'how',q:'On Nov 25, 2026 the Army blew up nearly 5 tons of old lead azide in Iowa. After the blast, how much lead was left in the world?',opts:PICK,right:2,after:'<b>Locked in.</b> Step 2 shows you.'},
   text:'<p class="why">Take your best guess. Schools nearby closed and people were told to stay inside.</p>',alt:'An explosion is a fast chemical reaction. Ask yourself: can a chemical reaction make atoms disappear, or only rearrange them?',
   draw(ctx,S){field(ctx,0,0,880,H);for(let i=0;i<BARRELS;i++){const col=i%17,row=Math.floor(i/17);barrel(ctx,90+col*42+(row%2)*20,370+row*46,.6+row*.08,1,i%4===1);}
     pill(ctx,'68 barrels · nearly 5 tons · stored 20+ years',440,60,{s:18,bg:'rgba(255,255,255,.92)',bd:C.ink});
     txt(ctx,'Iowa Army Ammunition Plant, Middletown, Iowa',440,110,{s:16,w:600,c:'#2f4656',a:'center',halo:4});
     Who.panel(ctx,'In the news',[['📰','Nov 2026'],['🧨','lead azide: a primer'],['⚠️','degraded, too unstable'],['🚚','unsafe to move'],['💥','detonated in place'],['🏫','schools closed nearby']],['Sources: EPA, Army, Iowa HHS,','news reports, Nov 2026.']);}},

  {rail:'Take it apart',title:'What the blast does to the atoms',live:true,
   text(S){const B=S.bl;if(!B.go)return 'Lead azide is a <b>lead ion</b> (Pb²⁺) held by two <b>azide ions</b> (N₃⁻, three nitrogen atoms in a row). <b>Set it off</b> and watch every atom.';
     if(B.t<4)return 'The azide ions fall apart. Nitrogen atoms pair up into <b>N₂</b>, the gas that already makes up 78% of the air. The lead ion takes back two electrons…';
     return 'Count them: <b>1 lead and 6 nitrogen before, 1 lead and 6 nitrogen after.</b> An explosion only rearranges atoms. The lead is not destroyed; it leaves as a lead atom, then lead dust. Pb(N₃)₂ → Pb + 3 N₂.';},
   alt:'Think of LEGO. You can smash a LEGO model apart, but every brick is still a brick. Atoms are the bricks. A chemical reaction, even an explosion, takes the model apart and builds new ones from the same bricks.',
   ui:[{type:'button',label:'💥 Set it off',pulse:true,act(S){S.bl.go=true;S.bl.t=0;},show:S=>!S.bl.go},{type:'button',label:'Put it back together',ghost:true,act(S){S.bl=newBlast();},show:S=>S.bl.go&&S.bl.t>4}],
   todo:[{t:'Set it off',ok:S=>S.bl.go},{t:'Watch to the end and count the atoms',ok:S=>S.bl.go&&S.bl.t>4.2}],
   strip:{terms:[{k:'r',html:'Pb(N₃)₂',note:'One lead ion and two azide ions: 1 Pb atom and 2 × 3 = 6 N atoms.'},{k:'pb',html:'Pb',note:'The same lead atom, now a neutral atom: it took back the 2 electrons. Lead is an element; no reaction can turn it into anything that is not lead.'},{k:'n',html:'3 N₂',note:'3 × 2 = 6 nitrogen atoms, paired as N₂ gas. Six N on each side: balanced.'}],ops:['→','+'],hint:'Tap each part of the equation.'},
   enter(S){S.bl=newBlast();},tick(S,dt){if(S.bl.go)S.bl.t+=dt;},
   draw(ctx,S){bg(ctx);drawIons(ctx,S,440,300,1);
     Who.panel(ctx,'Count the atoms',[['⚪','lead before: 1'],['🔵','nitrogen before: 6'],['➡️',''],['⚪','lead after: '+(S.bl.t>3?1:'?')],['🔵','nitrogen after: '+(S.bl.t>3?6:'?')]],['Drawing not to scale.']);}},

  {rail:'How much lead',title:'How much of it is lead?',live:true,
   text(S){const nb=S.v.nb,lb=LB*nb/BARRELS;return 'One lead atom weighs <b>207.2</b> (in atomic mass units); six nitrogens weigh 6 × 14.0 = 84.0. So lead is 207.2 ÷ 291.2 = <b>71.1%</b> of lead azide by mass. '+
     (nb<BARRELS?'Slide to all 68 barrels.':'All 68 barrels, about 10,000 lb: about <b>'+Math.round(LB*FPB).toLocaleString()+' lb of lead</b> set loose. The nitrogen just joins the air.');},
   alt:'If a bag of trail mix is 71% peanuts by weight, then 10 lb of trail mix holds 7.1 lb of peanuts. Lead azide is 71% lead by weight.',
   ui:[{type:'range',key:'nb',min:1,max:BARRELS,step:1,val:1,label:'Barrels',fmt:v=>v+(v===1?' barrel':' barrels'),stops:[{v:1,l:'1'},{v:34,l:'half'},{v:68,l:'all 68'}]},
       {type:'button',label:'Split lead from nitrogen',act(S){S.v.splitGo=1;},show:S=>!S.v.splitGo}],
   todo:[{t:'Tap each number in the formula strip',ok:S=>S.v.termsHit&&S.v.termsHit.a&&S.v.termsHit.b&&S.v.termsHit.c},{t:'Slide to all 68 barrels',ok:S=>S.v.nb>=BARRELS},{t:'Split lead from nitrogen',ok:S=>S.v.split>.9}],
   strip:{terms:[{k:'a',html:'207.2',note:'Mass of one lead atom (atomic mass units). From the periodic table.'},{k:'b',html:'207.2 + 6 × 14.0',note:'Mass of one Pb(N₃)₂: one lead plus six nitrogens = 291.2.'},{k:'c',html:'0.711 = 71.1%',note:'The fraction of the mass that is lead. Multiply by any amount of lead azide to get the lead in it.'}],ops:['÷','='],hint:'Tap each number: mass percent = part ÷ whole.'},
   enter(S){S.v.nb=1;S.v.split=0;S.v.splitGo=0;},tick(S,dt){if(S.v.splitGo)S.v.split=Math.min(1,(S.v.split||0)+dt*.8);},
   draw(ctx,S){bg(ctx);massPanel(ctx,S,S.v.nb);
     Who.panel(ctx,'The math',[['⚪','Pb = 207.2'],['🔵','N = 14.0'],['➗','207.2 ÷ 291.2'],['🟰','71.1% lead'],['🛢️',Math.round(LB*S.v.nb/BARRELS).toLocaleString()+' lb azide'],['⚪',Math.round(LB*S.v.nb/BARRELS*FPB).toLocaleString()+' lb lead']],['Atomic masses: IUPAC.']);}},

  {rail:'Where it goes',title:'Where does the lead dust land?',live:true,
   text(S){const P=S.pl,L=P.last;if(!L)return 'The blast throws lead dust high into the air. Pick a grain size and <b>drop a puff</b>. Watch where it lands.';
     return 'A '+L.d+' µm lead grain falls about <b>'+(L.v<.01?(L.v*1000).toFixed(1)+' mm/s':L.v.toFixed(2)+' m/s')+'</b>, so from 300 m up it takes '+(L.tf<120?Math.round(L.tf)+' s':L.tf<7200?Math.round(L.tf/60)+' min':Math.round(L.tf/3600)+' h')+' to land and rides the wind about <b>'+fmtKm(L.km)+'</b>. '+
       (Object.keys(P.tried).length<3?'Try another size.':'Fall speed goes with <b>size squared</b>: 5× smaller falls 25× slower and lands 25× farther away, spread thin over far more ground.');},
   alt:'Drop a pebble and a feather in the wind. The pebble lands at your feet; the feather drifts across the yard. Tiny dust grains are like the feather: air pushes back hard on them compared with their weight.',
   ui:[{type:'seg',key:'d',val:50,label:'Grain size',opts:SIZES},{type:'range',key:'wind',min:1,max:10,step:1,val:5,label:'Wind speed',fmt:v=>v+' m/s'},
       {type:'button',label:'Drop a puff',pulse:true,act(S){puff(S.pl,S.v.d,S.v.wind);}},{type:'button',label:'Clear the ground',ghost:true,act(S){S.pl=plumeState();}}],
   todo:[{t:'Drop all three grain sizes',ok:S=>Object.keys(S.pl.tried).length>=3},{t:'Change the wind and drop again',ok:S=>S.pl.last&&S.pl.last.wind!==5}],
   enter(S){S.pl=plumeState();S.v.d=50;S.v.wind=5;},tick(S,dt){plumeTick(S.pl,dt);},
   draw(ctx,S){bg(ctx);drawPlume(ctx,S);const L=S.pl.last;
     Who.panel(ctx,'One grain of lead',[['📏','size: '+(L?L.d:S.v.d)+' µm'],['⬇️','falls: '+(L?(L.v<.01?(L.v*1000).toFixed(1)+' mm/s':L.v.toFixed(2)+' m/s'):'?')],['⏱️','time to land: '+(L?(L.tf<120?Math.round(L.tf)+' s':L.tf<7200?Math.round(L.tf/60)+' min':Math.round(L.tf/3600)+' h'):'?')],['💨','wind: '+S.v.wind+' m/s'],['📍','lands: '+(L?fmtKm(L.km):'?')],['🧮','distance = time × wind']],['Model: Stokes’ law, lead spheres,','still air, 300 m start.']);}},

  {rail:'Clean it up',title:'The day after: what you can do',live:true,
   text(S){const Y=S.yd,n=touchable(Y);if(Y.swept&&!Y.sweptSeen){Y.sweptSeen=1;}
     if(Y.swept&&!Y.wet)return 'The broom threw the dust back into the air, and it landed again. Dry sweeping spreads lead dust. Switch to the <b>wet sponge</b>.';
     if(!Y.wet)return 'Officials said: stay inside 24 to 48 hours, then <b>wet-clean</b> with soap and water what kids touch. Pick a tool and tap a dusty surface. Try the broom once too.';
     return 'Water makes the tiny grains stick together and to the sponge, so they leave instead of flying. '+(n?'Lead dust kids could touch: <b>'+n+'</b> specks. Keep going.':'<b>Nothing left for little hands to pick up.</b> Kids are the reason: why is on the AnatomyLab page.');},
   alt:'Think of flour on a counter. Brush it with a dry hand and a white cloud goes everywhere. Wipe it with a damp cloth and it comes up in one smear. Lead dust behaves the same way.',
   ui:[{type:'seg',key:'tool',val:'wet',label:'Your tool',opts:[{v:'wet',l:'🧽 Wet sponge, soap'},{v:'dry',l:'🧹 Dry broom'}]}],
   todo:[{t:'Try the dry broom on one surface',ok:S=>S.yd.swept>0},{t:'Wet-clean the slide, windowsill and toy truck',ok:S=>S.yd.slide&&S.yd.sill&&S.yd.toys}],
   enter(S){S.yd=newYard();S.v.tool='dry';},tick(S,dt){yardTick(S.yd,dt);},
   click(S,x,y){const s=yardHit(x,y);if(s)clean(S.yd,s,S.v.tool);},
   draw(ctx,S){drawYard(ctx,S);const Y=S.yd;
     Who.panel(ctx,'Lead dust kids can touch',[['🛝','slide: '+Y.dust.slide.length],['🪟','windowsill: '+Y.dust.sill.length],['🚚','toy truck: '+Y.dust.toys.length],['🚗','car (wash it too): '+Y.dust.car.length],['💨','in the air: '+Y.air.length],['👶','total: '+touchable(Y)]],['Advice: Iowa HHS fact sheet,','Nov 2026.']);}},

  {rail:'Who did it',title:'Two ways to destroy a dangerous stockpile',live:true,
   links:[{t:'Iowa HHS fact sheet on the detonation',u:'https://hhs.iowa.gov/media/19822/download',d:'the official advice for families'},{t:'How Pueblo destroyed 780,000 chemical shells',u:'https://pueblo.bechtel.com/84-2/',d:'neutralization and microbes, step by step'},{t:'What does lead do inside a body? (Raider AnatomyLab)',u:'https://rjedtech.github.io/Raider-AnatomyLab/story/lead.html',d:'the sister story: why kids are hit hardest'},{t:'Why does lead jam an enzyme? (Raider BiochemLab)',u:'https://rjedtech.github.io/Raider-ChemLab/biochem/story/lead-enzyme.html',d:'lead in zinc’s seat, close up'}],
   text(S){const p=S.tw.pick;if(!p)return 'Both were Army stockpiles, and both were dangerous. The chemists’ first question: <b>can it be moved and opened safely?</b> Tap a card.';
     if(p==='no')return 'Iowa: no. So the Army blew it up where it sat, picked a day with good wind, kept people inside, and ringed it with air monitors. As of Nov 27 the EPA reported <b>zero airborne lead detected</b>; soil and dust results were still coming. Now tap the other card.';
     return 'Pueblo, Colorado: yes. Robots opened each shell, hot water and a caustic broke the poison down, and microbes finished the job, leaving mostly salt and water. It took 8 years, but <b>nothing was spread</b>. Chemistry kept the hazard inside the plant.';},
   alt:'When a dangerous thing can be handled, chemists keep it inside and break it down slowly. When it is too dangerous to touch, the only choice left is to destroy it where it is and protect people from what comes out.',
   ui:[{type:'seg',key:'tw',val:'',label:'Can it be moved and opened safely?',opts:[{v:'no',l:'No (Iowa)'},{v:'yes',l:'Yes (Pueblo)'}],on(S,v){S.tw.pick=v;S.tw.t=0;S.tw.seen[v]=1;}}],
   todo:[{t:'Tap both cards',ok:S=>S.tw.seen.no&&S.tw.seen.yes}],
   enter(S){S.tw={pick:null,t:0,seen:{}};S.v.tw='';},tick(S,dt){S.tw.t+=dt;},
   click(S,x,y){if(y>70&&y<490){const v=x<450?'no':x<880?'yes':null;if(v){S.tw.pick=v;S.tw.t=0;S.tw.seen[v]=1;S.v.tw=v;}}},
   draw(ctx,S){drawTwo(ctx,S);}},

  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
