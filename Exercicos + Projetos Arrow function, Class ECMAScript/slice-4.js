/* Enunciado: Exercício 4 — slice() + paginação (intermediário 3)
Objetivo:
Praticar o uso de slice() para paginar resultados sem mutar o array original,
combinando com sort (por nome PT-BR) e filter (preço mínimo).
Dados:
Crie um array "produtos" com pelo menos 10 itens (nome/preco), por exemplo:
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
Instruções:
1) Crie a função arrow "ordenarPorNomePtBr(lista)"
   - Retorna uma NOVA lista ordenada por nome A→Z (PT-BR, ignorando acento/maiúscula).
   - Dica: copie com lista.slice(0) e use localeCompare("pt-BR", { sensitivity: "base" }).
2) Crie a função arrow "filtrarMinimo(lista, min)"
   - Retorna uma NOVA lista com itens de preco >= min.
3) Crie a função arrow "paginar(lista, pagina, tamanho)"
   - Calcula início e fim: 
       const inicio = (pagina - 1) * tamanho;
       const fim    = inicio + tamanho;
   - Retorna lista.slice(inicio, fim).
   - Página começa em 1 (não em 0).
4) Crie a função arrow "formatarPreco(valor)"
   - Retorna "R$ XX,YY" usando toFixed(2).replace(".", ",").
5) Crie a função arrow "relatorio(lista)"
   - Retorna lista.map(p => `${p.nome} — ${formatarPreco(p.preco)}`).
6) Fluxo principal (SRP/SOLID):
   - "ordenados"  ← ordenarPorNomePtBr(produtos)
   - "filtrados"  ← filtrarMinimo(ordenados, 100)     // exemplo de mínimo
   - "page1"      ← paginar(filtrados, 1, 3)          // 3 itens por página
   - "page2"      ← paginar(filtrados, 2, 3)
   - "page3"      ← paginar(filtrados, 3, 3)
7) Exiba no console:
   - produtos (original)
   - ordenados
   - filtrados
   - relatorio(page1), relatorio(page2), relatorio(page3)
Regras (ECMA 2025 + SOLID):
- Use const para arrays e funções.
- Cada função com responsabilidade única (ordenar / filtrar / paginar / formatar / relatar).
- Não mutar "produtos" nem as listas derivadas (copie antes de sort).
- Nada de console.log dentro das funções auxiliares; logs ficam fora.
Desafio opcional (sem conceito novo):
- Crie "pageN(p)" que recebe um número de página e usa as funções acima para imprimir o relatório daquela página.
- Calcule "totalPaginas" = Math.ceil(filtrados.length / 3) e imprima "Página X de Y" junto do relatório.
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

const ordenarPorNomePtBr = (lista) =>
    lista.slice(0).sort((a,b) => 
    a.nome.localeCompare(b.nome, "pt-BR", {sensitivity: "base"}));

const filtrarMinimo = (lista,min) => 
    lista.filter(item => item.preco >= min);

const paginar = (lista, pagina, tamanho) => {
    const inicio = (pagina - 1) * tamanho;
    const fim = inicio + tamanho;

    return lista.slice(inicio,fim);
}

const formatarPreco = valor => 
    `R$ ${Number(valor).toFixed(2).replace(".", ",")}`;

const relatorio = (lista) => 
    lista.map(item => `${item.nome} - ${formatarPreco(item.preco)}`);

const ordenados = ordenarPorNomePtBr(produtos);
const filtrados = filtrarMinimo(ordenados, 100);
const page1 = paginar(filtrados, 1, 3);
const page2 = paginar(filtrados, 2, 3);
const page3 = paginar(filtrados, 3, 3);


console.log(produtos);
console.log(ordenados);
console.log(filtrados);
console.log(relatorio(page1), relatorio(page2), relatorio(page3));