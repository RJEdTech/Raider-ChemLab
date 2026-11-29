/* Raider BiochemLab story: "Why does lead jam an enzyme?"  Enzymes, metal cofactors, inhibition and chelation, told through
   lead and ALAD, the second enzyme on the heme assembly line. Written Nov 29, 2026 (first BiochemLab story).
   Sister pages: Raider ChemLab "Can you blow up lead?" and Raider AnatomyLab "How does lead get into a kid's bones?"
   True to the real thing: heme is built in eight enzyme steps. ALAD (δ-aminolevulinic acid dehydratase, also called
   porphobilinogen synthase) joins two ALA molecules into porphobilinogen (PBG). It is made of eight identical subunits and
   needs zinc, held in the active site by cysteine sulfur atoms. Lead (Pb²⁺) binds those sulfurs and pushes zinc out; with lead
   in the seat the enzyme stalls, ALA builds up, and less heme is made. Lead also blocks ferrochelatase (the last step, which puts
   iron into the ring); the ring then picks up zinc instead, so zinc protoporphyrin (ZPP) rises, a blood test sign of lead.
   ALAD is the most sensitive of lead's heme targets (ATSDR; CDC HuGE review; Warren et al.; Jaffe). Chelating drugs such as
   succimer (DMSA) carry sulfur groups that grab lead and are used for children with high blood lead.
   Simplified: the enzyme is drawn as one subunit with a pocket, not its real fold; ALA and PBG are drawn as small ball models;
   the jam fraction and the output rate are a model (fraction jammed = lead ÷ (lead + a constant)), not measured values. */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const W=1200,H=600;
const C={ink:'#26262b',soft:'#62626a',rj:'#C11430',prot:'#9fb8d8',protD:'#5e7ea8',zn:'#8f96a3',pb:'#4b525b',s:'#e0b82e',ala:'#2f9e6a',pbg:'#7a3b9a',heme:'#b3262f',fe:'#b5651d'};
const bg=(ctx,c)=>{ctx.fillStyle=c||'#f4f6f8';ctx.fillRect(0,0,W,H);};
function ball(ctx,x,y,r,base,hi,a){ctx.save();ctx.globalAlpha=a==null?1:a;const g=ctx.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,hi||'#fff');g.addColorStop(1,base);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=1;ctx.stroke();ctx.restore();}
/* ALA (5-aminolevulinic acid) as a small chain: N-C-C(=O)-C-C-C(OOH) */
function ala(ctx,x,y,s,a){s=s||1;ctx.save();ctx.globalAlpha=a==null?1:a;ctx.translate(x,y);ctx.scale(s,s);const pts=[[-24,0],[-12,-6],[0,0],[12,-6],[24,0]];
  ctx.strokeStyle='#5b6470';ctx.lineWidth=3;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
  ball(ctx,-32,4,6,'#3c6fd1','#bcd0f6');pts.forEach(p=>ball(ctx,p[0],p[1],5.5,'#4a4f57','#c9cdd3'));ball(ctx,-12,-18,5.5,'#d23b2f','#f5b2ab');ball(ctx,32,4,5.5,'#d23b2f','#f5b2ab');ctx.restore();}
/* PBG: a five-membered ring (pyrrole) with two arms */
function pbg(ctx,x,y,s,a){s=s||1;ctx.save();ctx.globalAlpha=a==null?1:a;ctx.translate(x,y);ctx.scale(s,s);const R=14,p=[...Array(5)].map((_,i)=>[Math.cos(-Math.PI/2+i*1.2566)*R,Math.sin(-Math.PI/2+i*1.2566)*R]);
  ctx.strokeStyle='#5b6470';ctx.lineWidth=3;ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.stroke();
  ctx.beginPath();ctx.moveTo(p[1][0],p[1][1]);ctx.lineTo(p[1][0]+16,p[1][1]-6);ctx.moveTo(p[4][0],p[4][1]);ctx.lineTo(p[4][0]-16,p[4][1]-6);ctx.stroke();
  p.forEach((q,i)=>ball(ctx,q[0],q[1],5.5,i===3?'#3c6fd1':'#4a4f57',i===3?'#bcd0f6':'#c9cdd3'));ctx.restore();}
function hemeRing(ctx,x,y,s,metal){s=s||1;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle='#8a2a2a';ctx.lineWidth=4;
  for(let i=0;i<4;i++){const a=i*Math.PI/2,cx=Math.cos(a)*24,cy=Math.sin(a)*24;ctx.beginPath();ctx.arc(cx,cy,10,0,7);ctx.stroke();}
  ctx.beginPath();ctx.arc(0,0,30,0,7);ctx.stroke();ball(ctx,0,0,9,metal==='zn'?C.zn:C.fe,metal==='zn'?'#e3e6ea':'#f2c08a');
  txt(ctx,metal==='zn'?'Zn':'Fe',0,4,{s:9,w:800,c:'#fff',a:'center'});ctx.restore();}

/* ---------- step 2: the heme assembly line ---------- */
const STN=['1 ALAS','2 ALAD','3','4','5','6','7','8 FECH'],LX=60,LY=250,LW=800;
function line(ctx,S,jam){const sp=LW/STN.length;
  ctx.fillStyle='#d5d9de';rr(ctx,LX-10,LY+30,LW+20,16,8);ctx.fill();
  STN.forEach((n,i)=>{const x=LX+i*sp+sp/2,hot=i===1;ctx.fillStyle=hot?'#fff3c4':'#fff';rr(ctx,x-40,LY-70,80,90,12);ctx.fill();ctx.lineWidth=hot?3:1.5;ctx.strokeStyle=hot?'#c79a00':'#9aa1ab';ctx.stroke();
    ball(ctx,x,LY-30,22,hot&&jam?'#7b8592':C.protD,'#cfe0f5');txt(ctx,n,x,LY+6,{s:13,w:700,c:C.ink,a:'center'});
    if(hot&&jam){ball(ctx,x,LY-30,9,C.pb,'#c9ced4');txt(ctx,'Pb',x,LY-27,{s:8,w:800,c:'#fff',a:'center'});}});
  const t=S.t,rate=jam?.15:1;
  // molecules riding the line
  for(let k=0;k<10;k++){const u=((t*.08*rate+k/10)%1),x=LX+u*LW;if(u<1/8)ala(ctx,x,LY+20,.55);else if(u<.95)pbg(ctx,x,LY+18,.55);else hemeRing(ctx,x,LY+18,.45);}
  if(jam){for(let k=0;k<12;k++)ala(ctx,LX+40+(k%6)*12,LY+60+Math.floor(k/6)*18,.5);txt(ctx,'ALA piling up',LX+80,LY+110,{s:14,w:700,c:C.rj,a:'center'});}
  // hemoglobin in a red cell at the end
  const rbcA=jam?.35:1;ctx.save();ctx.globalAlpha=rbcA;ctx.fillStyle=C.heme;ctx.beginPath();ctx.ellipse(700,470,70,40,0,0,7);ctx.fill();ctx.fillStyle='rgba(120,20,20,.6)';ctx.beginPath();ctx.ellipse(700,470,30,15,0,0,7);ctx.fill();ctx.restore();
  txt(ctx,'red blood cell: '+(jam?'pale, less hemoglobin':'full of hemoglobin'),700,540,{s:14,w:700,c:C.ink,a:'center'});
  arrow(ctx,LX+LW,LY+20,720,430,{c:'#8a2a2a',lw:3});txt(ctx,'heme + protein = hemoglobin',700,410,{s:13,c:C.soft,a:'right'});}

/* ---------- steps 3-5: inside ALAD ---------- */
const AX=430,AY=300;
function pocket(ctx,S,E){// protein surface
  ctx.save();const g=ctx.createRadialGradient(AX-80,AY-120,40,AX,AY,360);g.addColorStop(0,'#d9e6f6');g.addColorStop(1,C.prot);ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(60,560);ctx.bezierCurveTo(40,300,120,120,260,90);ctx.lineTo(330,90);ctx.bezierCurveTo(360,200,380,230,AX-60,AY-10);ctx.bezierCurveTo(AX-40,AY+40,AX+40,AY+40,AX+60,AY-10);
  ctx.bezierCurveTo(AX+100,230,520,200,540,90);ctx.lineTo(620,90);ctx.bezierCurveTo(760,120,840,300,820,560);ctx.closePath();ctx.fill();
  ctx.strokeStyle=C.protD;ctx.lineWidth=3;ctx.stroke();
  // ribbon hints of the protein chain
  ctx.strokeStyle='rgba(94,126,168,.35)';ctx.lineWidth=10;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(110+i*30,520-i*20);ctx.bezierCurveTo(200+i*20,400,150+i*30,300,240+i*10,200);ctx.stroke();ctx.beginPath();ctx.moveTo(770-i*30,520-i*20);ctx.bezierCurveTo(680-i*20,400,730-i*30,300,640-i*10,200);ctx.stroke();}
  ctx.restore();
  txt(ctx,'ALAD enzyme (one of its 8 parts)',AX,560,{s:15,w:700,c:'#2f4a6e',a:'center'});
  // the three cysteine sulfurs holding the metal
  const SP=[[AX-34,AY+20],[AX,AY+40],[AX+34,AY+20]];ctx.strokeStyle='#8e7a2a';ctx.lineWidth=3;
  SP.forEach(([x,y])=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(x-AX)*.8,y+30);ctx.stroke();});
  const m=E.metal,mx=AX+(m.x||0),my=AY-2+(m.y||0);
  SP.forEach(([x,y])=>{ctx.save();ctx.setLineDash([4,3]);ctx.strokeStyle='rgba(120,100,30,.7)';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(mx,my);ctx.stroke();ctx.restore();ball(ctx,x,y,11,C.s,'#fff3b0');txt(ctx,'S',x,y+4,{s:10,w:800,c:'#5a4a10',a:'center'});});
  if(m.k==='zn'){ball(ctx,mx,my,13,C.zn,'#eef0f3');txt(ctx,'Zn',mx,my+4,{s:10,w:800,c:'#fff',a:'center'});}
  else if(m.k==='pb'){ball(ctx,mx,my,15.5,C.pb,'#c9ced4');txt(ctx,'Pb',mx,my+4,{s:10,w:800,c:'#fff',a:'center'});
    // lead's lone pair pushes into the pocket
    ctx.fillStyle='rgba(193,20,48,.25)';ctx.beginPath();ctx.ellipse(mx,my-26,14,10,0,0,7);ctx.fill();}
  if(E.oldZn){ball(ctx,E.oldZn.x,E.oldZn.y,13,C.zn,'#eef0f3',E.oldZn.a);txt(ctx,'Zn',E.oldZn.x,E.oldZn.y+4,{s:10,w:800,c:'#fff',a:'center'});}}
function newEnz(){return {metal:{k:'zn'},made:0,jam:false,cyc:0,ph:0,subs:[],out:[],oldZn:null,lead:[],chel:null,freed:false};}
function enzTick(E,dt,on){E.cyc+=dt;
  if(E.jam){if(E.subs.length<2)E.subs.push({x:AX+(E.subs.length?60:-60),y:150,a:1});}
  else if(on){E.ph+=dt;const P=E.ph%2.4;
    if(P<.05&&!E.subs.length){E.subs=[{x:AX-200,y:120},{x:AX+200,y:120}];}
    if(P>=2.2&&E.subs.length){E.subs=[];E.out.push({x:AX,y:AY-60,t:0});E.made++;}}
  E.out.forEach(o=>{o.t+=dt;o.y-=dt*90;o.x+=dt*40;});E.out=E.out.filter(o=>o.t<3);
  if(E.oldZn){E.oldZn.x+=dt*120;E.oldZn.y-=dt*40;E.oldZn.a=Math.max(0,E.oldZn.a-dt*.4);if(E.oldZn.a<=0)E.oldZn=null;}
  E.lead.forEach(L=>{if(L.st==='in'){L.u=Math.min(1,L.u+dt*.7);L.x=lerp(L.x0,AX,ease(L.u));L.y=lerp(L.y0,AY-2,ease(L.u));if(L.u>=1){L.st='seat';E.metal={k:'pb'};E.jam=true;E.oldZn={x:AX,y:AY-2,a:1};}}});
  E.lead=E.lead.filter(L=>L.st!=='seat');
  if(E.chel){const c=E.chel;c.u=Math.min(1,c.u+dt*.6);if(c.u>=.5&&!c.got){c.got=true;E.metal={k:'none'};}
    if(c.u>=1&&!E.freed){E.freed=true;E.zn2=1;}}
  if(E.zn2){E.zn2=Math.max(0,E.zn2-dt*.8);if(E.zn2===0){E.metal={k:'zn'};E.jam=false;E.zn2=null;E.ph=0;}}}
function drawEnz(ctx,S,E){pocket(ctx,S,E);const P=E.ph%2.4;
  // substrates coming into the pocket and joining
  if(!E.jam&&E.subs.length){const u=ease(clamp(P/1.2,0,1)),j=ease(clamp((P-1.3)/.8,0,1));
    if(j<.6){ala(ctx,lerp(AX-200,AX-34,u),lerp(120,AY-48,u),1,1-j);ala(ctx,lerp(AX+200,AX+34,u),lerp(120,AY-48,u),1,1-j);}
    if(j>.3){pbg(ctx,AX,AY-50,1.2,j);}
    if(P>.9&&P<1.6){ctx.save();ctx.globalAlpha=.6+.4*Math.sin(S.t*12);ctx.strokeStyle='#f2b705';ctx.lineWidth=3;ctx.beginPath();ctx.arc(AX,AY-30,30,0,7);ctx.stroke();ctx.restore();}}
  if(E.jam){E.subs.forEach((s,k)=>{ala(ctx,s.x,s.y+Math.sin(S.t*3+k)*6,1);});pill(ctx,'can’t fit or react',AX,120,{s:14,bg:'#fff',bd:C.rj,c:C.rj});}
  E.out.forEach(o=>pbg(ctx,o.x,o.y,1.1,1-o.t/3));
  E.lead.forEach(L=>{ball(ctx,L.x,L.y,15.5,C.pb,'#c9ced4');txt(ctx,'Pb',L.x,L.y+4,{s:10,w:800,c:'#fff',a:'center'});});
  if(E.chel){const c=E.chel,u=c.u,x=lerp(760,AX,Math.min(1,u*2)),y=lerp(100,AY-2,Math.min(1,u*2)),bx=u<.5?x:lerp(AX,760,(u-.5)*2),by=u<.5?y:lerp(AY-2,100,(u-.5)*2);
    // the chelator: a small molecule with two sulfur groups (succimer, DMSA) wrapping the lead
    ctx.strokeStyle='#5b6470';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(bx-30,by+20);ctx.lineTo(bx-14,by-14);ctx.lineTo(bx+14,by-14);ctx.lineTo(bx+30,by+20);ctx.stroke();
    ball(ctx,bx-30,by+20,6,'#d23b2f','#f5b2ab');ball(ctx,bx+30,by+20,6,'#d23b2f','#f5b2ab');ball(ctx,bx-14,by-14,9,C.s,'#fff3b0');ball(ctx,bx+14,by-14,9,C.s,'#fff3b0');
    if(c.got){ball(ctx,bx,by+2,15.5,C.pb,'#c9ced4');txt(ctx,'Pb',bx,by+6,{s:10,w:800,c:'#fff',a:'center'});}
    txt(ctx,'succimer (DMSA)',bx,by-34,{s:13,w:700,c:C.ink,a:'center',halo:4});}
  if(E.zn2!=null&&E.zn2>0){const u=1-E.zn2;ball(ctx,lerp(860,AX,u),lerp(540,AY-2,u),13,C.zn,'#eef0f3');}}

/* ---------- tell-it pictures ---------- */
const fr=fn=>ctx=>{ctx.save();ctx.beginPath();ctx.rect(0,0,300,193.3);ctx.clip();ctx.fillStyle='#f4f6f8';ctx.fillRect(0,0,300,194);fn(ctx);ctx.restore();};
const mini=(ctx,metal,jam)=>{ctx.fillStyle=C.prot;rr(ctx,40,60,220,130,40);ctx.fill();ctx.fillStyle='#f4f6f8';ctx.beginPath();ctx.arc(150,60,40,0,Math.PI);ctx.fill();
  [[126,104],[150,116],[174,104]].forEach(([x,y])=>ball(ctx,x,y,8,C.s,'#fff3b0'));if(metal)ball(ctx,150,90,metal==='pb'?12:10,metal==='pb'?C.pb:C.zn,'#eef0f3');};
const FRAMES=[
 {label:'Heme is built on an 8-step enzyme assembly line',draw:fr(ctx=>{for(let i=0;i<8;i++)ball(ctx,24+i*36,90,13,C.protD,'#cfe0f5');ctx.fillStyle='#d5d9de';ctx.fillRect(10,110,280,8);hemeRing(ctx,260,160,.6);})},
 {label:'ALAD uses zinc to join two ALA into PBG',draw:fr(ctx=>{mini(ctx,'zn');ala(ctx,100,40,.8);ala(ctx,200,40,.8);})},
 {label:'Lead grabs zinc’s sulfur seat and pushes zinc out',draw:fr(ctx=>{mini(ctx,'pb');ball(ctx,250,40,10,C.zn,'#eef0f3');arrow(ctx,170,80,236,46,{c:C.soft});})},
 {label:'The jammed enzyme stops; ALA piles up and heme runs short',draw:fr(ctx=>{mini(ctx,'pb',1);for(let k=0;k<6;k++)ala(ctx,60+k*36,30,.6);})},
 {label:'Less heme: pale red blood cells, and a ZPP blood test signal',draw:fr(ctx=>{ctx.globalAlpha=.4;ctx.fillStyle=C.heme;ctx.beginPath();ctx.ellipse(110,100,60,34,0,0,7);ctx.fill();ctx.globalAlpha=1;hemeRing(ctx,220,100,.9,'zn');})},
 {label:'A chelator pulls the lead out, and zinc can return',draw:fr(ctx=>{mini(ctx,'zn');ball(ctx,250,40,12,C.pb,'#c9ced4');ball(ctx,236,28,7,C.s,'#fff3b0');ball(ctx,264,28,7,C.s,'#fff3b0');})}];

/* ---------- chapters ---------- */
const PICK=['Lead breaks red blood cells apart right away','Lead jams a machine that builds heme, the part of hemoglobin that holds iron','Lead uses up all the iron in her food','Lead makes her blood watery'];
const leadIn=E=>{if(E.jam||E.lead.length)return;E.lead.push({x0:AX+300,y0:100,x:AX+300,y:100,u:0,st:'in'});};
Story.start({
  id:'lead-enzyme',title:'Why does lead jam an enzyme?',W,H,labHref:'../index.html',endLabel:'Back to BiochemLab',
  about:'<p><b>What is real.</b> Heme is built in eight enzyme steps. ALAD, the second, joins two δ-aminolevulinic acid (ALA) molecules into porphobilinogen (PBG); it has eight identical parts and needs zinc, held by cysteine sulfur atoms. Lead binds those sulfurs and displaces the zinc, so the enzyme stalls and ALA builds up. Lead also blocks the last step (ferrochelatase), so the ring takes zinc instead of iron: zinc protoporphyrin (ZPP) rises in the blood. Succimer (DMSA) is a chelating drug with sulfur groups that grab lead. Sources: ATSDR Toxicological Profile for Lead; CDC HuGE review of ALAD and lead.</p><p><b>What is simplified.</b> The enzyme is a cartoon pocket, not its real fold; ALA, PBG and heme are small ball sketches. The “how jammed” numbers in step 5 come from a simple model (jammed share = lead ÷ (lead + a constant)), not from measurements. Chelation is a medical treatment decided by doctors; it also pulls out some useful metals, which is one reason it is not used for low levels.</p>',
  tell:{frames:FRAMES,terms:['enzyme','zinc|Zn','lead|Pb','sulfur|S','active site|pocket|seat','heme|hemoglobin','inhibit|jam|block'],
    nudge:'For each picture ask: what had to happen just before this could happen?',
    done:'<b>That is the story.</b> Now tell it in your own words.',
    prompt:'A child with high lead is pale and tired. Explain why, starting with one enzyme. Use “because” and “so”.',placeholder:'ALAD is an enzyme that… it needs zinc… lead… because… so…'},
  chapters:[
  {rail:'The question',title:'Pale and tired, with plenty of iron',
   predict:{key:'why',q:'A girl with a high blood lead level is pale and tired: her blood carries too little oxygen. She eats plenty of iron. What is lead doing?',opts:PICK,right:1,after:'<b>Locked in.</b> Steps 2 to 4 show you.'},
   text:'<p class="why">Take your best guess. Doctors have used this clue for decades.</p>',
   alt:'Hemoglobin carries oxygen. Its oxygen-holding part, heme, has to be built by the body, step by step. What if one step broke?',
   draw(ctx,S){bg(ctx);for(let i=0;i<14;i++){const x=80+(i%7)*110,y=170+Math.floor(i/7)*170+Math.sin(S.t+i)*6,pale=i%2;ctx.save();ctx.globalAlpha=pale?.4:1;ctx.fillStyle=C.heme;ctx.beginPath();ctx.ellipse(x,y,46,26,0,0,7);ctx.fill();ctx.fillStyle='rgba(110,20,20,.55)';ctx.beginPath();ctx.ellipse(x,y,20,9,0,0,7);ctx.fill();ctx.restore();}
     txt(ctx,'healthy red cells (deep red) and lead-affected cells (pale)',440,80,{s:17,w:700,c:C.ink,a:'center'});
     Who.panel(ctx,'Where this comes from',[['📰','Iowa lead blast, Nov 2026'],['🩸','lead in the blood'],['🧬','one enzyme, one metal'],['🔬','biochemistry: chem + bio']],['Sister pages: Raider ChemLab and','Raider AnatomyLab lead stories.']);}},

  {rail:'Assembly line',title:'Heme is built on an assembly line',live:true,
   text(S){return S.v.jam?'With lead in station 2, almost nothing gets past it. <b>ALA piles up</b> before the jam, and the red blood cell gets far less heme. One broken step stops the whole line.':
     'Your cells build heme in <b>8 steps</b>, each run by an enzyme. Station 2 is <b>ALAD</b>: it joins two small ALA molecules into a ring called PBG. Heme plus protein makes hemoglobin. Now <b>add lead</b>.';},
   alt:'Think of a sandwich line: bread, sauce, cheese, toppings, wrap. If the cheese person stops working, no sandwiches come out, and bread piles up in front of them.',
   ui:[{type:'seg',key:'jam',val:false,label:'Lead in the cell',opts:[{v:false,l:'No lead'},{v:true,l:'Add lead'}]}],
   todo:[{t:'Add lead and watch station 2',ok:S=>S.v.jam===true}],
   enter(S){S.v.jam=false;},
   draw(ctx,S){bg(ctx);line(ctx,S,S.v.jam);
     Who.panel(ctx,'The heme line',[['🏭','8 enzyme steps'],['⭐','step 2: ALAD'],['🔵','ALA + ALA → PBG'],['🔴','heme holds iron'],['🩸','heme + protein = hemoglobin']],['Simplified: only some molecules','are drawn.']);}},

  {rail:'Inside ALAD',title:'How the enzyme works',live:true,
   text(S){const E=S.ez;return !S.v.run?'Zoom into ALAD’s <b>active site</b>, the pocket where the work happens. At the bottom, three <b>sulfur</b> atoms (from the amino acid cysteine) hold one <b>zinc</b> ion. <b>Run the enzyme.</b>':
     'Two ALA molecules slide into the pocket. The zinc helps pull them into the right position and helps the reaction along, and out comes one PBG ring. The enzyme is not used up: it does it again and again. PBG made: <b>'+E.made+'</b>.';},
   alt:'An enzyme is like a mold with a helper inside. The mold holds the two pieces in exactly the right spot; the zinc helper makes them snap together fast.',
   ui:[{type:'button',label:'▶ Run the enzyme',pulse:true,act(S){S.v.run=1;S.ez.ph=0;},show:S=>!S.v.run}],
   todo:[{t:'Run the enzyme and make 3 PBG',ok:S=>S.ez.made>=3}],
   enter(S){S.ez=newEnz();S.v.run=0;},tick(S,dt){enzTick(S.ez,dt,S.v.run);},
   draw(ctx,S){bg(ctx);drawEnz(ctx,S,S.ez);
     Who.panel(ctx,'Active site',[['🟡','3 cysteine sulfurs (S)'],['⚪','1 zinc ion (Zn²⁺)'],['🟢','2 ALA in'],['🟣','1 PBG out'],['🔁','PBG made: '+S.ez.made]],['Cartoon: real enzyme folds are','far more complex.']);}},

  {rail:'Lead takes the seat',title:'Lead steals zinc’s seat',live:true,
   text(S){const E=S.ez;if(!E.jam&&!E.lead.length)return 'Lead is a 2+ ion like zinc, and it holds on to sulfur <b>even more tightly</b> than zinc does. <b>Send in a lead ion.</b>';
     if(!E.jam)return 'The lead ion heads for the sulfurs…';
     return 'Lead pushes zinc out and takes its seat. Lead is bigger and carries a lone pair of electrons that bulges into the pocket (red haze), so ALA <b>can’t fit or react</b>. The enzyme is jammed: this is <b>enzyme inhibition</b>.';},
   alt:'A key that fits the lock but won’t turn: lead goes into zinc’s spot, sits tight, and blocks the real key. The lock (the enzyme) is still there; it just can’t work.',
   ui:[{type:'button',label:'⚫ Send in a lead ion',pulse:true,act(S){leadIn(S.ez);},show:S=>!S.ez.jam&&!S.ez.lead.length}],
   todo:[{t:'Send in a lead ion',ok:S=>S.ez.jam}],
   enter(S){S.ez=newEnz();S.ez.ph=0;},tick(S,dt){enzTick(S.ez,dt,!S.ez.jam);},
   draw(ctx,S){bg(ctx);drawEnz(ctx,S,S.ez);const E=S.ez;
     Who.panel(ctx,'Who sits in the seat',[['⚪','zinc: 2+, smaller'],['⚫','lead: 2+, bigger + lone pair'],['🟡','sulfur grips lead tighter'],['🚫','enzyme: '+(E.jam?'jammed':'working')],['🔁','PBG made: '+E.made]],['Ionic radii (Shannon 1976): Zn²⁺','60–74 pm, Pb²⁺ about 119 pm.']);}},

  {rail:'The effects',title:'One jammed enzyme, a whole body affected',live:true,
   text(S){const L=S.v.lead,f=L/(L+3),act=Math.round(100*(1-f));return 'Slide the lead level. The more lead, the larger the share of ALAD molecules jammed: working enzyme <b>'+act+'%</b>. '+
     (L<2?'':'Less heme means less hemoglobin and paler cells (anemia). The piled-up ALA is itself harmful to nerves. And at the last step the ring grabs zinc instead of iron: doctors test for this <b>zinc protoporphyrin (ZPP)</b>.');},
   alt:'Like a factory where more and more workers are blocked: the more blocks, the fewer finished products and the bigger the pile of half-made parts.',
   ui:[{type:'range',key:'lead',min:0,max:20,step:1,val:0,label:'Lead in the cell (model units)',fmt:v=>v===0?'none':v<5?'low':v<12?'medium':'high',stops:[{v:0,l:'none'},{v:4,l:'low'},{v:10,l:'medium'},{v:20,l:'high'}]}],
   todo:[{t:'Slide to high',ok:S=>S.v.lead>=20}],
   enter(S){S.v.lead=0;},
   draw(ctx,S){bg(ctx);const L=S.v.lead,f=L/(L+3);
     // a field of 40 ALAD enzymes, the jammed ones gray with lead
     for(let i=0;i<40;i++){const x=70+(i%10)*50,y=90+Math.floor(i/10)*50,j=((i*37)%40)/40<f;ball(ctx,x,y,18,j?'#8b929b':C.protD,'#d8e4f4');if(j){ball(ctx,x,y,7,C.pb,'#c9ced4');}}
     txt(ctx,'ALAD enzymes in one cell (1 drawn = many)',320,60,{s:15,w:700,c:C.ink,a:'center'});
     // ALA backlog
     const n=Math.round(f*24);for(let k=0;k<n;k++)ala(ctx,620+(k%4)*50,90+Math.floor(k/4)*30,.7);txt(ctx,'ALA backlog',700,60,{s:15,w:700,c:C.rj,a:'center'});
     // red cells
     for(let k=0;k<5;k++){ctx.save();ctx.globalAlpha=1-f*.65;ctx.fillStyle=C.heme;ctx.beginPath();ctx.ellipse(110+k*120,400,48,26,0,0,7);ctx.fill();ctx.fillStyle='rgba(110,20,20,.55)';ctx.beginPath();ctx.ellipse(110+k*120,400,20,9,0,0,7);ctx.fill();ctx.restore();}
     txt(ctx,'red blood cells',350,450,{s:15,w:700,c:C.ink,a:'center'});
     hemeRing(ctx,760,400,1.2,L>4?'zn':'fe');txt(ctx,L>4?'ZPP: zinc in the ring':'heme: iron in the ring',760,470,{s:15,w:700,c:L>4?C.rj:C.ink,a:'center'});
     Who.panel(ctx,'What doctors see',[['⚙️','working ALAD: '+Math.round(100*(1-f))+'%'],['🟢','ALA: '+(f<.3?'normal':'high')],['🩸','hemoglobin: '+(f<.3?'normal':f<.7?'lower':'low')],['🧪','ZPP test: '+(L>4?'raised':'normal')],['🧠','ALA harms nerves']],['Model: jammed = lead ÷ (lead + 3).','Not real blood values.']);}},

  {rail:'Who helps',title:'Pulling the lead back out',live:true,
   links:[{t:'Why does lead jam ALAD? (Tufts lead poisoning project)',u:'https://sites.tufts.edu/leadpoisoning/?p=457',d:'the enzyme and its zinc, explained by students'},{t:'Can you blow up lead? (Raider ChemLab)',u:'https://rjedtech.github.io/Raider-ChemLab/story/lead.html',d:'where the Iowa lead went'},{t:'How does lead get into a kid’s bones? (Raider AnatomyLab)',u:'https://rjedtech.github.io/Raider-AnatomyLab/story/lead.html',d:'the whole-body story'}],
   text(S){const E=S.ez;if(!E.chel)return 'Doctors treat children with very high lead using <b>chelating drugs</b>. Succimer (DMSA) is a small molecule with two sulfur groups, built to grab lead tighter than the enzyme does. <b>Give the chelator.</b>';
     if(E.jam&&!E.chel.got)return 'The chelator reaches into the pocket…';
     if(!E.freed||E.jam)return 'It wraps the lead and carries it away; the kidneys send it out in urine.';
     return 'Zinc returns, and the enzyme works again: PBG made: <b>'+E.made+'</b>. Chelation is strong medicine with side effects, so doctors use it for high levels. For everyone else, the real cure is the one from the ChemLab and AnatomyLab pages: <b>keep lead out</b>.';},
   alt:'If lead is a sticky squatter in zinc’s seat, a chelator is a bouncer with an even stickier grip. It pulls the squatter out, and the rightful owner can sit back down.',
   ui:[{type:'button',label:'💊 Give the chelator',pulse:true,act(S){if(!S.ez.chel)S.ez.chel={u:0};},show:S=>!S.ez.chel}],
   todo:[{t:'Give the chelator',ok:S=>!!S.ez.chel},{t:'Watch the enzyme make PBG again',ok:S=>S.ez.freed&&!S.ez.jam&&S.ez.made>=1}],
   enter(S){S.ez=newEnz();S.ez.jam=true;S.ez.metal={k:'pb'};},tick(S,dt){enzTick(S.ez,dt,!S.ez.jam);},
   draw(ctx,S){bg(ctx);drawEnz(ctx,S,S.ez);const E=S.ez;
     Who.panel(ctx,'Chelation',[['🦀','chela = claw (Greek)'],['🟡','2 sulfur grips'],['⚫','grabs lead'],['🚽','out through the kidneys'],['⚪','zinc returns'],['🛡️','best plan: prevention']],['Sources: ATSDR; CDC. Treatment','decisions belong to doctors.']);}},

  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
