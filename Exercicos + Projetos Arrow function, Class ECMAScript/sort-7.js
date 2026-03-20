/* Enunciado: Exercício 7 — sort com critérios múltiplos (desempate)
Objetivo:
Praticar sort() com mais de um critério de ordenação (desempate):
1) Ordenar por NOME (A→Z) e, em caso de empate de nome, por PREÇO crescente.
2) Ordenar por PREÇO crescente e, em caso de empate de preço, por NOME (A→Z).
Instruções:
1) Crie um array "produtos" com (intencionalmente alguns empates):
   [
     { nome: "Mouse",   preco: 80 },
     { nome: "Mouse",   preco: 75 },  // mesmo nome, preço diferente
     { nome: "Teclado", preco: 200 },
     { nome: "Teclado", preco: 180 }, // mesmo nome, preço diferente
     { nome: "Monitor", preco: 1200 },
     { nome: "Cabo",    preco: 50 },
     { nome: "Cabo",    preco: 50 }   // mesmo nome e mesmo preço
   ]
2) Crie uma função arrow "compararPorNomeDepoisPreco(a, b)" que:
   - Retorna número negativo se "a" vem antes de "b", positivo se "a" vem depois, 0 se empatar.
   - Primeiro compara por a.nome vs b.nome (A→Z).
   - Se os nomes forem iguais, desempata por a.preco - b.preco (crescente).
3) Crie uma função arrow "compararPorPrecoDepoisNome(a, b)" que:
   - Primeiro compara por a.preco - b.preco (crescente).
   - Se os preços forem iguais, desempata por a.nome vs b.nome (A→Z).
4) Gere dois novos arrays (para não mexer no original):
   - "ordenadoPorNomePreco"  → uma cópia de "produtos" ordenada com compararPorNomeDepoisPreco
   - "ordenadoPorPrecoNome"  → uma cópia de "produtos" ordenada com compararPorPrecoDepoisNome
   (Dica: para copiar sem introduzir novos conceitos, use map())
5) Exiba no console, em blocos separados:
   - O array original ("produtos")
   - "ordenadoPorNomePreco"
   - "ordenadoPorPrecoNome"
Regras (ECMA 2025 + SOLID):
- Use const para arrays e funções.
- Não misture console.log dentro das funções de comparação; faça os logs fora.
- Lembre: sort() muta o array → por isso vamos ordenar as CÓPIAS criadas no passo 4.
- Não usar localeCompare ainda (vamos ver no próximo tópico). Compare strings com if/return.
*/
const produtos = [
    { nome: "Mouse",   preco: 80 },
    { nome: "Mouse",   preco: 75 },  // mesmo nome, preço diferente
    { nome: "Teclado", preco: 200 },
    { nome: "Teclado", preco: 180 }, // mesmo nome, preço diferente
    { nome: "Monitor", preco: 1200 },
    { nome: "Cabo",    preco: 50 },
    { nome: "Cabo",    preco: 50 }   // mesmo nome e mesmo preço
]

const compararPorNomeDepoisPreco = (a,b) => {
    if (a.nome < b.nome) return -1;   
    if (a.nome > b.nome) return 1;    

    return a.preco - b.preco;
}

const compararPorPrecoDepoisNome = (a,b) => {
    if (a.preco !== b.preco) return a.preco - b.preco;

    if (a.nome < b.nome) return -1;
    if (a.nome > b.nome) return 1;
    return 0
}

const ordenadoPorNomePreco = () => produtos.map(item => item).sort(compararPorNomeDepoisPreco);

const ordenadoPorPrecoNome = () => produtos.map(item => item).sort(compararPorPrecoDepoisNome);

console.log(produtos);
console.log(ordenadoPorNomePreco());
console.log(ordenadoPorPrecoNome());