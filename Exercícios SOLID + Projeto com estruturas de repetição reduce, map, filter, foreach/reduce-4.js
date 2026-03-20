/* Enunciado: Exercício 4 — reduce + forEach (mesclando conceitos + SOLID)
Você tem o array de alunos com notas:
let alunos = [
  { nome: "Ana", notas: [9, 8] },
  { nome: "Bruno", notas: [6, 7] },
  { nome: "Carlos", notas: [4, 5] }
];
👉 O que deve fazer:
Criar uma função calcularMedia(notas) que usa reduce para calcular a média das notas.
Criar uma função criarResumo(aluno) que retorna um objeto no formato:
{ nome: "Ana", media: 8.5 }
Usar map para transformar todos os alunos em resumos.
Usar forEach para mostrar no console cada resumo no formato:
Aluno: Ana | Média: 8.5
🎯 Saída esperada no console:
Aluno: Ana | Média: 8.5
Aluno: Bruno | Média: 6.5
Aluno: Carlos | Média: 4.5
*/
let alunos = [
  { nome: "Ana", notas: [9, 8] },
  { nome: "Bruno", notas: [6, 7] },
  { nome: "Carlos", notas: [4, 5] }
];

function calcularMedia(notas) {
    let soma = notas.reduce ((acumulador,nota) => acumulador + nota, 0);

    return soma / notas.length;
}

function criarResumo(aluno) {
    let media = calcularMedia(aluno.notas);

    return { nome: aluno.nome, media: media };
}

let resultado = alunos.map(criarResumo);
 resultado.forEach(aluno => {
    console.log(`Aluno: ${aluno.nome} | Média: ${aluno.media}`);
});
