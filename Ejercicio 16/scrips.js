function procesarListaP(arr){
  return new Promise(r=>{
    let c=0;
    arr.forEach(n=>{
      const t=500+Math.random()*1000;
      setTimeout(()=>{
        document.getElementById('out').textContent+='Procesando '+n+'...\n';
        c++;if(c===arr.length)r('Proceso completado');
      },t);
    });
  });
}
function ej16(){
  const out=document.getElementById('out');out.textContent='';
  const arr=prompt('Números separados por coma').split(',').map(x=>Number(x.trim()));
  procesarListaP(arr).then(msg=>out.textContent+=msg);
}
