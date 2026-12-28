(() => {
 'use strict';
 const ru=document.documentElement.lang==='ru';
 const rows=[...document.querySelectorAll('.tone')];
 const buttons=[...document.querySelectorAll('[data-filter]')];
 const alert=document.querySelector('[role=alert]');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 // Draw the 33, 6 or 169 lighting zones from the OGG data, in audio time.
 function thumbnail(row){
   const ctx=row.querySelector('canvas').getContext('2d');
   if(!ctx || typeof ringLights==='undefined')return ()=>{};
   const bytes=atob(ringLights[row.dataset.track]);
   const model=row.dataset.model, cols=model==='2'?33:model==='4a'?6:169;
   let last=-2;
   ctx.lineWidth=4;
   ctx.lineCap='round';
   return time=>{
     const frame=time==null||reduced.matches?-1:Math.min(Math.floor(time*30),bytes.length*2/cols-1);
     if(last===frame)return;
     last=frame;
     ctx.clearRect(0,0,96,128);
     const intensity=i=>{
       if(frame<0)return 1;
       const n=frame*cols+i,b=bytes.charCodeAt(n>>1);
       return .16+.84*Math.sqrt((n%2?b&15:b>>4)/15);
     };
     const line=(i,x,y,u,v)=>{
       ctx.globalAlpha=intensity(i);
       ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke();
     };
     const arc=(i,x,y,r,a,b)=>{
       ctx.globalAlpha=intensity(i);
       ctx.beginPath();ctx.arc(x,y,r,a,b);ctx.stroke();
     };
     ctx.strokeStyle=ctx.fillStyle='#fff';
     if(cols===169){
       for(let i=0;i<169;i++){
         const x=i%13-6,y=Math.floor(i/13)-6;
         if(frame<0 && x*x+y*y>41)continue;
         ctx.globalAlpha=frame<0?(Math.pow((x/5)**2+(y/5)**2-1,3)+(x/5)**2*(y/5)**3<0?1:.2):intensity(i);
         ctx.beginPath();ctx.arc(48+x*6.4,64+y*6.4,2.35,0,Math.PI*2);ctx.fill();
       }
     }else if(cols===6){
       ctx.lineWidth=9;
       for(let i=0;i<6;i++)line(i,48,16+i*17,48,23+i*17);
     }else{
       arc(0,31,18,7,Math.PI,4.8);line(0,24,18,24,24);
       line(1,24,25,24,31);arc(1,31,31,7,1.5,Math.PI);
       line(2,56,28,69,13);
       for(let i=0;i<16;i++)arc(3+i,48,64,29,-.62-(i+1)*.068,-.62-i*.068);
       arc(19,48,64,29,3.8,4.27);line(20,19,53,19,64);
       arc(21,48,64,29,1.43,2.53);arc(22,48,64,29,.64,1.14);
       line(23,77,65,77,75);line(24,48,120,48,120.1);
       for(let i=0;i<8;i++)line(25+i,48,113-i*1.9,48,112-i*1.9);
     }
   };
 }
 const silence=except=>rows.forEach(row=>{
   const other=row.querySelector('audio');
   if(other!==except&&!other.paused)other.pause();
 });
 for(const row of rows){
   const audio=row.querySelector('audio'), button=row.querySelector('.listen');
   const wave=row.querySelector('.wave'), seek=row.querySelector('input');
   const duration=Number(seek.max), playLabel=button.getAttribute('aria-label');
   const draw=thumbnail(row);
   let animation=0,pending=null;
   const paint=()=>{
     const t=pending??audio.currentTime;
     seek.value=t;
     wave.style.setProperty('--remaining',(100-100*Math.min(1,t/duration))+'%');
     row.querySelector('time').textContent='0:'+String(Math.max(0,Math.ceil(duration-t))).padStart(2,'0');
     draw(t===0&&audio.paused?null:t);
   };
   const tick=()=>{
     paint();
     if(!audio.paused&&!audio.ended)animation=requestAnimationFrame(tick);
   };
   function state(active){
     row.classList.toggle('playing',active);
     button.setAttribute('aria-label',active?(ru?'Пауза · ':'Pause · ')+row.dataset.track:playLabel);
     cancelAnimationFrame(animation);
     if(active)tick();else paint();
   }
   function fail(){alert.hidden=false;state(false)}
   audio.addEventListener('error',fail);
   audio.addEventListener('play',()=>{silence(audio);state(true)});
   audio.addEventListener('pause',()=>state(false));
   audio.addEventListener('ended',()=>{audio.currentTime=0;state(false)});
   audio.addEventListener('loadedmetadata',()=>{
     if(pending!==null){audio.currentTime=pending;pending=null;paint()}
   });
   seek.addEventListener('input',()=>{
     if(audio.readyState===0){
       pending=Number(seek.value);
       if(audio.networkState!==2)audio.load();
     }else audio.currentTime=Number(seek.value);
     paint();
   });
   button.addEventListener('click',()=>{
     alert.hidden=true;
     if(!audio.paused){audio.pause();return}
     silence(audio);
     if(audio.error)audio.load();
     if(audio.ended||audio.currentTime>=duration)audio.currentTime=0;
     audio.play().catch(err=>{if(err.name!=='AbortError')fail()});
   });
   draw(null);
   audio.hidden=true;
   button.hidden=wave.hidden=row.querySelector('canvas').hidden=false;
   row.classList.add('ready');
 }
 function filter(model){
   if(!buttons.some(b=>b.dataset.filter===model))model='all';
   for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.filter===model));
   for(const row of rows){
     row.hidden=model!=='all'&&model!==row.dataset.model;
     if(row.hidden)row.querySelector('audio').pause();
   }
   for(const el of document.querySelectorAll('[data-for]'))el.hidden=model!=='all'&&!model.startsWith(el.dataset.for);
   const count=rows.filter(r=>!r.hidden).length;
   document.querySelector('[role=status]').textContent=(ru?'Рингтонов найдено — ':'Ringtones found — ')+count;
   alert.hidden=true;
   for(const a of document.querySelectorAll('.lang a'))a.hash=model==='all'?'':'phone-'+model;
 }
 const fromURL=()=>{if(location.hash!=='#setup')filter(location.hash.replace(/^#phone-/,''))};
 buttons.forEach(b=>b.addEventListener('click',()=>{
   const model=b.dataset.filter;
   filter(model);
   history.replaceState(history.state,'',location.pathname+location.search+(model==='all'?'':'#phone-'+model));
 }));
 document.querySelector('.shelf .jump').addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   e.preventDefault();
   document.querySelector('#setup').focus({preventScroll:true});
   document.querySelector('#setup').scrollIntoView();
 });
 window.addEventListener('hashchange',fromURL);
 window.addEventListener('pagehide',()=>silence());
 fromURL();
 document.querySelector('.models').hidden=false;
})();
