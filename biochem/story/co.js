/* Raider BiochemLab story: "Why does carbon monoxide kill?"  Binding, competition, equilibrium and half-life, told through
   hemoglobin and winter CO poisoning in Colorado. Written Nov 29, 2026.
   True to the real thing (StatPearls / NCBI Bookshelf; Medscape): CO binds hemoglobin with about 200-250 times the affinity of
   oxygen, forming carboxyhemoglobin (COHb), which lowers oxygen-carrying capacity and makes the remaining hemoglobin hold its
   oxygen more tightly (a left shift), so less oxygen reaches tissues. Unintentional CO exposure causes more than 100,000 ER
   visits, 14,000 hospitalizations and about 400 deaths a year in the U.S. Nonsmokers' COHb is usually under 2-3%; smokers can
   reach 8-10%. 100 ppm of CO gives about 16% COHb at equilibrium. COHb half-life is about 3-4 hours in room air and much
   shorter on 100% oxygen or in a hyperbaric chamber. Home CO alarms (UL 2034) must sound within 60-240 min at 70 ppm, 10-50 min
   at 150 ppm and 4-15 min at 400 ppm. Colorado's 2009 law requires CO alarms near sleeping areas in many homes with fuel-burning
   appliances or attached garages, passed after a family died of CO in Aspen in 2008.
   Simplified: COHb% uses the Haldane relation COHb/O₂Hb = 220 × [CO]/[O₂] with alveolar O₂ ≈ 13.5%; equilibrium takes hours;
   the delivery numbers in step 4 and the half-lives in step 5 (3.5 h, 1.2 h, 0.4 h) are round model values. */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const {bg,ball,atom,graph,frame,rbc}=BD;const C=BD.C;
const W=1200,H=600;
const M=220,ALV=135000;
const cohb=ppm=>{const r=M*ppm/ALV;return r/(1+r);};
function o2(ctx,x,y,s,a){atom(ctx,x-5*s,y,'O',6*s,a);atom(ctx,x+5*s,y,'O',6*s,a);}
function co(ctx,x,y,s,a){atom(ctx,x-5*s,y,'C',6*s,a);atom(ctx,x+5*s,y,'O',6*s,a);}
/* one hemoglobin: four subunits, each with a heme ring that holds O₂, CO or nothing */
function hb(ctx,x,y,s,seats){const P=[[-1,-1],[1,-1],[-1,1],[1,1]];P.forEach(([a,b],k)=>{const cx=x+a*16*s,cy=y+b*14*s;ctx.fillStyle=k<2?'#d98a8a':'#c96f78';ctx.beginPath();ctx.ellipse(cx,cy,17*s,15*s,0,0,7);ctx.fill();
  ctx.strokeStyle='#8a2a2a';ctx.lineWidth=1.5*s;ctx.beginPath();ctx.arc(cx,cy,6*s,0,7);ctx.stroke();ball(ctx,cx,cy,2.6*s,'#b5651d','#f2c08a');
  const st=seats[k];if(st==='o')o2(ctx,cx,cy-10*s,.7*s);else if(st==='c')co(ctx,cx,cy-10*s,.7*s);});}
function seatsFor(f,i){const n=Math.round(f*80);return [0,1,2,3].map(k=>(((i*4+k)*37)%80)<n?'c':'o');}
/* ---------- step 2: carry and drop ---------- */
function drawTrip(ctx,S){bg(ctx);const t=S.t%6,u=t<3?ease(t/3):1-ease((t-3)/3),x=lerp(170,710,u);
  // lungs and muscle
  ctx.fillStyle='#f3c6c6';ctx.beginPath();ctx.ellipse(110,260,80,130,0,0,7);ctx.fill();txt(ctx,'lungs',110,420,{s:16,w:800,c:'#8a2a2a',a:'center'});
  for(let i=0;i<6;i++)o2(ctx,80+(i%2)*50,170+i*30,1);
  ctx.fillStyle='#c98a7a';rr(ctx,700,140,160,260,30);ctx.fill();for(let k=0;k<6;k++){ctx.strokeStyle='rgba(120,50,40,.4)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(710,170+k*40);ctx.lineTo(850,170+k*40);ctx.stroke();}
  txt(ctx,'working muscle',780,420,{s:16,w:800,c:'#6b3a2a',a:'center'});
  ctx.strokeStyle='#d9a3a3';ctx.lineWidth=40;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(170,270);ctx.lineTo(710,270);ctx.stroke();ctx.lineCap='butt';
  const load=t<3?4:Math.round(lerp(4,3,ease((t-3)/.6)));const seats=[0,1,2,3].map(k=>k<load?'o':null);hb(ctx,x,270,1.8,seats);
  if(t>3&&t<4.2){o2(ctx,lerp(710,780,ease(t-3)),lerp(250,230,ease(t-3)),1.1);}
  txt(ctx,'hemoglobin: 4 seats, each a heme with one iron',440,90,{s:16,w:700,c:C.ink,a:'center'});
  txt(ctx,t<3?'in the lungs: fill all 4 seats with O₂':'at the muscle: drop off O₂, head back',440,500,{s:16,w:800,c:C.ink,a:'center'});}
/* ---------- step 3: CO in the air ---------- */
const LEVELS=[0,9,35,70,100,200,400,800];
function band(f){return f<.05?['normal (smokers can reach 8–10%)','#1f7a45']:f<.1?['usually no symptoms','#1f7a45']:f<.2?['headache, tiredness','#a77d16']:f<.3?['bad headache, dizziness, nausea','#e08a1e']:f<.5?['confusion, fainting: dangerous','#C11430']:['coma, death possible','#7a0d1f'];}
function drawAir(ctx,S){bg(ctx);const ppm=S.v.ppm,f=cohb(ppm);
  txt(ctx,'Air with '+ppm+' ppm CO (parts per million). After hours of breathing it:',440,40,{s:16,w:700,c:C.ink,a:'center'});
  for(let i=0;i<20;i++){const x=90+(i%5)*120,y=110+Math.floor(i/5)*80;hb(ctx,x,y,1,seatsFor(f,i));}
  const [msg,col]=band(f);ctx.fillStyle='#e7e9ec';rr(ctx,90,450,600,26,13);ctx.fill();ctx.fillStyle=col;rr(ctx,90,450,600*f,26,13);ctx.fill();
  txt(ctx,Math.round(f*100)+'% of hemoglobin seats hold CO',90,440,{s:16,w:800,c:col});txt(ctx,msg,90,505,{s:16,w:700,c:col});
  txt(ctx,'Air is 21% oxygen, but CO is grabbed about 220 times harder.',90,540,{s:14,c:C.soft});}
/* ---------- step 4: delivery ---------- */
function drawDeliver(ctx,S){bg(ctx);const f=S.v.dc/100;const carried=1-f,delivered=f===0?.25:.25*(1-f)*(1-f*.9);
  [[220,'Normal blood',0],[640,'Blood with '+S.v.dc+'% COHb',f]].forEach(([x,l,ff],k)=>{txt(ctx,l,x,60,{s:17,w:800,c:C.ink,a:'center'});
    for(let i=0;i<8;i++)hb(ctx,x-99+(i%4)*66,120+Math.floor(i/4)*70,.8,seatsFor(ff,i*2+1));
    const car=k?carried:1,del=k?delivered:.25;ctx.fillStyle='#e7e9ec';rr(ctx,x-110,300,220,24,12);ctx.fill();ctx.fillStyle='#d23b2f';rr(ctx,x-110,300,220*car,24,12);ctx.fill();txt(ctx,'O₂ carried: '+Math.round(car*100)+'%',x-110,292,{s:14,w:700,c:C.ink});
    ctx.fillStyle='#e7e9ec';rr(ctx,x-110,370,220,24,12);ctx.fill();ctx.fillStyle=C.green;rr(ctx,x-110,370,220*del/.25,24,12);ctx.fill();txt(ctx,'O₂ dropped at the muscle: '+Math.round(del/.25*100)+'%',x-110,362,{s:14,w:700,c:C.ink});});
  txt(ctx,'Double trouble: fewer seats carry O₂, AND the O₂ that is there holds on tighter.',440,450,{s:16,w:800,c:C.rj,a:'center'});
  txt(ctx,'Heart and brain use the most oxygen, so they suffer first.',440,480,{s:14,c:C.soft,a:'center'});}
/* ---------- step 5: clearing it ---------- */
const TX=[{k:'air',l:'fresh air',h:3.5,c:'#9aa1ab'},{k:'o2',l:'100% oxygen mask',h:1.2,c:'#2f6db5'},{k:'hbo',l:'hyperbaric chamber',h:.4,c:'#1f7a45'}];
function drawClear(ctx,S){bg(ctx);const hr=S.v.hr;const G=graph(ctx,30,30,840,400,{title:'COHb after rescue, starting at 30%',x0:0,x1:8,y0:0,y1:32,xl:'hours after rescue',xt:[[0,'0'],[2,'2'],[4,'4'],[6,'6'],[8,'8']],yt:[[0,'0%'],[10,'10%'],[20,'20%'],[30,'30%']],
    series:TX.map(t=>({c:t.c,w:S.v.tx===t.k?5:2.5,pts:[...Array(81)].map((_,i)=>[i/10,30*Math.pow(.5,(i/10)/t.h)])}))});
  ctx.setLineDash([5,4]);ctx.strokeStyle=C.ink;ctx.beginPath();ctx.moveTo(G.X(hr),G.B);ctx.lineTo(G.X(hr),G.B-G.Ht);ctx.stroke();ctx.setLineDash([]);
  TX.forEach((t,i)=>{const v=30*Math.pow(.5,hr/t.h);txt(ctx,t.l+': '+v.toFixed(1)+'%  (half-life ≈ '+(t.h<1?Math.round(t.h*60)+' min':t.h+' h')+')',60,470+i*26,{s:14,w:S.v.tx===t.k?800:600,c:t.c});});}

/* ---------- tell-it pictures ---------- */
const FRAMES=[
 {label:'Hemoglobin carries O₂ from the lungs to the muscles',draw:frame(ctx=>hb(ctx,150,100,2,['o','o','o','o']))},
 {label:'Burning fuel without enough air makes CO, which has no smell or color',draw:frame(ctx=>{for(let i=0;i<6;i++)co(ctx,40+i*44,80+(i%2)*30,1.2);})},
 {label:'CO grabs hemoglobin’s seats about 220 times harder than O₂',draw:frame(ctx=>hb(ctx,150,100,2,['c','c','o','o']))},
 {label:'Fewer seats carry O₂, and what’s left holds on tighter',draw:frame(ctx=>{ctx.fillStyle='#d23b2f';rr(ctx,40,60,100,20,8);ctx.fill();ctx.fillStyle=C.green;rr(ctx,40,110,40,20,8);ctx.fill();})},
 {label:'Pure oxygen pushes CO off the seats much faster',draw:frame(ctx=>{ctx.strokeStyle='#2f6db5';ctx.lineWidth=3;ctx.beginPath();for(let x=0;x<=260;x+=4)ctx[x?'lineTo':'moveTo'](20+x,40+130*(1-Math.pow(.5,x/50)));ctx.stroke();})},
 {label:'A CO alarm near the bedrooms catches it before you feel it',draw:frame(ctx=>{ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(150,97,50,0,7);ctx.fill();ctx.strokeStyle='#999';ctx.stroke();txt(ctx,'CO',150,105,{s:22,w:800,c:C.rj,a:'center'});})}];

const PICK=['It burns your lungs','It takes oxygen’s seat on hemoglobin and holds on about 200 times tighter','It makes your blood too thick to flow','It smells so bad you stop breathing'];
Story.start({
  id:'co',title:'Why does carbon monoxide kill?',W,H,labHref:'../index.html',endLabel:'Back to BiochemLab',
  about:'<p><b>What is real.</b> CO binds hemoglobin with about 200–250 times the affinity of oxygen, forming carboxyhemoglobin (COHb); it lowers oxygen-carrying capacity and makes the remaining hemoglobin hold its oxygen tighter (StatPearls). In the U.S., unintentional CO exposure causes more than 100,000 ER visits and about 400 deaths a year. Nonsmokers’ COHb is usually under 2–3%; smokers can reach 8–10%; 100 ppm gives about 16% at equilibrium. COHb half-life is about 3–4 hours in room air and far shorter on pure oxygen. Home alarms (UL 2034) must sound within 4–15 minutes at 400 ppm and 60–240 minutes at 70 ppm.</p><p><b>What is simplified.</b> COHb% uses the Haldane relation with M = 220 and alveolar O₂ ≈ 13.5%, and assumes hours of breathing. Symptom bands are rough; people differ. Delivery numbers in step 4 and the three half-lives in step 5 are round model values.</p>',
  tell:{frames:FRAMES,terms:['hemoglobin','oxygen|O₂','carbon monoxide|CO','bind|seat|grab','220|200|tighter','half-life|oxygen mask','alarm|detector'],
    nudge:'For each picture ask: what had to happen just before this could happen?',done:'<b>That is the story.</b> Now tell it in your own words.',
    prompt:'A car is left running in a closed garage below a bedroom. Explain, molecule by molecule, why that is deadly and what saves people. Use “because” and “so”.',placeholder:'The engine makes CO… hemoglobin… because… so…'},
  chapters:[
  {rail:'The question',title:'A gas you can’t see or smell',
   predict:{key:'why',q:'Air with a little carbon monoxide (CO) still has plenty of oxygen in it. Why can breathing it kill you?',opts:PICK,right:1,after:'<b>Locked in.</b> Step 3 shows you.'},
   text:'<p class="why">In Colorado winters, furnaces run, snow blocks vents, and cars warm up in garages. CO poisoning sends 100,000+ Americans to the ER every year.</p>',
   alt:'Your blood has a fixed number of “seats” for oxygen. What if something else took them?',
   draw(ctx,S){bg(ctx,'#eef3f8');ctx.fillStyle='#fff';ctx.fillRect(0,420,880,180);ctx.fillStyle='#e8dcc6';ctx.fillRect(180,140,520,280);ctx.fillStyle='#7d4b3a';ctx.beginPath();ctx.moveTo(160,146);ctx.lineTo(440,40);ctx.lineTo(720,146);ctx.closePath();ctx.fill();
     ctx.fillStyle='#b9c3cc';ctx.fillRect(200,280,200,140);txt(ctx,'garage',300,300,{s:14,w:700,c:'#445',a:'center'});ctx.fillStyle='#3b6aa8';rr(ctx,220,360,160,44,10);ctx.fill();
     for(let i=0;i<10;i++){const x=240+((i*53+S.t*20)%300),y=380-((i*37+S.t*15)%240);co(ctx,x,y,1.1,.7);}
     ctx.fillStyle='#bcd8ec';ctx.fillRect(470,190,140,80);txt(ctx,'bedroom',540,290,{s:14,w:700,c:'#445',a:'center'});
     Who.panel(ctx,'CO in the U.S.',[['🏥','100,000+ ER visits a year'],['🛏️','14,000 hospital stays'],['🕯️','about 400 deaths'],['👃','no color, no smell'],['❄️','worst in winter']],['Source: StatPearls (NCBI).']);}},
  {rail:'The carrier',title:'Hemoglobin: four seats for oxygen',live:true,
   text:'Each red blood cell holds about 270 million hemoglobin molecules. Each hemoglobin has <b>four heme groups</b>, each with one iron atom that holds one O₂. In the lungs all four seats fill; at a working muscle some O₂ is dropped off. Watch one trip.',
   alt:'Hemoglobin is a bus with four seats. It picks up passengers (O₂) at the lungs and drops them off at the muscles.',
   todo:[{t:'Watch one full trip',ok:S=>S.tau>6}],
   draw(ctx,S){drawTrip(ctx,S);Who.panel(ctx,'Hemoglobin',[['🚌','4 seats (hemes)'],['🔴','iron holds O₂'],['🫁','lungs: fill up'],['💪','muscles: drop off'],['🔁','back to the lungs']],['Not to scale.']);}},
  {rail:'The thief',title:'CO steals the seats',live:true,
   text(S){const ppm=S.v.ppm,f=cohb(ppm);return ppm===0?'Now add CO to the air. <b>Slide the CO level.</b>':'At <b>'+ppm+' ppm</b>, about <b>'+Math.round(f*100)+'%</b> of seats end up holding CO. CO is only a tiny part of the air, but each CO is grabbed ~220 times harder than O₂, and it lets go slowly. '+(f>=.2?'This is why it kills quietly: no pain, no smell, just headache and confusion.':'');},
   alt:'Imagine a bus where one kind of passenger sticks to the seat with superglue. Even if there are only a few of them, over time they fill the bus.',
   ui:[{type:'range',key:'ppmi',min:0,max:7,step:1,val:0,label:'CO in the air',fmt:v=>LEVELS[v]+' ppm',stops:[{v:1,l:'9'},{v:3,l:'70'},{v:4,l:'100'},{v:6,l:'400'}],on(S,v){S.v.ppm=LEVELS[v];}}],
   todo:[{t:'Try 100 ppm',ok:S=>S.v.ppm>=100},{t:'Try 400 ppm',ok:S=>S.v.ppm>=400}],
   enter(S){S.v.ppm=0;S.v.ppmi=0;},
   draw(ctx,S){drawAir(ctx,S);Who.panel(ctx,'CO alarms (UL 2034)',[['⏱️','70 ppm: within 1–4 h'],['⏱️','150 ppm: 10–50 min'],['🚨','400 ppm: 4–15 min'],['🧮','COHb ≈ '+Math.round(cohb(S.v.ppm)*100)+'%'],['🔢','Haldane: 220 × CO ÷ O₂']],['Model: equilibrium after hours.','Alarm times: UL 2034.']);}},
  {rail:'Double trouble',title:'Fewer seats, and the rest won’t let go',live:true,
   text(S){return 'With '+S.v.dc+'% of seats taken by CO, blood carries less oxygen. Worse, CO on one seat makes the other three seats <b>grip their O₂ tighter</b> (a “left shift”), so even less is dropped off where it’s needed. Muscles, heart and brain run short.';},
   alt:'The bus has fewer seats for real passengers, and the passengers it does carry refuse to get off at their stop.',
   ui:[{type:'range',key:'dc',min:0,max:50,step:5,val:0,label:'COHb',fmt:v=>v+'%',stops:[{v:10,l:'10%'},{v:30,l:'30%'},{v:50,l:'50%'}]}],
   todo:[{t:'Slide to 30%',ok:S=>S.v.dc>=30}],
   enter(S){S.v.dc=0;},
   draw(ctx,S){drawDeliver(ctx,S);Who.panel(ctx,'Oxygen delivery',[['🪑','fewer seats for O₂'],['🧲','remaining O₂ held tighter'],['⬅️','“left shift”'],['🫀','heart: hit hard'],['🧠','brain: hit hard']],['Delivery numbers are a model.']);}},
  {rail:'Rescue',title:'Getting CO back off, and keeping it out',live:true,
   links:[{t:'StatPearls: carbon monoxide toxicity',u:'https://www.ncbi.nlm.nih.gov/books/NBK430740/',d:'the medical summary'},{t:'Why does lead jam an enzyme?',u:'lead-enzyme.html',d:'another metal problem in heme, on this site'}],
   text(S){const tx=TX.find(t=>t.k===S.v.tx);return 'CO lets go slowly, so treatment floods the lungs with O₂ to win the competition back. With <b>'+tx.l+'</b>, half the CO is gone every '+(tx.h<1?Math.round(tx.h*60)+' minutes':tx.h+' hours')+'. Prevention wins: Colorado passed a CO alarm law in 2009 after a family of four died of CO in Aspen. Alarms near bedrooms; never run cars or generators in enclosed spaces; clear snow from vents.';},
   alt:'If the superglue passenger won’t leave, crowd the bus with so many real passengers that each time a seat opens, a real one takes it.',
   ui:[{type:'seg',key:'tx',val:'air',label:'Treatment',opts:TX.map(t=>({v:t.k,l:t.l}))},{type:'range',key:'hr',min:0,max:8,step:.25,val:0,label:'Hours after rescue',fmt:v=>v+' h'}],
   todo:[{t:'Compare all three treatments',ok:S=>S.v.seenTx&&Object.keys(S.v.seenTx).length>=3},{t:'Slide to 4 hours',ok:S=>S.v.hr>=4}],
   enter(S){S.v.tx='air';S.v.hr=0;S.v.seenTx={air:1};},
   draw(ctx,S){S.v.seenTx[S.v.tx]=1;drawClear(ctx,S);Who.panel(ctx,'Keep CO out',[['🚨','CO alarm near bedrooms'],['🏔️','Colorado law: 2009'],['🚗','no cars running in garages'],['🔌','generators outside only'],['❄️','clear snow off vents']],['Half-lives are round model values.']);}},
  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
