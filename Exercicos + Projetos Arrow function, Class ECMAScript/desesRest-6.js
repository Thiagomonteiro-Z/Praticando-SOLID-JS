/* Enunciado: Exercício 6 — Desestruturação (OBJETOS + ARRAYS) — “Boletim da Turma”
Objetivo:
Consolidar desestruturação de objetos e arrays juntos, com:
- renomeação de campos,
- valores padrão,
- acesso aninhado,
- captura do RESTO apenas em ARRAYS (...rest),
- sem optional chaining.
Dados (crie este array base):
const turma = [
  { nome: "Ana",   curso: "JS",   notas: [8.5, 7.2, 9.1] },
  { nome: "Bruno", curso: "JS",   notas: [5.9, 6.1] },         // faltou 1 nota
  { nome: "Carla", curso: "Node", notas: [9.2, 8.8, 9.0, 7.5] },// nota extra
  { nome: "Diego", curso: "Node", notas: [6.0] },              // só 1 nota
  { nome: "Eva",   curso: "React",notas: [7.4, 7.6, 8.0] }
];
Instruções (tudo com const e ARROW; logs só fora das funções):
1) Aquecimento (extrações simples)
   - Do PRIMEIRO aluno (turma[0]), pegue:
     • nome como alunoNome,
     • curso (mesmo nome),
     • das “notas”: n1, n2 e n3 (com padrão 0 para cada, caso falte).
   - Exiba: alunoNome, curso, n1, n2, n3
2) Função mediaAluno(aluno)
   Responsabilidade: calcular a média das 3 primeiras notas (faltantes viram 0).
   - Dentro do corpo (NÃO no parâmetro), desestruture:
       • nome,
       • notas (array),
     e depois das notas: [n1 = 0, n2 = 0, n3 = 0, ...resto]
   - Calcule media = (n1 + n2 + n3) / 3
   - Retorne um OBJETO: { nome, media }
3) Função boletim(lista)
   Responsabilidade: transformar a lista de alunos em um NOVO array de strings legíveis.
   - Para cada aluno da lista:
       • obtenha { nome, media } chamando mediaAluno(aluno)
       • também “extraia” o curso via desestruturação do próprio aluno dentro do corpo
   - Monte a string: "Aluno: <nome> — Curso: <curso> — Média: <X.Y>"
     (formate com 1 casa: media.toFixed(1))
   - Retorne o NOVO array de strings.
4) Função rankingTopN(lista, n)
   Responsabilidade: retornar as N melhores médias SEM mutar a lista original.
   - Gere um NOVO array de objetos chamando mediaAluno para cada aluno.
   - Ordene uma CÓPIA por media DESC (use slice(0).sort(...)).
   - Pegue com slice(0, n).
   - Retorne um NOVO array de strings no formato: "<posição>. <nome> — <média X.Y>"
5) Logs finais (fora das funções):
   const base = turma;
   // passo 1 (aquecimento)
   // (faça as extrações do item 1 e console.log)
   console.log("Boletim:", boletim(base));
   console.log("Top 3:", rankingTopN(base, 3));
Regras (ECMA 2025 + SOLID):
- Use const para arrays, objetos e funções.
- Desestruture DENTRO do corpo das funções (não no parâmetro).
- Permite map, filter, reduce, sort; NÃO use optional chaining nem rest em OBJETOS.
- Uma função = uma responsabilidade. Nada de console.log dentro das funções auxiliares.
*/
const turma = [
  { nome: "Ana",   curso: "JS",   notas: [8.5, 7.2, 9.1] },
  { nome: "Bruno", curso: "JS",   notas: [5.9, 6.1] },         
  { nome: "Carla", curso: "Node", notas: [9.2, 8.8, 9.0, 7.5] },
  { nome: "Diego", curso: "Node", notas: [6.0] },              
  { nome: "Eva",   curso: "React",notas: [7.4, 7.6, 8.0] }
];

const {nome: alunoNome, curso, notas:[n1, n2, n3]} = turma[0];

const mediaAluno = (aluno) => {
    const {nome, notas: [n1 = 0, n2 = 0, n3 = 0, ...resto]} = aluno;

    const media = (n1 + n2 + n3) / 3;

    return {nome, media};
}

const boletim = (lista) => {
    return lista.map(aluno => {
        const {nome, media} = mediaAluno(aluno);
        const {curso} = aluno;
        return `Aluno: ${nome} — Curso: ${curso} — Média: ${media.toFixed(1)}`;
    });
}

const rankingTopN = (lista, n) => {
    const medias = lista.map(aluno => mediaAluno(aluno));

    const ordenado = medias.slice(0).sort((a,b) => b.media - a.media);

    const topN = ordenado.slice(0,n);

    return topN.map((aluno, i) => `${i + 1}. ${aluno.nome} - ${aluno.media.toFixed(1)}`);

}
const base = turma;
console.log(alunoNome, curso, n1, n2, n3);
console.log("Boletim:", boletim(base));
console.log("Top 3:", rankingTopN(base, 3));