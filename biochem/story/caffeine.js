/* Raider BiochemLab story: "How does caffeine wake you up?"  Receptors, competitive binding (antagonists), half-life and
   tolerance, told through energy drinks and coffee. Written Nov 29, 2026.
   True to the real thing: adenosine builds up in the brain while you are awake and acts on adenosine receptors to raise
   sleep pressure; caffeine's effects at normal intakes come mainly from blocking (antagonizing) adenosine receptors (FSANZ
   safety assessment). Caffeine starts working in 30-45 minutes and has a half-life of about 5-6 hours (Yale Medicine; FSANZ
   gives 3-7 h). Drink amounts are from the AAP's HealthyChildren.org table (Red Bull 8.4 oz 80 mg; Monster 16 oz 160 mg;
   Celsius 12 oz 200 mg; Dunkin' iced coffee 197 mg) and Boston Children's (average cup of coffee about 100 mg). The AAP says
   avoiding caffeine is the best choice for kids; AACAP says those under 18 should avoid energy drinks; about 400 mg a day is
   generally not linked to side effects in most adults. Regular use leads the brain to make more adenosine receptors
   (tolerance), which is why stopping can bring headaches and tiredness.
   Simplified: molecules are drawn as flat ring sketches; the number of receptors and molecules, the binding shares and the
   45-minute ramp are a model. */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const {bg,ball,atom,graph,frame}=BD;const C=BD.C;
const W=1200,H=600;
/* purine double ring: 6-ring + 5-ring sharing an edge */
function purine(ctx,x,y,s,col){const r=12*s,pts6=[...Array(6)].map((_,i)=>[x+Math.cos(Math.PI/6+i*Math.PI/3)*r,y+Math.sin(Math.PI/6+i*Math.PI/3)*r]);
  ctx.strokeStyle=col||'#4a4f57';ctx.lineWidth=2.4*s;ctx.beginPath();pts6.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.stroke();
  const a=pts6[0],b=pts6[5],mx=x+r*1.75,my=y;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(mx-2*s,y+r*.75);ctx.lineTo(mx+4*s,y);ctx.lineTo(mx-2*s,y-r*.75);ctx.lineTo(b[0],b[1]);ctx.stroke();
  [[pts6[1],'N'],[pts6[3],'N'],[[mx-2*s,y+r*.75],'N'],[[mx-2*s,y-r*.75],'N']].forEach(([p])=>atom(ctx,p[0],p[1],'N',3.6*s));}
function adenosine(ctx,x,y,s,a){ctx.save();ctx.globalAlpha=a==null?1:a;purine(ctx,x,y,s,'#2f6e4f');
  // the sugar (ribose) hanging below: the part caffeine does not have
  ctx.strokeStyle='#8a5a2b';ctx.lineWidth=2.4*s;const rx=x+22*s,ry=y+22*s,R=9*s;ctx.beginPath();for(let i=0;i<=5;i++){const t=-Math.PI/2+i*1.2566;ctx[i?'lineTo':'moveTo'](rx+Math.cos(t)*R,ry+Math.sin(t)*R);}ctx.stroke();
  ctx.beginPath();ctx.moveTo(x+19*s,y+8*s);ctx.lineTo(rx,ry-R);ctx.stroke();ball(ctx,rx,ry,3.5*s,'#d23b2f','#f5b2ab');ctx.restore();}
function caffeine(ctx,x,y,s,a){ctx.save();ctx.globalAlpha=a==null?1:a;purine(ctx,x,y,s,'#7a4a20');
  // three methyl groups (CH₃) and two oxygens
  [[x-14*s,y-16*s],[x-14*s,y+16*s],[x+30*s,y-12*s]].forEach(p=>ball(ctx,p[0],p[1],4.5*s,'#4a4f57','#c9cdd3'));[[x+2*s,y-20*s],[x-20*s,y]].forEach(p=>ball(ctx,p[0],p[1],4*s,'#d23b2f','#f5b2ab'));ctx.restore();}
/* receptors on a nerve cell */
const NR=12,RX=i=>80+i*62,RY=370;
function receptors(ctx,n,occ){BD.membrane(ctx,40,840,RY,34,'#f1e2c0');
  for(let i=0;i<n;i++){const x=n>NR?60+i*(760/(n-1)):RX(i);ctx.fillStyle='#7a3b6a';ctx.beginPath();ctx.moveTo(x-16,RY+40);ctx.lineTo(x-16,RY-10);ctx.lineTo(x-8,RY-10);ctx.lineTo(x-8,RY+6);ctx.lineTo(x+8,RY+6);ctx.lineTo(x+8,RY-10);ctx.lineTo(x+16,RY-10);ctx.lineTo(x+16,RY+40);ctx.closePath();ctx.fill();
    const o=occ[i];if(o==='a')adenosine(ctx,x-4,RY-14,.75);else if(o==='c')caffeine(ctx,x-4,RY-14,.75);}
  txt(ctx,'adenosine receptors on a nerve cell',440,RY+64,{s:14,w:700,c:'#5e3f7a',a:'center'});}
/* binding shares: competitive, with caffeine binding about as well as adenosine (model) */
function shares(A,Cf){const K=6,den=K+A+Cf;return {a:A/den,c:Cf/den};}
function occupancy(n,sh,seed){const occ=[];let s=seed||3;const R=()=>{s=(s*16807)%2147483647;return s/2147483647;};for(let i=0;i<n;i++){const r=R();occ.push(r<sh.a?'a':r<sh.a+sh.c?'c':null);}return occ;}
function meter(ctx,x,y,v,label,col){ctx.fillStyle='#e7e9ec';rr(ctx,x,y,200,18,9);ctx.fill();ctx.fillStyle=col;rr(ctx,x,y,200*clamp(v,0,1),18,9);ctx.fill();txt(ctx,label,x,y-8,{s:14,w:700,c:C.ink});}
/* ---------- step 4: half-life ---------- */
const DRINKS=[{v:80,l:'Red Bull 8.4 oz: 80 mg'},{v:100,l:'cup of coffee: ~100 mg'},{v:160,l:'Monster 16 oz: 160 mg'},{v:200,l:'Celsius 12 oz: 200 mg'}];
const HL=5,BED=22.5;
function mgAt(t,t0,dose){if(t<t0)return 0;const dt=t-t0;if(dt<.75)return dose*dt/.75;return dose*Math.pow(.5,(dt-.75)/HL);}
const hhmm=h=>{h=((h%24)+24)%24;const H=Math.floor(h),M=Math.round((h-H)*60);return ((H+11)%12+1)+':'+String(M).padStart(2,'0')+(H<12?' am':' pm');};
function drawHalf(ctx,S){bg(ctx);const t0=S.v.when,d=S.v.dose;const pts=[];for(let t=6;t<=30;t+=.1)pts.push([t,mgAt(t,t0,d)]);
  const G=graph(ctx,30,30,840,420,{title:'Caffeine in your body',x0:6,x1:30,y0:0,y1:210,xl:'time of day',xt:[[6,'6 am'],[12,'noon'],[18,'6 pm'],[22.5,'10:30'],[24,'midnight'],[30,'6 am']],yt:[[0,'0'],[50,'50 mg'],[100,'100'],[150,'150'],[200,'200']],series:[{c:'#7a4a20',pts}]});
  const bx=G.X(BED),left=mgAt(BED,t0,d);ctx.fillStyle='rgba(47,62,110,.08)';ctx.fillRect(bx,G.B-G.Ht,G.X(30)-bx,G.Ht);txt(ctx,'🌙 bedtime',bx+8,G.B-G.Ht+18,{s:13,w:700,c:'#2f3e6e'});
  ctx.fillStyle='#7a4a20';ctx.beginPath();ctx.arc(bx,G.Y(left),8,0,7);ctx.fill();pill(ctx,Math.round(left)+' mg still in you',bx+80,G.Y(left)-22,{s:14,bg:'#fff',bd:'#7a4a20',c:'#7a4a20'});
  txt(ctx,'drink at '+hhmm(t0),G.X(t0),G.B+46,{s:13,w:700,c:'#7a4a20',a:'center'});
  txt(ctx,'Half-life about 5 hours: every 5 hours, half of what is left is gone.',440,510,{s:15,w:700,c:C.ink,a:'center'});}

/* ---------- tell-it pictures ---------- */
const FRAMES=[
 {label:'While you’re awake, adenosine builds up in the brain',draw:frame(ctx=>{for(let i=0;i<7;i++)adenosine(ctx,40+i*36,80+(i%2)*30,.7);})},
 {label:'Adenosine lands on its receptors: you feel sleepy',draw:frame(ctx=>{receptorsMini(ctx,'a');})},
 {label:'Caffeine looks like adenosine and sits in the receptor without switching it on',draw:frame(ctx=>{receptorsMini(ctx,'c');})},
 {label:'With the receptors blocked, you feel awake',draw:frame(ctx=>{txt(ctx,'☀️',150,110,{s:54,a:'center',b:'middle'});})},
 {label:'Half-life about 5 hours: an afternoon drink is still there at bedtime',draw:frame(ctx=>{ctx.strokeStyle='#7a4a20';ctx.lineWidth=3;ctx.beginPath();for(let x=0;x<=280;x+=4){const t=x/280*18;ctx[x?'lineTo':'moveTo'](10+x,170-140*Math.pow(.5,t/5));}ctx.stroke();})},
 {label:'When it wears off, the built-up adenosine hits all at once',draw:frame(ctx=>{for(let i=0;i<9;i++)adenosine(ctx,30+i*30,100+(i%3)*20,.6);})}];
function receptorsMini(ctx,o){ctx.fillStyle='#f1e2c0';ctx.fillRect(0,120,300,30);for(let i=0;i<4;i++){const x=40+i*70;ctx.fillStyle='#7a3b6a';ctx.fillRect(x-14,110,28,40);ctx.fillStyle='#f4f6f8';ctx.fillRect(x-7,110,14,14);if(o==='a')adenosine(ctx,x-4,96,.7);else caffeine(ctx,x-4,96,.7);}}

const PICK=['It gives your cells extra energy','It blocks the brain’s “you’re tired” signal from landing','It puts adrenaline straight into your blood','It speeds up your heart, which wakes up your brain'];
Story.start({
  id:'caffeine',title:'How does caffeine wake you up?',W,H,labHref:'../index.html',endLabel:'Back to BiochemLab',
  about:'<p><b>What is real.</b> Adenosine builds up while you are awake and acts on adenosine receptors to raise sleep pressure. At normal intakes, caffeine works mainly by blocking those receptors (FSANZ). It starts working in 30–45 minutes and has a half-life of about 5–6 hours (Yale Medicine; ranges of 3–7 hours are reported). Drink amounts are from the AAP’s HealthyChildren.org and Boston Children’s Hospital. The AAP says avoiding caffeine is the best choice for kids; AACAP says those under 18 should avoid energy drinks.</p><p><b>What is simplified.</b> Molecules are flat sketches. The numbers of molecules and receptors, how strongly each binds, and the 45-minute rise are a model; real half-lives vary from person to person.</p>',
  tell:{frames:FRAMES,terms:['adenosine','receptor','block|blocks|antagonist','shape|looks like','half-life','tired|sleep','tolerance|more receptors|crash'],
    nudge:'For each picture ask: what had to happen just before this could happen?',done:'<b>That is the story.</b> Now tell it in your own words.',
    prompt:'Explain why an energy drink at 4 pm makes you feel awake, and what it does to your sleep that night. Use “because” and “so”.',placeholder:'Adenosine builds up… caffeine… because… so at bedtime…'},
  chapters:[
  {rail:'The question',title:'The 2 pm slump',
   predict:{key:'how',q:'You’re dragging in 6th period. Someone hands you an energy drink. How does the caffeine in it actually make you feel less tired?',opts:PICK,right:1,after:'<b>Locked in.</b> Steps 2 and 3 show you.'},
   text:'<p class="why">Nearly 1 in 4 American teens has caffeine most days. Here is what it does, molecule by molecule.</p>',
   alt:'Caffeine has zero calories. If it can’t be energy, what else could change how tired you feel?',
   draw(ctx,S){bg(ctx);const cans=[['#1d3a8a','80'],['#2b2b2b','160'],['#e05a8a','200'],['#6b4226','100']];cans.forEach(([c,mg],k)=>{const x=170+k*150;ctx.fillStyle=c;rr(ctx,x-34,180,68,180,14);ctx.fill();ctx.fillStyle='#cfd4da';rr(ctx,x-30,170,60,14,6);ctx.fill();txt(ctx,mg+' mg',x,400,{s:18,w:800,c:C.ink,a:'center'});});
     txt(ctx,'Same molecule in every one: caffeine',440,110,{s:20,w:800,c:C.ink,a:'center'});caffeine(ctx,440,480,2.2);
     Who.panel(ctx,'Caffeine and teens',[['🥤','~1 in 4 teens: most days'],['⚡','0 calories, no energy'],['🧠','acts on the brain'],['👩‍⚕️','AAP: best for kids to avoid'],['🚫','under 18: no energy drinks (AACAP)']],['Sources: Yale Medicine; AAP;','AACAP via Cleveland Clinic.']);}},
  {rail:'Sleep pressure',title:'Adenosine: the “you’re tired” signal',live:true,
   text(S){const h=S.v.hrs;return h<4?'Every time your brain cells use energy (ATP), a little <b>adenosine</b> is left over. It builds up all day. <b>Slide the hours awake.</b>':
     'After '+h+' hours awake, adenosine fills more and more of its <b>receptors</b> on your nerve cells. Each one that is filled slows the cell down: you feel <b>sleepy</b>. Sleep is what clears adenosine away.';},
   alt:'Think of adenosine as sand in an hourglass that fills while you are awake. Sleep flips the hourglass.',
   ui:[{type:'range',key:'hrs',min:0,max:16,step:1,val:2,label:'Hours awake',fmt:v=>v+' h',stops:[{v:2,l:'2'},{v:8,l:'8'},{v:16,l:'16'}]}],
   todo:[{t:'Slide to 8 hours awake',ok:S=>S.v.hrs>=8},{t:'Slide to 16 hours',ok:S=>S.v.hrs>=16}],
   enter(S){S.v.hrs=2;},
   draw(ctx,S){bg(ctx);const A=1+S.v.hrs*1.2,sh=shares(A,0),occ=occupancy(NR,sh,5);
     for(let i=0;i<Math.round(A);i++)adenosine(ctx,80+((i*137)%720),90+((i*61)%170),.9,.85);receptors(ctx,NR,occ);
     meter(ctx,520,480,sh.a,'sleep pressure',C.blood);
     Who.panel(ctx,'Adenosine',[['🔋','made as cells use ATP'],['📈','builds up while awake'],['🔒','lands on receptors'],['😴','filled: '+occ.filter(o=>o==='a').length+' of '+NR],['🛌','sleep clears it']],['Counts are a model.']);}},
  {rail:'The blocker',title:'Caffeine: a look-alike that blocks the lock',live:true,
   text(S){const c=S.v.caf;return !c?'Compare the two molecules: <b>caffeine</b> has the same double ring as adenosine, but no sugar tail. <b>Drink the caffeine.</b>':
     'Caffeine fits in the receptor but doesn’t switch it on. It is an <b>antagonist</b>: it just sits there, so adenosine can’t land. The adenosine is still there, you just can’t feel it. That is <b>competitive binding</b>: whoever is there more often wins the seats.';},
   alt:'A key that fits a lock but won’t turn, left stuck in the keyhole: the real key can’t get in, and the door stays shut.',
   ui:[{type:'seg',key:'caf',val:0,label:'Caffeine',opts:[{v:0,l:'None'},{v:1,l:'☕ Drink it'}]}],
   todo:[{t:'Drink the caffeine and compare',ok:S=>S.v.caf===1}],
   enter(S){S.v.caf=0;},
   draw(ctx,S){bg(ctx);const A=1+10*1.2,Cf=S.v.caf?24:0,sh=shares(A,Cf),occ=occupancy(NR,sh,5);
     adenosine(ctx,180,140,2.2);txt(ctx,'adenosine',180,230,{s:15,w:800,c:'#2f6e4f',a:'center'});caffeine(ctx,600,140,2.2);txt(ctx,'caffeine',600,230,{s:15,w:800,c:'#7a4a20',a:'center'});
     txt(ctx,'same double ring',390,120,{s:13,c:C.soft,a:'center'});
     receptors(ctx,NR,occ);meter(ctx,520,480,sh.a,'what you feel: sleep pressure',C.blood);
     Who.panel(ctx,'10 hours awake',[['🟢','adenosine seats: '+occ.filter(o=>o==='a').length],['🟤','caffeine seats: '+occ.filter(o=>o==='c').length],['⬜','empty: '+occ.filter(o=>!o).length],['🧪','antagonist: blocks'],['⚖️','competitive binding']],['Binding shares are a model.']);}},
  {rail:'Half-life',title:'Half-life: how long it stays',live:true,
   text(S){const left=mgAt(BED,S.v.when,S.v.dose);return 'Caffeine peaks about 45 minutes after you drink it, then the liver clears <b>half of what is left every ~5 hours</b>. A '+S.v.dose+' mg drink at '+hhmm(S.v.when)+' leaves about <b>'+Math.round(left)+' mg</b> at 10:30 pm, '+(left>=50?'about the same as half a cup of coffee at bedtime.':'less, but still some.');},
   alt:'Half-life works like a pizza where each 5 hours someone eats half of what is left: 8 slices, then 4, then 2, then 1… it never quite hits zero quickly.',
   ui:[{type:'seg',key:'dose',val:100,label:'Drink',opts:DRINKS},{type:'range',key:'when',min:7,max:21,step:.5,val:12,label:'Time you drink it',fmt:v=>hhmm(v),stops:[{v:7,l:'7 am'},{v:12,l:'noon'},{v:16,l:'4 pm'},{v:20,l:'8 pm'}]}],
   todo:[{t:'Try a 4 pm Monster (160 mg)',ok:S=>S.v.dose===160&&Math.abs(S.v.when-16)<.3},{t:'Find a time that leaves under 50 mg at bedtime',ok:S=>mgAt(BED,S.v.when,S.v.dose)<50}],
   strip:{terms:[{k:'d',html:'dose',note:'How much caffeine you drank, in milligrams.'},{k:'h',html:'(½)',note:'Each half-life, half of what is left is cleared.'},{k:'t',html:'<sup>hours ÷ 5</sup>',note:'Hours since the peak, divided by the half-life (about 5 h): the number of halvings.'}],ops:['×',''],hint:'amount left = dose × (½)^(hours ÷ 5)'},
   enter(S){S.v.dose=100;S.v.when=12;},
   draw(ctx,S){drawHalf(ctx,S);Who.panel(ctx,'The math',[['🥤',S.v.dose+' mg at '+hhmm(S.v.when)],['⏱️','half-life ≈ 5 h'],['🌙','10:30 pm: '+Math.round(mgAt(BED,S.v.when,S.v.dose))+' mg'],['🧮','dose × (½)^(h÷5)'],['👩‍⚕️','adults: under 400 mg/day']],['Model; half-lives vary 3–7 h.','Amounts: AAP, Boston Children’s.']);}},
  {rail:'The crash',title:'The crash, and why it takes more over time',live:true,
   links:[{t:'AAP: the effects of caffeine on kids',u:'https://www.healthychildren.org/English/healthy-living/nutrition/Pages/the-effects-of-caffeine-on-kids-a-parents-guide.aspx',d:'drink-by-drink amounts and advice'},{t:'Yale Medicine: how caffeine is reshaping teen sleep',u:'https://www.yalemedicine.org/news/wired-and-tired-how-caffeine-is-reshaping-teen-sleep',d:'a sleep doctor on teens and caffeine'},{t:'Raider HealthLab',u:'https://rjedtech.github.io/Raider-HealthLab/',d:'sleep tools'}],
   text(S){const ph=S.v.ph;return ph==='wear'?'The caffeine leaves, but the adenosine never did. All of it lands at once: <b>the crash</b>. Now try <b>two weeks of daily use</b>.':
     ph==='habit'?'Daily caffeine makes the brain build <b>more receptors</b> (16 here, not 12). Now the same drink blocks a smaller share: <b>tolerance</b>. Skip it, and extra receptors fill with adenosine: headache and tiredness, called <b>withdrawal</b>.':
     ph==='sleep'?'Only <b>sleep</b> clears adenosine. With fewer caffeine days, the extra receptors go away over a week or two. The molecule never gave you energy; it borrowed alertness from tonight’s sleep.':'Pick what happens next.';},
   alt:'Caffeine is like covering a fuel gauge with tape: the tank still empties; you just can’t see it. When the tape comes off, the empty tank shows all at once.',
   ui:[{type:'seg',key:'ph',val:'',label:'Then…',opts:[{v:'wear',l:'It wears off'},{v:'habit',l:'2 weeks daily'},{v:'sleep',l:'A full night’s sleep'}]}],
   todo:[{t:'Watch it wear off',ok:S=>S.v.seenPh&&S.v.seenPh.wear},{t:'Try 2 weeks daily',ok:S=>S.v.seenPh&&S.v.seenPh.habit},{t:'Get a full night’s sleep',ok:S=>S.v.seenPh&&S.v.seenPh.sleep}],
   enter(S){S.v.ph='';S.v.seenPh={};},
   draw(ctx,S){bg(ctx);const ph=S.v.ph;if(ph)S.v.seenPh[ph]=1;const n=ph==='habit'?16:NR,A=ph==='sleep'?1:13,Cf=ph==='habit'?24:0,sh=shares(A*(n/NR),Cf),occ=occupancy(n,sh,9);
     for(let i=0;i<Math.round(A);i++)adenosine(ctx,80+((i*137)%720),90+((i*61)%170),.9,.85);if(Cf)for(let i=0;i<6;i++)caffeine(ctx,120+i*120,240,.9,.85);
     receptors(ctx,n,occ);meter(ctx,520,480,sh.a,'sleep pressure',C.blood);
     Who.panel(ctx,'What happens next',[['📉','wears off: crash'],['➕','daily: more receptors'],['🔁','tolerance: need more'],['🤕','skip it: withdrawal'],['🛌','only sleep clears it']],['Receptor numbers are a model.']);}},
  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
