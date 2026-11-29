/* Raider BiochemLab story: "Why do your muscles burn?"  ATP supply and demand, fast glycolysis vs aerobic respiration,
   acids and buffers, and lactate as a fuel, told through a 400 m sprint. Written Nov 29, 2026.
   True to the real thing: glycolysis makes 2 ATP per glucose fast; aerobic respiration makes about 30 but more slowly. In
   the body, "lactic acid" splits into lactate and a hydrogen ion (H⁺); lactate and H⁺ are produced in equal amounts during
   hard exercise. The burn comes from H⁺ (falling pH) and other metabolites, not from lactate itself, and lactate does not
   cause next-day soreness (Healthline; Outside; cyclingnews). Lactate leaves the muscle and is used as fuel by the heart,
   brain, liver and other muscles: George Brooks (UC Berkeley) proposed the lactate shuttle in 1984, now widely supported;
   endurance training teaches muscles to use lactate (UC Berkeley). Next-day soreness comes from small muscle damage.
   Simplified: ATP supply/demand bars, the aerobic ceiling, pH numbers, buffer size and clearance times are illustrative. */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const {bg,ball,graph,frame}=BD;const C=BD.C;
const W=1200,H=600;
function runner(ctx,x,y,s,ph){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle='#26262b';ctx.lineWidth=7;ctx.lineCap='round';const a=Math.sin(ph)*.7;
  ctx.beginPath();ctx.arc(0,-62,10,0,7);ctx.fillStyle='#26262b';ctx.fill();ctx.beginPath();ctx.moveTo(0,-50);ctx.lineTo(4,-10);ctx.stroke();
  ctx.beginPath();ctx.moveTo(4,-10);ctx.lineTo(4+Math.sin(a)*22,14);ctx.lineTo(4+Math.sin(a)*22-8,34);ctx.moveTo(4,-10);ctx.lineTo(4-Math.sin(a)*22,14);ctx.lineTo(4-Math.sin(a)*22+10,32);ctx.stroke();
  ctx.beginPath();ctx.moveTo(2,-42);ctx.lineTo(2+Math.sin(-a)*20,-22);ctx.moveTo(2,-42);ctx.lineTo(2-Math.sin(-a)*20,-22);ctx.stroke();ctx.lineCap='butt';ctx.restore();}
/* ---------- step 2: two engines ---------- */
const AERO=60;   // % of max effort the aerobic system can cover (model)
function drawEngines(ctx,S){bg(ctx);const e=S.v.eff,aer=Math.min(e,AERO),gly=Math.max(0,e-AERO);
  runner(ctx,140,300,2.2,S.t*(2+e/15));txt(ctx,e<30?'jogging':e<60?'steady run':e<85?'hard run':'all-out sprint',140,420,{s:16,w:800,c:C.ink,a:'center'});
  const x=320,yb=470,sc=3.6;ctx.fillStyle='#e7e9ec';rr(ctx,x,yb-100*sc,120,100*sc,10);ctx.fill();ctx.fillStyle='#2f6db5';rr(ctx,x,yb-aer*sc,120,aer*sc,10);ctx.fill();ctx.fillStyle='#e08a1e';if(gly>0){rr(ctx,x,yb-e*sc,120,gly*sc,10);ctx.fill();}
  txt(ctx,'ATP needed',x+60,yb+26,{s:14,w:800,c:C.ink,a:'center'});ctx.setLineDash([6,4]);ctx.strokeStyle=C.ink;ctx.beginPath();ctx.moveTo(x-20,yb-AERO*sc);ctx.lineTo(x+140,yb-AERO*sc);ctx.stroke();ctx.setLineDash([]);txt(ctx,'aerobic ceiling',x+146,yb-AERO*sc+5,{s:12,w:700,c:C.soft});
  [['Aerobic (with O₂)','~30 ATP per glucose, slow, steady','#2f6db5',aer],['Fast glycolysis','2 ATP per glucose, fast','#e08a1e',gly]].forEach(([a,b,c,v],i)=>{const yy=150+i*150;ctx.fillStyle='#fff';rr(ctx,560,yy-60,300,120,12);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=v>0?3:1;ctx.stroke();
    txt(ctx,a,578,yy-30,{s:16,w:800,c});txt(ctx,b,578,yy-6,{s:13,c:C.soft});txt(ctx,v>0?'running: '+Math.round(v)+'% of the need':'idle',578,yy+28,{s:14,w:800,c:v>0?c:'#9aa1ab'});});
  if(gly>0)txt(ctx,'Glycolysis also makes lactate + H⁺',710,470,{s:14,w:800,c:'#a8601a',a:'center'});}
/* ---------- step 3: acid and buffer ---------- */
function phAt(t,buf){const h=Math.max(0,t*1.0-buf*20);return 7.05-clamp(h/90,0,1)*.6;}
function drawAcid(ctx,S){bg(ctx);const t=S.v.sec,buf=S.v.buf?1:0,ph=phAt(t,buf);
  // muscle fiber close-up with H+ ions
  ctx.fillStyle='#d79a8a';rr(ctx,40,80,500,260,30);ctx.fill();for(let k=0;k<7;k++){ctx.strokeStyle='rgba(140,60,50,.35)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(60,110+k*36);ctx.lineTo(520,110+k*36);ctx.stroke();}
  const nH=Math.round((7.05-ph)*120);for(let i=0;i<nH;i++)txt(ctx,'H⁺',70+((i*61)%440),110+((i*37)%220),{s:13,w:800,c:C.rj});
  const nL=Math.round(t*.8);for(let i=0;i<nL;i++){ball(ctx,80+((i*83)%420),130+((i*29)%190),5,'#e08a1e','#ffd9a8');}
  if(buf)for(let i=0;i<10;i++)txt(ctx,'HCO₃⁻',90+((i*97)%400),300-((i*23)%60),{s:11,w:800,c:'#2f6db5'});
  txt(ctx,'inside a muscle fiber, '+t+' s into the sprint',290,370,{s:15,w:800,c:C.ink,a:'center'});
  // pH meter
  const mx=640,my=90;ctx.fillStyle='#fff';rr(ctx,mx,my,200,300,12);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();const g=ctx.createLinearGradient(0,my+20,0,my+280);g.addColorStop(0,'#2f9e6a');g.addColorStop(.5,'#e0b82e');g.addColorStop(1,'#C11430');ctx.fillStyle=g;rr(ctx,mx+30,my+20,30,260,10);ctx.fill();
  const py=my+20+260*clamp((7.1-ph)/.7,0,1);ctx.fillStyle=C.ink;ctx.beginPath();ctx.moveTo(mx+64,py);ctx.lineTo(mx+80,py-8);ctx.lineTo(mx+80,py+8);ctx.fill();txt(ctx,'pH '+ph.toFixed(2),mx+90,py+6,{s:18,w:800,c:C.ink});
  txt(ctx,ph>6.9?'feels fine':ph>6.7?'starting to burn':'BURNING',mx+100,my+330,{s:18,w:800,c:ph>6.9?C.green:ph>6.7?'#a77d16':C.rj,a:'center'});}
/* ---------- step 4: lactate shuttle ---------- */
const ORG=[{l:'heart',x:520,y:120,c:'#c43c44'},{l:'other muscles',x:740,y:200,c:'#c98a7a'},{l:'liver (→ glucose)',x:560,y:400,c:'#8a4a2a'},{l:'brain',x:760,y:400,c:'#d9a3c4'}];
function drawShuttle(ctx,S){bg(ctx);const tr=S.v.trained,t=S.t;
  ctx.fillStyle='#d79a8a';rr(ctx,60,200,240,160,30);ctx.fill();txt(ctx,'sprinting leg muscle',180,390,{s:15,w:800,c:'#6b3a2a',a:'center'});
  ORG.forEach(o=>{ctx.fillStyle=o.c;ctx.beginPath();ctx.ellipse(o.x,o.y,60,42,0,0,7);ctx.fill();txt(ctx,o.l,o.x,o.y+66,{s:14,w:800,c:C.ink,a:'center'});});
  const n=tr?14:6;for(let i=0;i<n;i++){const o=ORG[i%4],u=((t*(tr?.5:.3))+i/n)%1;ball(ctx,lerp(300,o.x-50,u),lerp(280,o.y,u),6,'#e08a1e','#ffd9a8');}
  const left=tr?4:14;for(let i=0;i<left;i++)ball(ctx,90+((i*41)%180),220+((i*29)%120),6,'#e08a1e','#ffd9a8');
  txt(ctx,(tr?'Trained':'Untrained')+': lactate leaves the muscle '+(tr?'fast':'slowly')+' and is burned for fuel',440,520,{s:16,w:800,c:C.ink,a:'center'});}
/* ---------- step 5: recovery ---------- */
function drawRecover(ctx,S){bg(ctx);const m=S.v.min;const pts=(hl)=>[...Array(61)].map((_,i)=>[i,1.2+10*Math.pow(.5,i/hl)]);
  const G=graph(ctx,30,30,560,360,{title:'Blood lactate after a 400 m (model)',x0:0,x1:60,y0:0,y1:12,xl:'minutes after the race',xt:[[0,'0'],[15,'15'],[30,'30'],[45,'45'],[60,'60']],yt:[[0,'0'],[4,'4'],[8,'8'],[12,'12']],series:[{c:'#9aa1ab',pts:pts(15)},{c:C.green,pts:pts(8)}]});
  ctx.setLineDash([5,4]);ctx.strokeStyle=C.ink;ctx.beginPath();ctx.moveTo(G.X(m),G.B);ctx.lineTo(G.X(m),G.B-G.Ht);ctx.stroke();ctx.setLineDash([]);
  txt(ctx,'sit and rest',G.X(40),G.Y(1.2+10*Math.pow(.5,40/15))-12,{s:13,w:800,c:'#62626a'});txt(ctx,'easy jog cool-down',G.X(4),G.Y(2.2),{s:13,w:800,c:C.green});
  ctx.fillStyle='#fff';rr(ctx,610,30,260,360,12);ctx.fill();txt(ctx,'The next day',740,64,{s:16,w:800,c:C.ink,a:'center'});
  txt(ctx,'Lactate is back to normal',630,104,{s:14,c:C.ink});txt(ctx,'within about an hour.',630,124,{s:14,c:C.ink});txt(ctx,'So next-day soreness is',630,160,{s:14,w:800,c:C.rj});txt(ctx,'NOT lactic acid.',630,180,{s:14,w:800,c:C.rj});
  txt(ctx,'It comes from tiny tears',630,216,{s:14,c:C.ink});txt(ctx,'in muscle fibers that the',630,236,{s:14,c:C.ink});txt(ctx,'body repairs, making the',630,256,{s:14,c:C.ink});txt(ctx,'muscle stronger.',630,276,{s:14,c:C.ink});}

/* ---------- tell-it pictures ---------- */
const FRAMES=[
 {label:'A sprint needs ATP faster than oxygen-based respiration can make it',draw:frame(ctx=>runner(ctx,150,120,1.4,1))},
 {label:'Fast glycolysis fills the gap: quick ATP, plus lactate and H⁺',draw:frame(ctx=>{ctx.fillStyle='#2f6db5';rr(ctx,100,80,60,90,6);ctx.fill();ctx.fillStyle='#e08a1e';rr(ctx,100,30,60,50,6);ctx.fill();})},
 {label:'H⁺ builds up faster than buffers soak it up: pH drops and it burns',draw:frame(ctx=>{for(let i=0;i<14;i++)txt(ctx,'H⁺',30+((i*53)%240),40+((i*31)%120),{s:14,w:800,c:C.rj});})},
 {label:'Lactate isn’t the villain: it travels to other organs as fuel',draw:frame(ctx=>{ball(ctx,60,100,10,'#e08a1e','#ffd9a8');arrow(ctx,80,100,220,100,{c:C.soft,lw:3});txt(ctx,'❤️',240,108,{s:28,a:'center'});})},
 {label:'Training makes muscles clear and use lactate faster',draw:frame(ctx=>txt(ctx,'🏃‍♀️💨',150,110,{s:48,a:'center',b:'middle'}))},
 {label:'Next-day soreness is small muscle damage, not lactic acid',draw:frame(ctx=>txt(ctx,'🦵',150,110,{s:54,a:'center',b:'middle'}))}];

const PICK=['Lactic acid poisoning the muscle','Hydrogen ions (acid) building up faster than the body can soak them up','Your muscle running completely out of oxygen','Torn muscle fibers'];
Story.start({
  id:'burn',title:'Why do your muscles burn?',W,H,labHref:'../index.html',endLabel:'Back to BiochemLab',
  about:'<p><b>What is real.</b> Glycolysis makes 2 ATP per glucose quickly; aerobic respiration makes about 30, more slowly. In the body, “lactic acid” splits into lactate and H⁺, made in equal amounts during hard exercise. The burn comes from H⁺ (falling pH) and other metabolites, not lactate, and lactate does not cause next-day soreness. Lactate is shuttled to the heart, brain, liver and other muscles as fuel: George Brooks (UC Berkeley) proposed the lactate shuttle in 1984, and training teaches muscles to use it.</p><p><b>What is simplified.</b> The ATP bars, the 60% aerobic ceiling, the pH numbers, the buffer and the recovery curves are illustrative; real values depend on the athlete and the event.</p>',
  tell:{frames:FRAMES,terms:['ATP','glycolysis','oxygen|aerobic','H⁺|hydrogen|acid|pH','buffer','lactate','fuel|shuttle'],
    nudge:'For each picture ask: what had to happen just before this could happen?',done:'<b>That is the story.</b> Now tell it in your own words.',
    prompt:'Explain why your legs burn in the last 100 m of a 400 m, and why “lactic acid” gets the blame it doesn’t deserve. Use “because” and “so”.',placeholder:'The sprint needs ATP faster than… so glycolysis… because…'},
  chapters:[
  {rail:'The question',title:'The last 100 meters',
   predict:{key:'burn',q:'At the end of a 400 m sprint your legs burn. What actually causes the burn?',opts:PICK,right:1,after:'<b>Locked in.</b> Step 3 shows you.'},
   text:'<p class="why">Coaches have blamed lactic acid for decades. The biochemistry tells a different story.</p>',
   alt:'Lactic acid in the body splits into two parts. Which part is the acid?',
   draw(ctx,S){bg(ctx,'#f6efe8');ctx.fillStyle='#b8553a';rr(ctx,40,330,800,90,45);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;for(let k=1;k<4;k++){ctx.beginPath();ctx.moveTo(60,330+k*22);ctx.lineTo(820,330+k*22);ctx.stroke();}
     runner(ctx,200+((S.t*120)%500),330,1.8,S.t*8);txt(ctx,'400 m: the last 100',440,140,{s:24,w:800,c:C.ink,a:'center'});
     Who.panel(ctx,'The myth',[['🧪','“lactic acid” blamed'],['🔥','the burn: real'],['🦵','next-day soreness: real'],['❓','same cause? no'],['🔬','biochem answers it']],['Sources: UC Berkeley (Brooks);','Healthline; Outside.']);}},
  {rail:'Two engines',title:'Two ways to make ATP',live:true,
   text(S){const e=S.v.eff;return e<=AERO?'Your muscles run on <b>ATP</b>. At '+e+'% effort, aerobic respiration (with oxygen) keeps up: ~30 ATP per glucose. <b>Push the effort higher.</b>':
     'Above the aerobic ceiling, oxygen-based respiration can’t make ATP fast enough. <b>Fast glycolysis</b> fills the gap: only 2 ATP per glucose, but quick. It also makes <b>lactate and H⁺</b>.';},
   alt:'A slow, efficient factory and a fast, wasteful one. When orders pour in faster than the efficient factory can fill them, you fire up the fast one too.',
   ui:[{type:'range',key:'eff',min:10,max:100,step:5,val:30,label:'Effort',fmt:v=>v+'%',stops:[{v:30,l:'jog'},{v:60,l:'threshold'},{v:100,l:'sprint'}]}],
   todo:[{t:'Push to an all-out sprint',ok:S=>S.v.eff>=95}],
   enter(S){S.v.eff=30;},
   draw(ctx,S){drawEngines(ctx,S);Who.panel(ctx,'ATP per glucose',[['🔵','aerobic: ~30'],['🟠','glycolysis: 2'],['⚡','glycolysis: faster'],['🫁','aerobic needs O₂'],['🧪','glycolysis → lactate + H⁺']],['Bars and ceiling are a model.']);}},
  {rail:'The acid',title:'The burn is H⁺, and buffers fight it',live:true,
   text(S){const ph=phAt(S.v.sec,S.v.buf?1:0);return S.v.sec<20?'“Lactic acid” splits into <b>lactate</b> (orange dots) and <b>H⁺</b> (the acid). <b>Run the sprint longer.</b>':
     'More H⁺ means lower <b>pH</b>: '+ph.toFixed(2)+'. Low pH irritates nerve endings and slows the muscle’s machinery: that is the <b>burn</b>. '+(S.v.buf?'Buffers (like bicarbonate, HCO₃⁻) soak up some H⁺ and slow the drop, a Chem class buffer at work.':'Now turn on the <b>buffers</b>.');},
   alt:'Lemon juice is sour because of H⁺, not because of the rest of the molecule. The acid part is the H⁺.',
   ui:[{type:'range',key:'sec',min:0,max:60,step:5,val:0,label:'Seconds into the sprint',fmt:v=>v+' s'},{type:'seg',key:'buf',val:false,label:'Buffers',opts:[{v:false,l:'Off'},{v:true,l:'On (bicarbonate)'}]}],
   todo:[{t:'Sprint 50 seconds',ok:S=>S.v.sec>=50},{t:'Turn on the buffers',ok:S=>S.v.buf&&S.v.sec>=40}],
   enter(S){S.v.sec=0;S.v.buf=false;},
   draw(ctx,S){drawAcid(ctx,S);Who.panel(ctx,'Acid and buffer',[['🧪','lactic acid → lactate + H⁺'],['🔴','H⁺ lowers pH'],['🔥','low pH: the burn'],['🔵','HCO₃⁻ soaks up H⁺'],['📚','Chem: acids, buffers']],['pH numbers are illustrative.']);}},
  {rail:'Lactate',title:'Lactate is fuel, not waste',live:true,
   text(S){return S.v.trained?'Trained muscles have more carriers to move lactate out and more mitochondria to burn it. Lactate clears faster, so they can go harder before the burn hits.':'Lactate leaves the muscle in the blood. The <b>heart</b>, <b>brain</b> and <b>other muscles</b> burn it for energy, and the <b>liver</b> turns it back into glucose. <b>Switch to a trained athlete.</b>';},
   alt:'Lactate is like leftovers. They aren’t garbage; they’re lunch for another part of the body tomorrow.',
   ui:[{type:'seg',key:'trained',val:false,label:'Athlete',opts:[{v:false,l:'Untrained'},{v:true,l:'Trained'}]}],
   todo:[{t:'Switch to trained',ok:S=>S.v.trained}],
   enter(S){S.v.trained=false;},
   draw(ctx,S){drawShuttle(ctx,S);Who.panel(ctx,'The lactate shuttle',[['❤️','heart burns it'],['🧠','brain burns it'],['💪','other muscles burn it'],['🫀','liver → glucose'],['👨‍🔬','George Brooks, 1984']],['Source: UC Berkeley.','Speeds are a model.']);}},
  {rail:'Recovery',title:'After the race',live:true,
   links:[{t:'UC Berkeley: George Brooks and the lactate shuttle',u:'https://vcresearch.berkeley.edu/node/20683',d:'40 years of changing minds about lactate'},{t:'Raider SportsMedLab',u:'https://rjedtech.github.io/Raider-SportsMedLab/',d:'more on training and recovery'},{t:'Why does Chem class matter in Bio class?',u:'bridge.html',d:'ATP and buffers, on this site'}],
   text(S){return 'An easy jog cool-down keeps blood flowing so muscles and the heart burn lactate faster than sitting still. Either way it is back to normal within about an hour, so <b>next-day soreness isn’t lactate</b>: it comes from small muscle damage that the body repairs. Physiologist <b>George Brooks</b> spent 40 years convincing coaches that lactate is a fuel.';},
   alt:'Cooling down is like keeping the dishwasher running after dinner: the mess clears faster if the machine keeps going.',
   ui:[{type:'range',key:'min',min:0,max:60,step:1,val:0,label:'Minutes after',fmt:v=>v+' min'}],
   todo:[{t:'Slide to 30 minutes',ok:S=>S.v.min>=30}],
   enter(S){S.v.min=0;},
   draw(ctx,S){drawRecover(ctx,S);Who.panel(ctx,'Who did it',[['👨‍🔬','George Brooks'],['🏫','UC Berkeley'],['📅','lactate shuttle: 1984'],['🏃','cool-down helps clear it'],['🦵','soreness: muscle repair']],['Recovery curves are a model.']);}},
  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
