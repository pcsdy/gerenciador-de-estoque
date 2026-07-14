import * as repository from './repository.js';
import {criarItem} from './model.js';

export async function adicionar(nome,peso,valor,quantidade){
  const estoque = await repository.lerTodos();
  if (estoque.find((i)=> i.nome===nome)){
    throw new Error('esse item eh repetido, ja esta na lista');
  }
  const item = criarItem(nome, peso, valor, quantidade);
  estoque.push(item);
  await repository.salvarTodos(estoque);
  return item;
}

export async function listarTodos() {
 const estoque = await repository.lerTodos();
  return estoque;
}

export async function valorTotal() {
  const estoque = await repository.lerTodos();
  return estoque.reduce((soma, i) => soma + i.quantidade * i.valor, 0);
}
export async function remover(nome){
  const estoque = await repository.lerTodos();
  const indice= estoque.findIndex((i)=>i.nome.toLowerCase() === nome.trim().toLowerCase());  

if (indice===-1){
  throw new Error('Item nao encontrado no inventario.');
}
const itemRemovido = estoque.splice(indice,1)[0];

await repository.salvarTodos(estoque);

return itemRemovido;

}

export async function pesototal(){

 const estoque = await repository.lerTodos();
 const totalkg = estoque.reduce((soma,atual) => {
 return soma+(atual.peso*atual.quantidade);

},0);
return totalkg;
}

export async function mediaValor(){
const estoque= await repository.lerTodos();
const valort= await valorTotal();
return valort/estoque.length;
}

export async function mediaPeso(){
  const estoque = await repository.lerTodos();
  const pesot= await pesototal();
return pesot/estoque.length; 
}

export async function quantidadetotalitens(){
   const estoque = await repository.lerTodos();
   const totalq= estoque.reduce((soma,atual)=>{
return soma + atual.quantidade;
},0);
return totalq;
}
export async function totalprodutosunicos(){
  const estoque = await repository.lerTodos();
  return estoque.length;
}