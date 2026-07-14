import readline from 'node:readline/promises';
import * as controller from './controller.js';

const formatadorMoeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

async function main() {
  let rodando = true;

  while (rodando) {
    console.log('\n=== GESTÃO DE ESTOQUE ===');
    console.log('1 - Adicionar item');
    console.log('2 - Remover item');
    console.log('3 - Listar itens');
    console.log('4 - Estatísticas');
    console.log('0 - Sair');

    const opcao = await rl.question('\nDigite a opção desejada: ');
    switch (opcao){
    
        case '1': {
        console.log('\n--- ADICIONAR ITEM ---');
        const nome = await rl.question('Nome do produto: ');
        const peso = parseFloat(await rl.question('Peso (kg): '));
        const valor = parseFloat(await rl.question('Valor unitário: '));
        const quantidade = parseInt(await rl.question('Quantidade: '), 10);

        try {
          controller.adicionarItem(nome, peso, valor, quantidade);
          console.log(`\n✔ Produto "${nome}" adicionado com sucesso!`);
        } catch (error) {
          console.log(`\n❌ Erro ao adicionar: ${error.message}`);
        }
        break;
      }

      case '2': {
        console.log('\n--- REMOVER ITEM ---');
        const nome = await rl.question('Digite o nome do produto a ser removido: ');

        try {
          const itemRemovido = await controller.Remover(nome);
          console.log(`\n✔ Produto "${itemRemovido.nome}" foi removido do inventário.`);
        } catch (error) {
          console.log(`\n❌ Erro ao remover: ${error.message}`);
        }
        break;
      }

      case '3': {
        console.log('\n--- LISTA DE ITENS EM ESTOQUE ---');
        const lista = await controller.listandoTodos();

        if (lista.length === 0) {
          console.log('O estoque está vazio.');
        } else {
          lista.forEach((item) => {
            console.log(
              `• ${item.nome.toUpperCase()} | Qtd: ${item.quantidade} | Peso: ${item.peso}kg | Val: ${formatadorMoeda.format(item.valor)}`
            );
          });
        }
        break;
      }

      case '4': {
        console.log('\n--- ESTATÍSTICAS DO ESTOQUE ---');
        console.log(`Total de Produtos Únicos: ${await controller.TotalProdutosUnicos()}`);
        console.log(`Quantidade Total de Itens: ${await controller.QuantidadeTotalItens()}`);
        console.log(`Peso Total do Estoque: ${(await controller.PesoTotal()).toFixed(2)} kg`);
        console.log(`Valor Total do Estoque: ${formatadorMoeda.format(await controller.verValorTotal())}`);
        console.log(`Média de Valor dos Produtos: ${formatadorMoeda.format(await controller.MediaValor())}`);
        console.log(`Média de Peso dos Produtos: ${(await controller.MediaPeso()).toFixed(2)} kg`);
        break;
      }
      case '0':
        rodando = false;
        break;
      default:
        console.log('Opção inválida!');
    }
  }
  rl.close();
}

main();