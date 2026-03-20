/*Exercício 1 — slice() (básico)
Objetivo: praticar recortes sem mutar o original.
Instruções:
Crie um array letras com ["a","b","c","d","e","f"].
Crie:
primeiras3 usando slice para pegar os 3 primeiros.
meio usando slice para pegar ["c","d"].
ultimas2 usando slice para pegar os 2 últimos (use índice negativo).
Exiba no console:
o array original letras
primeiras3, meio, ultimas2
Regra ECMA 2025 + SOLID: use const, e mantenha console.log fora de qualquer função (se criar).
*/
const letras = ["a","b","c","d","e","f"];

const primeiras3 = letras.slice(0,3);
const meio = letras.slice(2,4);
const ultimas2 = letras.slice(-2);

console.log(letras);
console.log(primeiras3);
console.log(meio);
console.log(ultimas2);