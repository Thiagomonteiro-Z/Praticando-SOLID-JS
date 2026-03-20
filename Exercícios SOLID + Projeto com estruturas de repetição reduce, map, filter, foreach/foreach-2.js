/*Enunciado — Exercício 2 (forEach + strings + SOLID)
Você tem uma lista de nomes:
let nomes = ["Ana", "Bruno", "Carlos", "Daniela"];
O que deve fazer:
Criar uma função maiusculo(nome) que recebe um nome e retorna ele em letras maiúsculas.
Criar uma função mostrarNome(nome) que mostra no console:
Nome original: Bruno | Em maiúsculo: BRUNO
Usar forEach para percorrer a lista de nomes e aplicar essas funções.
🎯 Saída esperada no console:
Nome original: Ana | Em maiúsculo: ANA
Nome original: Bruno | Em maiúsculo: BRUNO
Nome original: Carlos | Em maiúsculo: CARLOS
Nome original: Daniela | Em maiúsculo: DANIELA
*/
let nomes = ["Ana", "Bruno", "Carlos", "Daniela"];

function maiusculo(texto) {
        return texto.toUpperCase();
}

function mostrarNome(texto) {
    console.log("Nome original: " + texto + "| Em maiúsculo: "  + maiusculo(texto));
}

nomes.forEach(mostrarNome);