function ej4(){
  const out=document.getElementById('out');
  out.textContent='';
  try{JSON.parse('texto invalido')}catch(e){out.textContent=e.name+' - '+e.message}
}
