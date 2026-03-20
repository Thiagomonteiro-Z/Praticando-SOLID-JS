/*Enunciado — Exercício 3 (map + objetos + SOLID)
Você tem o array:
let produtos = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse", preco: 80 },
  { nome: "Teclado", preco: 200 }
];
O que deve fazer:
Criar uma função aplicarDesconto(produto) que retorna um novo objeto com o mesmo nome e o preço com 10% de desconto.
Fórmula: preco * 0.9
Usar map para aplicar essa função em todos os produtos.
Guardar o novo array em uma variável e mostrar no console.
🎯 Saída esperada no console:
[
  { nome: "Notebook", preco: 3150 },
  { nome: "Mouse", preco: 72 },
  { nome: "Teclado", preco: 180 }
]
*/
let produtos = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse", preco: 80 },
  { nome: "Teclado", preco: 200 }
];

function aplicarDesconto(produto) {
    return {nome: produto.nome, preco: produto.preco * 0.9 };
}

let resultado = produtos.map(aplicarDesconto);
console.log(resultado);
