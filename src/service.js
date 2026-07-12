
import {criarItem} from './model.js';

const estoque=[];

export function adicionar(nome,peso,valor,quantidade){
  const jaExiste = estoque.find((i) => i.nome === nome); 
  if (jaExiste) {
    throw new Error('Já existe um item com esse nome');
  }
  const item = criarItem(nome, peso, valor, quantidade);
  estoque.push(item);
  return item;
}

export function listarTodos() {
  return estoque;
}

export function valorTotal() {
  return estoque.reduce((soma, i) => soma + i.quantidade * i.valor, 0);
}
export function remover(nome){

  const indice= estoque.findIndex((i)=>i.nome.toLowerCase() === nome.trim().toLowerCase());  

if (indice===-1){
  throw new Error('Item nao encontrado no inventario.');
}
return estoque.splice(indice,1)[0];
}

export function pesototal(){
const totalkg = estoque.reduce((soma,atual) => {
  return soma+(atual.peso*atual.quantidade);
},0);
return totalkg;
}

export function mediaValor(){
const valort=valorTotal();
return valort/estoque.length;
}

export function mediaPeso(){
  const pesot=pesototal();
return pesot/estoque.length; 
}

export function quantidadetotalitens(){
const totalq= estoque.reduce((soma,atual)=>{
return soma + atual.quantidade;
},0);
return totalq;
}
export function totalprodutosunicos(){
  return estoque.length;
}