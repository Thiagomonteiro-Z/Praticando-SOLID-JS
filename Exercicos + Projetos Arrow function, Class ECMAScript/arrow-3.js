/* Enunciado: Exercício 3 — Arrow Functions com Objetos + map (nível intermediário-avançado)
Objetivo:
Praticar Arrow Functions com arrays de objetos e usar o método map()
para gerar novas informações a partir de dados existentes.
Instruções:
1. Crie um array chamado "produtos" com os seguintes objetos:
   [
     { nome: "Notebook", preco: 3500 },
     { nome: "Mouse", preco: 80 },
     { nome: "Teclado", preco: 200 },
     { nome: "Monitor", preco: 1200 }
   ]
2. Crie uma Arrow Function chamada "calcularDesconto" que:
   - Receba o preço e um percentual de desconto.
   - Retorne o novo preço com desconto aplicado.
3. Use o método map() com uma Arrow Function para gerar um novo array chamado "produtosComDesconto",
   onde cada produto tenha o mesmo nome e um novo campo "precoDescontado" (10% de desconto).
4. Por fim, use console.log() para exibir:
   - O array original de produtos.
   - O array de produtos com desconto.
Dicas:
- Use const em todas as declarações (imutabilidade — ECMA 2025).
- Aplique o princípio SOLID da responsabilidade única:
  → uma função só calcula o desconto,
  → outra só aplica o map(),
  → e o console.log só exibe.
- Prefira retorno implícito nas Arrow Functions simples.
*/
const produtos = [
     { nome: "Notebook", preco: 3500 },
     { nome: "Mouse", preco: 80 },
     { nome: "Teclado", preco: 200 },
     { nome: "Monitor", preco: 1200 }
   ];

const calcularDesconto = (preco, percentual) => preco - (preco * percentual);

const produtosComDesconto = produtos.map(produto => ({
    nome:produto.nome,
    preco: produto.preco,
    precoDescontado: calcularDesconto(produto.preco, 0.10)
}));

console.log("Array original:", produtos);
console.log("Produtos com desconto:", produtosComDesconto);