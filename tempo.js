(()=>{
 const el=id=>document.getElementById(id),tempo=el('tempo');
 const format=new Intl.NumberFormat(document.documentElement.lang,{maximumFractionDigits:2});
 function sync(){
   const bpm=Number(tempo.value);
   el('speed').value=bpm;
   el('beat').value=format.format(Math.round(60000/bpm));
   el('bar').value=format.format(240/bpm);
 }
 tempo.addEventListener('input',sync);
 sync();
})();
