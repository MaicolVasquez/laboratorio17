function dividirAsyncP(a,b){return new Promise((res,rej)=>setTimeout(()=>b===0?rej(new Error('No se puede dividir entre cero')):res(a/b),1500))}
async function ej19(){
  const out=document.getElementById('out');out.textContent='';
  const a=Number(prompt('a'));const b=Number(prompt('b'));
  try{const r=await dividirAsyncP(a,b);out.textContent='Resultado: '+r}catch(e){out.textContent=e.message}
}
