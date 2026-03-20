/* Enunciado: Exercício 5 — localeCompare + sort (objetos) + filter (misturando 2)
Objetivo:
Ordenar produtos por NOME (PT-BR, ignorando acento/maiúscula) e filtrar por FAIXA DE PREÇO.
Instruções:
1) Crie um array "produtos" com:
   [
     { nome: "Álcool em gel", preco: 12.5 },
     { nome: "alcool spray",  preco: 15.9 },
     { nome: "Banana",        preco: 8.0  },
     { nome: "banana prata",  preco: 9.5  },
     { nome: "Maçã",          preco: 7.2  },
     { nome: "maca fuji",     preco: 10.0 },
     { nome: "Café",          preco: 18.0 }
   ]
2) Crie uma função arrow "cmpNomePtBrBase(a, b)"
   → retorna: a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" })
   (Responsabilidade única: apenas comparar nomes para sort.)
3) Ordene "produtos" por NOME (A→Z) usando sort(cmpNomePtBrBase).
4) Crie uma função arrow "filtrarPorFaixa(lista, min, max)"
   → retorna apenas itens com preco >= min e, se max for um número, preco <= max.
   Observações:
   - Se "max" for null/undefined, ignore o teto (apenas minimo).
   - Não use novos conceitos ainda (sem ?? ou ?. por enquanto).
5) Crie:
   - "ate10"    → filtrarPorFaixa(produtos, 0, 10)
   - "de10a15"  → filtrarPorFaixa(produtos, 10, 15)
   - "acima15"  → filtrarPorFaixa(produtos, 15, null)
6) Exiba no console:
   - A lista "produtos" já ORDENADA por nome (nome — R$ XX,YY)
   - "ate10"
   - "de10a15"
   - "acima15"
Regras (ECMA 2025 + SOLID):
- Use const para arrays e funções.
- Comparador só compara; a função de filtro só filtra; logs ficam fora.
- Lembre: sort() muta o array; aqui pode (estamos ordenando a lista principal).
- Formate preço com toFixed(2).replace(".", ",") na hora de exibir (se quiser deixar legível).
Desafio opcional (sem conceito novo):
- Gere um "relatorio" (array de strings) com: "Nome — R$ XX,YY" a partir de cada uma das listas filtradas.
*/
const produtos = [
    { nome: "Álcool em gel", preco: 12.5 },
    { nome: "alcool spray",  preco: 15.9 },
    { nome: "Banana",        preco: 8.0  },
    { nome: "banana prata",  preco: 9.5  },
    { nome: "Maçã",          preco: 7.2  },
    { nome: "maca fuji",     preco: 10.0 },
    { nome: "Café",          preco: 18.0 }
];

const cmpNomePtBrBase = (a,b) => a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base"});

produtos.sort(cmpNomePtBrBase);

const filtrarPorFaixa = (lista,min,max) => {
    if (max == null) {
        return lista.filter(item => item.preco >= min);
    }

    return lista.filter(item => item.preco >= min && item.preco <= max);
}

const ate10   = filtrarPorFaixa(produtos, 0, 10);
const de10a15 = filtrarPorFaixa(produtos, 10, 15);
const acima15 = filtrarPorFaixa(produtos, 15, null);

console.log("Produtos (ordenados por nome):", produtos);
console.log("Até 10:", ate10);
console.log("De 10 a 15:", de10a15);
console.log("Acima de 15:", acima15);

