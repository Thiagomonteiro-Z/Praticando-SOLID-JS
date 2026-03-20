/* Enunciado: Exercício 2 — localeCompare com objetos (básico 2)
Objetivo:
Ordenar uma lista de objetos por nome em PT-BR, ignorando acentos e maiúsculas/minúsculas.
Instruções:
1) Crie um array "alunos":
   [
     { nome: "Álvaro" },
     { nome: "alberto" },
     { nome: "Bruna" },
     { nome: "ábaco" },
     { nome: "Ana" },
     { nome: "çarina" }
   ]
2) Ordene com sort() usando localeCompare em "pt-BR" e { sensitivity: "base" }:
   (a, b) => a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" })
3) Exiba o resultado no console (apenas os nomes).
Regras:
- Use const para arrays e funções.
- Comparador só compara; console.log fora.
- Lembre: sort() muta — se quiser preservar, copie com alunos.map(x => x) antes de sort.
*/
const alunos = [
    { nome: "Álvaro" },
    { nome: "alberto" },
    { nome: "Bruna" },
    { nome: "ábaco" },
    { nome: "Ana" },
    { nome: "çarina" }
];

const compararPtBr = (a,b) => a.nome.localeCompare(b.nome, "pt-BR", {sensitivity: "base"});
alunos.sort(compararPtBr);

console.log(alunos);