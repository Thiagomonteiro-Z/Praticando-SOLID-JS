/*Enunciado — Exercício 6 (map + objetos + SOLID)
Você tem o array de usuários:
let usuarios = [
  { nome: "Ana", idade: 25 },
  { nome: "Bruno", idade: 30 },
  { nome: "Carlos", idade: 20 }
];
O que deve fazer:
Criar uma função criarMensagem(usuario) que retorna uma string no formato:
"Usuário Ana tem 25 anos"
Usar map para aplicar essa função em todos os usuários.
Guardar o novo array em uma variável e mostrar no console.
🎯 Saída esperada no console:
[
  "Usuário Ana tem 25 anos",
  "Usuário Bruno tem 30 anos",
  "Usuário Carlos tem 20 anos"
]
*/
let usuarios = [
  { nome: "Ana", idade: 25 },
  { nome: "Bruno", idade: 30 },
  { nome: "Carlos", idade: 20 }
];

function criarMensagem(usuario) {
    return `Usuário ${usuario.nome} tem ${usuario.idade} anos`
}

let resultado = usuarios.map(criarMensagem);
console.log(resultado);
