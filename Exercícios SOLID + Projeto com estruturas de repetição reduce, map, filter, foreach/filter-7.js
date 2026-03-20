/*Enunciado — Exercício 7 (filter + resumo + SOLID)
Você tem a lista de alunos com suas notas:
let alunos = [
  { nome: "Ana", nota: 9 },
  { nome: "Bruno", nota: 6 },
  { nome: "Carlos", nota: 4 },
  { nome: "Daniela", nota: 8 }
];
O que deve fazer:
Criar uma função ehAprovado(aluno) que retorna true se a nota for maior ou igual a 7, e false caso contrário.
Usar filter para gerar um novo array apenas com os alunos aprovados.
Mostrar o resultado no console.
🎯 Saída esperada no console:
[
  { nome: "Ana", nota: 9 },
  { nome: "Daniela", nota: 8 }
]
*/
let alunos = [
  { nome: "Ana", nota: 9 },
  { nome: "Bruno", nota: 6 },
  { nome: "Carlos", nota: 4 },
  { nome: "Daniela", nota: 8 }
];

function ehAprovado(aluno) {
    return aluno.nota >= 7;
}

let resultado = alunos.filter(ehAprovado);
console.log(resultado);