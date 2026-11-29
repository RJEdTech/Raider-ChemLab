/* Raider BiochemLab story: "How does penicillin kill bacteria, and how do they fight back?"  Enzyme inhibition by a
   look-alike, osmosis, natural selection and a second drug that protects the first. Written Nov 29, 2026.
   True to the real thing: bacteria wrap themselves in a cell wall of peptidoglycan, sugar chains cross-linked by short
   peptides; enzymes called transpeptidases (penicillin-binding proteins) make the cross-links. Penicillin's four-membered
   β-lactam ring resembles the D-Ala-D-Ala end the enzyme normally grabs; the enzyme bonds to penicillin and is stuck. Without
   new cross-links, a growing cell's wall weakens and water pressure bursts it. Human cells have no cell wall, so penicillin
   leaves them alone. Many resistant bacteria make β-lactamase, an enzyme that cuts the β-lactam ring; clavulanic acid blocks
   β-lactamase and is paired with amoxicillin. Alexander Fleming noticed penicillin's effect on a mold-contaminated plate in
   1928; Howard Florey and Ernst Chain's team turned it into a medicine in the early 1940s; the three shared the 1945 Nobel
   Prize in Physiology or Medicine. Dorothy Crowfoot Hodgkin worked out penicillin's structure by X-ray crystallography (1945)
   and won the 1964 Nobel Prize in Chemistry. CDC: antibiotics do not work on viruses; take them exactly as prescribed.
   Simplified: the wall mesh, the enzyme and the bursting are sketches; the population numbers (200 bacteria, 2% resistant,
   90% killed per dose, doubling between doses) are a model, not a real infection. */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const {bg,ball,graph,frame}=BD;const C=BD.C;
const W=1200,H=600;
/* ---------- the wall mesh ---------- */
function mesh(ctx,x0,y0,w,h,links,holes){const rows=6,cols=12,dx=w/cols,dy=h/rows;
  for(let r=0;r<rows;r++){ctx.strokeStyle='#4f8a5b';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x0,y0+r*dy);ctx.lineTo(x0+w,y0+r*dy);ctx.stroke();for(let c=0;c<cols;c++){ctx.fillStyle=c%2?'#7fb37a':'#5e9c62';ctx.beginPath();ctx.arc(x0+c*dx+dx/2,y0+r*dy,5,0,7);ctx.fill();}}
  for(let r=0;r<rows-1;r++)for(let c=0;c<cols;c+=2){const k=r*cols+c,on=links>k/(rows*cols)&&!(holes&&((k*37)%11<holes*11));if(on){ctx.strokeStyle='#e0a03a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x0+c*dx+dx/2,y0+r*dy);ctx.lineTo(x0+c*dx+dx/2,y0+(r+1)*dy);ctx.stroke();}}}
function enzyme(ctx,x,y,stuck){ctx.fillStyle=stuck?'#8b929b':'#5e7ea8';ctx.beginPath();ctx.arc(x,y,24,.4,Math.PI*2-.4);ctx.lineTo(x,y);ctx.closePath();ctx.fill();if(stuck)lactam(ctx,x+14,y,.8);}
function lactam(ctx,x,y,s){s=s||1;ctx.strokeStyle='#c43c2c';ctx.lineWidth=3*s;ctx.strokeRect(x-8*s,y-8*s,16*s,16*s);ctx.beginPath();ctx.moveTo(x+8*s,y-8*s);ctx.lineTo(x+20*s,y-14*s);ctx.lineTo(x+26*s,y-2*s);ctx.lineTo(x+20*s,y+10*s);ctx.lineTo(x+8*s,y+8*s);ctx.stroke();}
function bacterium(ctx,x,y,s,swell,burst,res){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(burst>0){ctx.globalAlpha=1-burst;for(let k=0;k<8;k++){const a=k*.8;ctx.fillStyle='#8fb87f';ctx.beginPath();ctx.arc(Math.cos(a)*30*burst*2,Math.sin(a)*18*burst*2,8,0,7);ctx.fill();}ctx.restore();return;}
  const w=60+swell*16,h=26+swell*18;ctx.fillStyle=res?'#c9a24a':'#8fb87f';rr(ctx,-w/2,-h/2,w,h,h/2);ctx.fill();ctx.strokeStyle=res?'#8a6a1a':'#4f8a5b';ctx.lineWidth=3;ctx.stroke();ctx.restore();}
/* ---------- step 4/5: the population ---------- */
function newPop(){const p=[];for(let i=0;i<200;i++)p.push({r:i<4});return {cells:p,doses:0,log:[[0,4,196]]};}
function dose(P,clav){P.doses++;P.cells=P.cells.filter((c,i)=>{if(c.r&&!clav)return true;return ((i*7919+P.doses*31)%100)>=90;});regrow(P);P.log.push([P.doses,P.cells.filter(c=>c.r).length,P.cells.filter(c=>!c.r).length]);}
function regrow(P){const n=P.cells.length,add=Math.min(200-n,n);for(let i=0;i<add;i++)P.cells.push({r:P.cells[i%Math.max(1,n)].r});}
function drawPop(ctx,P,x0,y0){const n=P.cells.length;for(let i=0;i<200;i++){const x=x0+(i%20)*36,y=y0+Math.floor(i/20)*30;if(i<n)bacterium(ctx,x,y,.45,0,0,P.cells[i].r);else{ctx.fillStyle='#eceff2';ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill();}}
  const r=P.cells.filter(c=>c.r).length;txt(ctx,'resistant (gold): '+r+' · not resistant (green): '+(n-r),x0-10,y0+310,{s:16,w:800,c:C.ink});}

/* ---------- tell-it pictures ---------- */
const FRAMES=[
 {label:'Bacteria build a wall of sugar chains held by cross-links',draw:frame(ctx=>mesh(ctx,30,40,240,110,1,0))},
 {label:'An enzyme makes each new cross-link as the cell grows',draw:frame(ctx=>{mesh(ctx,30,40,240,110,.6,0);enzyme(ctx,200,120,false);})},
 {label:'Penicillin looks like the enzyme’s target and jams it',draw:frame(ctx=>{enzyme(ctx,150,97,true);})},
 {label:'No new cross-links: water bursts the weak wall',draw:frame(ctx=>bacterium(ctx,150,97,2,0,.5))},
 {label:'A few bacteria cut penicillin with β-lactamase and survive',draw:frame(ctx=>{for(let i=0;i<10;i++)bacterium(ctx,40+i*25,97,.35,0,0,i<7);})},
 {label:'A blocker (clavulanic acid) protects the penicillin, so it works again',draw:frame(ctx=>{lactam(ctx,120,97,2);txt(ctx,'+ 🛡️',200,105,{s:28,a:'center'});})}];

const PICK=['Bacteria have a cell wall that your cells don’t, and penicillin stops them from building it','Penicillin dissolves every kind of cell, but bacteria are smaller','It starves bacteria of sugar','It makes your white blood cells stronger'];
Story.start({
  id:'penicillin',title:'How does penicillin kill bacteria?',W,H,labHref:'../index.html',endLabel:'Back to BiochemLab',
  about:'<p><b>What is real.</b> Bacteria build a peptidoglycan wall cross-linked by transpeptidase enzymes. Penicillin’s β-lactam ring resembles the part of the wall the enzyme grabs, so the enzyme bonds to it and is stuck; growing cells then burst. Human cells have no wall. Many resistant bacteria make β-lactamase, which cuts the ring; clavulanic acid blocks β-lactamase and is paired with amoxicillin. Fleming (1928), Florey and Chain (1940s) shared the 1945 Nobel Prize in Medicine; Dorothy Crowfoot Hodgkin solved penicillin’s structure and won the 1964 Nobel Prize in Chemistry.</p><p><b>What is simplified.</b> The wall, enzyme and burst are sketches. The population model (200 bacteria, 4 resistant, 90% of the non-resistant killed per dose, doubling between doses) is made up to show selection; real infections and doses are very different. Antibiotic decisions belong to doctors.</p>',
  tell:{frames:FRAMES,terms:['cell wall|wall','enzyme','cross-link','penicillin|β-lactam|lactam','burst|water','resistan','select'],
    nudge:'For each picture ask: what had to happen just before this could happen?',done:'<b>That is the story.</b> Now tell it in your own words.',
    prompt:'Explain why penicillin kills bacteria but not you, and how a resistant infection can take over. Use “because” and “so”.',placeholder:'Bacteria build a wall… penicillin looks like… because… so…'},
  chapters:[
  {rail:'The question',title:'Why bacteria, but not you?',
   predict:{key:'why',q:'Penicillin kills bacteria in your body but leaves your own cells alone. Why?',opts:PICK,right:0,after:'<b>Locked in.</b> Steps 2 and 3 show you.'},
   text:'<p class="why">Before antibiotics, a scratch or strep throat could kill. Penicillin changed that in the 1940s.</p>',
   alt:'Look for something bacteria have that human cells don’t. A drug aimed at that part can’t hurt you.',
   draw(ctx,S){bg(ctx);for(let i=0;i<9;i++)bacterium(ctx,140+(i%3)*110,180+Math.floor(i/3)*90,1.3,0,0,false);
     ctx.fillStyle='#fbeee6';ctx.beginPath();ctx.arc(680,300,120,0,7);ctx.fill();ctx.strokeStyle='#d9b8a6';ctx.lineWidth=3;ctx.stroke();txt(ctx,'your cell: no wall',680,300,{s:16,w:800,c:'#8a5a40',a:'center'});txt(ctx,'bacteria: walled',250,470,{s:16,w:800,c:'#4f8a5b',a:'center'});
     Who.panel(ctx,'Antibiotics',[['🧫','penicillin: from a mold'],['📅','discovered 1928'],['💊','medicine by the 1940s'],['🏆','Nobel 1945'],['⚠️','resistance today']],['Sources: Nobel Prize; CDC.']);}},
  {rail:'The wall',title:'A wall that must keep being built',live:true,
   text(S){return S.v.links<1?'A bacterium’s wall is a mesh: sugar chains (green) tied together by short <b>cross-links</b> (gold). As the cell grows, an enzyme keeps adding cross-links. <b>Let it grow.</b>':'Every new section of wall needs new cross-links, made by an enzyme called a <b>transpeptidase</b>. A growing bacterium depends on it every minute.';},
   alt:'A chain-link fence going up as the yard gets bigger: someone has to keep tying the new links in.',
   ui:[{type:'button',label:'▶ Let it grow',pulse:true,act(S){S.v.grow=1;},show:S=>!S.v.grow}],
   todo:[{t:'Let the wall finish',ok:S=>S.v.links>=1}],
   enter(S){S.v.links=0;S.v.grow=0;},tick(S,dt){if(S.v.grow)S.v.links=Math.min(1,S.v.links+dt*.3);},
   draw(ctx,S){bg(ctx);mesh(ctx,80,120,720,300,S.v.links,0);const k=Math.floor(S.v.links*36),r=Math.floor(k/12)*2,c=k%12;if(S.v.links<1&&S.v.grow)enzyme(ctx,80+c*60+30,120+r*50+25,false);
     txt(ctx,'the cell wall, up close',440,90,{s:16,w:800,c:C.ink,a:'center'});
     Who.panel(ctx,'The wall',[['🟢','sugar chains'],['🟡','cross-links'],['🔵','transpeptidase enzyme'],['📈','growth needs new links']],['Sketch, not to scale.']);}},
  {rail:'The jam',title:'Penicillin jams the enzyme',live:true,
   text(S){const P=S.v.pen;return !P?'Penicillin has a strained square ring of four atoms, the <b>β-lactam ring</b>. It looks like the end of a cross-link to the enzyme. <b>Add penicillin.</b>':
     S.v.pt<2?'The enzyme grabs penicillin instead, bonds to it, and is stuck for good. No new cross-links…':'The growing wall gets holes. Water pushes in (osmosis), the cell swells, and it <b>bursts</b>. Your cells have no wall, so penicillin has nothing to jam in them.';},
   alt:'A stapler loaded with a fake staple that welds itself inside: the stapler is jammed, and the papers fall apart.',
   ui:[{type:'button',label:'💊 Add penicillin',pulse:true,act(S){S.v.pen=1;S.v.pt=0;},show:S=>!S.v.pen}],
   todo:[{t:'Add penicillin and watch the cell',ok:S=>S.v.pen&&S.v.pt>4}],
   enter(S){S.v.pen=0;S.v.pt=0;},tick(S,dt){if(S.v.pen)S.v.pt+=dt;},
   draw(ctx,S){bg(ctx);const t=S.v.pt,P=S.v.pen;mesh(ctx,60,90,400,200,1,P?clamp((t-1)/2,0,.7):0);enzyme(ctx,260,330,P&&t>.8);if(P&&t<.8)lactam(ctx,lerp(460,274,t/.8),330,1);
     txt(ctx,P&&t>.8?'enzyme: jammed':'enzyme: working',260,380,{s:14,w:800,c:P&&t>.8?C.rj:'#2f4a6e',a:'center'});
     const sw=P?clamp((t-1.5)/2,0,1):0,bu=P?clamp((t-3.6)/1,0,1):0;bacterium(ctx,680,240,2.4,sw,bu,false);for(let k=0;k<(P?Math.min(10,Math.floor(t*3)):0);k++){const a=k*.7;txt(ctx,'💧',680+Math.cos(a)*150,240+Math.sin(a)*100,{s:16,a:'center'});}
     txt(ctx,bu>0?'burst':sw>0?'swelling':'bacterium',680,420,{s:16,w:800,c:bu>0?C.rj:C.ink,a:'center'});
     Who.panel(ctx,'How it works',[['🔺','β-lactam ring'],['🎭','looks like the target'],['🔒','enzyme stuck for good'],['🕳️','holes in the wall'],['💥','water bursts the cell']],['Sketch, not to scale.']);}},
  {rail:'Resistance',title:'How the survivors take over',live:true,
   text(S){const P=S.pop,r=P.cells.filter(c=>c.r).length;return P.doses===0?'Out of 200 bacteria, 4 carry a gene for <b>β-lactamase</b>, an enzyme that cuts penicillin’s ring. <b>Give a dose.</b>':
     'After '+P.doses+' dose'+(P.doses>1?'s':'')+': '+r+' of '+P.cells.length+' are resistant. Penicillin didn’t create resistance; it <b>selected</b> it: everything else died, and the survivors multiplied. '+(r>.9*P.cells.length?'This is natural selection in fast-forward. Antibiotics don’t work on colds or flu (viruses), and every unneeded dose gives resistant bacteria another chance.':'Keep dosing.');},
   alt:'If a few people in a room are immune to a sleeping gas, after the gas only they are awake, and they’re the ones who walk out the door.',
   ui:[{type:'button',label:'💊 Give a dose',pulse:true,act(S){dose(S.pop,false);}},{type:'button',label:'Start over',ghost:true,act(S){S.pop=newPop();}}],
   todo:[{t:'Give 3 doses',ok:S=>S.pop.doses>=3}],
   enter(S){S.pop=newPop();},
   draw(ctx,S){bg(ctx);drawPop(ctx,S.pop,80,80);const L=S.pop.log;
     Who.panel(ctx,'Selection',[['🟡','resistant: β-lactamase'],['🟢','not resistant'],['💊','doses: '+S.pop.doses],['📈','survivors multiply'],['🦠','antibiotics ≠ viruses']],['Population numbers are a model.']);}},
  {rail:'Who did it',title:'From a moldy plate to a protected drug',live:true,
   links:[{t:'Nobel Prize in Medicine 1945',u:'https://www.nobelprize.org/prizes/medicine/1945/summary/',d:'Fleming, Chain and Florey'},{t:'Dorothy Crowfoot Hodgkin, Nobel Prize in Chemistry 1964',u:'https://www.nobelprize.org/prizes/chemistry/1964/hodgkin/facts/',d:'she found penicillin’s shape with X-rays'},{t:'CDC: antibiotic do’s and don’ts',u:'https://www.cdc.gov/antibiotic-use/',d:'how to use antibiotics well'}],
   text(S){const P=S.pop2;return P.doses===0?'Here is a culture that is now <b>mostly resistant</b>. Scientists found a fix: <b>clavulanic acid</b> blocks β-lactamase, so the penicillin-type drug survives. <b>Give amoxicillin + clavulanate.</b>':
     'With the blocker, the resistant bacteria die too. Many people built this: Fleming saw the mold in 1928; Florey and Chain made it a medicine; Dorothy Hodgkin found its exact shape with X-rays, which let chemists design new versions.';},
   alt:'If the bacteria bring scissors (β-lactamase) to cut the drug, bring something that jams the scissors.',
   ui:[{type:'button',label:'💊 Amoxicillin + clavulanate',pulse:true,act(S){dose(S.pop2,true);}},{type:'button',label:'Start over',ghost:true,act(S){S.pop2=newPop();S.pop2.cells.forEach((c,i)=>c.r=i<170);}}],
   todo:[{t:'Give the protected drug 2 times',ok:S=>S.pop2.doses>=2}],
   enter(S){S.pop2=newPop();S.pop2.cells.forEach((c,i)=>c.r=i<170);},
   draw(ctx,S){bg(ctx);drawPop(ctx,S.pop2,80,80);
     Who.panel(ctx,'Who did it',[['🔬','Alexander Fleming, 1928'],['🏭','Florey & Chain, 1940s'],['🏆','Nobel Medicine 1945'],['💎','Dorothy Hodgkin: structure'],['🛡️','clavulanic acid: blocker']],['Sources: Nobel Prize; CDC.','Population numbers are a model.']);}},
  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
