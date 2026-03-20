/*Enunciado: Exercício 3 — sort com objetos (básico 3)
Objetivo:
Praticar sort() ordenando por propriedades numéricas em objetos.
Instruções:
1) Crie um array "produtos" com:
   [
     { nome: "Mouse", preco: 80 },
     { nome: "Teclado", preco: 200 },
     { nome: "Cabo", preco: 50 },
     { nome: "Monitor", preco: 1200 }
   ]
2) Ordene "produtos" por PREÇO crescente usando sort((a,b) => a.preco - b.preco)
   e exiba o resultado no console (mostre nome e preço).
3) Crie uma função arrow "ordenarPorPrecoCrescente(lista)" 
   que receba um array de objetos {nome, preco} e retorne a MESMA lista ordenada (mutando mesmo).
4) Crie outra função arrow "ordenarPorPrecoDecrescente(lista)" 
   que ordene por preço do maior para o menor.
5) Teste as duas funções com um novo array "itens":
   [
     { nome: "HD", preco: 300 },
     { nome: "SSD", preco: 500 },
     { nome: "Pendrive", preco: 40 }
   ]
Regras (ECMA 2025 + SOLID):
- Use const para declarar arrays e funções.
- Não misture console.log dentro das funções; exiba fora.
- sort() muta o array — aqui vamos aceitar isso (sem cópias por enquanto).
*/

const produtos = [
    { nome: "Mouse", preco: 80 },
    { nome: "Teclado", preco: 200 },
    { nome: "Cabo", preco: 50 },
    { nome: "Monitor", preco: 1200 }
]
produtos.sort((a,b) => a.preco - b.preco);
console.log(produtos);

const ordenarPorPrecoCrescente = (lista) => lista.sort((a,b) => a.preco - b.preco);

const ordenarPorPrecoDecrescente = (lista) => lista.sort((a,b) => b.preco - a.preco);

const itens = [
    { nome: "HD", preco: 300 },
    { nome: "SSD", preco: 500 },
    { nome: "Pendrive", preco: 40 }
]

console.log(ordenarPorPrecoCrescente(itens));
console.log(ordenarPorPrecoDecrescente(itens))