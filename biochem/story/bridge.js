/* Raider BiochemLab story: "Why does Chem class matter in Bio class?"  The bridge page: four ideas from chemistry
   (hydrogen bonds, pH and charge, redox, energy and activation energy), each followed into the cell. Written Nov 29, 2026.
   True to the real thing: A-T pairs share 2 hydrogen bonds, G-C pairs 3, so G-C-rich DNA separates at higher temperature;
   PCR heats DNA to about 95 °C to separate the strands. Pepsin works best near pH 2 (stomach), salivary amylase near pH 6.8,
   trypsin near pH 8 (small intestine); blood is kept at pH 7.35-7.45. In the electron transport chain, electrons from NADH
   step down through protein complexes to O₂, which pumps H⁺ across the inner mitochondrial membrane; the H⁺ flowing back
   through ATP synthase makes ATP. Glucose + Pᵢ → glucose-6-phosphate has ΔG°′ ≈ +13.8 kJ/mol; ATP → ADP + Pᵢ ≈ −30.5;
   coupled by hexokinase: ≈ −16.7 kJ/mol (standard biochemistry values, e.g. Lehninger).
   Simplified: melting temperatures for single pairs, the pH curves' widths, the number of electrons per click and the
   "reactions per second" counts are illustrative models, not measured values. */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const {bg,ball,atom,bond,hbond,graph,frame}=BD;const C=BD.C;
const W=1200,H=600;
/* ---------- step 2: DNA ---------- */
const SEQ='ATTAGCGCATATGGCCAT'.split('');const PAIR={A:'T',T:'A',G:'C',C:'G'},HB={A:2,T:2,G:3,C:3},MELT={2:68,3:86};
const BC={A:'#e05a4f',T:'#e8a33a',G:'#3c8a5a',C:'#3c6fd1'};
function drawDNA(ctx,S){bg(ctx);const T=S.v.temp;let kept=0,tot=0;
  txt(ctx,'A short piece of DNA, base pairs held by hydrogen bonds (green dashes)',440,40,{s:16,w:700,c:C.ink,a:'center'});
  SEQ.forEach((b,i)=>{const x=70+i*42,n=HB[b],open=ease(clamp((T-MELT[n])/8,0,1)),top=230-open*60,bot=330+open*60;tot+=n;
    ctx.fillStyle='#5b6470';ctx.fillRect(x-14,top-34,28,10);ctx.fillRect(x-14,bot+24,28,10);if(i){const pb=HB[SEQ[i-1]],po=ease(clamp((T-MELT[pb])/8,0,1));ctx.strokeStyle='#5b6470';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x-28,230-po*60-29);ctx.lineTo(x-14,top-29);ctx.stroke();ctx.beginPath();ctx.moveTo(x-28,330+po*60+29);ctx.lineTo(x-14,bot+29);ctx.stroke();}
    ctx.fillStyle=BC[b];rr(ctx,x-12,top-24,24,40,5);ctx.fill();txt(ctx,b,x,top+2,{s:14,w:800,c:'#fff',a:'center'});
    const p=PAIR[b];ctx.fillStyle=BC[p];rr(ctx,x-12,bot-16,24,40,5);ctx.fill();txt(ctx,p,x,bot+10,{s:14,w:800,c:'#fff',a:'center'});
    if(open<.5){for(let k=0;k<n;k++){const dx=(k-(n-1)/2)*7;hbond(ctx,x+dx,top+16,x+dx,bot-16,1-open*2);}kept+=n;}});
  // the thermometer
  const tx=440,ty=470;ctx.fillStyle='#e7e9ec';rr(ctx,tx-300,ty,600,20,10);ctx.fill();const g=ctx.createLinearGradient(tx-300,0,tx+300,0);g.addColorStop(0,'#5aa0e0');g.addColorStop(1,'#e04f3a');ctx.fillStyle=g;rr(ctx,tx-300,ty,600*clamp((T-20)/80,0,1),20,10);ctx.fill();
  txt(ctx,T+' °C',tx,ty+48,{s:20,w:800,c:C.ink,a:'center'});[[37,'body 37 °C'],[95,'PCR 95 °C']].forEach(([v,l])=>{const x=tx-300+600*(v-20)/80;ctx.fillStyle=C.ink;ctx.fillRect(x-1,ty-6,2,32);txt(ctx,l,x,ty-12,{s:12,w:700,c:C.soft,a:'center'});});
  return {kept,tot};}
/* ---------- step 3: pH ---------- */
const ENZ=[{k:'pep',l:'pepsin (stomach)',opt:2,c:'#c43c2c'},{k:'amy',l:'amylase (saliva)',opt:6.8,c:'#2f6db5'},{k:'try',l:'trypsin (small intestine)',opt:8,c:'#1f7a45'}];
const act=(e,ph)=>Math.exp(-Math.pow((ph-e.opt)/1.3,2));
function drawPH(ctx,S){bg(ctx);const ph=S.v.ph;
  const G=graph(ctx,30,30,520,330,{title:'How fast each enzyme works',x0:0,x1:12,y0:0,y1:1.05,xl:'pH',xt:[[0,'0'],[2,'2'],[4,'4'],[6,'6'],[7,'7'],[8,'8'],[10,'10'],[12,'12']],yt:[[0,'0'],[.5,'half'],[1,'best']],
    series:ENZ.map(e=>({c:e.c,pts:[...Array(121)].map((_,i)=>[i/10,act(e,i/10)])}))});
  ctx.strokeStyle=C.ink;ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(G.X(ph),G.B);ctx.lineTo(G.X(ph),G.B-G.Ht);ctx.stroke();ctx.setLineDash([]);
  ENZ.forEach((e,i)=>{txt(ctx,e.l,70,390+i*24,{s:14,w:700,c:e.c});const a=act(e,ph);ctx.fillStyle='#e7e9ec';rr(ctx,290,376+i*24,240,16,8);ctx.fill();ctx.fillStyle=e.c;rr(ctx,290,376+i*24,240*a,16,8);ctx.fill();});
  // the active site: charges flip with pH
  const cx=720,cy=200;ctx.fillStyle=C.prot;ctx.beginPath();ctx.arc(cx,cy,120,0,7);ctx.fill();ctx.fillStyle='#f4f6f8';ctx.beginPath();ctx.arc(cx,cy-80,55,0,Math.PI);ctx.fill();
  const plus=ph<4?3:ph<9?1:0,minus=ph<4?0:ph<9?1:3;
  [[cx-40,cy-60],[cx,cy-30],[cx+40,cy-60]].forEach(([x,y],k)=>{const sgn=k<plus?'+':k>=3-minus?'−':'·';ball(ctx,x,y,13,sgn==='+'?'#c43c2c':sgn==='−'?'#2f6db5':'#9aa1ab','#fff');txt(ctx,sgn,x,y+6,{s:18,w:800,c:'#fff',a:'center'});});
  txt(ctx,'the pocket’s charged spots',cx,cy+80,{s:14,w:700,c:'#2f4a6e',a:'center'});
  txt(ctx,ph<4?'Lots of H⁺: groups pick up + charges':ph<9?'In between: a mix of charges':'Few H⁺: groups lose H⁺ and turn −',cx,cy+104,{s:14,c:C.soft,a:'center'});
  // where in the body
  const places=[[2,'stomach'],[6.8,'mouth'],[7.4,'blood'],[8,'small intestine']];places.forEach(([v,l],i)=>{const x=600+i*70;pill(ctx,l+' '+v,x+30,520-(i%2)*30,{s:11,bg:Math.abs(ph-v)<.6?'#fff3c4':'#fff',bd:'#aaa'});});}
/* ---------- step 4: the electron staircase ---------- */
const STEPS=[{x:180,y:110,l:'NADH'},{x:325,y:190,l:'Complex I'},{x:470,y:270,l:'Complex III'},{x:615,y:350,l:'Complex IV'},{x:770,y:430,l:'O₂ → H₂O'}];
function drawETC(ctx,S){bg(ctx);const E=S.et;
  txt(ctx,'Electrons step downhill to oxygen; each step pumps H⁺, and H⁺ flowing back makes ATP',440,36,{s:15,w:700,c:C.ink,a:'center'});
  STEPS.forEach((s,i)=>{if(i<STEPS.length-1){ctx.strokeStyle='#cfd4da';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(s.x+30,s.y);ctx.lineTo(STEPS[i+1].x-30,STEPS[i+1].y);ctx.stroke();}
    const last=i===STEPS.length-1;ctx.fillStyle=last?(E.o2?'#e8f2fb':'#eee'):(i===0?'#fff3c4':'#dfe9f6');rr(ctx,s.x-60,s.y-22,120,44,10);ctx.fill();ctx.strokeStyle=last&&!E.o2?'#999':'#5e7ea8';ctx.stroke();
    txt(ctx,last&&!E.o2?'no O₂ here':s.l,s.x,s.y+6,{s:14,w:800,c:last&&!E.o2?'#888':C.ink,a:'center'});
    if(i>0&&i<4){const pumped=E.pumps[i]||0;for(let k=0;k<Math.min(8,pumped);k++)txt(ctx,'H⁺',s.x-34+k*10,s.y-34-(k%2)*10,{s:11,w:800,c:C.rj});}});
  txt(ctx,'high energy',30,104,{s:12,c:C.soft});txt(ctx,'low energy',30,444,{s:12,c:C.soft});arrow(ctx,60,120,60,420,{c:'#aab',lw:2});
  E.e.forEach(p=>{const a=STEPS[p.i],b=STEPS[Math.min(p.i+1,4)],u=ease(p.u);ctx.fillStyle='#f2b705';ctx.beginPath();ctx.arc(lerp(a.x,b.x,u),lerp(a.y,b.y,u)-4,7,0,7);ctx.fill();txt(ctx,'e⁻',lerp(a.x,b.x,u)+10,lerp(a.y,b.y,u)-10,{s:11,w:800,c:'#8a6a00'});});
  // ATP synthase turning
  const ax=760,ay=200;ctx.save();ctx.translate(ax,ay);ctx.rotate(E.spin);ctx.fillStyle='#9a7bc0';for(let k=0;k<6;k++){ctx.rotate(Math.PI/3);rr(ctx,-6,-46,12,30,5);ctx.fill();}ctx.restore();ctx.fillStyle='#7a5aa8';ctx.beginPath();ctx.arc(ax,ay,16,0,7);ctx.fill();
  txt(ctx,'ATP synthase',ax,ay+70,{s:14,w:700,c:'#5e3f7a',a:'center'});txt(ctx,'ATP made: '+E.atp,ax,ay+92,{s:16,w:800,c:C.green,a:'center'});}
function etcTick(E,dt){E.e.forEach(p=>{if(p.i>=4)return;if(p.i===3&&!E.o2){p.u=Math.min(.35,p.u+dt*.8);return;}p.u+=dt*1.2;if(p.u>=1){p.u=0;p.i++;if(p.i<4){E.pumps[p.i]=(E.pumps[p.i]||0)+1;E.h+=1;}}});
  E.e=E.e.filter(p=>p.i<4);const flow=Math.min(E.h,dt*6);E.h-=flow;E.spin+=flow*.9;E.hAcc+=flow;while(E.hAcc>=3){E.hAcc-=3;E.atp++;}
  for(const k in E.pumps)E.pumps[k]=Math.max(0,E.pumps[k]-dt*.6);}
/* ---------- step 5: the energy hill ---------- */
function drawHill(ctx,S){bg(ctx);const cp=S.v.couple,ez=S.v.enz;const G0=cp?0:0,G1=cp?-16.7:13.8,Ea=ez?25:75;
  const x0=70,x1=690,yb=330,sc=4;const yS=yb,yP=yb-G1*sc,yT=yb-(Math.max(0,G1)+Ea)*sc;
  ctx.fillStyle='#fff';rr(ctx,30,40,820,470,12);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();
  ctx.strokeStyle=C.rj;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x0,yS);ctx.lineTo(x0+120,yS);ctx.bezierCurveTo(x0+240,yS,x0+250,yT,(x0+x1)/2,yT);ctx.bezierCurveTo(x1-250,yT,x1-240,yP,x1-120,yP);ctx.lineTo(x1,yP);ctx.stroke();
  txt(ctx,cp?'glucose + ATP':'glucose + phosphate',x0+60,yS+30,{s:14,w:700,c:C.ink,a:'center'});txt(ctx,cp?'glucose-6-phosphate + ADP':'glucose-6-phosphate',x1-60,yP+30,{s:14,w:700,c:C.ink,a:'center'});
  // ΔG arrow
  ctx.setLineDash([5,4]);ctx.strokeStyle='#62626a';ctx.beginPath();ctx.moveTo(x1-60,yS);ctx.lineTo(x1+40,yS);ctx.stroke();ctx.setLineDash([]);
  arrow(ctx,x1+30,yS,x1+30,yP,{c:G1>0?C.rj:C.green,lw:3});txt(ctx,'ΔG = '+(G1>0?'+':'')+G1+' kJ/mol',x1+40,(yS+yP)/2,{s:15,w:800,c:G1>0?C.rj:C.green});
  arrow(ctx,(x0+x1)/2-60,yS,(x0+x1)/2-60,yT+4,{c:'#9a7bc0',lw:2.5});txt(ctx,'activation energy'+(ez?' (enzyme: lower)':''),(x0+x1)/2-50,(yS+yT)/2,{s:13,w:700,c:'#5e3f7a'});
  // how many make it over per second (model)
  const rate=G1>0?0:Math.round(1000*Math.exp(-(Ea-25)/8));const R=S.v.ball;ctx.fillStyle='#f2b705';for(let k=0;k<6;k++){const u=((S.t*.35+k/6)%1);let x,y;if(G1>0||rate<5){x=x0+60+Math.sin(S.t*3+k)*30;y=yS-10-Math.abs(Math.sin(S.t*4+k))*30;}else{x=lerp(x0+60,x1-60,u);const t=(x-x0)/(x1-x0);y=t<.5?lerp(yS,yT,Math.sin(t*Math.PI))-10:lerp(yP,yT,Math.sin(t*Math.PI))-10;}ctx.beginPath();ctx.arc(x,y,7,0,7);ctx.fill();}
  txt(ctx,G1>0?'Uphill: on its own, this reaction does not go.':rate<5?'Downhill, but the hill is too high: almost nothing crosses.':'Downhill with a low hill: it goes, fast.',440,470,{s:16,w:800,c:G1>0?C.rj:rate<5?'#a77d16':C.green,a:'center'});}

/* ---------- tell-it pictures ---------- */
const FRAMES=[
 {label:'Hydrogen bonds hold DNA’s two strands; heat pulls A-T pairs apart first',draw:frame(ctx=>{for(let i=0;i<8;i++){const b='ATGCATGC'[i];ctx.fillStyle=BC[b];rr(ctx,20+i*34,50,24,36,4);ctx.fill();ctx.fillStyle=BC[PAIR[b]];rr(ctx,20+i*34,110,24,36,4);ctx.fill();for(let k=0;k<HB[b];k++)hbond(ctx,26+i*34+k*6,86,26+i*34+k*6,110);}})},
 {label:'pH changes the charges in an enzyme’s pocket, so each enzyme has a best pH',draw:frame(ctx=>{ctx.fillStyle=C.prot;ctx.beginPath();ctx.arc(150,120,70,0,7);ctx.fill();[['+',110],['−',150],['+',190]].forEach(([s,x])=>{ball(ctx,x,80,12,s==='+'?'#c43c2c':'#2f6db5');txt(ctx,s,x,86,{s:16,w:800,c:'#fff',a:'center'});});})},
 {label:'Electrons step down to oxygen; the steps pump H⁺',draw:frame(ctx=>{[[40,40],[110,80],[180,120],[250,160]].forEach(([x,y])=>{ctx.fillStyle='#dfe9f6';rr(ctx,x-30,y-14,60,28,6);ctx.fill();});})},
 {label:'H⁺ flowing back through ATP synthase makes ATP',draw:frame(ctx=>{ctx.fillStyle='#9a7bc0';ctx.beginPath();ctx.arc(150,97,40,0,7);ctx.fill();txt(ctx,'ATP',150,104,{s:18,w:800,c:'#fff',a:'center'});})},
 {label:'Coupling to ATP turns an uphill reaction downhill',draw:frame(ctx=>{ctx.strokeStyle=C.green;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(20,80);ctx.bezierCurveTo(120,80,130,40,150,40);ctx.bezierCurveTo(170,40,180,140,280,140);ctx.stroke();})},
 {label:'Enzymes lower the hill, so the reaction goes fast at body temperature',draw:frame(ctx=>{ctx.strokeStyle='#9a7bc0';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(20,120);ctx.bezierCurveTo(120,120,130,90,150,90);ctx.bezierCurveTo(170,90,180,150,280,150);ctx.stroke();})}];

const PICK=['Strong covalent bonds, so they never come apart','Many weak hydrogen bonds, so they hold together but can unzip','Ionic bonds between salt crystals','Nothing: the two strands just touch'];
Story.start({
  id:'bridge',title:'Why does Chem class matter in Bio class?',W,H,labHref:'../index.html',endLabel:'Back to BiochemLab',
  about:'<p><b>What is real.</b> A-T pairs share 2 hydrogen bonds and G-C pairs share 3, which is why G-C-rich DNA needs more heat to separate; PCR heats DNA to about 95 °C. Pepsin works best near pH 2, salivary amylase near 6.8 and trypsin near 8; blood stays at pH 7.35–7.45. In the electron transport chain, electrons from NADH step down to O₂ and the steps pump H⁺; H⁺ flowing back through ATP synthase makes ATP. Glucose + phosphate → glucose-6-phosphate: ΔG°′ ≈ +13.8 kJ/mol; with ATP (−30.5) it becomes ≈ −16.7 (hexokinase).</p><p><b>What is simplified.</b> Single pairs do not really melt at fixed temperatures; the pH curves are smoothed shapes; the electron and ATP counts and the “molecules crossing” are illustrative.</p>',
  tell:{frames:FRAMES,terms:['hydrogen bond','pH|H⁺','charge','electron','oxygen|O₂','ATP','activation energy|enzyme'],
    nudge:'For each picture ask: which chemistry idea is doing the work?',done:'<b>That is the story.</b> Now tell it in your own words.',
    prompt:'Pick two ideas from Chem class. Explain what each one does inside a living cell. Use “because” and “so”.',placeholder:'Hydrogen bonds… so DNA can… pH changes… because…'},
  chapters:[
  {rail:'The question',title:'Same rules, inside you',
   predict:{key:'dna',q:'Your DNA’s two strands stay together for your whole life, yet your cells unzip them every time they copy a gene. What holds the strands together?',opts:PICK,right:1,after:'<b>Locked in.</b> Step 2 shows you.'},
   text:'<p class="why">Biology runs on chemistry. This page follows four ideas from Chem class into a living cell.</p>',
   alt:'Velcro holds tight because of thousands of tiny weak hooks, yet you can peel it open. Think of DNA the same way.',
   draw(ctx,S){bg(ctx);const ideas=[['🔗','Hydrogen bonds','DNA, proteins, water'],['🧪','pH and charge','enzymes, blood'],['⚡','Redox','respiration, ATP'],['⛰️','Energy and activation','every reaction in you']];
     ideas.forEach(([i,a,b],k)=>{const x=40+k*210;ctx.fillStyle='#fff';rr(ctx,x,150,190,240,14);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();txt(ctx,i,x+95,220,{s:44,a:'center'});txt(ctx,a,x+95,280,{s:16,w:800,c:C.ink,a:'center'});txt(ctx,b,x+95,306,{s:13,c:C.soft,a:'center'});});
     txt(ctx,'Chem class',440,100,{s:22,w:800,c:C.rj,a:'center'});txt(ctx,'↓ inside a living cell ↓',440,440,{s:18,w:700,c:C.soft,a:'center'});
     Who.panel(ctx,'Where this goes',[['🧬','AP Bio Unit 1'],['⚗️','AP Chem Units 2, 8, 9'],['🧫','Honors Bio / Chem'],['🫀','Anatomy & Physiology']],['A bridge page for students moving','between Bio and Chem.']);}},
  {rail:'H-bonds',title:'Hydrogen bonds: strong together, weak alone',live:true,
   text(S){const T=S.v.temp;return T<60?'Each base pair is held by <b>hydrogen bonds</b>: A-T by 2, G-C by 3. One is weak; thousands together hold DNA tight. <b>Heat it up.</b>':
     T<85?'A-T pairs (2 bonds) let go first, while G-C pairs (3 bonds) still hold. More hydrogen bonds = more heat needed.':'Above about 90 °C the strands come apart. PCR, the test that copies DNA for COVID tests and crime labs, heats DNA to <b>95 °C</b> every cycle to do exactly this.';},
   alt:'Each hydrogen bond is like one strip of tape. Two strips peel off more easily than three.',
   ui:[{type:'range',key:'temp',min:20,max:100,step:1,val:37,label:'Temperature',fmt:v=>v+' °C',stops:[{v:37,l:'body'},{v:72,l:'72'},{v:95,l:'PCR'}]}],
   todo:[{t:'Heat until the A-T pairs open',ok:S=>S.v.temp>=72},{t:'Heat to 95 °C',ok:S=>S.v.temp>=95}],
   enter(S){S.v.temp=37;},
   draw(ctx,S){const r=drawDNA(ctx,S);Who.panel(ctx,'Hydrogen bonds',[['🅰️','A-T: 2 bonds'],['🅶','G-C: 3 bonds'],['🔗','holding: '+r.kept+' of '+r.tot],['🌡️','PCR: 95 °C'],['🧪','Chem: polarity, H-bonds']],['Melting points per pair are a model.']);}},
  {rail:'pH',title:'pH: why each enzyme has a favorite',live:true,
   text(S){const ph=S.v.ph;const best=ENZ.reduce((m,e)=>act(e,ph)>act(m,ph)?e:m);return 'pH '+ph+': <b>'+best.l+'</b> works best here. H⁺ ions stick to or leave charged groups in the enzyme’s pocket, so the pocket’s shape and charges change. Wrong pH, wrong shape, slow enzyme. '+(Math.abs(ph-7.4)<.3?'Blood is held at <b>7.35–7.45</b> by buffers (Chem class again).':'');},
   alt:'A magnet only picks up what it is supposed to when the right poles face out. Changing pH flips which “poles” face out in the enzyme’s pocket.',
   ui:[{type:'range',key:'ph',min:1,max:11,step:.1,val:7,label:'pH',fmt:v=>v.toFixed(1),stops:[{v:2,l:'stomach'},{v:7.4,l:'blood'},{v:8,l:'intestine'}]}],
   todo:[{t:'Find pepsin’s best pH',ok:S=>S.v.ph<=2.5},{t:'Find trypsin’s best pH',ok:S=>Math.abs(S.v.ph-8)<.4}],
   enter(S){S.v.ph=7;},
   draw(ctx,S){drawPH(ctx,S);Who.panel(ctx,'Enzymes and pH',[['🔴','pepsin: best ~2'],['🔵','amylase: best ~6.8'],['🟢','trypsin: best ~8'],['🩸','blood: 7.35–7.45'],['🧪','Chem: acids, bases, buffers']],['Curve widths are a model.']);}},
  {rail:'Redox',title:'Redox: electrons falling downhill to oxygen',live:true,
   text(S){const E=S.et;if(!E.sent)return 'In Chem class, <b>oxidation</b> is losing electrons and <b>reduction</b> is gaining them. Your mitochondria pass electrons from food (carried by NADH) down a staircase to <b>oxygen</b>. <b>Send electrons.</b>';
     return E.o2?'Each step down pumps H⁺ across a membrane; H⁺ rushing back spins ATP synthase like a turbine: ATP made: <b>'+E.atp+'</b>. Now <b>take away oxygen</b>.':'No oxygen at the bottom: electrons have nowhere to go, the line backs up, and ATP stops. That is why you need to breathe, and why poisons like cyanide (which blocks the last step) are deadly.';},
   alt:'Water falling down a series of water wheels turns each one. Electrons falling to oxygen turn the cell’s pumps the same way.',
   ui:[{type:'button',label:'⚡ Send electrons',pulse:true,act(S){S.et.sent=1;for(let k=0;k<4;k++)S.et.e.push({i:0,u:-k*.3});}},{type:'seg',key:'o2',val:true,label:'Oxygen',opts:[{v:true,l:'O₂ present'},{v:false,l:'No O₂'}],on(S,v){S.et.o2=v;if(!v)S.et.noO2=1;}}],
   todo:[{t:'Make 5 ATP',ok:S=>S.et.atp>=5},{t:'Take away oxygen and send electrons',ok:S=>S.et.noO2&&S.et.e.length>0}],
   enter(S){S.et={e:[],pumps:{},h:0,hAcc:0,spin:0,atp:0,o2:true,sent:0};S.v.o2=true;},tick(S,dt){etcTick(S.et,dt);},
   draw(ctx,S){drawETC(ctx,S);Who.panel(ctx,'Redox in you',[['🍞','food → NADH (e⁻ carrier)'],['⬇️','e⁻ step down to O₂'],['➕','steps pump H⁺'],['⚙️','H⁺ back → ATP'],['🫁','no O₂ → no ATP']],['Counts are a model.']);}},
  {rail:'Energy',title:'Energy: uphill, downhill, and the hill in between',live:true,
   links:[{t:'Why does lead jam an enzyme?',u:'lead-enzyme.html',d:'enzymes and metals, on this site'},{t:'Why do your muscles burn?',u:'burn.html',d:'ATP, glycolysis and acid, on this site'},{t:'Why does carbon monoxide kill?',u:'co.html',d:'binding and equilibrium, on this site'}],
   text(S){const cp=S.v.couple,ez=S.v.enz;return !cp?'Your cells must stick a phosphate onto glucose. Alone, that is <b>uphill</b>: ΔG = +13.8 kJ/mol. It won’t go. <b>Pay with ATP.</b>':
     !ez?'Coupled to ATP (ΔG −30.5), the total is <b>−16.7 kJ/mol</b>: downhill. But the <b>activation energy</b> hill is still high, so almost nothing crosses at 37 °C. <b>Add the enzyme</b> (hexokinase).':
     'The enzyme lowers the hill without changing ΔG. Now the reaction goes thousands of times a second. Chem class (ΔG, activation energy, catalysts) is exactly how your body runs.';},
   alt:'Pushing a cart uphill needs help (ATP). Even downhill, a speed bump (activation energy) can stop it. An enzyme shaves the bump down.',
   ui:[{type:'seg',key:'couple',val:false,label:'Energy source',opts:[{v:false,l:'Alone'},{v:true,l:'Pay with ATP'}]},{type:'seg',key:'enz',val:false,label:'Enzyme',opts:[{v:false,l:'No enzyme'},{v:true,l:'Add hexokinase'}]}],
   todo:[{t:'Pay with ATP',ok:S=>S.v.couple},{t:'Add the enzyme',ok:S=>S.v.couple&&S.v.enz}],
   enter(S){S.v.couple=false;S.v.enz=false;},
   draw(ctx,S){drawHill(ctx,S);Who.panel(ctx,'The numbers',[['⬆️','glucose + Pᵢ: +13.8'],['🔋','ATP → ADP: −30.5'],['➕','together: −16.7'],['⛰️','enzyme lowers the hill'],['🧪','Chem: ΔG, catalysts']],['kJ/mol, standard conditions','(ΔG°′).']);}},
  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
