/*Enunciado — Exercício 3 (filter + objetos + SOLID)
Você tem o array:
let produtos = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse", preco: 80 },
  { nome: "Teclado", preco: 200 },
  { nome: "Monitor", preco: 1200 }
];
O que deve fazer:
Criar uma função ehCaro(produto) que retorna true se o preço for maior que 500, e false caso contrário.
Usar filter para gerar um novo array apenas com os produtos caros.
Mostrar o resultado no console.
🎯 Saída esperada:
[
  { nome: "Notebook", preco: 3500 },
  { nome: "Monitor", preco: 1200 }
]
*/
let produtos = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse", preco: 80 },
  { nome: "Teclado", preco: 200 },
  { nome: "Monitor", preco: 1200 }
];

function ehCaro(produto) {
    return produto.preco > 500;
}

let resultado = produtos.filter(ehCaro);
console.log(resultado)