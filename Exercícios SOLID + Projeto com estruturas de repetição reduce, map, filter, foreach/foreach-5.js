/*Enunciado - Exercício 5 — forEach + arrays de arrays + SOLID
Você tem uma lista de turmas, e cada turma tem uma lista de alunos:
let turmas = [
  ["Ana", "Bruno", "Carlos"],
  ["Daniela", "Eduardo"],
  ["Fernanda", "Gabriel", "Helena"]
];
O que deve fazer:
Criar uma função mostrarAluno(nome, turma) que mostre no console:
Turma 1 - Aluno: Ana
Turma 1 - Aluno: Bruno
...
Usar forEach para percorrer cada turma e também outro forEach interno para percorrer os alunos daquela turma.
🎯 Saída esperada no console
Turma 1 - Aluno: Ana
Turma 1 - Aluno: Bruno
Turma 1 - Aluno: Carlos
Turma 2 - Aluno: Daniela
Turma 2 - Aluno: Eduardo
Turma 3 - Aluno: Fernanda
Turma 3 - Aluno: Gabriel
Turma 3 - Aluno: Helena
*/
let turmas = [
  ["Ana", "Bruno", "Carlos"],
  ["Daniela", "Eduardo"],
  ["Fernanda", "Gabriel", "Helena"]
];

function mostrarAluno(nome, turma) {
    console.log("Turma " + (turma + 1) + " - Aluno: " + nome);
}

turmas.forEach((turma,indiceTurma) => {
    turma.forEach((aluno) => {
        mostrarAluno(aluno, indiceTurma)
    });
});