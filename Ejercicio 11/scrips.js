function dividirAsync(a,b,cb){
  setTimeout(()=>{if(b===0)cb(new Error('No se puede dividir entre cero'),null);else cb(null,a/b)},1500);
}
function ej11(){
  const out=document.getElementById('out');
  out.textContent='';
  const a=Number(prompt('a'));
  const b=Number(prompt('b'));
  dividirAsync(a,b,(err,res)=>{out.textContent=err?err.message:'Resultado: '+res});
}
