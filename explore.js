const samplesOnPage=document.querySelectorAll('.audioSample audio');
for(const clip of samplesOnPage)clip.addEventListener('play',()=>{
  for(const other of samplesOnPage)if(clip!==other)other.pause();
});
