/* Enunciado: Exercício 6 — localeCompare + sort (desempate) + filter + map (misturando 3)
Objetivo:
1) Ordenar produtos por NOME (PT-BR, ignorando acentos/maiúsculas).
2) Em caso de empate de nome, desempatar por PREÇO crescente.
3) Filtrar por faixa de preço.
4) Gerar um relatório legível com map().
Dados:
Crie um array "produtos" (com alguns empates de nome e preços diferentes):
[
  { nome: "Álcool em gel", preco: 12.50 },
  { nome: "alcool em gel", preco: 13.00 },  // mesmo nome, preço diferente
  { nome: "Banana",        preco: 8.00  },
  { nome: "banana",        preco: 9.50  },  // mesmo nome, preço diferente
  { nome: "Maçã",          preco: 7.20  },
  { nome: "maca",          preco: 10.00 },  // variação sem acento
  { nome: "Café",          preco: 18.00 },
  { nome: "cafe",          preco: 16.00 }   // variação sem acento
]
Instruções:
1) Crie a função comparadora "cmpNomeDepoisPreco(a, b)":
   - Primeiro compare a.nome vs b.nome com localeCompare("pt-BR", {sensitivity: "base"}).
   - Se empatar (resultado === 0), retorne a.preco - b.preco (crescente).
2) Ordene o array principal "produtos" com sort(cmpNomeDepoisPreco).
   (Lembre: sort() muta o array; aqui pode.)
3) Crie a função "filtrarPorFaixa(lista, min, max)":
   - Se max for null/undefined: retorne itens com preco >= min.
   - Caso contrário: retorne itens com preco >= min && preco <= max.
4) Crie três listas:
   - ate10   ← filtrarPorFaixa(produtos, 0, 10)
   - de10a15 ← filtrarPorFaixa(produtos, 10, 15)
   - acima15 ← filtrarPorFaixa(produtos, 15, null)
5) Crie a função "formatarPreco(valor)" que retorna "R$ XX,YY"
   (use toFixed(2).replace(".", ",") — já vimos isso)
6) Crie a função "relatorio(lista)" que:
   - usa map() para transformar cada item em string:
     "Nome — R$ XX,YY"
   - retorna o array de strings.
7) Exiba no console:
   - "produtos" (já ordenado por nome e desempate por preço)
   - relatorio(ate10)
   - relatorio(de10a15)
   - relatorio(acima15)
Regras (ECMA 2025 + SOLID):
- Use const para arrays e funções.
- Cada função com responsabilidade única (comparar, filtrar, formatar, relatar).
- Nada de console.log dentro das funções auxiliares; faça logs fora.
*/
const produtos = [
  { nome: "Álcool em gel", preco: 12.50 },
  { nome: "alcool em gel", preco: 13.00 },  // mesmo nome, preço diferente
  { nome: "Banana",        preco: 8.00  },
  { nome: "banana",        preco: 9.50  },  // mesmo nome, preço diferente
  { nome: "Maçã",          preco: 7.20  },
  { nome: "maca",          preco: 10.00 },  // variação sem acento
  { nome: "Café",          preco: 18.00 },
  { nome: "cafe",          preco: 16.00 }   // variação sem acento
];

const cmpNomeDepoisPreco = (a,b) => {
    const compararNome = a.nome.localeCompare(b.nome, "pt-BR", {sensitivity: "base"});

    if (compararNome !== 0) return compararNome;

    return a.preco - b.preco;
}

produtos.sort(cmpNomeDepoisPreco);

const filtrarPorFaixa = (lista, min, max) => {
    if (max == null && max == undefined) {
        return lista.filter(item => item.preco >= min);
    }

    return lista.filter(item => item.preco >= min && item.preco <= max);
}

const ate10 = filtrarPorFaixa(produtos, 0, 10);
const de10a15 = filtrarPorFaixa(produtos, 10, 15);
const acima15 = filtrarPorFaixa(produtos, 15, null);

const formatarPreco = valor => `R$ ${Number(valor).toFixed(2).replace(".", ",")}`;

const relatorio = (lista) => lista.map(linha => `${linha.nome} - ${formatarPreco(linha.preco)}`)

console.log(produtos);
console.log(relatorio(ate10));
console.log(relatorio(de10a15));
console.log(relatorio(acima15));