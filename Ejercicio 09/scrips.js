function cargarMensaje(cb){
  setTimeout(()=>cb('Mensaje cargado'),1000);
}
function ej9(){
  const out=document.getElementById('out');
  out.textContent='';
  cargarMensaje(m=>out.textContent=m);
}
