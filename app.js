'use strict';
const $=sel=>document.querySelector(sel);
const $$=sel=>Array.from(document.querySelectorAll(sel));
const audio=$('#audio'), film=$('#film'), call=$('#call'), cinema=$('#cinema');
const toggle=$('#toggle'), position=$('#position'), saveTrack=$('#saveTrack'), volume=$('#volumeBtn');
const wave=$('#wave'), graph=$('#spectrum'), art=$('.art');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const ids=['Tide','Layers','Beat','Cycle'];
const labels=['Прилив','Слои','Пульс','Цикл'];
const translations=$$('[data-en],[data-label]').map(el=>({el,ru:el.dataset.ru??el.getAttribute('aria-label')??el.textContent}));
let en=false, song=0, frames='', peaks=[], raf=0;
const time=t=>'0:'+String(Math.floor(t)).padStart(2,'0');
const label=(e,txt)=>{e.setAttribute('aria-label',txt);e.title=txt};
const sourceLanguage=document.documentElement.lang;
const descriptions=$$('meta[data-alt-content]').map(tag=>({tag,original:tag.content}));
const structured=$('#structured-data');
const initialMarkup=structured.textContent;
function setLanguage(code){
 if(code===sourceLanguage){
   structured.textContent=initialMarkup;
 }else{
   const markup=JSON.parse(initialMarkup);
   const changes=JSON.parse(structured.dataset.alternate);
   markup['@graph'].forEach((node,i)=>Object.assign(node,changes[i]));
   structured.textContent=JSON.stringify(markup);
 }
 const preview=$('.device img');
 preview.alt=code==='en'?preview.dataset.altEn:preview.dataset.altRu;
 for(const {tag,original} of descriptions)tag.content=code===sourceLanguage?original:tag.dataset.altContent;
 en=code==='en';
 document.documentElement.lang=code;
 $$('.launch').forEach(el=>el.href='editor.html#demo-'+code);
 $('.terms').href='https://github.com/AntifrizRr/GlyphBeatStudio/blob/main/legal/EULA.'+code+'.md';
 document.title=$('meta[property="og:title"]').content;
 for(const {el,ru} of translations) {
   if(el.dataset.label) label(el,en?el.dataset.label:ru);
   else el.firstChild.nodeValue=en?el.dataset.en:ru;
 }
 $$('[data-lang]').forEach(link=>{
   if(link.dataset.lang===code)link.setAttribute('aria-current','page');
   else link.removeAttribute('aria-current');
 });
 $$('[data-guide]').forEach(link=>{link.href=(en?'/glyph-composer/':'/ru/glyph-composer/')+link.dataset.guide});
 $$('[data-library]').forEach(link=>{link.href=en?'/ringtones/':'/ru/ringtones/'});
 $$('[data-videos]').forEach(link=>{link.href=(en?'/videos/':'/ru/videos/')+link.dataset.videos});
 $$('[data-index-guides]').forEach(link=>{link.href=en?'/guides/':'/ru/guides/'});
 syncLanguageURL(code);
 $('#license').href='https://github.com/AntifrizRr/GlyphBeatStudio/blob/main/legal/EULA.'+code+'.md';
 if(film.textTracks.length)film.textTracks[0].mode=en?'disabled':'showing';
 updateLabels();
}
function updateLabels(){
 $('#title').textContent=en?ids[song]:labels[song];
 label(toggle,audio.paused?(en?'Play ringtone':'Слушать рингтон'):(en?'Pause':'Пауза'));
 label(volume,audio.muted?(en?'Unmute':'Включить звук'):(en?'Mute':'Выключить звук'));
 $('#error').textContent=en?'Playback unavailable. You can download the OGG.':'Не удалось начать воспроизведение. Можно скачать OGG.';
}
// Keep shared links, campaign tags and section anchors when changing language.
function syncLanguageURL(code){
 const canonical=$('link[rel="alternate"][hreflang="'+code+'"]').href;
 $('link[rel="canonical"]').href=canonical;
 $('meta[property="og:url"]').content=canonical;
 $('meta[property="og:locale"]').content=en?'en_US':'ru_RU';
 $('meta[property="og:locale:alternate"]').content=en?'ru_RU':'en_US';
 const current=new URL(location.href);
 if(current.searchParams.has('lang'))current.searchParams.delete('lang');
 const languageLinks=$$('[data-lang]');
 for(const link of languageLinks){
   const target=new URL(link.dataset.lang==='ru'?'ru.html':'./',current);
   target.search=current.search;
   target.hash=current.hash;
   link.href=target.href;
   if(link.dataset.lang===code && location.protocol!=='file:' && target.href!==location.href){
     history.replaceState(history.state,'',target.href);
   }
 }
}
$$('[data-lang]').forEach(link=>link.addEventListener('click',event=>{
 if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 const code=link.dataset.lang;
 setLanguage(code);
 try{localStorage.setItem('glyphbeat-lang',code)}catch{}
 closeMenu();
}));
window.addEventListener('hashchange',()=>syncLanguageURL(document.documentElement.lang));
const menu=$('#menu'),nav=$('#nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}
menu.onclick=()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open')));
document.addEventListener('click',e=>{if(!menu.contains(e.target))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
const choices=$$('.choice'),panels=$$('.screen');
choices.forEach((choice,i)=>choice.querySelector('button').onclick=()=>{
 const show=choice.querySelector("button").getAttribute("aria-expanded")!=="true";
 choices.forEach((el,j)=>{
   el.classList.toggle('chosen',show&&i===j);
   el.querySelector('button').setAttribute('aria-expanded',show&&i===j);
   el.querySelector('p').hidden=!show||i!==j;
   panels[j].hidden=i!==j;
 });
});
$$('#steps span').forEach((row,i)=>{
 for(let j=0;j<8;j++){
   const cell=document.createElement('i');
   if([[0,4,7],[2,3,6],[1,5,7]][i].includes(j))cell.className='on';
   row.appendChild(cell);
 }
});
function fit(canvas){
 const {width:w,height:h}=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);
 canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
 canvas.getContext('2d').setTransform(d,0,0,d,0,0);
}
function cover(){
 const c=$('#cover').getContext('2d'),s=192;
 c.fillStyle='#090808';c.fillRect(0,0,s,s);
 c.save();c.translate(96,96);c.rotate(-.44+song*.39);c.translate(-96,-96);
 const gradient=c.createRadialGradient(100,100,8,100,100,133);
 gradient.addColorStop(0,'#ff6155');gradient.addColorStop(.45,'#ff262b');gradient.addColorStop(1,'#520008');
 c.strokeStyle=gradient;c.lineWidth=2;
 for(let y=0;y<40;y++){
   c.beginPath();
   for(let x=-60;x<267;x+=2){
    let a=.036*x+song-.31+y*.036;
    c.lineTo(x,20+3.8*y+Math.sin(a)*Math.sin(y/8+1)*40+Math.cos(x/59)*16);
   }
   c.stroke();
 }
 c.restore();
}
// A field of LED points behind the handset. Only playback animates it.
function spectrum(t=0,energy=0){
 const w=graph.clientWidth,h=graph.clientHeight,c=graph.getContext('2d');
 c.clearRect(0,0,w,h);
 const pitch=Math.max(5.6,Math.min(w/104,8.2));
 const columns=Math.ceil(w/pitch), mid=matchMedia('(max-width:780px)').matches ? .5 : .53;
 const bell=(x,width)=>Math.exp(-x*x/width/width);
 for(let k=0;k<=columns;k++){
  const x=k*pitch, f=x/w, d=Math.abs(f-mid), right=f>mid;
  const m=d+(right ? .014 : -.014);
  const cluster= .79*bell(m-.255,.039)+.48*bell(m-.189,.028)+.42*bell(m-.34,.029)+.26*bell(m-.41,.024)+.16*bell(m-.488,.02)+.3*bell(m-.115,.06);
  const jitter=Math.sin(k*473.3531+12.87)*1463.332;
  const width=(.59+.45*Math.abs(jitter%1))*(.85+.16*Math.sin(k*1.292+t*6));
  const scale=1+energy*.3*Math.sin(f*13-t*9);
  const n=Math.round((.018+cluster*.48*width)*h/pitch*scale);
  const fade=Math.min(1,(f/.158)**2)*Math.min(1,Math.max(.13,(.59-d)*3.9));
  const r=pitch*.295;
  c.fillStyle='#ff282e';
  for(let i=-n;i<=n;i++){
   const a=Math.abs(i)/(n+1);
   c.globalAlpha=Math.max(.02,Math.min(1,fade*(1.08-.82*a**2.8)));
   c.beginPath();c.arc(x,h/2+i*pitch,r*(1-.15*a),0,Math.PI*2);c.fill();
  }
 }
 c.globalAlpha=1;
}
function drawWave(canvas,progress=0,detail=false){
 const w=detail?canvas.width:canvas.clientWidth,h=detail?canvas.height:canvas.clientHeight,c=canvas.getContext('2d');
 const values=detail?samples.Tide.peaks:peaks;
 const n=Math.floor(w/(detail?3:4.55));
 c.clearRect(0,0,w,h);
 for(let j=0;j<n;j++){
   const x=w*(j+.5)/n, from=Math.floor(j*values.length/n),to=Math.min(values.length,Math.ceil((j+1)*values.length/n));
   const peak=Math.max(...values.slice(from,to))/100;
   const height=Math.max(3,h*peak*(detail ? .94 : .89));
   c.strokeStyle=detail?(x/w>.22&&x/w<.81?'#ece1e1':'#666'):(x/w<=progress?'#ff383c':'#818184');
   c.lineWidth=detail?2:2.3;c.lineCap='round';
   c.beginPath();c.moveTo(x,(h-height)*.5);c.lineTo(x,(h+height)*.5);c.stroke();
 }
 if(!detail){
   c.fillStyle='#ff3a40';c.fillRect(Math.min(w-2,progress*w),2,2,h-4);
 }
}
// Light intensity samples are taken from the original Phone (2) .ogg files.
// The WebP and the SVG share a 940 × 1674 coordinate system. The paths
// follow the physical strips in the photo, including their rounded caps.
const lights=$('#lights'), lamps=[];
function svgNode(parent,tag,attrs){
 const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
 parent.append(el);
 return el;
}
const defs=svgNode(lights,'defs',{});
function strip(id,d,width){
 const p=svgNode(lights,'path',{d,'stroke-width':width,stroke:'#fff','stroke-linecap':'round',fill:'none'});
 if(id!==null)lamps[id]=level=>p.setAttribute('stroke-opacity',level);
 return p;
}
// One continuous stroke per LED strip. Its zones share edges, so there
// are no extra caps or gaps as the phone scales and rotates.
function segmented(name,d,width,ids,axis,boundary=i=>i/ids.length){
 const [x1,y1,x2,y2]=axis;
 const gradient=svgNode(defs,'linearGradient',{id:name,gradientUnits:'userSpaceOnUse',x1,y1,x2,y2});
 strip(null,d,width).setAttribute('stroke','url(#'+name+')');
 ids.forEach((id,i)=>{
   const stops=[i,i+1].map(k=>svgNode(gradient,'stop',{offset:boundary(k),'stop-color':'#fff'}));
   lamps[id]=level=>{for(const stop of stops)stop.setAttribute('stop-opacity',level)};
 });
}
segmented('camera-led','M224.5 90 A85 85 0 0 0 127.1 174.1 L127.1 337.2 A84.7 84.7 0 0 0 224 421',22,[0,1],[127,90,127,421]);
strip(2,'M582.4 305.7 L724.7 134.9',27.1);

// Project equal arc lengths onto the chord, from the right tip to the top.
const halfSweep=0.53995;
segmented('ring-led','M768.6 592.23 A395.224 395.224 0 0 0 392.24 438.97',30.5,
 Array.from({length:16},(_,i)=>i+3),[768.6,592.23,392.24,438.97],
 i=>.5+.5*Math.sin((i/8-1)*halfSweep)/Math.sin(halfSweep));
strip(19,'M281.56 472.44 A412.534 412.534 0 0 0 132.48 597.33',30);
strip(20,'M123.79 669.33 L124 842.27',29.4);
strip(21,'M132.32 1100.4 A397.929 397.929 0 0 0 508.1 1265.8',29.8);
strip(22,'M622.26 1233.94 A386.48 386.48 0 0 0 772.1 1103.1',30.3);
strip(23,'M777.8 850.75 L777.86 983.54',29.5);
strip(24,'M450 1582.8v.1',34);
segmented('usb-led','M449.61 1531.85 L449.76 1361.59',30.6,
 [25,26,27,28,29,30,31,32],[450,1547,450,1346]);

const lastLevels=new Int16Array(33).fill(-1);
function illuminate(t){
 if(!frames||reduced.matches)return;
 const base=Math.min(frames.length-33,Math.max(0,Math.floor(t*60)*33));
 let sum=0;
 lamps.forEach((paint,i)=>{
   const value=frames.charCodeAt(base+i);
   sum+=value;
   if(lastLevels[i]!==value){
     paint(Math.min(1,Math.pow(value/255,.6)*1.35));
     lastLevels[i]=value;
   }
 });
 spectrum(t,sum/(33*255));
}
function updateProgress(){
 let t=audio.currentTime||0;
 const d=samples[ids[song]].dur;
 position.value=t;
 position.setAttribute('aria-valuetext',time(t)+' / '+time(d));
 $('#elapsed').textContent=time(Math.min(t,d));
 drawWave(wave,t/d);
}
function repaint(){
 if(audio.paused)return;
 updateProgress();illuminate(audio.currentTime);
 raf=requestAnimationFrame(repaint);
}
function resetPhone(){art.classList.remove('active');spectrum()}
function playAudio(){
 if(audio.ended||audio.currentTime>=samples[ids[song]].dur)audio.currentTime=0;
 $('#error').hidden=true;
 audio.play().catch(e=>{if(e.name!=='AbortError')$('#error').hidden=false});
}
function chooseSong(idx){
 const keepPlaying=!audio.paused;
 audio.pause();
 song=(idx+ids.length)%ids.length;
 const key=ids[song],s=samples[key];
 peaks=s.peaks;frames=atob(s.light);
 audio.src='assets/'+key+'.mp3';
 saveTrack.href='assets/'+key+'.ogg';
 saveTrack.download='Phone2-'+key+(song?'-Check':'-6')+'.ogg';
 position.max=s.dur;
 $('#total').textContent=time(s.dur);$('#error').hidden=true;
 updateLabels();cover();updateProgress();resetPhone();
 if(keepPlaying)playAudio();
}
function updateButton(){
 const playing=!audio.paused;
 toggle.classList.toggle('playing',playing);
 toggle.querySelector('use').setAttribute('href',playing?'#pause':'#play');
 updateLabels();
}
audio.onplay=()=>{
 call.pause();film.pause();cancelAnimationFrame(raf);
 art.classList.toggle('active',!reduced.matches);updateButton();repaint();
};
audio.onpause=()=>{cancelAnimationFrame(raf);updateButton();updateProgress()};
audio.onended=()=>{updateProgress();resetPhone()};
toggle.onclick=()=>audio.paused?playAudio():audio.pause();
$('#prev').onclick=()=>chooseSong(song-1);
$('#nextTrack').onclick=()=>chooseSong(song+1);
position.oninput=()=>{
 const v=+position.value;
 audio.currentTime=v;
 art.classList.toggle('active',!reduced.matches);
 illuminate(v);updateProgress();
};
audio.onloadedmetadata=updateProgress;
volume.onclick=()=>{
 audio.muted=!audio.muted;
 volume.querySelector('use').setAttribute('href',audio.muted?'#mute':'#volume');
 updateLabels();
};
$('#watch').onclick=()=>{
 audio.pause();call.pause();cinema.showModal();
 film.play().catch(()=>{});
};
$('#dismiss').onclick=()=>cinema.close();
cinema.onclick=e=>{if(e.target===cinema)cinema.close()};
cinema.onclose=()=>{film.pause()};
call.onplay=()=>{audio.pause();film.pause()};
let userLang;try{userLang=localStorage.getItem('glyphbeat-lang')}catch{}
const pref=new URLSearchParams(location.search).get('lang')||
 (document.documentElement.dataset.autoLang?userLang:document.documentElement.lang);
function revealAnswer(hash){
 const answer=document.getElementById(hash.slice(1));
 if(answer && answer.tagName==='DETAILS')answer.open=true;
}
window.addEventListener('hashchange',()=>revealAnswer(location.hash));
$$('a[href^="#"]').forEach(link=>link.addEventListener('click',()=>revealAnswer(link.hash)));
revealAnswer(location.hash);
setLanguage(['ru','en'].includes(pref)?pref:(/^ru/i.test(navigator.language)?'ru':'en'));
chooseSong(0);
drawWave($('#clipWave'),0,true);
new ResizeObserver(()=>{fit(wave);fit(graph);updateProgress();spectrum()}).observe($('.hero'));
reduced.onchange=()=>{if(reduced.matches)resetPhone()};


const tip=$('#after');
let closeTip;
function hideTip(){tip.hidden=true;clearTimeout(closeTip)}
function armTip(){
 clearTimeout(closeTip);
 closeTip=setTimeout(()=>{if(!tip.matches(':focus-within,:hover'))hideTip()},14000);
}
$$('.zip').forEach(link=>link.addEventListener('click',()=>{
 tip.hidden=false;armTip();
}));
tip.onfocusout=tip.onmouseleave=armTip;
$('#after button').onclick=hideTip;
$('#after a[href="#start"]').onclick=hideTip;
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideTip()});
