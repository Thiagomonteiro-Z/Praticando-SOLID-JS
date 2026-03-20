/*Enunciado — Exercício 7 (map + resumo + SOLID)
Você tem o array de alunos com notas:
let alunos = [
  { nome: "Ana", nota: 9 },
  { nome: "Bruno", nota: 6 },
  { nome: "Carlos", nota: 4 }
];
O que deve fazer:
Criar uma função avaliarAluno(aluno) que retorna um novo objeto com:
nome → o nome do aluno
nota → a nota original
situacao →
"Aprovado" se nota >= 7
"Recuperação" se nota >= 5 e < 7
"Reprovado" se nota < 5
Usar map para aplicar a função em todos os alunos.
Mostrar o novo array no console.
🎯 Saída esperada:
[
  { nome: "Ana", nota: 9, situacao: "Aprovado" },
  { nome: "Bruno", nota: 6, situacao: "Recuperação" },
  { nome: "Carlos", nota: 4, situacao: "Reprovado" }
]
*/
let alunos = [
  { nome: "Ana", nota: 9 },
  { nome: "Bruno", nota: 6 },
  { nome: "Carlos", nota: 4 }
];

function avaliarAluno(aluno) {
    if (aluno.nota >= 7) {
        return {nome: aluno.nome, nota: aluno.nota, situaçao: "Aprovado"};
    } else if (aluno.nota >= 5 && aluno.nota < 7){
        return {nome: aluno.nome, nota: aluno.nota, situaçao: "Recuperação"};
    } else  {
        return {nome: aluno.nome, nota: aluno.nota, situaçao:"Reprovado" };
    }
}

let resultado = alunos.map(avaliarAluno);
console.log(resultado);