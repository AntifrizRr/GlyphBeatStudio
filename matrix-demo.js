// GlyphBeat Studio 6.2 visual renderer, with a regular preview pulse.
(()=>{
const clamp=(v,l=0,h=1)=>Math.min(h,Math.max(l,v));
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const profiles={
 spacewar:{name:'Nothing Phone (1)',zones:5,code:'Spacewar',groups:[[0],[1],[2],[3,4]]},
 pong:{name:'Nothing Phone (2)',zones:33,code:'Pong',groups:[[0,1],[2],range(3,23),[24,...range(25,32)]]},
 pacman:{name:'Nothing Phone (2a)',zones:26,code:'Pacman',groups:[range(0,23),[24],[25]]},
 pacmanpro:{name:'Nothing Phone (2a) Plus',zones:26,code:'PacmanPro',groups:[range(0,23),[24],[25]]},
 asteroids:{name:'Nothing Phone (3a) / (3a) Pro',zones:36,code:'Asteroids',groups:[range(0,19),range(20,30),range(31,35)]},
 metroid:{name:'Nothing Phone (3)',zones:625,code:'Metroid',matrix:25,rows:[7,11,15,17,19,21,21,23,23,25,25,25,25,25,25,25,23,23,21,21,19,17,15,11,7]},
 frogger:{name:'Nothing Phone (4a)',zones:6,code:'Frogger',groups:[[0,1],[2,3],[4,5]]},
 froggerpro:{name:'Nothing Phone (4a) Pro',zones:169,code:'FroggerPro',matrix:13,rows:[5,9,11,11,13,13,13,13,13,11,11,9,5]}
};
function visible(p,i){let y=Math.floor(i/p.matrix),x=i%p.matrix;return Math.abs(x-(p.matrix-1)/2)<p.rows[y]/2;}
const figures=new Map();
function figurePixels(p){
 if(!figures.has(p.code)){
  const c=(p.matrix-1)/2,pixels=[];
  for(let i=0;i<p.zones;i++){
   if(!visible(p,i))continue;
   const x=(i%p.matrix-c)/c,y=(Math.floor(i/p.matrix)-c)/c;
   pixels.push([i,Math.hypot(x,y),Math.abs(x),y]);
  }
  figures.set(p.code,pixels);
 }
 return figures.get(p.code);
}
// Holiday figures are functions of clip time. No timer or random state
// carries across seeks, the offline worker or a second OGG export.
const largeNumerals={
 0:[14,17,17,17,17,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],
 3:[30,1,1,14,1,1,30],7:[31,1,2,4,8,8,8]
};
const smallNumerals={0:[7,5,5,5,7],2:[7,1,7,4,7],7:[7,1,2,2,2]};
function drawHoliday(values,p,style,age,beat,energy,opts,frame,reverse){
 const {gain=.75,speed=1,width=1,bed=.65,tail=180}=opts;
 const size=p.matrix,c=(size-1)/2,large=size===25,t=frame*speed/60;
 const hit=Math.max(beat,clamp(1-age*1000/(60*tail))**2);
 const level=gain*clamp(hit+bed*clamp(energy*5)*(.85+.55*energy));
 if(level<=0)return;
 function dot(x,y,v){
  x=Math.round(x);y=Math.round(y);
  if(x<0||y<0||x>=size||y>=size)return;
  const i=y*size+x;
  if(visible(p,i))values[i]=Math.max(values[i],Math.round(4095*clamp(level*v)));
 }
 if(style==='tree'){
  // A different silhouette for each display keeps the star and trunk distinct.
  const rows=large?[0,1,2,3,4,2,3,4,5,6,3,4,5,6,7,8,1,1,1]:[0,1,2,1,2,3,2,3,4,0,0];
  const top=large?4:2;
  for(let j=0;j<rows.length;j++){
   const span=rows[j],y=top+j;
   for(let x=-span;x<=span;x++){
    const light=(x+2*j+8)%(large?5:3)===0;
    const glitter=.5+.5*Math.cos(6*t+x*2+j);
    const edge=Math.abs(x)>span-width;
    dot(c+x,y,light ? .53+.47*glitter : edge ? .73 : .32+.14*hit);
   }
  }
  dot(c,top-1,1);
  if(large)for(let i=-1;i<=1;i++){dot(c+i,1,1);dot(c,1+i,1);}
 }else if(style==='snowflake'){
  // Draw one branch in each octant. The pulse travels from the centre out.
  for(const [i,r] of figurePixels(p)){
   const x=Math.abs(i%size-c),y=Math.abs(Math.floor(i/size)-c);
   const a=Math.max(x,y),b=Math.min(x,y);
   const branch=large?(a-b===6&&b<=3)||(a-b===2&&b>=3&&b<=5):
    (a-b===3&&b===1)||(a===3&&b===2);
   if(b===0||a===b||branch){
    const shine=clamp(1-Math.abs(r-(t%1.25)) / (.28*width));
    dot(i%size,Math.floor(i/size),.60+.4*shine);
   }
  }
 }else if(style==='snowfall'){
  // Two depths of snow with sub-pixel vertical movement.
  const count=Math.round(size*1.5*(.55+.45*width));
  for(let k=0;k<count;k++){
   const front=k%3===0;
   const x=(k*7.73+Math.sin(t*1.9+k)*size*.062+size)%size;
   const y=(k*k*1.37+k*3.7+t*size*(front ? .53 : .26))%(size+2)-1;
   const v=front?1:.62;
   dot(x,Math.floor(y),v*(1-(y-Math.floor(y))));dot(x,Math.floor(y)+1,v*(y-Math.floor(y)));
  }
 }else if(style==='fireworks'){
  // Stagger two bursts. Shorter sparks lag behind and fall under gravity.
  for(let k=0;k<2;k++){
   const clock=t*1.28+k*.5,u=clock%1,turn=Math.floor(clock);
   const cx=c*(1+(k?1:-1)*.33),cy=c*(1+.26*Math.sin(turn*4+k*3));
   const rays=large?14:9;
   for(let j=0;j<rays;j++){
    const a=j*2*Math.PI/rays+turn*1.32+k;
    for(let q=0;q<3;q++){
     const s=Math.max(0,u-q*.067*width);
     const r=c*(.95+.18*Math.cos(j*7))*(1-(1-s)**2);
     dot(cx+r*Math.cos(a),cy+r*Math.sin(a)+c*.42*s*s,(1-u**2)*(1-q*.33));
    }
   }
  }
 }else{
  // Keep text upright when direction reverses. Only the sweep changes direction.
  const phase=t%4;
  function digit(value,x,y,compact=false,scale=1){
   const rows=(compact?smallNumerals:largeNumerals)[value],w=compact?3:5;
   for(let j=0;j<rows.length*scale;j++)for(let i=0;i<w*scale;i++){
    if(!(rows[Math.floor(j/scale)]&(1<<(w-1-Math.floor(i/scale)))))continue;
    const sweep=clamp(1-Math.abs((reverse?size-1-x-i:x+i)/size*1.5-(t%2))/(.28*width));
    dot(x+i,y+j,.78+.22*sweep);
   }
  }
  if(style==='countdown'&&phase<3){
   digit(3-Math.floor(phase),large?7:4,large?5:3,false,large?2:1);
   for(const [i,r] of figurePixels(p)){
    if(r<1-.085*width)continue;
    const angle=Math.atan2(i%size-c,c-Math.floor(i/size))/(Math.PI*2);
    if((1+(reverse?-angle:angle))%1<1-phase%1)dot(i%size,Math.floor(i/size),.65);
   }
  }else{
   // The 13×13 mask fits two rows of 3×5 type. A single row loses the corners.
   for(let k=0;k<4;k++){
    const x=large?1+6*k:3+4*(k%2),y=large?9:1+6*Math.floor(k/2);
    digit('2027'[k],x,y,!large);
   }
  }
 }
}
function drawFigure(values,p,style,age,beat,energy,opts){
 const {gain=.75,tail=180,width=1,speed=1,bed=.65}=opts;
 const duration=Math.max(14,tail*.075)/speed;
 const progress=age/duration,phase=clamp(progress);
 const hit=Math.max(beat,Math.cos(phase*Math.PI/2)**2);
 const base=energy*bed;
 const level=gain*clamp(.82*hit+.55*base+(style==='rings' && progress<1 ? .38*(1-phase**4) : 0));
 if(level<=0)return;
 const scale=(.69+.24*hit)*(.8+.2*width);
 const thickness=.055*width+.70/p.matrix;
 for(const [i,r,x,y] of figurePixels(p)){
  let v;
  if(style==='heart'){
   // Two rounded lobes over a taper. Keep the notch on the 13 × 13 display.
   const u=x/scale,t=y/scale;
   const top=-.38-Math.sqrt(Math.max(0,.41**2-(u-.41)**2));
   const bottom=u < .73 ? .79-u*1.25 : -.38+Math.sqrt(Math.max(0,.41**2-(u-.41)**2));
   const edge=Math.min(.82-u,t-top,bottom-t);
   v=clamp(.5+edge*p.matrix*.65);
  }else{
   const front=phase*1.10;
   const ring=offset=>clamp(1-Math.abs(r-front+offset)/thickness);
   v=Math.max(ring(0),.62*ring(.44),.45*base*clamp(1-r*4));
  }
  values[i]=Math.round(4095*clamp(level*v));
 }
}

const display=document.querySelector('[data-grid]'),device=display.dataset.grid,p=profiles[device];
const canvas=display.querySelector('canvas'),ctx=canvas.getContext('2d'),buttons=[...display.querySelectorAll('button')];
const start=document.querySelector('.modelHero a.launch'),base=start.getAttribute('href').split('-').slice(0,-1).join('-');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let anim=0;
function show(style){
 cancelAnimationFrame(anim);
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(style===b.dataset.fx)));
 start.setAttribute('href',base+'-'+style);
 const at=performance.now(),dim=p.matrix,step=canvas.width/dim;
 function frame(now){
  const time=now-at, progress=Math.min(1,time/2350);
  const i=progress===1 || reduced.matches ? 0 : Math.floor(time/16.67);
  const values=new Uint16Array(p.zones),age=i%36;
  if(style==='heart')drawFigure(values,p,style,age,0,.8,{tail:380,gain:1});
  else drawHoliday(values,p,style,age,0,.58,{tail:350,gain:1},i,false);
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='white';
  values.forEach((v,k)=>{
    if(!visible(p,k))return;
    ctx.globalAlpha=.113+.887*Math.sqrt(v/4095);
    ctx.beginPath();ctx.arc((k%dim+.5)*step,(Math.floor(k/dim)+.5)*step,.397*step,0,Math.PI*2);ctx.fill();
  });
  if(progress<1&&!reduced.matches)anim=requestAnimationFrame(frame);
 }
 frame(at);
}
buttons.forEach(b=>b.addEventListener('click',()=>show(b.dataset.fx)));
show('heart');

})();
