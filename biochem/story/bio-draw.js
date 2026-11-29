/* Raider BiochemLab: small drawing helpers shared by the BiochemLab story pages (atoms, red blood cells, membranes,
   graphs and tell-it frames). Loaded after story-kit.js. Exposes window.BD. */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt}=Story.h;
const BD={};
BD.C={ink:'#26262b',soft:'#62626a',rj:'#C11430',blood:'#b3262f',o2:'#d23b2f',c:'#4a4f57',n:'#3c6fd1',h:'#e9edf1',s:'#e0b82e',p:'#e08a1e',prot:'#9fb8d8',protD:'#5e7ea8',mem:'#e7c98f',memD:'#b8955a',green:'#1f7a45'};
BD.bg=(ctx,c)=>{ctx.fillStyle=c||'#f4f6f8';ctx.fillRect(0,0,1200,600);};
BD.ball=(ctx,x,y,r,base,hi,a)=>{ctx.save();ctx.globalAlpha=a==null?1:a;const g=ctx.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,hi||'#fff');g.addColorStop(1,base);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=1;ctx.stroke();ctx.restore();};
BD.atom=(ctx,x,y,el,r,a)=>{const M={C:['#4a4f57','#c9cdd3'],N:['#3c6fd1','#bcd0f6'],O:['#d23b2f','#f5b2ab'],H:['#c9ced6','#ffffff'],S:['#e0b82e','#fff3b0'],P:['#e08a1e','#ffd9a8'],Fe:['#b5651d','#f2c08a']}[el]||['#888','#ddd'];
  BD.ball(ctx,x,y,r||9,M[0],M[1],a);if((r||9)>=10)txt(ctx,el,x,y+4,{s:Math.round((r||9)*.8),w:800,c:el==='H'?'#555':'#fff',a:'center'});};
BD.bond=(ctx,x1,y1,x2,y2,n,col)=>{ctx.save();ctx.strokeStyle=col||'#5b6470';ctx.lineWidth=3;const dx=y2-y1,dy=x1-x2,L=Math.hypot(dx,dy)||1;for(let k=0;k<(n||1);k++){const o=((n||1)===1?0:(k-.5)*5);ctx.beginPath();ctx.moveTo(x1+dx/L*o,y1+dy/L*o);ctx.lineTo(x2+dx/L*o,y2+dy/L*o);ctx.stroke();}ctx.restore();};
BD.hbond=(ctx,x1,y1,x2,y2,a)=>{ctx.save();ctx.globalAlpha=a==null?1:a;ctx.setLineDash([4,4]);ctx.strokeStyle='#2f9e6a';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.restore();};
/* a red blood cell seen from the side: a disc with a pale dimple; pale = 0..1 */
BD.rbc=(ctx,x,y,r,pale,shape)=>{ctx.save();ctx.globalAlpha=1-(pale||0)*.6;
  if(shape==='sickle'){const g=ctx.createLinearGradient(x,y,x,y+r);g.addColorStop(0,'#a3222b');g.addColorStop(1,'#7e1820');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,Math.PI*.05,Math.PI*.95);ctx.arc(x,y-r*.35,r*.98,Math.PI*.9,Math.PI*.1,true);ctx.closePath();ctx.fill();ctx.restore();return;}
  const g=ctx.createRadialGradient(x,y,r*.1,x,y,r);g.addColorStop(0,'#9e1f28');g.addColorStop(.45,'#c43c44');g.addColorStop(1,'#a3222b');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,r,r*.92,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(120,20,26,.45)';ctx.beginPath();ctx.ellipse(x,y,r*.42,r*.38,0,0,7);ctx.fill();ctx.restore();};
/* a membrane band (phospholipid heads drawn as beads) */
BD.membrane=(ctx,x0,x1,y,h,col)=>{ctx.fillStyle=col||'#f1e2c0';ctx.fillRect(x0,y,x1-x0,h);for(let x=x0+6;x<x1;x+=12){BD.ball(ctx,x,y+3,5,BD.C.memD,'#f6e3bd');BD.ball(ctx,x,y+h-3,5,BD.C.memD,'#f6e3bd');}};
/* a small line graph inside a white card */
BD.graph=(ctx,x,y,w,h,opt)=>{ctx.fillStyle='#fff';rr(ctx,x,y,w,h,10);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();
  const L=x+50,B=y+h-36,Wd=w-70,Ht=h-70;ctx.strokeStyle='#62626a';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(L,B-Ht);ctx.lineTo(L,B);ctx.lineTo(L+Wd,B);ctx.stroke();
  if(opt.title)txt(ctx,opt.title,x+14,y+22,{s:14,w:700,c:BD.C.ink});if(opt.xl)txt(ctx,opt.xl,L+Wd/2,B+28,{s:12,c:BD.C.soft,a:'center'});
  (opt.xt||[]).forEach(([v,l])=>txt(ctx,l,L+Wd*(v-opt.x0)/(opt.x1-opt.x0),B+15,{s:11,c:BD.C.soft,a:'center'}));
  (opt.yt||[]).forEach(([v,l])=>{const yy=B-Ht*(v-opt.y0)/(opt.y1-opt.y0);txt(ctx,l,L-6,yy+4,{s:11,c:BD.C.soft,a:'right'});ctx.strokeStyle='#eef0f2';ctx.beginPath();ctx.moveTo(L+1,yy);ctx.lineTo(L+Wd,yy);ctx.stroke();});
  const X=v=>L+Wd*(v-opt.x0)/(opt.x1-opt.x0),Y=v=>B-Ht*clamp((v-opt.y0)/(opt.y1-opt.y0),0,1);
  (opt.series||[]).forEach(s=>{ctx.strokeStyle=s.c;ctx.lineWidth=s.w||3;if(s.dash)ctx.setLineDash(s.dash);ctx.beginPath();s.pts.forEach((p,i)=>i?ctx.lineTo(X(p[0]),Y(p[1])):ctx.moveTo(X(p[0]),Y(p[1])));ctx.stroke();ctx.setLineDash([]);});
  return {X,Y,L,B,Wd,Ht};};
BD.frame=fn=>ctx=>{ctx.save();ctx.beginPath();ctx.rect(0,0,300,193.3);ctx.clip();ctx.fillStyle='#f4f6f8';ctx.fillRect(0,0,300,194);fn(ctx);ctx.restore();};
window.BD=BD;
})();
