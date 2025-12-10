function cargarUsuarioP(){return new Promise(r=>{const t=800+Math.random()*700;setTimeout(()=>r({id:1,nombre:'Juancito'}),t)})}
async function ej18(){const out=document.getElementById('out');out.textContent='';const u=await cargarUsuarioP();out.textContent='Usuario cargado: '+u.nombre+' (ID: '+u.id+')'}
