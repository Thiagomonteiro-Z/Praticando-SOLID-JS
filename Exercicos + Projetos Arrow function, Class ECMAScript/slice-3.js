/* Enunciado: Exercício 3 — slice() + sort() + filter() (intermediário 2)
Objetivo:
Praticar recortes com slice sem mutar o original e, em seguida, ordenar e filtrar
a “vitrine” recortada.
Dados:
Crie um array "produtos" com pelo menos 8 itens:
[
  { nome: "Mouse",   preco: 80 },
  { nome: "Teclado", preco: 200 },
  { nome: "Cabo",    preco: 50 },
  { nome: "Monitor", preco: 1200 },
  { nome: "Headset", preco: 350 },
  { nome: "Webcam",  preco: 220 },
  { nome: "Suporte", preco: 95 },
  { nome: "Hub USB", preco: 60 }
]
Instruções:
1) Crie "vitrine" pegando os 5 primeiros itens de "produtos" (use slice, não muta).
2) Crie uma função arrow "ordenarPorPrecoCresc(lista)" que:
   - retorna uma NOVA lista ordenada por preço crescente
   - dica: copie com lista.slice(0) antes do sort para não mutar o parâmetro
3) Crie uma função arrow "filtrarMinimo(lista, min)" que:
   - retorna itens com preco >= min
4) Gere:
   - "vitrineOrdenada"  → ordenarPorPrecoCresc(vitrine)
   - "vitrineFiltrada"  → filtrarMinimo(vitrineOrdenada, 100)
5) Exiba no console:
   - produtos (original)
   - vitrine
   - vitrineOrdenada
   - vitrineFiltrada
Regras (ECMA 2025 + SOLID):
- Use const para arrays e funções.
- Cada função com responsabilidade única (recortar, ordenar, filtrar).
- Não mutar "produtos" nem "vitrine" (faça cópias antes de sort).
Desafio opcional (sem conceito novo):
- Crie "top3MaisBaratos" pegando os 3 primeiros da "vitrineOrdenada" (com slice(0,3)) e exiba.
*/
const produtos = [
  { nome: "Mouse",   preco: 80 },
  { nome: "Teclado", preco: 200 },
  { nome: "Cabo",    preco: 50 },
  { nome: "Monitor", preco: 1200 },
  { nome: "Headset", preco: 350 },
  { nome: "Webcam",  preco: 220 },
  { nome: "Suporte", preco: 95 },
  { nome: "Hub USB", preco: 60 }
];

const vitrine = produtos.slice(0,5);

const ordenarPorPrecoCresc = (lista) => lista.slice(0).sort((a, b) => a.preco - b.preco);

const filtrarMinimo = (lista,min) => lista.filter(item => item.preco >= min);

const vitrineOrdenada = ordenarPorPrecoCresc(vitrine);

const vitrineFiltrada = filtrarMinimo(vitrineOrdenada, 100);

console.log(produtos);
console.log(vitrine);
console.log(vitrineOrdenada);
console.log(vitrineFiltrada);