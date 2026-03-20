/* 
Enunciado — Exercício 5 (filter + strings + SOLID)
Você tem o array:
let nomes = ["Ana", "Bruno", "Carlos", "Daniela", "Edu", "Fernanda"];
O que deve fazer:
1. Criar uma função comecaComA(nome) que retorna true se o nome começar com a letra "A" (maiúscula ou minúscula),
 e false caso contrário.
2. Usar filter para gerar um novo array apenas com os nomes que começam com "A".
3. Mostrar o resultado no console.
🎯 Saída esperada:
["Ana"]
*/
let nomes = ["Ana", "Bruno", "Carlos", "Daniela", "Edu", "Fernanda"];

function comecaComA(nome) {
    return nome[0].toUpperCase() === "A";
}
let resultado = nomes.filter(comecaComA);
console.log(resultado);
