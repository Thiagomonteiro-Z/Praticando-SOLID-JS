/*Enunciado — Exercício 3 (reduce + objetos + SOLID)
Você tem o array:
let pedidos = [
  { produto: "Notebook", preco: 3500 },
  { produto: "Mouse", preco: 80 },
  { produto: "Teclado", preco: 200 },
  { produto: "Monitor", preco: 1200 }
];
👉 O que deve fazer:
Criar uma função somarPrecos(acumulador, pedido) que recebe o acumulador e um pedido, e retorna a soma dos preços.
Usar reduce para calcular o valor total dos pedidos.
Mostrar o total no console.
🎯 Saída esperada no console:
4980
*/
let pedidos = [
  { produto: "Notebook", preco: 3500 },
  { produto: "Mouse", preco: 80 },
  { produto: "Teclado", preco: 200 },
  { produto: "Monitor", preco: 1200 }
];

function somarPrecos(acumulador, pedido) {
    return acumulador + pedido.preco;
}

let resultado = pedidos.reduce(somarPrecos,0);
console.log(resultado);
