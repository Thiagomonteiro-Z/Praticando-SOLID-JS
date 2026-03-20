/*Enunciado do Mini-Projeto: Sistema de Alunos
Você vai criar um sisteminha de alunos usando forEach, map e filter juntos, sempre respeitando o SOLID.
✅ O que você deve fazer:
Crie um array de alunos com nome e notas (duas notas para cada aluno).
Crie as funções:
calcularMedia(notas) → recebe um array de notas e retorna a média.
criarResumo(aluno) → retorna um objeto com:
{ nome: "Ana", media: 8.5, situacao: "Aprovado" }
Regras da situação:
Média >= 7 → "Aprovado"
Média >= 5 e < 7 → "Recuperação"
Média < 5 → "Reprovado"
mostrarResumo(alunoResumo) → mostra no console:
Aluno: Ana | Média: 8.5 | Situação: Aprovado
Use:
map para transformar cada aluno em um resumo.
forEach para mostrar todos os resumos no console.
filter para criar um novo array só com os aprovados.
🎯 Saída esperada no console:
Aluno: Ana | Média: 8.5 | Situação: Aprovado
Aluno: Bruno | Média: 6.5 | Situação: Recuperação
Aluno: Carlos | Média: 4.5 | Situação: Reprovado
Aluno: Daniela | Média: 9.5 | Situação: Aprovado
--- Apenas Aprovados ---
[
  { nome: "Ana", media: 8.5, situacao: "Aprovado" },
  { nome: "Daniela", media: 9.5, situacao: "Aprovado" }
]
*/
let alunos = [
  { nome: "Ana", notas: [9, 8] },
  { nome: "Bruno", notas: [6, 7] },
  { nome: "Carlos", notas: [4, 5] },
  { nome: "Daniela", notas: [10, 9] }
];

function calcularMedia(notas) {
    let soma = 0;
    notas.forEach(nota => soma += nota);

    return soma / notas.length;
}

function criarResumo(aluno) {
    let media = calcularMedia(aluno.notas);

    if (media >= 7) {
        return { nome: aluno.nome, media: media, situacao: "Aprovado" };
    } else if (media >= 5) {
        return { nome: aluno.nome, media: media, situacao: "Recuperação" };
    } else {
        return { nome: aluno.nome, media: media, situacao: "Reprovado" };
    }
}

function mostrarResumo(alunoResumo) {
    console.log(`Aluno: ${alunoResumo.nome} | Média: ${alunoResumo.media} | Situação: ${alunoResumo.situacao}`);
}


let resultado = alunos.map(criarResumo);
resultado.forEach(mostrarResumo);

let resultadoFiltrado = resultado.filter(resumo => resumo.situacao === "Aprovado");
//filtrou um objeto completo com várias propriedades 
// por isso a condição ficou resumo.situacao === "Aprovado".

console.log("--- Apenas Aprovados ---");
console.log(resultadoFiltrado);
