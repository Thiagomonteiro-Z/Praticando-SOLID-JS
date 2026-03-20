/*Enunciado: Exercício 2 — multiplicação com números
Você tem o array:
let numeros = [1, 2, 3, 4, 5];
O que deve fazer:
Criar uma função multiplicar(acumulador, numero) que retorna o acumulador multiplicado pelo número.
Usar reduce para multiplicar todos os números do array.
Mostrar o resultado no console.
🎯 Saída esperada:
120
*/
let numeros = [1, 2, 3, 4, 5];

function multiplicar(acumulador, numero) {
    return acumulador * numero;
}

let resultado = numeros.reduce(multiplicar,1);
console.log(resultado);