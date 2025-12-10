function nivel2(){
  const msg='x is not defined';
  try{throw new ReferenceError(msg)}catch(e){document.getElementById('out').textContent+='Nivel 2 atrapó el error: '+e.message+'\n';throw e}
}
function nivel1(){
  try{nivel2()}catch(e){document.getElementById('out').textContent+='Nivel 1 recibió el error: '+e.message+'\n';throw e}
}

function ej8(){
  const out=document.getElementById('out');
  out.textContent='';
  try{nivel1()}catch(e){out.textContent+='ERROR FINAL capturado en el nivel superior: '+e.message}
}
