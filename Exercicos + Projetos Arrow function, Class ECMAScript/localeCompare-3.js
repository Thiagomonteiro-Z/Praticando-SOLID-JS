/* Enunciado: Exercício 3 — localeCompare com desempate
Objetivo:
Ordenar por NOME (PT-BR, ignorando acentos/maiúsculas) e, em caso de empate de nome, 
desempatar por "turma" (A→Z) também com localeCompare.
Instruções:
1) Crie um array "alunos":
   [
     { nome: "Álvaro", turma: "B" },
     { nome: "alvaro", turma: "A" },   // mesmo nome (ignorar acento/case), turmas diferentes
     { nome: "Bruna",  turma: "C" },
     { nome: "ábaco",  turma: "A" },
     { nome: "Ana",    turma: "B" },
     { nome: "ana",    turma: "A" }    // mesmo nome, turmas diferentes
   ]
2) Crie um comparador "cmpNomeDepoisTurma(a, b)":
   - Compare `a.nome` vs `b.nome` com localeCompare("pt-BR", {sensitivity: "base"}).
   - Se empatar (resultado 0), compare `a.turma` vs `b.turma` também com localeCompare.
3) Ordene com sort(cmpNomeDepoisTurma) e exiba apenas os nomes+turmas no console, por exemplo:
   "Ana - A", "Ana - B", "Álvaro - A", "Álvaro - B", ...
Regras:
- Use const para arrays e funções.
- Comparador só compara; exibição fica fora (map/forEach).
- Se quiser preservar o original, copie com .map(x => x) antes de sort.
*/
const alunos = [
    { nome: "Álvaro", turma: "B" },
    { nome: "alvaro", turma: "A" },   // mesmo nome (ignorar acento/case), turmas diferentes
    { nome: "Bruna",  turma: "C" },
    { nome: "ábaco",  turma: "A" },
    { nome: "Ana",    turma: "B" },
    { nome: "ana",    turma: "A" }    // mesmo nome, turmas diferentes
];

const cmpNomeDepoisTurma = (a,b) => {
    const compararNome = a.nome.localeCompare(b.nome, "pt-BR", {sensitivity: "base"});

    if (compararNome !== 0 ) return compararNome;

    return a.turma.localeCompare(b.turma, "pt-BR", {sensitivity: "base"});
    
}
alunos.sort(cmpNomeDepoisTurma);

alunos.forEach(a => console.log(`${a.nome} - ${a.turma}`));