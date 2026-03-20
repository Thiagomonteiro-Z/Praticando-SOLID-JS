/*Enunciado: Exercício 5 — sort + map (misturando 2)
Objetivo:
Gerar um relatório legível no console usando sort() (ordenação por valor), filter() (estoque disponível) e map() (formatar linhas).
Instruções:
Crie um array produtos com objetos neste formato:
[
  { nome: "Mouse", preco: 80,  estoque: 12 },
  { nome: "Teclado", preco: 200, estoque: 4 },
  { nome: "Cabo HDMI", preco: 50, estoque: 0 },
  { nome: "Monitor", preco: 1200, estoque: 7 },
  { nome: "Headset", preco: 350, estoque: 2 }
]
Filtre apenas os produtos com estoque > 0 em um novo array disponiveis.
Ordene disponiveis por preço crescente usando sort((a,b) => a.preco - b.preco).
Use map() para transformar cada item ordenado em uma string formatada assim:
"Mouse — R$ 80,00 (qtd: 12)"
Dica: use toFixed(2).replace(".", ",") para formatar.
Exiba no console:
A lista original (produtos)
A lista filtrada e ordenada (disponiveis)
O relatório formatado (o resultado do map)
Regras (ECMA 2025 + SOLID):
Use const para arrays e funções.
Não misture console.log dentro das funções (se criar auxiliares).
Lembre: sort() muta o array — se quiser manter produtos intacto, crie um novo array para ordenar
(pode ser com map(x=>x) só para copiar os itens sem aprofundar em slice/spread ainda).
*/
const produtos = [
  { nome: "Mouse", preco: 80,  estoque: 12 },
  { nome: "Teclado", preco: 200, estoque: 4 },
  { nome: "Cabo HDMI", preco: 50, estoque: 0 },
  { nome: "Monitor", preco: 1200, estoque: 7 },
  { nome: "Headset", preco: 350, estoque: 2 }
];

const produtosComEstoque = produtos.filter(produto => produto.estoque > 0);

const disponiveis = produtosComEstoque.sort((a,b) => a.preco - b.preco);

const formatar = disponiveis.map(formatada => `${formatada.nome} - R$${formatada.preco.toFixed(2).replace(".", ",")} (qtd: ${formatada.estoque})`);

console.log(produtos);
console.log(disponiveis);
console.log(formatar);