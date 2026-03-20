/*Exercício 1 — map
Você tem o array:
let numeros = [2, 4, 6, 8];
O que deve fazer:
Criar uma função dobrar(numero) que retorna o dobro do número.
Usar map para aplicar essa função em todos os números.
Guardar o novo array em uma variável e mostrar no console.
👉 Saída esperada:
[4, 8, 12, 16]
*/
let numeros = [2, 4, 6, 8];

function dobrar(numero) {
    return numero * 2;
}

let dobro = numeros.map(dobrar);
console.log(dobro);