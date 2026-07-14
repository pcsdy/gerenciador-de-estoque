import { readFile } from 'node:fs/promises';

const CAMINHO = './dados/estoque.csv';

export async function lerTodos() {
    try{
  const conteudo = await readFile(CAMINHO, 'utf-8'); 
  const linhas = conteudo.trim().split('\n');        
  const [cabecalho, ...corpo] = linhas;          

  return corpo
    .filter((linha) => linha.trim() !== '')         
    .map((linha) => {
      const [nome, peso, valor, quantidade] = linha.split(',');
      return { nome, peso: Number(peso), valor: Number(valor), quantidade: Number(quantidade) };
    });
}catch(erro){
    if(erro.code=== 'ENOENT'){

        return [];
    }
    throw erro;
}
}
import { writeFile } from 'node:fs/promises';

export async function salvarTodos(itens) {
  const cabecalho = 'nome,peso,valor,quantidade';
  const linhas = itens.map((i) => `${i.nome},${i.peso},${i.valor},${i.quantidade}`);
  const conteudo = [cabecalho, ...linhas].join('\n');

  await writeFile(CAMINHO, conteudo, 'utf-8');
}