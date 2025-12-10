function ej5(){
  const out=document.getElementById('out');
  out.textContent='';
  try{console.log(undefined.prop)}catch(e){out.textContent='falló'}finally{out.textContent+='\nsiempre se ejecuta'}
}
