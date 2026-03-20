/*Enunciado — Exercício 2 (map + strings + SOLID)
Você tem o array:
let nomes = ["ana", "bruno", "carlos"];
O que deve fazer:
Criar uma função maiusculo(nome) que recebe um nome e retorna ele em letras maiúsculas.
Usar map para aplicar essa função em todos os nomes.
Guardar o novo array em uma variável e mostrar no console.
🎯 Saída esperada:
["ANA", "BRUNO", "CARLOS"]
*/
let nomes = ["ana", "bruno", "carlos"];

function maiusculo(nome) {
    return nome.toUpperCase();
}

let todosNomes = nomes.map(maiusculo);
console.log(todosNomes);