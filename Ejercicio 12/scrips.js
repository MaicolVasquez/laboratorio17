function procesarLista(arr,cb){
  let c=0;
  arr.forEach(n=>{
    const t=500+Math.floor(Math.random()*1001);
    setTimeout(()=>{
      document.getElementById('out').textContent+='Procesando '+n+'...\n';
      c++;
      if(c===arr.length)cb('Proceso completado');
    },t);
  });
}
function ej12(){
  const out=document.getElementById('out');
  out.textContent='';
  const arr=prompt('Números separados por coma').split(',').map(x=>Number(x.trim()));
  procesarLista(arr,msg=>out.textContent+=msg);
}
