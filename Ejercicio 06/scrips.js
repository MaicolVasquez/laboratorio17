function validarEdad(e){
  if(typeof e!=='number'||isNaN(e)||e<0)throw new Error('Edad inválida');
  return true;
}

function ej6(){
  const out=document.getElementById('out');
  out.textContent='';
  try{
    const n=Number(prompt('Edad'));
    validarEdad(n);
    out.textContent='Edad válida: '+n;
  }catch(e){
    out.textContent=e.message;
  }
}
