/*Enunciado — Exercício 7 (forEach + SOLID + resumo final)
Você tem uma lista de alunos com suas notas:
let alunos = [
  { nome: "Ana", nota: 9 },
  { nome: "Bruno", nota: 6 },
  { nome: "Carlos", nota: 4 },
  { nome: "Daniela", nota: 8 }
];
O que deve fazer:
Criar uma função verificarSituacao(nota) que retorna:
"Aprovado" se nota >= 7
"Recuperação" se nota >= 5 e < 7
"Reprovado" se nota < 5
Criar uma função mostrarAluno(aluno) que exibe no console:
"Aluno: Ana | Nota: 9 | Situação: Aprovado"
Usar forEach para percorrer a lista de alunos e aplicar essas funções.
🎯 Saída esperada no console:
Aluno: Ana | Nota: 9 | Situação: Aprovado
Aluno: Bruno | Nota: 6 | Situação: Recuperação
Aluno: Carlos | Nota: 4 | Situação: Reprovado
Aluno: Daniela | Nota: 8 | Situação: Aprovado
*/
let alunos = [
  { nome: "Ana", nota: 9 },
  { nome: "Bruno", nota: 6 },
  { nome: "Carlos", nota: 4 },
  { nome: "Daniela", nota: 8 }
];

function verificarSituacao(nota) {
    if (nota >= 7) {
        return "Aprovado";
    } else if (nota >= 5 && nota < 7){
        return "Recuperação";
    } else if (nota < 5 ) {
        return "Reprovado";
    }
}

function mostrarAluno(aluno) {
    console.log(`Aluno: ${aluno.nome} | Nota: ${aluno.nota} | Situação: ${verificarSituacao(aluno.nota)}`);
}

alunos.forEach(mostrarAluno)