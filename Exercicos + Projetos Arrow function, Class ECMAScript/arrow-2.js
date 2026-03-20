/* Enunciado: Exercício 2 — Arrow Functions com Arrays e Callbacks
Objetivo:
Praticar o uso de Arrow Functions dentro de métodos de array (como map e filter)
para transformar e manipular dados de forma moderna e funcional (ECMA 2025 + SOLID).
Instruções:
1. Crie um array chamado "numeros" com os valores [2, 4, 6, 8, 10].
2. Use o método map() com uma Arrow Function para criar um novo array "dobrados"
   onde cada número seja o dobro do original.
3. Em seguida, use o método filter() com Arrow Function para criar um novo array "maioresQue10"
   contendo apenas os números maiores que 10.
4. Por fim, use console.log() para exibir:
   - O array original
   - O array "dobrados"
   - O array "maioresQue10"
Dicas:
- Use const em todas as declarações (imutabilidade — ECMA 2025).
- Cada etapa (map, filter, exibir) deve ter sua própria responsabilidade (S — SOLID).
- Evite misturar console.log dentro do map/filter. Faça a exibição separadamente.
- Retornos podem ser implícitos nas arrow functions.
*/

let numeros = [2, 4, 6, 8, 10];

const dobrados = () => numeros.map(num => num * 2);

const maioresQue10 = () => dobrados().filter(num => num > 10);

console.log("Array original: ", numeros);
console.log("Dobrados: ", dobrados());
console.log("Maiores que 10:", maioresQue10());