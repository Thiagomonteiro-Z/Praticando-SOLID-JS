/*Enunciado — Exercício 4 (forEach + objetos + SOLID)
Você tem a lista de produtos:
let produtos = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse", preco: 80 },
  { nome: "Teclado", preco: 200 },
  { nome: "Monitor", preco: 1200 }
];
O que deve fazer:
Criar uma função formatarPreco(preco) que retorna o preço no formato:
R$ 3500,00
Criar uma função mostrarProduto(produto) que mostra no console:
Produto: Notebook | Preço: R$ 3500,00
Usar forEach para percorrer a lista de produtos e aplicar a lógica.
🎯 Saída esperada:
Produto: Notebook | Preço: R$ 3500,00
Produto: Mouse | Preço: R$ 80,00
Produto: Teclado | Preço: R$ 200,00
Produto: Monitor | Preço: R$ 1200,00
*/
let produtos = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse", preco: 80 },
  { nome: "Teclado", preco: 200 },
  { nome: "Monitor", preco: 1200 }
];

function formatarPreco(preco) {
    return "R$" + preco.toFixed(2).replace(".", ",");
}

function mostrarProduto(produto) {
    console.log(`Produto: ${produto.nome} | Preço: ${formatarPreco(produto.preco)}`);
}

produtos.forEach(mostrarProduto);
