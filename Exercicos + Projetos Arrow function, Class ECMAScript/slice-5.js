/*Enunciado: Exercício 5 — slice() + chunk/paginação em blocos
Objetivo:
Usar slice() para dividir uma lista grande em “páginas” (arrays de arrays)
sem mutar o original — depois gerar relatórios por página.
Dados:
Crie um array "produtos" com pelo menos 12 itens (nome/preco), por exemplo:
[
  { nome: "Mouse",      preco: 80 },
  { nome: "Teclado",    preco: 200 },
  { nome: "Cabo",       preco: 50 },
  { nome: "Monitor",    preco: 1200 },
  { nome: "Headset",    preco: 350 },
  { nome: "Webcam",     preco: 220 },
  { nome: "Suporte",    preco: 95 },
  { nome: "Hub USB",    preco: 60 },
  { nome: "Cadeira",    preco: 900 },
  { nome: "Microfone",  preco: 400 },
  { nome: "Luminária",  preco: 130 },
  { nome: "HD Externo", preco: 450 }
]
Instruções:
1) Crie a função arrow "ordenarPorPrecoCresc(lista)"
   - Retorna uma NOVA lista ordenada por preço crescente.
   - Dica: copie com lista.slice(0) antes do sort (para não mutar o parâmetro).
2) Crie a função arrow "paginarPorTamanho(lista, tamanho)"
   - Retorna um NOVO array de páginas (array de arrays), onde cada página
     tem no máximo "tamanho" itens.
   - Use um laço simples (for com i += tamanho) e recortes com slice(i, i + tamanho).
   - Responsabilidade única: apenas “fatiar” em blocos.
3) Crie a função arrow "formatarPreco(valor)"
   - Retorna "R$ XX,YY" usando toFixed(2).replace(".", ",").
4) Crie a função arrow "relatorio(lista)"
   - Retorna lista.map(p => `${p.nome} — ${formatarPreco(p.preco)}`).
5) Fluxo principal (SRP/SOLID):
   - "ordenados"  ← ordenarPorPrecoCresc(produtos)
   - "paginas"    ← paginarPorTamanho(ordenados, 4)     // 4 itens por página
   - Pegue "page1", "page2", "page3" a partir de "paginas" (índices 0,1,2). 
     (Se não existir a página, trate como array vazio.)
6) Exiba no console:
   - produtos (original, não mutado)
   - ordenados (preço ↑)
   - Quantas páginas foram geradas: paginas.length
   - relatorio(page1), relatorio(page2), relatorio(page3)
Regras (ECMA 2025 + SOLID):
- Use const para arrays e funções.
- Cada função com responsabilidade única (ordenar / paginar / formatar / relatar).
- Não mutar "produtos" nem as listas derivadas (copie antes de sort).
- Nada de console.log dentro das funções auxiliares; logs fora.
Desafio opcional (sem conceito novo):
- Crie "pegarPaginaOuVazia(paginas, n)" que devolve a página n (1-based) ou [] se não existir.
- Mostre também "Última página" usando o comprimento de "paginas".
*/
const produtos = [
  { nome: "Mouse",      preco: 80 },
  { nome: "Teclado",    preco: 200 },
  { nome: "Cabo",       preco: 50 },
  { nome: "Monitor",    preco: 1200 },
  { nome: "Headset",    preco: 350 },
  { nome: "Webcam",     preco: 220 },
  { nome: "Suporte",    preco: 95 },
  { nome: "Hub USB",    preco: 60 },
  { nome: "Cadeira",    preco: 900 },
  { nome: "Microfone",  preco: 400 },
  { nome: "Luminária",  preco: 130 },
  { nome: "HD Externo", preco: 450 }
];

const ordenarPorPrecoCresc = (lista) =>
    lista.slice(0).sort((a,b) => a.preco - b.preco);

const paginarPorTamanho = (lista, tamanho) => {
    const paginas = [];

    for (let i = 0; i < lista.length; i += tamanho) {
        const pagina = lista.slice(i, i + tamanho);
        paginas.push(pagina);
    }
    return paginas;
}

const formatarPreco = (valor) => 
    `R$ ${Number(valor).toFixed(2).replace(".", ",")}`;

const relatorio = (lista) => 
    lista.map(item => `${item.nome} - ${formatarPreco(item.preco)}`);

const ordenados = ordenarPorPrecoCresc(produtos);
const paginas = paginarPorTamanho(ordenados, 4);
const page1 = paginas[0] || [];
const page2 = paginas[1] || [];
const page3 = paginas[2] || [];

console.log(produtos);
console.log(ordenados);
console.log(paginas.length);
console.log(relatorio(page1));
console.log(relatorio(page2));
console.log(relatorio(page3));
