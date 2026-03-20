/* Enunciado: Exercício 7 — slice() (avançado final) — Kit de utilitários de recorte
Objetivo:
Consolidar slice() criando funções IMUTÁVEIS (não alteram o array original):
- clonar, pegar primeiros/últimos, recortar intervalos, paginar, janelas deslizantes e médias.
Dados:
Crie um array "produtos" com pelo menos 10 itens:
[
  { nome: "Mouse",   preco: 80 },
  { nome: "Teclado", preco: 200 },
  { nome: "Cabo",    preco: 50 },
  { nome: "Monitor", preco: 1200 },
  { nome: "Headset", preco: 350 },
  { nome: "Webcam",  preco: 220 },
  { nome: "Suporte", preco: 95 },
  { nome: "Hub USB", preco: 60 },
  { nome: "Cadeira", preco: 900 },
  { nome: "Microfone", preco: 400 }
]
Instruções (Arrow Functions, SRP, ECMA 2025):
1) clone(lista)
   - Deve RETORNAR: lista.slice(0) (cópia rasa).
   - Não logar dentro. Não mutar o parâmetro.
2) primeirosN(lista, n)
   - Se n NÃO for número finito ou n <= 0 → RETORNE [].
   - Se n >= lista.length → RETORNE lista.slice(0) (cópia inteira).
   - Caso contrário → RETORNE lista.slice(0, n).
3) ultimosN(lista, n)
   - Se n NÃO for número finito ou n <= 0 → RETORNE [].
   - Se n >= lista.length → RETORNE lista.slice(0) (cópia inteira).
   - Caso contrário → RETORNE lista.slice(-n).
4) intervalo(lista, inicio, fim)
   - "inicio" e "fim" são índices do recorte [inicio, fim) (fim exclusivo).
   - Ajuste limites (CLAMP):
       const len = lista.length;
       const ini = Math.max(0, Math.min(len, inicio));
       const end = Math.max(0, Math.min(len, fim));
   - Se ini >= end → RETORNE [].
   - Caso contrário → RETORNE lista.slice(ini, end).
5) paginar(lista, pagina, tamanho)
   - Página começa em 1 (não em 0).
   - Se pagina <= 0 OU tamanho <= 0 OU não forem números finitos → RETORNE [].
   - Calcule:
       const inicio = (pagina - 1) * tamanho;
       const fim    = inicio + tamanho;
   - RETORNE intervalo(lista, inicio, fim).  // Reutilize sua função intervalo
6) ordenarPorPrecoCresc(lista)
   - Não mutar o original.
   - RETORNE: clone(lista).sort((a, b) => a.preco - b.preco)
7) janelas(lista, tamanho)
   - Retorna ARRAY DE ARRAYS, com “janelas deslizantes” consecutivas de comprimento "tamanho".
   - Se tamanho NÃO for número finito ou tamanho <= 0 ou tamanho > lista.length → RETORNE [].
   - Faça um laço:
       para i de 0 até i <= lista.length - tamanho:
         empurre lista.slice(i, i + tamanho)
   - No final, RETORNE o array de janelas.
8) mediasMoveisPrecos(lista, tamanho)
   - Use janelas(lista, tamanho).
   - Para cada janela, some os "preco" dos itens e divida por "tamanho".
   - Se "tamanho" for inválido (mesmas regras de janelas) → RETORNE [].
   - RETORNE um array de números (médias).
- const medias3  = mediasMoveisPrecos(ord, 3)
Exiba no console:
- "Original:", produtos
- "Cópia:", copia
- "Top 3 mais baratos:", top3
- "Últimos 2 (no original):", ult2
- "Intervalo [2,6):", meio
- "Page1 (4 itens):", page1
- "Page2 (4 itens):", page2
- "Janelas (tam=3):", jans3
- "Médias de preço (tam=3):", medias3
Regras (ECMA 2025 + SOLID):
- Use const para arrays e funções (arrow).
- Cada função com responsabilidade única.
- Não mutar "produtos". Sempre que ordenar, use clone(lista).
- Nada de console.log dentro das funções auxiliares; logs apenas no final.
*/


const produtos = [
  { nome: "Mouse",   preco: 80 },
  { nome: "Teclado", preco: 200 },
  { nome: "Cabo",    preco: 50 },
  { nome: "Monitor", preco: 1200 },
  { nome: "Headset", preco: 350 },
  { nome: "Webcam",  preco: 220 },
  { nome: "Suporte", preco: 95 },
  { nome: "Hub USB", preco: 60 },
  { nome: "Cadeira", preco: 900 },
  { nome: "Microfone", preco: 400 }
];

const clone = (lista) => lista.slice(0);

const primeirosN = (lista, n) => {
  if (!Number.isFinite(n) || n <= 0) return [];
  if (n >= lista.length) return lista.slice(0);
  return lista.slice(0, n);
};

const ultimosN = (lista, n) => {
  if (!Number.isFinite(n) || n <= 0) return [];
  if (n >= lista.length) return lista.slice(0);
  return lista.slice(-n);
};

const intervalo = (lista, inicio, fim) => {
  const len = lista.length;
  const ini = Math.max(0, Math.min(len, inicio)); 
  const end = Math.max(0, Math.min(len, fim));    
  if (ini >= end) return [];
  return lista.slice(ini, end);
};

const paginar = (lista, pagina, tamanho) => {
  if (!Number.isFinite(pagina) || pagina <= 0) return [];
  if (!Number.isFinite(tamanho) || tamanho <= 0) return [];
  const inicio = (pagina - 1) * tamanho;
  const fim = inicio + tamanho;
  return intervalo(lista, inicio, fim); 
};

const ordenarPorPrecoCresc = (lista) =>
  clone(lista).sort((a, b) => a.preco - b.preco);

const janelas = (lista, tamanho) => {
  if (!Number.isFinite(tamanho) || tamanho <= 0 || tamanho > lista.length) return [];
  const res = [];
  for (let i = 0; i <= lista.length - tamanho; i++) {
    res.push(lista.slice(i, i + tamanho));
  }
  return res;
};

const mediasMoveisPrecos = (lista, tamanho) => {
  const wins = janelas(lista, tamanho);
  const medias = [];
  for (const win of wins) {
    let soma = 0;
    for (const item of win) soma += item.preco;
    medias.push(soma / win.length);
  }
  return medias;
};

const copia = clone(produtos);
const top3 = primeirosN(ordenarPorPrecoCresc(produtos), 3);
const ult2 = ultimosN(produtos, 2);
const meio = intervalo(produtos, 2, 6); 
const ord = ordenarPorPrecoCresc(produtos);
const page1 = paginar(ord, 1, 4);
const page2 = paginar(ord, 2, 4);
const jans3 = janelas(ord, 3);
const medias3 = mediasMoveisPrecos(ord, 3);

console.log("Original:", produtos);
console.log("Cópia:", copia);
console.log("Top 3 mais baratos:", top3);
console.log("Últimos 2 (no original):", ult2);
console.log("Intervalo [2,6):", meio);
console.log("Ordenados (preço ↑) — Page1:", page1);
console.log("Ordenados (preço ↑) — Page2:", page2);
console.log("Janelas (tam=3):", jans3);
console.log("Médias de preço (tam=3):", medias3);
