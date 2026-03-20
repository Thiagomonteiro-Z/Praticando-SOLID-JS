/* Enunciado: Exercício 6 — Objetos + Short Syntax (sem desestruturação)
Objetivo:
Praticar criação e manipulação de objetos usando short syntax nas propriedades e métodos em arrow (sem this). Você pode usar map, filter, reduce, sort se quiser, mas não use desestruturação nem operador ....
Dados (crie este array):
const turma = [
  { nome: "Ana",    nota: 8.5, curso: "JS",   bolsa: true  },
  { nome: "Bruno",  nota: 5.9, curso: "JS",   bolsa: false },
  { nome: "Carla",  nota: 9.2, curso: "Node", bolsa: true  },
  { nome: "Diego",  nota: 6.0, curso: "Node", bolsa: false },
  { nome: "Eva",    nota: 7.4, curso: "React",bolsa: true  },
  { nome: "Fábio",  nota: 4.8, curso: "React",bolsa: false }
];
Instruções (todas as funções/métodos em Arrow; sem this):
factoryAluno(nome, nota, curso, bolsa)
Retorne um objeto usando short syntax: { nome, nota, curso, bolsa }.
Adicione métodos (arrow) dentro do objeto sem usar this (acesse via a variável do objeto):
formatar: retorna "Aluno: <nome> — Nota: <nota com 1 casa> — Curso: <curso> — Bolsa: <sim/não>".
(Use aluno.nota.toFixed(1) e aluno.bolsa ? "sim" : "não".)
criarTurmaInicial(listaBase)
Retorne um novo array onde cada item de listaBase vira um aluno criado por factoryAluno.
(Ou seja, mapeie de objetos “crus” para objetos da sua factory.)
nomes(lista)
Retorne um novo array apenas com os nomes (ex.: lista.map(a => a.nome)).
mediaNotas(lista)
Retorne a média das notas (use reduce se quiser).
Se lista.length === 0, retorne 0.
aprovados(lista, notaMin = 6)
Retorne um novo array com alunos cuja nota >= notaMin.
ordenarPorNomePtBrCopia(lista)
Não mutar o original: copie com lista.slice(0) e use
sort((a,b) => a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" })).
Retorne a cópia ordenada.
relatorioSimples(lista)
Retorne um novo array de strings chamando aluno.formatar() em cada item.
Logs (fora das funções):
const base = turma;
const alunos = criarTurmaInicial(base);
console.log("Nomes:", nomes(alunos));
console.log("Média:", mediaNotas(alunos).toFixed(2));
console.log("Aprovados:", relatorioSimples(aprovados(alunos)));
console.log("Ordenados (cópia):", relatorioSimples(ordenarPorNomePtBrCopia(alunos)));
Regras (ECMA 2025 + SOLID):
Use const para arrays, objetos e funções.
Sem desestruturação e sem operador ....
Métodos arrow e sem this (use a variável do objeto criado pela factory).
Uma função = uma responsabilidade.
Sem console.log dentro das funções auxiliares; apenas nos testes.
*/
const turma = [
  { nome: "Ana",    nota: 8.5, curso: "JS",   bolsa: true  },
  { nome: "Bruno",  nota: 5.9, curso: "JS",   bolsa: false },
  { nome: "Carla",  nota: 9.2, curso: "Node", bolsa: true  },
  { nome: "Diego",  nota: 6.0, curso: "Node", bolsa: false },
  { nome: "Eva",    nota: 7.4, curso: "React",bolsa: true  },
  { nome: "Fábio",  nota: 4.8, curso: "React",bolsa: false }
];

const factoryAluno = (nome, nota, curso, bolsa) => {
    const aluno = {
        nome,
        nota,
        curso,
        bolsa,
    }

    aluno.formatar = () => {
        const notaBr = Number(aluno.nota).toFixed(1);
        const bolsista = aluno.bolsa ? "sim" : "não";

        return `Aluno ${aluno.nome} - Nota: ${notaBr} - Curso: ${aluno.curso} - Bolsa: ${bolsista}`;

    }

    return aluno;
};

const criarTurmaInicial = (listaBase) => listaBase.map(item => factoryAluno(item.nome, item.nota, item.curso, item.bolsa));

const names = (lista) => lista.map(item => item.nome);

const mediaNotas = (lista) => {
    if (lista.length === 0 ) return 0;
    let soma = lista.reduce((acc, valor) => acc + Number(valor.nota), 0);

    return soma / lista.length;
}

const aprovados = (lista, notasMin = 6) => lista.filter(item => Number(item.nota) >= notasMin);

const ordenarPorNomePtBrCopia = (lista) => 
    lista.slice(0).sort((a,b) =>
        a.nome.localeCompare(b.nome, "pt-BR", {sensitivity: "base"})
    );

const relatorioSimples = (lista) => lista.map(a => a.formatar());


const base   = turma;
const alunos = criarTurmaInicial(base);

console.log("Nomes:", names(alunos));
console.log("Média:", mediaNotas(alunos).toFixed(2));
console.log("Aprovados:", relatorioSimples(aprovados(alunos)));
console.log("Ordenados (cópia):", relatorioSimples(ordenarPorNomePtBrCopia(alunos)));