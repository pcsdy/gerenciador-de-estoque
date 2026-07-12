import * as service from './service.js';

export function adicionarItem(nome, peso, valor, quantidade) {
  return service.adicionar(nome, peso, valor, quantidade);
}

export function verValorTotal() {
  return service.valorTotal();
}
export function listandoTodos(){
  return service.listarTodos();
}
export function MediaPeso(){
return service.mediaPeso();
}
export function MediaValor(){
  return service.mediaValor();
}
export function PesoTotal(){
  return service.pesototal();
}
export function QuantidadeTotalItens(){
  return service.quantidadetotalitens();
}
export function Remover(nome){
  return service.remover(nome);
}
export function TotalProdutosUnicos(){
  return service.totalprodutosunicos();
}
