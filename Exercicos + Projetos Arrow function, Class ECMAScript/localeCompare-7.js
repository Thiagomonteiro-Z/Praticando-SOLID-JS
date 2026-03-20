/* Enunciado: Exercício 7 — localeCompare + sort + filter + reduce (média por família)
Objetivo:
1) Ordenar produtos por NOME (PT-BR, ignorando acentos/maiúsculas).
2) Filtrar por faixa de preço (mínimo e opcionalmente máximo).
3) Calcular, com reduce(), a MÉDIA de preço por “família” (grupo) de produtos.
   → Ex.: "banana" agrupa "Banana" e "banana"; "álcool em gel" e "alcool em gel" ficam na mesma família.
Dados (use os mesmos do exercício anterior, pode acrescentar mais se quiser):
[
  { nome: "Álcool em gel", preco: 12.50 },
  { nome: "alcool em gel", preco: 13.00 },
  { nome: "Banana",        preco: 8.00  },
  { nome: "banana",        preco: 9.50  },
  { nome: "Maçã",          preco: 7.20  },
  { nome: "maca",          preco: 10.00 },
  { nome: "Café",          preco: 18.00 },
  { nome: "cafe",          preco: 16.00 }
]
Instruções:
1) Crie a função comparadora "cmpNomeDepoisPreco(a, b)":
   - Compare a.nome vs b.nome com localeCompare("pt-BR", {sensitivity: "base"}).
   - Se empatar (resultado 0), desempate por a.preco - b.preco (crescente).
2) Ordene o array principal "produtos" com sort(cmpNomeDepoisPreco).
3) Crie a função "filtrarPorFaixa(lista, min, max)":
   - Se max for null/undefined → retorne itens com preco >= min.
   - Senão → retorne itens com preco >= min && preco <= max.
4) Crie uma função "normalizarFamilia(nome)" que:
   - Deixa tudo minúsculo: nome.toLowerCase()
   - Remove acentos com uma técnica simples:
     nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
   - Retorna a string “normalizada” para usar como chave do grupo.
   (Obs.: .normalize é de String; não é truque avançado de estrutura de dados.)
5) Crie uma função "mediasPorFamilia(lista)":
   - Use reduce para montar um objeto de grupos no formato:
     {
       familia: { soma: number, qtd: number }
     }
   - Depois, transforme esse objeto num array de resultados:
     [{ familia: "banana", media: 8.75 }, ...]
     (media = soma / qtd)
6) Exiba no console:
   - "produtos" (já ordenados)
   - As médias por família para três cenários:
     • mediasPorFamilia( filtrarPorFaixa(produtos, 0, 10) )
     • mediasPorFamilia( filtrarPorFaixa(produtos, 10, 15) )
     • mediasPorFamilia( filtrarPorFaixa(produtos, 15, null) )
Regras (ECMA 2025 + SOLID):
- Use const para arrays e funções.
- Cada função tem 1 responsabilidade (comparar / filtrar / normalizar / calcular médias).
- Nada de console.log dentro das funções auxiliares; logue fora.
- sort() muta o array; aqui pode.
*/
const produtos = [
  { nome: "Álcool em gel", preco: 12.50 },
  { nome: "alcool em gel", preco: 13.00 },
  { nome: "Banana",        preco: 8.00  },
  { nome: "banana",        preco: 9.50  },
  { nome: "Maçã",          preco: 7.20  },
  { nome: "maca",          preco: 10.00 },
  { nome: "Café",          preco: 18.00 },
  { nome: "cafe",          preco: 16.00 }
];

const cmpNomeDepoisPreco = (a,b) => {
    const compararNome = a.nome.localeCompare(b.nome, "pt-BR", {sensitivity: "base"});

    if (compararNome !== 0 ) return compararNome;

    return a.preco - b.preco;
}

produtos.sort(cmpNomeDepoisPreco);

const filtrarPorFaixa = (lista,min,max) => {
    if (max == null) return lista.filter(item => item.preco >= min);

    return lista.filter(item => item.preco >= min && item.preco <= max);
}

const normalizarFamilia = (nome) =>  nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const mediasPorFamilia = (lista) => {
  const grupos = lista.reduce((acc, item) => {
    const fam = normalizarFamilia(item.nome);
    if (!acc[fam]) acc[fam] = { soma: 0, qtd: 0 };
    acc[fam].soma += item.preco;
    acc[fam].qtd  += 1;
    return acc;
  }, {});

  return Object.keys(grupos).map(fam => ({
    familia: fam,
    media: grupos[fam].soma / grupos[fam].qtd
  }));
};

const ate10   = filtrarPorFaixa(produtos, 0, 10);
const de10a15 = filtrarPorFaixa(produtos, 10, 15);
const acima15 = filtrarPorFaixa(produtos, 15, null);

console.log( produtos);
console.log(mediasPorFamilia(ate10));
console.log(mediasPorFamilia(de10a15));
console.log(mediasPorFamilia(acima15));