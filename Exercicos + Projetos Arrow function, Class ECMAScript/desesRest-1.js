/* Enunciado: Exercício 1 — Desestruturação de ARRAYS (básico)
Objetivo:
Aprender a extrair valores de arrays de forma direta, com pulo (skip), valor padrão e resto (...rest).
Instruções:
Crie um array notas com [8.5, 7.2, 9.1, 6.0].
Use desestruturação para pegar:
primeira (primeiro item)
segunda (segundo item)
pule o terceiro item
quarta (quarto item)
Exiba no console: primeira, segunda, quarta
Agora, crie um array coords com [10, 20].
Desestruture em x, y e z, onde z tem valor padrão 0.
Exiba x, y, z
Crie um array letras com ["a", "b", "c", "d", "e"].
Pegue o primeiro em head e o restante em tail (usando ...rest).
Exiba head e tail
Regras:
Use const para arrays e para as variáveis desestruturadas.
Nada de funções ainda; apenas prática direta.
Console.log fora das declarações, como sempre.
*/
const notas = [8.5, 7.2, 9.1, 6.0];

const [primeira, segunda, , quarta] = notas;
console.log(primeira, segunda, quarta);

const coords = [10,20];

const [x, y, z = 0] = coords;
console.log(x,y,z);

const letras = ["a", "b", "c", "d", "e"];

const [head, ...tail] = letras;
console.log(head, tail);