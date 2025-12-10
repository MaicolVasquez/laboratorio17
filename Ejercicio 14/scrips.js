function cargarUsuarioP(){return new Promise(r=>{const t=800+Math.random()*700;setTimeout(()=>r({id:1,nombre:'Juancito'}),t)})}
function ej14(){document.getElementById('out').textContent='';cargarUsuarioP().then(u=>document.getElementById('out').textContent='Usuario cargado: '+u.nombre+' (ID: '+u.id+')')}
