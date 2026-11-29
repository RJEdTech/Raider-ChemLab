/* Raider BiochemLab story: "One letter, one disease, one cure."  DNA → protein, how one amino acid changes a protein's
   behavior, inheritance and natural selection, and gene editing, told through sickle cell disease and its 2023 CRISPR cure.
   Written Nov 29, 2026.
   True to the real thing: in the β-globin gene, codon 6 changes from GAG to GTG, so glutamic acid (charged, water-loving)
   becomes valine (oily, water-avoiding): hemoglobin S. When it gives up its oxygen, HbS sticks to its neighbors in long
   fibers that bend red cells into sickles, which jam small vessels and break down early. People with one copy (sickle cell
   trait) are protected from severe malaria, which is why the gene is common where malaria was. CDC: about 100,000 Americans
   have sickle cell disease; about 1 in 13 Black or African American babies is born with sickle cell trait. Fetal hemoglobin
   (HbF) does not sickle; BCL11A switches HbF off after birth. Casgevy (exa-cel; Vertex and CRISPR Therapeutics) edits a
   patient's own blood stem cells outside the body with CRISPR-Cas9 to turn down BCL11A so they make HbF; FDA approved it
   Dec 8, 2023 for patients 12 and older (with Lyfgenia, a second gene therapy). In the trial, 29 of 31 patients with enough
   follow-up had no severe pain crises for at least 12 months (FDA). CRISPR-Cas9 earned Emmanuelle Charpentier and Jennifer
   Doudna the 2020 Nobel Prize in Chemistry. Hydroxyurea (1998) raises HbF partly.
   Simplified: hemoglobin is drawn as a bead; fibers and cell shapes are sketches; the HbF rise over months is a model curve. */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const {bg,ball,graph,frame,rbc}=BD;const C=BD.C;
const W=1200,H=600;
const COD=[['GTG','Val'],['CAC','His'],['CTG','Leu'],['ACT','Thr'],['CCT','Pro'],['GAG','Glu'],['GAG','Glu'],['AAG','Lys']];
const AA={Val:['#e0a03a','oily'],His:['#3c6fd1','charged'],Leu:['#e0a03a','oily'],Thr:['#7fb37a','polar'],Pro:['#e0a03a','oily'],Glu:['#c43c2c','charged −'],Lys:['#3c6fd1','charged +']};
/* ---------- step 2: the letter ---------- */
function drawGene(ctx,S){bg(ctx);const mut=S.v.mut;
  txt(ctx,'The start of the β-globin gene (the instructions for part of hemoglobin)',440,40,{s:16,w:700,c:C.ink,a:'center'});
  COD.forEach(([c,a],i)=>{const x=80+i*96,y=110,six=i===5,cc=six&&mut?'GTG':c,aa=six&&mut?'Val':a;ctx.fillStyle=six?'#fff3c4':'#fff';rr(ctx,x-40,y-28,84,52,8);ctx.fill();ctx.strokeStyle=six?'#c79a00':'#cfd4da';ctx.lineWidth=six?3:1.5;ctx.stroke();
    cc.split('').forEach((b,k)=>txt(ctx,b,x-18+k*18,y+6,{s:22,w:800,c:six&&k===1?(mut?C.rj:'#2f6db5'):'#3d444c',a:'center'}));txt(ctx,'codon '+(i+1),x+2,y+44,{s:11,c:C.soft,a:'center'});
    arrow(ctx,x+2,y+54,x+2,y+86,{c:'#aab',lw:2});const col=AA[aa][0];ball(ctx,x+2,y+120,26,col,'#fff');txt(ctx,aa,x+2,y+126,{s:14,w:800,c:'#fff',a:'center'});txt(ctx,AA[aa][1],x+2,y+164,{s:12,w:700,c:col,a:'center'});
    if(i<COD.length-1){ctx.strokeStyle='#9aa1ab';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x+28,y+120);ctx.lineTo(x+70,y+120);ctx.stroke();}});
  txt(ctx,'… 138 more amino acids',820,350,{s:13,c:C.soft,a:'right'});
  if(!mut){ctx.save();ctx.globalAlpha=.55+.45*Math.sin(S.t*4);txt(ctx,'👆 tap the A in codon 6',560,72,{s:15,w:800,c:C.rj,a:'center'});ctx.restore();}
  // the surface patch
  const x0=200,y0=430;txt(ctx,'Hemoglobin’s surface at that spot:',x0-120,y0-20,{s:15,w:700,c:C.ink});ball(ctx,x0+150,y0+50,60,'#d98a8a','#f6dede');
  const sp=mut?'#e0a03a':'#c43c2c';ball(ctx,x0+190,y0+20,18,sp,'#fff');txt(ctx,mut?'oily patch':'charged, loves water',x0+260,y0+26,{s:15,w:800,c:sp});}
/* ---------- step 3: fibers and sickling ---------- */
function drawSickle(ctx,S){bg(ctx);const ox=S.v.ox/100,hbs=S.v.gene==='SS',stick=hbs?clamp((0.75-ox)/0.35,0,1):0;
  txt(ctx,(hbs?'Hemoglobin S':'Normal hemoglobin')+' at '+S.v.ox+'% oxygen',230,40,{s:16,w:800,c:C.ink,a:'center'});
  // molecules: free when stick=0, lined up in a fiber when stick=1
  for(let i=0;i<24;i++){const fx=60+(i%12)*30,fy=180+Math.floor(i/12)*36,rx=60+((i*97)%340),ry=90+((i*53)%220);const x=lerp(rx,fx,ease(stick)),y=lerp(ry,fy,ease(stick));
    ball(ctx,x,y,13,'#d98a8a','#f6dede');if(hbs)ball(ctx,x+9,y-8,5,'#e0a03a','#fff');
    if(stick>.6&&i%12<11){ctx.strokeStyle='rgba(224,160,58,.8)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+13,y);ctx.lineTo(x+17,y);ctx.stroke();}}
  if(stick>.6)txt(ctx,'long stiff fibers',230,280,{s:14,w:800,c:'#a8701a',a:'center'});
  // the cell and a small vessel
  ctx.fillStyle='#f3d6d6';rr(ctx,480,330,380,70,35);ctx.fill();txt(ctx,'a tiny blood vessel',670,420,{s:13,c:C.soft,a:'center'});
  const shape=stick>.5?'sickle':'disc';const cx=lerp(520,stick>.5?700:820,((S.t*.25)%1)*(stick>.5?.6:1));rbc(ctx,cx,365,30,0,shape);
  if(stick>.5)for(let k=0;k<3;k++)rbc(ctx,640+k*22,360+(k%2)*8,22,0,'sickle');
  rbc(ctx,640,190,60,0,shape);txt(ctx,shape==='sickle'?'sickled red cell: stiff, sticky':'healthy red cell: soft, bendy',640,290,{s:15,w:800,c:shape==='sickle'?C.rj:C.green,a:'center'});
  if(stick>.5)txt(ctx,'Stuck cells block blood flow: severe pain (a “crisis”)',440,480,{s:16,w:800,c:C.rj,a:'center'});}
/* ---------- step 4: inheritance ---------- */
const G2={AA:'AA (no S)',AS:'AS (trait)',SS:'SS (disease)'};
function kids(p1,p2){const out=[];for(const a of p1)for(const b of p2)out.push([a,b].sort().join(''));return out;}
function drawPunnett(ctx,S){bg(ctx);const p1=S.v.p1,p2=S.v.p2,ks=kids(p1,p2);const x0=200,y0=140,cs=110;
  txt(ctx,'Parent 1: '+G2[p1],x0+cs,y0-60,{s:16,w:800,c:C.ink,a:'center'});txt(ctx,'Parent 2: '+G2[p2],x0-80,y0+cs,{s:16,w:800,c:C.ink,a:'center'});
  [0,1].forEach(i=>{txt(ctx,p1[i],x0+cs/2+i*cs,y0-14,{s:22,w:800,c:p1[i]==='S'?C.rj:'#2f6db5',a:'center'});txt(ctx,p2[i],x0-20,y0+cs/2+i*cs+8,{s:22,w:800,c:p2[i]==='S'?C.rj:'#2f6db5',a:'center'});});
  [0,1].forEach(r=>[0,1].forEach(c=>{const g=[p1[c],p2[r]].sort().join(''),x=x0+c*cs,y=y0+r*cs;ctx.fillStyle=g==='SS'?'#fde8ea':g==='AS'?'#fff3c4':'#e3f4e6';rr(ctx,x+3,y+3,cs-6,cs-6,10);ctx.fill();
    txt(ctx,g,x+cs/2,y+cs/2,{s:22,w:800,c:C.ink,a:'center'});rbc(ctx,x+cs/2,y+cs/2+28,14,0,g==='SS'?'sickle':'disc');}));
  const n=k=>ks.filter(g=>g===k).length;txt(ctx,'Each child: '+n('AA')*25+'% AA · '+n('AS')*25+'% trait · '+n('SS')*25+'% disease',x0+cs,y0+2*cs+40,{s:16,w:800,c:C.ink,a:'center'});
  // malaria map idea
  ctx.fillStyle='#fff';rr(ctx,520,100,340,300,12);ctx.fill();txt(ctx,'Why is the S gene common?',690,130,{s:15,w:800,c:C.ink,a:'center'});
  txt(ctx,'Malaria parasites live inside red cells.',540,170,{s:14,c:C.ink});txt(ctx,'People with ONE S copy (trait) are',540,194,{s:14,c:C.ink});txt(ctx,'protected from severe malaria.',540,218,{s:14,c:C.ink});
  txt(ctx,'Where malaria was common (Africa, the',540,252,{s:14,c:C.soft});txt(ctx,'Mediterranean, the Middle East, India),',540,276,{s:14,c:C.soft});txt(ctx,'carriers survived more often: natural',540,300,{s:14,c:C.soft});txt(ctx,'selection kept the S gene common.',540,324,{s:14,c:C.soft});}
/* ---------- step 5: the cure ---------- */
const CURE=['Collect the patient’s own blood stem cells','CRISPR cuts the BCL11A “off switch” for fetal hemoglobin','Chemo clears the old bone marrow','Edited cells go back in and settle in the marrow'];
const hbf=m=>m<=0?3:40*(1-Math.exp(-m/2.2))+3;
function drawCure(ctx,S){bg(ctx);const st=S.v.st,m=S.v.mo;
  CURE.forEach((l,i)=>{const x=40+i*210,on=i<st;ctx.fillStyle=on?'#e3f4e6':'#fff';rr(ctx,x,40,190,110,12);ctx.fill();ctx.strokeStyle=on?C.green:'#cfd4da';ctx.lineWidth=on?2.5:1.5;ctx.stroke();
    txt(ctx,(i+1)+'',x+20,68,{s:20,w:800,c:on?C.green:'#9aa1ab'});const words=l.split(' ');let line='',yy=70;words.forEach(w=>{if((line+w).length>19){txt(ctx,line,x+40,yy,{s:13,w:600,c:C.ink});line='';yy+=18;}line+=w+' ';});txt(ctx,line,x+40,yy,{s:13,w:600,c:C.ink});});
  if(st>=1){const sx=150,sy=230;ctx.fillStyle='#f6e7f0';ctx.beginPath();ctx.arc(sx,sy,46,0,7);ctx.fill();txt(ctx,'stem cell',sx,sy+66,{s:13,w:700,c:'#7a3b6a',a:'center'});
    // DNA with the cut
    ctx.strokeStyle='#5b6470';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(sx-34,sy);ctx.lineTo(sx-6,sy);ctx.moveTo(sx+6,sy);ctx.lineTo(sx+34,sy);ctx.stroke();if(st>=2){txt(ctx,'✂️',sx,sy-12,{s:22,a:'center'});pill(ctx,'BCL11A switch: off',sx,sy+92,{s:12,bg:'#fff',bd:C.green,c:C.green});}}
  const G=graph(ctx,320,190,540,280,{title:'After treatment: fetal hemoglobin (HbF)',x0:0,x1:12,y0:0,y1:50,xl:'months after the cells go back in',xt:[[0,'0'],[3,'3'],[6,'6'],[9,'9'],[12,'12']],yt:[[0,'0%'],[20,'20%'],[40,'40%']],
    series:[{c:'#7a3b6a',pts:[...Array(121)].map((_,i)=>[i/10,st>=4?hbf(i/10):3])}]});
  if(st>=4){ctx.fillStyle='#7a3b6a';ctx.beginPath();ctx.arc(G.X(m),G.Y(hbf(m)),7,0,7);ctx.fill();}
  const sick=st>=4?clamp(1-hbf(m)/30,0,1):1;for(let i=0;i<10;i++)rbc(ctx,80+i*24,520,10,0,i/10<sick*.7?'sickle':'disc');txt(ctx,'red cells after treatment',200,555,{s:13,c:C.soft,a:'center'});}

/* ---------- tell-it pictures ---------- */
const FRAMES=[
 {label:'One DNA letter changes: GAG becomes GTG',draw:frame(ctx=>{txt(ctx,'G A G → G T G',150,100,{s:26,w:800,c:C.ink,a:'center'});})},
 {label:'Glutamic acid becomes valine: an oily patch on hemoglobin',draw:frame(ctx=>{ball(ctx,150,100,50,'#d98a8a','#f6dede');ball(ctx,182,72,14,'#e0a03a','#fff');})},
 {label:'Low oxygen: hemoglobin S sticks into long fibers',draw:frame(ctx=>{for(let i=0;i<9;i++)ball(ctx,30+i*30,97,13,'#d98a8a','#f6dede');})},
 {label:'Red cells bend into sickles and jam small vessels',draw:frame(ctx=>{rbc(ctx,150,110,50,0,'sickle');})},
 {label:'One copy protects against malaria, so the gene stayed common',draw:frame(ctx=>{txt(ctx,'AS',150,110,{s:40,w:800,c:'#a77d16',a:'center'});})},
 {label:'CRISPR switches fetal hemoglobin back on, and cells stop sickling',draw:frame(ctx=>{rbc(ctx,100,100,36,0,'disc');txt(ctx,'✂️',220,110,{s:40,a:'center',b:'middle'});})}];

const PICK=['One letter','About 10 letters','About 100 letters','The whole gene is missing'];
Story.start({
  id:'sickle',title:'One letter, one disease, one cure',W,H,labHref:'../index.html',endLabel:'Back to BiochemLab',
  about:'<p><b>What is real.</b> In the β-globin gene, codon 6 changes from GAG to GTG, so glutamic acid becomes valine (hemoglobin S). Without oxygen, HbS sticks into fibers that sickle red cells. One copy (trait) protects against severe malaria. CDC: about 100,000 Americans have sickle cell disease; about 1 in 13 Black or African American babies has the trait. Fetal hemoglobin does not sickle; BCL11A turns it off after birth. Casgevy edits a patient’s own blood stem cells with CRISPR-Cas9 to turn BCL11A down; FDA approved it Dec 8, 2023 for ages 12+. In the trial, 29 of 31 patients with enough follow-up had no severe pain crises for at least a year (FDA). CRISPR-Cas9 won the 2020 Nobel Prize in Chemistry.</p><p><b>What is simplified.</b> Hemoglobin is drawn as a bead; fibers and cells are sketches; the fetal hemoglobin curve over months is a model, not patient data. The full treatment also includes strong chemotherapy and months of recovery.</p>',
  tell:{frames:FRAMES,terms:['DNA|codon|letter','amino acid|valine|glutamic','hemoglobin','fiber|stick','sickle','malaria|natural selection','CRISPR|fetal'],
    nudge:'For each picture ask: what had to happen just before this could happen?',done:'<b>That is the story.</b> Now tell it in your own words.',
    prompt:'Explain how one changed DNA letter leads to a painful disease, and how CRISPR now treats it. Use “because” and “so”.',placeholder:'One letter in the β-globin gene changes… so the amino acid… because…'},
  chapters:[
  {rail:'The question',title:'How small can a cause be?',
   predict:{key:'letters',q:'Sickle cell disease causes severe pain and shortens lives. How much of the DNA code has to change to cause it?',opts:PICK,right:0,after:'<b>Locked in.</b> Step 2 shows you.'},
   text:'<p class="why">The β-globin gene is about 1,600 letters long. Your whole genome is about 3 billion.</p>',
   alt:'Think of one typo in a recipe: “1 tsp salt” vs “1 cup salt.” One character can ruin the whole dish.',
   draw(ctx,S){bg(ctx);rbc(ctx,250,280,110,0,'disc');rbc(ctx,620,280,110,0,'sickle');txt(ctx,'healthy red cell',250,440,{s:17,w:800,c:C.green,a:'center'});txt(ctx,'sickled red cell',620,440,{s:17,w:800,c:C.rj,a:'center'});
     Who.panel(ctx,'Sickle cell disease',[['🇺🇸','~100,000 Americans'],['🧬','1 in 13 Black babies: trait'],['😣','pain crises, organ damage'],['✂️','2023: CRISPR treatment'],['🏆','2020 Nobel: CRISPR']],['Sources: CDC; FDA; Nobel Prize.']);}},
  {rail:'One letter',title:'One letter, one amino acid',live:true,
   text(S){return !S.v.mut?'DNA is read three letters at a time: each <b>codon</b> picks one amino acid. Codon 6 is GAG: <b>glutamic acid</b>, which carries a charge and loves water. <b>Tap the A in codon 6.</b>':
     'GAG → GTG: now codon 6 calls for <b>valine</b>, an oily amino acid that avoids water. One of 146 amino acids changed, and hemoglobin now has an oily patch on its surface. Oily patches stick to other oily patches.';},
   alt:'A Lego brick with a smooth top fits nothing; swap it for one with studs and it snaps onto its neighbors. Valine is the brick with studs.',
   ui:[{type:'button',label:'Change A → T',pulse:true,act(S){S.v.mut=1;},show:S=>!S.v.mut},{type:'button',label:'Change it back',ghost:true,act(S){S.v.mut=0;},show:S=>S.v.mut}],
   todo:[{t:'Change the letter in codon 6',ok:S=>S.v.mut}],
   enter(S){S.v.mut=0;},click(S,x,y){if(x>520&&x<620&&y>70&&y<150)S.v.mut=1;},
   draw(ctx,S){drawGene(ctx,S);Who.panel(ctx,'The change',[['🧬','DNA: GAG → GTG'],['🔤','codon 6'],['🔴','Glu: charged'],['🟠','Val: oily'],['🧲','oily patch sticks']],['Codons counted from the first','amino acid of β-globin.']);}},
  {rail:'Sticking',title:'Low oxygen: the molecules stick',live:true,
   text(S){const hbs=S.v.gene==='SS',ox=S.v.ox;return !hbs?'Normal hemoglobin stays dissolved at any oxygen level. Now switch to <b>hemoglobin S</b> and lower the oxygen, like a cell traveling from the lungs into working muscle.':
     ox>60?'With oxygen on, HbS behaves. <b>Lower the oxygen.</b>':'When HbS gives up its oxygen, its shape shifts and the oily patch fits a pocket on the next molecule. They stack into <b>long stiff fibers</b> that bend the red cell into a <b>sickle</b>. Sickled cells jam small vessels and die early (anemia).';},
   alt:'Sticky notes in a stack: one alone does nothing, but they line up into a long column when they stick to each other.',
   ui:[{type:'seg',key:'gene',val:'AA',label:'Hemoglobin',opts:[{v:'AA',l:'Normal'},{v:'SS',l:'Hemoglobin S'}]},{type:'range',key:'ox',min:20,max:100,step:5,val:100,label:'Oxygen on hemoglobin',fmt:v=>v+'%',stops:[{v:100,l:'lungs'},{v:40,l:'working muscle'}]}],
   todo:[{t:'Switch to hemoglobin S',ok:S=>S.v.gene==='SS'},{t:'Lower the oxygen to 40%',ok:S=>S.v.gene==='SS'&&S.v.ox<=40}],
   enter(S){S.v.gene='AA';S.v.ox=100;},
   draw(ctx,S){drawSickle(ctx,S);Who.panel(ctx,'Sickling',[['🫁','high O₂: fine'],['💪','low O₂: sticks'],['📏','fibers form'],['🌙','cell bends'],['🚧','vessels jam']],['Sketch, not to scale.']);}},
  {rail:'Inheritance',title:'Two copies, and why the gene stayed',live:true,
   text(S){const ks=kids(S.v.p1,S.v.p2),ss=ks.filter(g=>g==='SS').length;return 'You get one β-globin gene from each parent. Disease needs <b>two S copies</b>. '+(S.v.p1==='AS'&&S.v.p2==='AS'?'Two carriers: each child has a <b>25%</b> chance of the disease, 50% of the trait.':'Try two parents who both have the trait.')+' One copy is mostly harmless and protects against severe malaria.';},
   alt:'Flip two coins, one from each parent. Disease only shows up when both land on S.',
   ui:[{type:'seg',key:'p1',val:'AA',label:'Parent 1',opts:[{v:'AA',l:'AA'},{v:'AS',l:'AS trait'},{v:'SS',l:'SS'}]},{type:'seg',key:'p2',val:'AS',label:'Parent 2',opts:[{v:'AA',l:'AA'},{v:'AS',l:'AS trait'},{v:'SS',l:'SS'}]}],
   todo:[{t:'Make both parents carriers (AS)',ok:S=>S.v.p1==='AS'&&S.v.p2==='AS'}],
   enter(S){S.v.p1='AA';S.v.p2='AS';},
   draw(ctx,S){drawPunnett(ctx,S);Who.panel(ctx,'Who has it',[['🇺🇸','~100,000 Americans: disease'],['🧬','1 in 13 Black babies: trait'],['🦟','trait: malaria protection'],['🌍','common where malaria was'],['🎲','2 carriers: 1 in 4 kids']],['Source: CDC.']);}},
  {rail:'The cure',title:'CRISPR turns a baby’s hemoglobin back on',live:true,
   links:[{t:'FDA approves first gene therapies for sickle cell disease (2023)',u:'https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease',d:'the approval and trial results'},{t:'Boston Children’s: a 75-year history of fetal hemoglobin',u:'https://answers.childrenshospital.org/sickle-cell-fetal-hemoglobin-timeline/',d:'how the idea was built, step by step'},{t:'Nobel Prize in Chemistry 2020',u:'https://www.nobelprize.org/prizes/chemistry/2020/press-release/',d:'Charpentier and Doudna, CRISPR-Cas9'}],
   text(S){const st=S.v.st;return st<4?'Before birth you make <b>fetal hemoglobin</b>, which never sickles. A gene called <b>BCL11A</b> switches it off after birth. <b>Tap each step</b> of the treatment.':
     'Months later, the edited cells make lots of fetal hemoglobin, and it keeps hemoglobin S from forming fibers. In the trial, <b>29 of 31</b> patients had no severe pain crises for at least a year. The open question now is access: the treatment costs millions of dollars and requires intensive care.';},
   alt:'Instead of fixing the typo, doctors switch back on a backup recipe your body used before birth, one the typo can’t ruin.',
   ui:[{type:'button',label:'Next treatment step',pulse:true,act(S){S.v.st=Math.min(4,S.v.st+1);},show:S=>S.v.st<4},{type:'range',key:'mo',min:0,max:12,step:.5,val:0,label:'Months after',fmt:v=>v+' mo'}],
   todo:[{t:'Go through all 4 steps',ok:S=>S.v.st>=4},{t:'Slide to 12 months',ok:S=>S.v.st>=4&&S.v.mo>=12}],
   enter(S){S.v.st=0;S.v.mo=0;},
   draw(ctx,S){drawCure(ctx,S);Who.panel(ctx,'Who did it',[['🏆','Charpentier & Doudna (2020)'],['🔬','Orkin lab: BCL11A'],['💊','Vertex + CRISPR Therapeutics'],['🏛️','FDA approval: Dec 2023'],['📊','29 of 31: no severe crises']],['Sources: FDA; Boston Children’s;','Nobel Prize. Curve is a model.']);}},
  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
