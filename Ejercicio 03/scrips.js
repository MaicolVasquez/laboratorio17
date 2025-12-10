function ej3(){
  const out=document.getElementById('out');
  out.textContent='';
  try{throw new Error('Error provocado')}catch(e){out.textContent=e.message}
}
