/* Raider BiochemLab story: "How did mRNA vaccines get made?"  DNA → mRNA → protein, the immune system's RNA sensors, a
   modified building block, and immune memory, told through the 2023 Nobel Prize to Katalin Karikó and Drew Weissman.
   Written Nov 29, 2026.
   True to the real thing (Nobel Assembly press release, Oct 2, 2023; Karolinska Institutet; ASBMB): cells copy DNA into
   messenger RNA (mRNA), which ribosomes read to build proteins. Lab-made (in vitro transcribed) mRNA set off inflammatory
   reactions because immune cells recognized it as foreign. Karikó and Weissman noticed that RNA from mammalian cells carries
   chemically modified bases; in 2005 they showed that using modified bases such as pseudouridine in place of uridine largely
   stopped the alarm, and in 2008 and 2010 that it also raised protein production. Lipid carrier systems package the mRNA.
   Their discoveries were critical for the COVID-19 mRNA vaccines; Karikó struggled for years to fund the work. mRNA does not
   enter the nucleus and is broken down by the cell.
   Simplified: codons are shown 3 letters each for a made-up 6-amino-acid piece; the sensor "alarm" and protein bars are a
   model; the lipid nanoparticle and immune steps are sketches, not to scale. */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const {bg,ball,graph,frame}=BD;const C=BD.C;
const W=1200,H=600;
const CODONS=['AUG','UUC','GGU','AAU','CUG','UAC'];const AAS=['Met','Phe','Gly','Asn','Leu','Tyr'];const AC=['#7a3b9a','#e0a03a','#7fb37a','#3c6fd1','#e0a03a','#7fb37a'];
/* ---------- step 2: read the recipe ---------- */
function drawTranslate(ctx,S){bg(ctx);const T=S.tr;
  // the cell and the nucleus
  ctx.fillStyle='#fbeee6';ctx.beginPath();ctx.ellipse(440,300,420,260,0,0,7);ctx.fill();ctx.strokeStyle='#d9b8a6';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#ead7f0';ctx.beginPath();ctx.ellipse(150,200,100,80,0,0,7);ctx.fill();ctx.strokeStyle='#b796c7';ctx.stroke();txt(ctx,'nucleus (your DNA)',150,200,{s:13,w:800,c:'#5e3f7a',a:'center'});
  txt(ctx,'mRNA never goes in here',150,300,{s:12,w:700,c:C.soft,a:'center'});
  // the mRNA strand
  const y=330,x0=300,fade=T.age;ctx.save();ctx.globalAlpha=1-clamp(fade,0,1)*.9;ctx.strokeStyle='#2f6db5';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x0-20,y);ctx.lineTo(x0+CODONS.length*80,y);ctx.stroke();
  CODONS.forEach((c,i)=>{txt(ctx,c,x0+20+i*80,y+30,{s:16,w:800,c:'#2f6db5',a:'center'});ctx.strokeStyle='#2f6db5';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x0+i*80,y);ctx.lineTo(x0+i*80,y+10);ctx.stroke();});ctx.restore();
  // the ribosome sliding, chain growing
  const pos=T.go?Math.min(CODONS.length,T.t*1.2):0,rx=x0+20+Math.min(CODONS.length-1,Math.floor(pos))*80;
  if(T.go&&pos<CODONS.length){ctx.fillStyle='rgba(122,74,32,.85)';ctx.beginPath();ctx.ellipse(rx,y-24,46,30,0,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(rx,y+12,38,18,0,0,7);ctx.fill();txt(ctx,'ribosome',rx,y-60,{s:12,w:700,c:'#7a4a20',a:'center'});}
  const n=Math.floor(pos);for(let i=0;i<n;i++){const bx=x0+20+i*60,by=200-i*6;ball(ctx,bx,by,20,AC[i],'#fff');txt(ctx,AAS[i],bx,by+5,{s:11,w:800,c:'#fff',a:'center'});if(i)BD.bond(ctx,bx-40,by+6,bx-20,by);}
  if(n>=CODONS.length)txt(ctx,'a new protein piece',x0+170,140,{s:14,w:800,c:C.ink,a:'center'});
  if(fade>0)txt(ctx,'mRNA breaking down…',x0+240,y+70,{s:14,w:800,c:C.rj,a:'center'});}
/* ---------- step 3: the alarm ---------- */
function drawAlarm(ctx,S){bg(ctx);const A=S.al,mod=S.v.mod;
  // the RNA strand with U or Ψ
  txt(ctx,'A piece of lab-made mRNA',440,46,{s:16,w:800,c:C.ink,a:'center'});
  const seq='AUGUUCGGUAAUCUGUAC'.split('');seq.forEach((b,i)=>{const x=110+i*38,isU=b==='U';ctx.fillStyle=isU?(mod?'#1f7a45':'#c43c2c'):'#e7e9ec';rr(ctx,x-16,70,32,40,6);ctx.fill();txt(ctx,isU&&mod?'Ψ':b,x,98,{s:18,w:800,c:isU?'#fff':'#3d444c',a:'center'});});
  txt(ctx,mod?'Ψ = pseudouridine: the same base, rearranged':'U = uridine, the normal building block',440,140,{s:14,w:700,c:mod?C.green:C.rj,a:'center'});
  // immune sensor cell
  const al=A.alarm;ctx.fillStyle='#e6eef8';ctx.beginPath();ctx.arc(230,330,120,0,7);ctx.fill();ctx.strokeStyle=al>.3?C.rj:'#9fb8d8';ctx.lineWidth=al>.3?5:2;ctx.stroke();
  txt(ctx,'immune cell with RNA sensors',230,470,{s:14,w:800,c:'#2f4a6e',a:'center'});
  for(let k=0;k<5;k++){const a=-Math.PI/2+k*.5-1,x=230+Math.cos(a)*120,y=330+Math.sin(a)*120;ctx.fillStyle=al>.3?'#f2b705':'#7a8fb0';ctx.beginPath();ctx.arc(x,y,10,0,7);ctx.fill();}
  if(al>.3){for(let k=0;k<10;k++){const a=k*.63+S.t,r=130+((S.t*60+k*20)%80);txt(ctx,'⚠',230+Math.cos(a)*r,330+Math.sin(a)*r,{s:16,c:C.rj,a:'center'});}txt(ctx,'ALARM: inflammation',230,330,{s:18,w:800,c:C.rj,a:'center'});}
  else if(A.sent)txt(ctx,'no alarm',230,335,{s:18,w:800,c:C.green,a:'center'});
  // protein made
  const P=A.prot;ctx.fillStyle='#fff';rr(ctx,470,220,380,240,12);ctx.fill();txt(ctx,'protein made from the same dose',490,250,{s:15,w:800,c:C.ink});
  ctx.fillStyle='#e7e9ec';rr(ctx,490,300,340,30,15);ctx.fill();ctx.fillStyle='#7a3b9a';rr(ctx,490,300,340*P,30,15);ctx.fill();txt(ctx,A.sent?(mod?'much more protein':'very little protein'):'?',660,370,{s:16,w:800,c:'#7a3b9a',a:'center'});}
/* ---------- step 4: deliver and train ---------- */
const STEPS4=['Wrap the mRNA in a tiny fat bubble','The bubble fuses with an arm-muscle cell','Ribosomes make the spike piece','The cell shows the piece on its surface','Immune cells learn it: antibodies + memory'];
function drawTrain(ctx,S){bg(ctx);const st=S.v.s4;
  // cell
  ctx.fillStyle='#fbeee6';ctx.beginPath();ctx.ellipse(440,230,220,140,0,0,7);ctx.fill();ctx.strokeStyle='#d9b8a6';ctx.lineWidth=3;ctx.stroke();txt(ctx,'muscle cell',440,345,{s:14,w:800,c:'#8a5a40',a:'center'});
  // lipid nanoparticle
  const lx=st>=2?lerp(130,330,1):130,ly=250;if(st>=1){ctx.fillStyle='rgba(224,201,143,.9)';ctx.beginPath();ctx.arc(st>=2?330:110,ly,st>=2?0:40,0,7);ctx.fill();if(st<2){for(let k=0;k<14;k++){const a=k*.45;BD.ball(ctx,110+Math.cos(a)*40,ly+Math.sin(a)*40,6,BD.C.memD,'#f6e3bd');}ctx.strokeStyle='#2f6db5';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(95,ly-6);ctx.bezierCurveTo(105,ly+10,115,ly-14,128,ly+4);ctx.stroke();txt(ctx,'lipid nanoparticle',110,ly+64,{s:12,w:700,c:'#8a6a2a',a:'center'});}}
  if(st>=2){ctx.strokeStyle='#2f6db5';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(340,250);ctx.bezierCurveTo(370,270,400,230,430,250);ctx.stroke();}
  if(st>=3)for(let k=0;k<4;k++){ctx.fillStyle='#c43c2c';ctx.beginPath();ctx.arc(470+k*30,220,9,0,7);ctx.fill();}
  if(st>=4)for(let k=0;k<6;k++){const a=-Math.PI*.15-k*.25,x=440+Math.cos(a)*220,y=250+Math.sin(a)*150;ctx.strokeStyle='#c43c2c';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*16,y+Math.sin(a)*16);ctx.stroke();ctx.fillStyle='#c43c2c';ctx.beginPath();ctx.arc(x+Math.cos(a)*20,y+Math.sin(a)*20,7,0,7);ctx.fill();}
  if(st>=5){// antibodies (Y shapes) and a memory cell
    for(let k=0;k<6;k++){const x=720+(k%3)*40,y=110+Math.floor(k/3)*50;ctx.strokeStyle='#1f7a45';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y+20);ctx.lineTo(x,y);ctx.lineTo(x-10,y-12);ctx.moveTo(x,y);ctx.lineTo(x+10,y-12);ctx.stroke();}
    ctx.fillStyle='#e3f4e6';ctx.beginPath();ctx.arc(760,320,40,0,7);ctx.fill();ctx.strokeStyle=C.green;ctx.lineWidth=2;ctx.stroke();txt(ctx,'memory cell',760,380,{s:13,w:800,c:C.green,a:'center'});txt(ctx,'antibodies',760,70,{s:13,w:800,c:C.green,a:'center'});}
  STEPS4.forEach((l,i)=>txt(ctx,(i<st?'✓ ':(i+1)+'. ')+l,40,418+i*30,{s:15,w:i<st?800:500,c:i<st?C.green:C.soft}));}
/* ---------- step 5: timeline ---------- */
const TL=[[1990,'Karikó starts working on mRNA as medicine'],[1997,'Meets immunologist Drew Weissman at Penn'],[2005,'Modified bases stop the immune alarm'],[2008,'Pseudouridine: more protein, too'],[2020,'COVID-19 mRNA vaccines built in under a year'],[2023,'Nobel Prize in Physiology or Medicine']];
function drawTL(ctx,S){bg(ctx);const y=S.v.yr;const L=60,R=820,yy=300,X=v=>L+(R-L)*(v-1988)/(2025-1988);
  ctx.strokeStyle='#9aa1ab';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(L,yy);ctx.lineTo(R,yy);ctx.stroke();ctx.strokeStyle='#7a3b9a';ctx.beginPath();ctx.moveTo(L,yy);ctx.lineTo(X(y),yy);ctx.stroke();
  TL.forEach(([v,l],i)=>{const x=X(v),on=y>=v,up=i%2===0;ctx.fillStyle=on?'#7a3b9a':'#cfd4da';ctx.beginPath();ctx.arc(x,yy,9,0,7);ctx.fill();txt(ctx,String(v),x,up?yy-24:yy+36,{s:14,w:800,c:on?'#7a3b9a':'#9aa1ab',a:'center'});
    if(on){const words=l.split(' ');let line='',ly=up?yy-110:yy+70;const lines=[];words.forEach(w=>{if((line+w).length>18){lines.push(line);line='';}line+=w+' ';});lines.push(line);lines.forEach((t,k)=>txt(ctx,t,x,ly+k*18,{s:13,w:600,c:C.ink,a:'center'}));}});
  txt(ctx,String(y),440,520,{s:40,w:800,c:'#7a3b9a',a:'center'});}

/* ---------- tell-it pictures ---------- */
const FRAMES=[
 {label:'mRNA is a recipe card copied from a gene',draw:frame(ctx=>{ctx.strokeStyle='#2f6db5';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(30,100);ctx.lineTo(270,100);ctx.stroke();txt(ctx,'AUG UUC GGU',150,130,{s:16,w:800,c:'#2f6db5',a:'center'});})},
 {label:'Ribosomes read it and build a protein, then the card breaks down',draw:frame(ctx=>{for(let i=0;i<5;i++)ball(ctx,60+i*40,90,16,AC[i],'#fff');})},
 {label:'Lab-made mRNA set off the immune system’s alarm',draw:frame(ctx=>{txt(ctx,'⚠',150,110,{s:60,c:C.rj,a:'center',b:'middle'});})},
 {label:'Swapping U for pseudouridine (Ψ) silenced the alarm and made more protein',draw:frame(ctx=>{txt(ctx,'U → Ψ',150,110,{s:40,w:800,c:C.green,a:'center',b:'middle'});})},
 {label:'A fat bubble carries it into a cell, which shows the virus piece',draw:frame(ctx=>{ctx.fillStyle='#fbeee6';ctx.beginPath();ctx.arc(150,100,70,0,7);ctx.fill();ctx.fillStyle='#c43c2c';for(let k=0;k<5;k++){ctx.beginPath();ctx.arc(150+Math.cos(k)*72,100+Math.sin(k)*72,7,0,7);ctx.fill();}})},
 {label:'Immune cells learn it and remember it',draw:frame(ctx=>{ctx.strokeStyle='#1f7a45';ctx.lineWidth=5;[100,150,200].forEach(x=>{ctx.beginPath();ctx.moveTo(x,140);ctx.lineTo(x,100);ctx.lineTo(x-16,80);ctx.moveTo(x,100);ctx.lineTo(x+16,80);ctx.stroke();});})}];

const PICK=['A weakened virus','Instructions for one harmless piece of the virus','Ready-made antibodies','DNA that changes your genes'];
Story.start({
  id:'mrna',title:'How did mRNA vaccines get made?',W,H,labHref:'../index.html',endLabel:'Back to BiochemLab',
  about:'<p><b>What is real.</b> Cells copy genes into messenger RNA, which ribosomes read to build proteins. Lab-made mRNA set off inflammation because immune cells recognized it as foreign. Karikó and Weissman found that RNA from our own cells carries modified bases; using pseudouridine in place of uridine largely stopped the alarm (2005) and raised protein production (2008, 2010). Lipid carriers package the mRNA. These discoveries were critical for the COVID-19 mRNA vaccines and won the 2023 Nobel Prize in Physiology or Medicine (Nobel Assembly; ASBMB). mRNA stays outside the nucleus and is broken down by the cell.</p><p><b>What is simplified.</b> The six codons code for a made-up protein piece; the alarm and protein bars are a model; the bubble, cell and immune steps are sketches, not to scale. Some milestone years in the timeline are approximate.</p>',
  tell:{frames:FRAMES,terms:['mRNA','ribosome|protein','codon','immune|alarm|inflammation','pseudouridine|modified','antibod','memory'],
    nudge:'For each picture ask: what had to happen just before this could happen?',done:'<b>That is the story.</b> Now tell it in your own words.',
    prompt:'Explain how an mRNA vaccine teaches your body to recognize a virus, and what Karikó and Weissman fixed. Use “because” and “so”.',placeholder:'The vaccine carries mRNA… ribosomes… because… so…'},
  chapters:[
  {rail:'The question',title:'A recipe, not the virus',
   predict:{key:'what',q:'What does an mRNA vaccine actually put into your cells?',opts:PICK,right:1,after:'<b>Locked in.</b> Steps 2 and 4 show you.'},
   text:'<p class="why">The 2023 Nobel Prize in Medicine went to the chemistry that made these vaccines work.</p>',
   alt:'Your cells already use mRNA all day long. Think about what mRNA normally does.',
   draw(ctx,S){bg(ctx);ctx.strokeStyle='#2f6db5';ctx.lineWidth=6;ctx.beginPath();for(let x=80;x<=800;x+=4)ctx[x>80?'lineTo':'moveTo'](x,300+Math.sin(x/40+S.t)*30);ctx.stroke();txt(ctx,'messenger RNA: a recipe card your cells read',440,200,{s:20,w:800,c:C.ink,a:'center'});
     Who.panel(ctx,'Nobel Prize 2023',[['🏆','Katalin Karikó'],['🏆','Drew Weissman'],['🧪','modified RNA bases'],['💉','COVID-19 mRNA vaccines'],['📅','announced Oct 2, 2023']],['Source: Nobel Assembly at','Karolinska Institutet.']);}},
  {rail:'The recipe',title:'Your cells read mRNA all day',live:true,
   text(S){const T=S.tr;return !T.go?'Genes stay safe in the nucleus. To make a protein, the cell copies a gene into <b>mRNA</b> and sends it out. A <b>ribosome</b> reads it three letters (one <b>codon</b>) at a time. <b>Read the recipe.</b>':
     T.age<=0?'Each codon adds one amino acid: AUG → Met, UUC → Phe… The chain folds into a protein.':'Then the cell breaks the mRNA down. Recipe cards are meant to be temporary. Vaccine mRNA works the same way: it never enters the nucleus and is gone within days.';},
   alt:'The nucleus is a library that never lends its books. mRNA is a photocopy of one page that a cook (the ribosome) uses, then throws away.',
   ui:[{type:'button',label:'▶ Read the recipe',pulse:true,act(S){S.tr.go=1;S.tr.t=0;S.tr.age=0;},show:S=>!S.tr.go}],
   todo:[{t:'Read the whole recipe',ok:S=>S.tr.go&&S.tr.t*1.2>=CODONS.length},{t:'Watch the mRNA break down',ok:S=>S.tr.age>=.9}],
   enter(S){S.tr={go:0,t:0,age:0};},tick(S,dt){const T=S.tr;if(T.go){T.t+=dt;if(T.t*1.2>=CODONS.length+1)T.age=Math.min(1,T.age+dt*.4);}},
   draw(ctx,S){drawTranslate(ctx,S);Who.panel(ctx,'DNA → mRNA → protein',[['📚','DNA: stays in the nucleus'],['📝','mRNA: a temporary copy'],['🔤','codon: 3 letters'],['🧱','1 codon = 1 amino acid'],['♻️','mRNA breaks down']],['Codons and protein piece are','made up for the picture.']);}},
  {rail:'The alarm',title:'The problem Karikó and Weissman solved',live:true,
   text(S){const A=S.al;return !A.sent?'For years, lab-made mRNA failed: immune cells treated it as an invader. <b>Send in the mRNA</b> made with normal <b>U</b> (uridine).':
     !S.v.mod?'Alarm! Sensors flag it, inflammation follows, and cells make very little protein. Karikó and Weissman noticed our own RNA carries <b>chemically modified</b> bases. <b>Swap U for Ψ</b> and try again.':
     'With <b>pseudouridine (Ψ)</b>, the sensors stay quiet and the cell makes much more protein. A small chemical change, rearranging atoms in one base, made mRNA medicine possible.';},
   alt:'A guard dog barks at strangers but not at family. Pseudouridine makes lab-made mRNA smell like family.',
   ui:[{type:'button',label:'💉 Send in the mRNA',pulse:true,act(S){S.al={sent:1,alarm:S.v.mod?0:1,prot:S.v.mod?.85:.12};}},{type:'seg',key:'mod',val:false,label:'Base in the mRNA',opts:[{v:false,l:'U (uridine)'},{v:true,l:'Ψ (pseudouridine)'}],on(S){S.al={sent:0,alarm:0,prot:0};}}],
   todo:[{t:'Send in normal mRNA',ok:S=>S.al.sent&&!S.v.mod||S.v.triedU},{t:'Swap to Ψ and send it in',ok:S=>S.al.sent&&S.v.mod}],
   enter(S){S.al={sent:0,alarm:0,prot:0};S.v.mod=false;},tick(S){if(S.al.sent&&!S.v.mod)S.v.triedU=1;},
   draw(ctx,S){drawAlarm(ctx,S);Who.panel(ctx,'The fix',[['🔴','U: alarm, little protein'],['🟢','Ψ: quiet, more protein'],['🧬','our own RNA is modified'],['📄','2005: the key paper'],['🏆','Nobel 2023']],['Bars are a model. Source: Nobel','press release; ASBMB.']);}},
  {rail:'Training',title:'From recipe to immune memory',live:true,
   text(S){const st=S.v.s4;return st<5?'<b>Tap through the steps.</b> Step '+(st+1)+': '+STEPS4[st]+'.':'Your cell made only a <b>harmless piece</b> of the virus (the spike), showed it off, and immune cells learned its shape. If the real virus shows up, memory cells already know it.';},
   alt:'It’s a wanted poster: the cell posts a picture of one part of the virus so the immune system knows what to look for.',
   ui:[{type:'button',label:'Next step',pulse:true,act(S){S.v.s4=Math.min(5,S.v.s4+1);},show:S=>S.v.s4<5}],
   todo:[{t:'Go through all 5 steps',ok:S=>S.v.s4>=5}],
   enter(S){S.v.s4=0;},
   draw(ctx,S){drawTrain(ctx,S);Who.panel(ctx,'What gets made',[['🫧','lipid nanoparticle carrier'],['🔴','spike piece only'],['🚫','no whole virus'],['🛡️','antibodies'],['🧠','memory cells']],['Sketch, not to scale.']);}},
  {rail:'Who did it',title:'Thirty years to an overnight success',live:true,
   links:[{t:'Nobel Prize press release, 2023',u:'https://www.nobelprize.org/prizes/medicine/2023/press-release/',d:'the discovery, in the committee’s words'},{t:'Why does lead jam an enzyme?',u:'lead-enzyme.html',d:'another protein story on this site'}],
   text(S){const y=S.v.yr;return y<2005?'Karikó believed mRNA could become medicine when few others did, and struggled for years to get funding. <b>Slide the years.</b>':y<2020?'Their 2005 paper showed modified bases quiet the immune alarm; by 2010 they showed more protein too. Few noticed at first.':'When COVID-19 hit, that groundwork let scientists design mRNA vaccines in under a year. Persistence plus careful chemistry: a Nobel Prize in 2023.';},
   alt:'Most “overnight” breakthroughs rest on decades of quiet lab work that almost no one paid attention to.',
   ui:[{type:'range',key:'yr',min:1988,max:2025,step:1,val:1988,label:'Year',fmt:v=>String(v)}],
   todo:[{t:'Slide to 2023',ok:S=>S.v.yr>=2023}],
   enter(S){S.v.yr=1988;},
   draw(ctx,S){drawTL(ctx,S);Who.panel(ctx,'Who did it',[['👩‍🔬','Katalin Karikó'],['👨‍🔬','Drew Weissman'],['🏫','University of Pennsylvania'],['💡','kept going without funding'],['🏆','Nobel 2023']],['Some years approximate. Source:','Nobel Assembly; Karolinska Inst.']);}},
  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
