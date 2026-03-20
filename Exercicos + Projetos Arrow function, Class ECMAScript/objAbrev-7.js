/* Enunciado: Exercício 7 — Objetos + Short Syntax (sem desestruturação) — “Catálogo Acadêmico 3: Relatórios por Curso”
Objetivo:
Consolidar objetos com short syntax e métodos em ARROW (sem this), criando um “catálogo” de alunos que gera relatórios por curso e ranking. Você pode usar map, filter, reduce, sort e localeCompare, mas NÃO use desestruturação nem operador ....
Dados (crie este array base):
const turmaBase = [
{ nome: "Ana", nota: 8.5, curso: "JS", bolsa: true },
{ nome: "Bruno", nota: 5.9, curso: "JS", bolsa: false },
{ nome: "Carla", nota: 9.2, curso: "Node", bolsa: true },
{ nome: "Diego", nota: 6.0, curso: "Node", bolsa: false },
{ nome: "Eva", nota: 7.4, curso: "React", bolsa: true },
{ nome: "Fábio", nota: 4.8, curso: "React", bolsa: false },
{ nome: "Gabi", nota: 9.5, curso: "JS", bolsa: true }
];
Regras gerais (ECMA 2025 + SOLID):
Use const para arrays, objetos e funções. Métodos em ARROW e SEM this (acesse via a referência do objeto criado).
Uma função = uma responsabilidade. Nada de console.log dentro das funções auxiliares; logs apenas nos testes.
NÃO usar desestruturação nem operador ....
Parte A) Reaproveite sua factory de aluno
factoryAluno(nome, nota, curso, bolsa)
→ Retorna { nome, nota, curso, bolsa } com método arrow:
formatar(): "Aluno: <nome> — Nota: <X.Y> — Curso: <curso> — Bolsa: <sim/não>"
Parte B) Crie uma factory de “Catálogo Acadêmico”
2) criarCatalogoAcademico(nomeInstituicao)
→ Retorna um objeto: { nomeInstituicao, alunos: [] }
→ Adicione os MÉTODOS (todos ARROW e SEM this; use a variável do objeto criado, ex.: cat.alunos):
• adicionarAluno(aluno)
- Recebe um objeto vindo da factoryAluno e faz cat.alunos.push(aluno).
- Retorna cat.alunos.length.
• carregarTurma(listaBruta)
- Recebe uma lista “crua” (no formato de turmaBase).
- Converte cada item usando factoryAluno(...) e adiciona ao catálogo (pode usar adicionarAluno).
- Retorna cat.alunos.length ao final.
• listarTexto()
- Retorna um NOVO array de strings com aluno.formatar() para cada aluno.
• apenasDoCurso(curso)
- Retorna um NOVO array com alunos cujo aluno.curso === curso.
• bolsistas()
- Retorna um NOVO array com alunos cuja aluno.bolsa === true.
• mediaGeral()
- Retorna a média das notas de cat.alunos (0 se não houver alunos).
• mediasPorCurso()
- Retorna um NOVO array de objetos no formato:
[{ curso: "JS", media: 8.0 }, { curso: "Node", media: 7.6 }, ...]
- Dica: use reduce para acumular { [curso]: { soma, qtd } } e depois transforme em array.
• rankingTopN(n)
- Retorna um NOVO array com cópia ordenada por nota DECRESCENTE e pega os n primeiros (slice).
- Não mutar cat.alunos (copie com slice(0) antes do sort).
• ordenarPorNomePtBrCopia()
- Retorna uma CÓPIA de cat.alunos ordenada por nome A→Z em PT-BR:
lista.slice(0).sort((a,b) => a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" }))
• atualizarCursoPorNome(nomeBuscado, novoCurso)
- Procura o PRIMEIRO aluno com nome igual (case-insensitive).
- Se achar, altera aluno.curso = novoCurso e RETORNA true.
- Se não achar, RETORNA false.
• removerPrimeiroPorNome(nomeBuscado)
- Acha índice com findIndex (case-insensitive).
- Se -1 → retorne { removido: null, total: cat.alunos.length }.
- Se encontrou → remova com splice(idx, 1) e retorne { removido: <obj>, total: cat.alunos.length }.
*/
const turmaBase = [
{ nome: "Ana", nota: 8.5, curso: "JS", bolsa: true },
{ nome: "Bruno", nota: 5.9, curso: "JS", bolsa: false },
{ nome: "Carla", nota: 9.2, curso: "Node", bolsa: true },
{ nome: "Diego", nota: 6.0, curso: "Node", bolsa: false },
{ nome: "Eva", nota: 7.4, curso: "React", bolsa: true },
{ nome: "Fábio", nota: 4.8, curso: "React", bolsa: false },
{ nome: "Gabi", nota: 9.5, curso: "JS", bolsa: true }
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

const factoryCatalogoAcademico = (nomeInstituicao) => {
    const cat = {nomeInstituicao, alunos: []}

    cat.adicionarAluno = (aluno) => {
        cat.alunos.push(aluno);

        return cat.alunos.length;
    }

    cat.carregarTurma = (listaBruta) => {
        for (let i = 0; i < listaBruta.length; i++) {
        const item = listaBruta[i];
        cat.adicionarAluno( factoryAluno(item.nome, item.nota, item.curso, item.bolsa) );
    }

        return cat.alunos.length
    }

    cat.listarTexto = () => cat.alunos.map(item => item.bolsar === true);

    cat.listarTexto = () => cat.alunos.map(a => a.formatar());

    cat.apenasDoCurso = (curso) => cat.alunos.filter(a => a.curso === curso);

    cat.bolsistas = () => cat.alunos.filter(a => a.bolsa === true);

    cat.mediaGeral = () => {
        if (cat.alunos.length === 0) return 0;
        let soma = 0;
        for (let i = 0; i < cat.alunos.length; i++) soma += Number(cat.alunos[i].nota);
        return soma / cat.alunos.length;
    };

    cat.mediasPorCurso = () => {
        const grupos = {}; 
        for (let i = 0; i < cat.alunos.length; i++) {
        const a = cat.alunos[i];
        if (!grupos[a.curso]) grupos[a.curso] = { soma: 0, qtd: 0 };
        grupos[a.curso].soma += Number(a.nota);
        grupos[a.curso].qtd  += 1;
        }
        const resultado = [];
        const cursos = Object.keys(grupos);
        for (let i = 0; i < cursos.length; i++) {
        const c = cursos[i];
        resultado.push({ curso: c, media: grupos[c].soma / grupos[c].qtd });
        }
        return resultado;
    };

    cat.rankingTopN = (n) => {
        const copia = cat.alunos.slice(0);
        copia.sort((a, b) => b.nota - a.nota);
        return copia.slice(0, n);
    };

    cat.ordenarPorNomePtBrCopia = () =>
        cat.alunos
        .slice(0)
        .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" }));

    cat.atualizarCursoPorNome = (nomeBuscado, novoCurso) => {
        const alvo = String(nomeBuscado).toLowerCase();
        for (let i = 0; i < cat.alunos.length; i++) {
        const a = cat.alunos[i];
        if (a.nome.toLowerCase() === alvo) {
            a.curso = novoCurso;
            return true;
        }
        }
        return false;
    };

    cat.removerPrimeiroPorNome = (nomeBuscado) => {
        const alvo = String(nomeBuscado).toLowerCase();
        const idx = cat.alunos.findIndex(a => a.nome.toLowerCase() === alvo);
        if (idx === -1) return { removido: null, total: cat.alunos.length };
        const removidos = cat.alunos.splice(idx, 1);
        return { removido: removidos[0] || null, total: cat.alunos.length };
    };

    return cat;
    };

const base = turmaBase;
const cat = factoryCatalogoAcademico("Dev School");

cat.carregarTurma(base);

console.log("Instituição:", cat.nomeInstituicao);
console.log("Total de alunos:", cat.alunos.length);
console.log("Listagem (inicial):", cat.listarTexto());

console.log("Apenas JS:", cat.apenasDoCurso("JS").map(a => a.formatar()));
console.log("Bolsistas:", cat.bolsistas().map(a => a.formatar()));

console.log("Média geral:", cat.mediaGeral().toFixed(2));
console.log("Médias por curso:", cat.mediasPorCurso());

console.log("Ranking Top 3:", cat.rankingTopN(3).map(a => a.formatar()));
console.log("Ordenados por nome (cópia):", cat.ordenarPorNomePtBrCopia().map(a => a.formatar()));

console.log(
  "Atualizou curso da 'bruno' para 'React'?",
  cat.atualizarCursoPorNome("bruno", "React")
);
console.log("Após atualizar curso:", cat.listarTexto());

console.log("Removeu 'fábio'?", cat.removerPrimeiroPorNome("fábio"));
console.log("Após remover:", cat.listarTexto());
