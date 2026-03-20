/* Enunciado: Exercício 1 — sort (nível básico)
Objetivo:
Praticar o uso de sort() com números em ordem crescente e decrescente, 
e entender que sort muta o array original.
Instruções:
1) Crie um array chamado "numsA" com os valores [5, 1, 9, 3].
   - Ordene em ordem crescente usando sort().
   - Exiba o resultado no console.
2) Crie OUTRO array chamado "numsB" também com [5, 1, 9, 3].
   - Ordene em ordem decrescente usando sort().
   - Exiba o resultado no console.
3) Crie uma função arrow "ordenarCrescente" que recebe um array de números 
   e retorna esse array ordenado de forma crescente (use sort).
   - Dica: a função deve ter responsabilidade única (S — SOLID).
4) Crie outra função arrow "ordenarDecrescente" que recebe um array de números 
   e retorna esse array ordenado de forma decrescente.
5) Teste as duas funções com novos arrays, por exemplo:
   - [10, 2, 30, 4]
   - [100, 50, 1000, 7]
Regras (ECMA 2025 + SOLID):
- Use const para declarar arrays e funções.
- Não misture console.log dentro das funções de ordenação; faça a exibição separadamente.
- Lembre: sort() MUDA o array — por isso estamos usando arrays separados (numsA e numsB).
*/
const numsA = [5, 1, 9, 3];
numsA.sort((a,b) => a - b);

console.log(numsA);

const numsB = [5, 1, 9, 3];
numsB.sort((a,b) => b - a);

console.log(numsB);

const novo1 = [10, 2, 30, 4];

const novo2 = [100, 50, 1000, 7];

const ordenarCrescente = (array) => array.sort((a,b) => a - b);
console.log(ordenarCrescente(novo1));
console.log(ordenarCrescente(novo2));


const ordenarDecrescente = (array) => array.sort((a,b) => b - a);
console.log(ordenarDecrescente(novo1));
console.log(ordenarDecrescente(novo2));
