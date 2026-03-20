/*Enunciado Exercício 4 — filter + números + SOLID
Você tem o array:
let numeros = [5, 12, 18, 23, 30, 7];
O que deve fazer:
Criar uma função maiorQueDez(numero) que retorna true se o número for maior que 10, e false caso contrário.
Usar filter para gerar um novo array apenas com os números maiores que 10.
Mostrar o resultado no console.
🎯 Saída esperada:
[12, 18, 23, 30]
*/
let numeros = [5, 12, 18, 23, 30, 7];

function maiorQueDez(numero) {
    return numero > 10 ;
}
 let resultado = numeros.filter(maiorQueDez);
 console.log(resultado);