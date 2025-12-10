function ej7(){
  const out=document.getElementById('out');
  out.textContent='';
  try{
    let x=null;
    x.nombre;
  }catch(e){
    if(e instanceof TypeError) out.textContent='Se produjo un TypeError: '+e.message;
    else out.textContent='Otro error: '+e.message;
  }
}
