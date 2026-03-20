/*Enunciado — Exercício 3 (forEach + números + SOLID)
Você tem a lista de números:
let numeros = [3, 7, 10, 12, 15, 18];
O que deve fazer:
Criar uma função ehPar(numero) que retorna true se o número for par e false se for ímpar.
Criar uma função mostrarNumero(numero) que mostra no console:
"Número: 10 | Par" se o número for par.
"Número: 7 | Ímpar" se o número for ímpar.
Usar forEach para percorrer o array e aplicar a lógica.
🎯 Saída esperada:
Número: 3 | Ímpar
Número: 7 | Ímpar
Número: 10 | Par
Número: 12 | Par
Número: 15 | Ímpar
Número: 18 | Par
*/
let numeros = [3, 7, 10, 12, 15, 18];

function par(numero) {
    return numero % 2 === 0;
}

function mostrarNumero(numero) {
    if (par(numero)) {
        console.log("Número: " + numero + " | Par");
    } else {
        console.log("Número: " + numero + " | Ímpar");
    }
}

numeros.forEach(mostrarNumero);
