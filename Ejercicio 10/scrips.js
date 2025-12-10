function cargarUsuario(cb){
  const t=800+Math.floor(Math.random()*701);
  setTimeout(()=>cb({id:1,nombre:'Juancito'}),t);
}
function ej10(){
  const out=document.getElementById('out');
  out.textContent='';
  cargarUsuario(u=>out.textContent='Usuario cargado: '+u.nombre+' (ID: '+u.id+')');
}
