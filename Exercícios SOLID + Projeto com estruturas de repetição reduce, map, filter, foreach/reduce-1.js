/* Enunciado:Exercício 1 — básico com números
Você tem o array:
let numeros = [1, 2, 3, 4, 5];
O que deve fazer:
Criar uma função somar(acumulador, numero) que recebe o acumulador e o número atual, e retorna a soma.
Usar reduce para somar todos os números do array.
Mostrar o resultado no console.
🎯 Saída esperada:
15
*/
let numeros = [1, 2, 3, 4, 5];

function somar(acumulador,numero) {
    return acumulador + numero;
}

let soma = numeros.reduce(somar)
console.log(soma);