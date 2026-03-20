/*Enunciado do Exercício 1 (forEach)
Crie um array com alguns números, por exemplo:
let numeros = [2, 5, 8, 10, 15];
Com JavaScript, faça o seguinte:
Use forEach para percorrer o array e mostrar cada número no console.
Para cada número, também mostre no console o dobro desse número.

let numeros = [2, 5, 8, 10, 15];

numeros.forEach(function(numero) {
    let dobro = numero * 2;
    console.log("Número: " + numero + " | Dobro: " + dobro);
});
*/

//Aplicando SOLID 
let numeros = [2, 5, 8, 10, 15];

function dobrar(numero) {
  return numero * 2;
}

function mostrarNumeroEDobro(numero) {
  console.log("Número: " + numero + " | Dobro: " + dobrar(numero));
}

numeros.forEach(mostrarNumeroEDobro);
