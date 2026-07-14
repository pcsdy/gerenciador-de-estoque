import * as service from './service.js';

export async function adicionarItem(nome, peso, valor, quantidade) {
  return await service.adicionar(nome, peso, valor, quantidade);
}

export async function verValorTotal() {
  return await service.valorTotal();
}
export async function listandoTodos(){
  return await service.listarTodos();
}
export async function MediaPeso(){
return await service.mediaPeso();
}
export async function MediaValor(){
  return await service.mediaValor();
}
export async function PesoTotal(){
  return await service.pesototal();
}
export async function QuantidadeTotalItens(){
  return await service.quantidadetotalitens();
}
export async function Remover(nome){
  return await service.remover(nome);
}
export async function TotalProdutosUnicos(){
  return await service.totalprodutosunicos();
}
