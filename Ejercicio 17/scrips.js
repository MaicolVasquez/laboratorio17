function cargarMensajeP(){return new Promise(r=>setTimeout(()=>r('Mensaje cargado'),1000))}
async function ej17(){const out=document.getElementById('out');out.textContent='';const m=await cargarMensajeP();out.textContent=m}
