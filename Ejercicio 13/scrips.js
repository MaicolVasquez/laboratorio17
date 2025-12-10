function cargarMensajeP(){return new Promise(r=>setTimeout(()=>r('Mensaje cargado'),1000))}
function ej13(){document.getElementById('out').textContent='';cargarMensajeP().then(m=>document.getElementById('out').textContent=m)}
