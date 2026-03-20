/*Enunciado — Exercício 6 (filter + objetos + SOLID)
Você tem o array:
let usuarios = [
  { nome: "Ana", idade: 17 },
  { nome: "Bruno", idade: 22 },
  { nome: "Carlos", idade: 15 },
  { nome: "Daniela", idade: 30 }
];
O que deve fazer:
Criar uma função ehMaiorDeIdade(usuario) que retorna true se a idade for maior ou igual a 18, e false caso contrário.
Usar filter para gerar um novo array apenas com os usuários maiores de idade.
Mostrar o resultado no console.
🎯 Saída esperada no console:
[
  { nome: "Bruno", idade: 22 },
  { nome: "Daniela", idade: 30 }
]
*/
let usuarios = [
  { nome: "Ana", idade: 17 },
  { nome: "Bruno", idade: 22 },
  { nome: "Carlos", idade: 15 },
  { nome: "Daniela", idade: 30 }
];

function ehMaiorDeIdade(usuario) {
    return usuario.idade >= 18;
}

let resultado = usuarios.filter(ehMaiorDeIdade);
console.log(resultado);
