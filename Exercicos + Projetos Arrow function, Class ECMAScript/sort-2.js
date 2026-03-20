/* Enunciado: Exercício 2 — sort (básico 2)
Objetivo:
Entender o comportamento do sort SEM função de comparação (ordem “alfabética”)
e corrigir com a função de comparação numérica.
Instruções:
1) Crie um array "valores" com [10, 2, 1, 20, 3].
   - Aplique sort() SEM função de comparação.
   - Exiba o resultado e observe a ordem (vai ficar "alfabética" por string).
2) Agora, crie OUTRO array "valoresFix" com os mesmos números.
   - Aplique sort((a,b) => a - b) e mostre a ordem correta (numérica crescente).
3) Crie duas funções:
   - crescenteNumerico(arr) → usa sort((a,b)=>a-b)
   - decrescenteNumerico(arr) → usa sort((a,b)=>b-a)
   (Responsabilidade única; sem console.log dentro)
4) Teste as funções com:
   - [100, 2, 25, 1, 9]
   - [7, 70, 700, 17]
Regras:
- Use const para arrays e funções.
- Não misture console.log dentro das funções; exiba fora.
- Lembre que sort() muta — use arrays separados quando comparar cenários.
*/
const valores = [10, 2, 1, 20, 3];

valores.sort();
console.log(valores);

const valoresFix = [10, 2, 1, 20, 3];

valoresFix.sort((a,b) => a - b);
console.log(valoresFix);

const crescenteNumerico = (arr) => arr.sort((a,b) => a - b);

const decrescenteNumerico = (arr) => arr.sort((a,b) => b - a);

const novo1 = [100, 2, 25, 1, 9];

const novo2 = [7, 70, 700, 17];

console.log(crescenteNumerico(novo1));
console.log(crescenteNumerico(novo2));
console.log(decrescenteNumerico(novo1));
console.log(decrescenteNumerico(novo2));
