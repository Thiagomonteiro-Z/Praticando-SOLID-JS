/*Enunciado:
Você tem o array:
let numeros = [10, 15, 20, 25, 30];
O que deve fazer:
Criar uma função ehPar(numero) que retorna true se o número for par e false caso contrário.
Usar filter para aplicar essa função e gerar um novo array apenas com os números pares.
Mostrar o resultado no console.
🎯 Saída esperada:
[10, 20, 30]
*/
let numeros = [10, 15, 20, 25, 30];

function ehPar(numero) {
    if (numero % 2 === 0) {
        return true;
    } else{
        return false;
    }
}

let resultado = numeros.filter(ehPar);
console.log(resultado);