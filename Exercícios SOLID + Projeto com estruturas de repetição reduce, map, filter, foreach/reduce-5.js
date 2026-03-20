/*Enunciado — Exercício 5 (reduce + filter + SOLID)
Você tem o array de vendas:
let vendas = [
  { produto: "Notebook", valor: 3500 },
  { produto: "Mouse", valor: 80 },
  { produto: "Teclado", valor: 200 },
  { produto: "Monitor", valor: 1200 },
  { produto: "Cabo HDMI", valor: 50 }
];
👉 O que deve fazer:
Criar uma função ehCaro(venda) que retorna true se o valor for maior que 500, e false caso contrário.
Usar filter para criar um novo array apenas com as vendas caras.
Criar uma função somarValores(acumulador, venda) que retorna a soma dos valores.
Usar reduce para calcular o total apenas das vendas caras.
Mostrar o resultado no console.
🎯 Saída esperada no console:
Valor total das vendas caras: 4700
*/
let vendas = [
  { produto: "Notebook", valor: 3500 },
  { produto: "Mouse", valor: 80 },
  { produto: "Teclado", valor: 200 },
  { produto: "Monitor", valor: 1200 },
  { produto: "Cabo HDMI", valor: 50 }
];

function ehCaro(venda) {
    return venda.valor > 500;
}

function somarValores(acumulador, venda) {
    return acumulador + venda.valor;
}

let filtro = vendas.filter(ehCaro);

let  resultado = filtro.reduce(somarValores, 0);
console.log(`Valor total das vendas caras: ${filtro}`)

