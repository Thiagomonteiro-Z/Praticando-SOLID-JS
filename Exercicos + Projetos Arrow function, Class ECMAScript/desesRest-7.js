/* Enunciado: Exercício 7 — Desestruturação (OBJETOS + ARRAYS) — “Biblioteca: Resumos e Ranking”
Objetivo:
Consolidar desestruturação em cenários reais, usando:
renomeação de campos,
valores padrão,
acesso aninhado,
captura do RESTO apenas em ARRAYS (...rest),
sem optional chaining e sem desestruturação no PARÂMETRO de função.
Dados (crie este array base):
const biblioteca = [
{id: 1, titulo: "JavaScript Profissional", autor: { nome: "Ana Souza", pais: "BR" },
editora: { nome: "TechBooks", cidade: "São Paulo", uf: "SP" },avaliacoes: [8.5, 9.0, 7.8, 9.2],
disponivel: true},
{ id: 2,titulo: "Node na Prática", autor: { nome: "Bruno Lima", pais: "BR" },
editora: { nome: "DevPress", cidade: "Recife", uf: "PE" }, avaliacoes: [7.0, 8.1],},
{ id: 3, titulo: "React Sem Mistérios", autor: { nome: "Carla Mendes", pais: "BR" },
editora: { nome: "TechBooks", cidade: "Curitiba", uf: "PR" }, avaliacoes: [9.4, 9.0, 8.8, 9.1, 9.3],
disponivel: false}
];
Instruções (tudo com const e ARROW; logs só fora das funções):
Aquecimento — extrações diretas
Do PRIMEIRO livro (biblioteca[0]), pegue:
• id e titulo (mesmos nomes),
• autor.nome como autorNome,
• editora.cidade como cidade e editora.uf como uf,
• disponivel com valor padrão true.
Exiba: id, titulo, autorNome, cidade, uf, disponivel
Função media3PrimeirasNotas(livro)
Responsabilidade: calcular a média das 3 primeiras notas (faltantes viram 0).
Dentro do corpo (NÃO no parâmetro), desestruture:
• avaliacoes (array) do livro
• das avaliacoes: [n1 = 0, n2 = 0, n3 = 0, ...resto]
Calcule media = (n1 + n2 + n3) / 3
Retorne um NÚMERO (media)
Função resumoLivro(livro)
Responsabilidade: montar uma linha legível de resumo.
Dentro do corpo, desestruture:
• id, titulo,
• autor.nome como autorNome,
• editora.nome como editoraNome e editora.uf como uf,
• disponivel com padrão true.
Chame media3PrimeirasNotas(livro) para obter a média.
Retorne a string:
#<id> — "<titulo>" — Autor: <autorNome> — Editora: <editoraNome>/<uf> — Média(3): <X.Y> — Disponível: <sim/não>
(formate a média com 1 casa: toFixed(1); “sim/não” a partir de disponivel)
Função relatorioBiblioteca(lista)
Responsabilidade: transformar a lista em um NOVO array de strings.
Para cada livro, chame resumoLivro(livro)
Retorne o NOVO array de strings.
Função rankingTopNPorMedia(lista, n)
Responsabilidade: retornar as N melhores médias (3 primeiras notas) SEM mutar a lista original.
Monte um NOVO array de objetos no formato: { id, titulo, media }
• Dica: para cada livro:
– desestruture id e titulo do próprio livro (dentro do corpo)
– calcule media com media3PrimeirasNotas(livro)
Ordene uma CÓPIA por media DESC (use slice(0).sort((a,b)=>b.media-a.media))
Pegue com slice(0, n)
Retorne um NOVO array de strings no formato: <posição>. "<titulo>" — <média X.Y>
Função filtrarPorEditoraUF(lista, ufAlvo)
Responsabilidade: retornar SOMENTE os livros cuja UF da editora === ufAlvo (case-insensitive).
Para cada livro, desestruture editora.uf dentro do corpo e compare com ufAlvo.toUpperCase()
Retorne um NOVO array de livros filtrados.
Logs (fora das funções):
const base = biblioteca;
// (1) Aquecimento:
// faça as extrações pedidas e console.log os 6 valores
// (2–6)
console.log("Relatório:", relatorioBiblioteca(base));
console.log("Top 2 por média(3):", rankingTopNPorMedia(base, 2));
console.log("Apenas UF 'SP':", filtrarPorEditoraUF(base, "sp").map(resumoLivro));
Regras (ECMA 2025 + SOLID):
Use const para arrays, objetos e funções.
Desestruture DENTRO do corpo das funções (não no parâmetro).
Pode usar map, filter, reduce, sort, slice. NÃO use optional chaining.
Captura de RESTO apenas em ARRAYS (…rest). Não use rest em objetos.
Uma função = uma responsabilidade. Nada de console.log dentro das funções auxiliares.
*/
const biblioteca = [
{id: 1, titulo: "JavaScript Profissional", autor: { nome: "Ana Souza", pais: "BR" },
editora: { nome: "TechBooks", cidade: "São Paulo", uf: "SP" },avaliacoes: [8.5, 9.0, 7.8, 9.2],
disponivel: true},
{ id: 2,titulo: "Node na Prática", autor: { nome: "Bruno Lima", pais: "BR" },
editora: { nome: "DevPress", cidade: "Recife", uf: "PE" }, avaliacoes: [7.0, 8.1],},
{ id: 3, titulo: "React Sem Mistérios", autor: { nome: "Carla Mendes", pais: "BR" },
editora: { nome: "TechBooks", cidade: "Curitiba", uf: "PR" }, avaliacoes: [9.4, 9.0, 8.8, 9.1, 9.3],
disponivel: false}
];

const {id, titulo, autor: {nome: autorNome}, editora: {cidade, uf}} = biblioteca[0];
console.log(id,titulo, autorNome, cidade, uf);

const media3PrimeirasNotas = (livro) => {
    const {avaliacoes: [n1 = 0, n2 = 0, n3 = 0, ...resto]} = livro;

    const media = (n1 + n2 + n3) / 3;

    return Number(media);
}

const resumoLivro = (livro) => {
    const {id, titulo, autor: {nome:autorNome}, editora: {nome: editoraNome, uf}, disponivel = true} = livro;

    const taDispo = disponivel ? "sim" : "não";
    const media = media3PrimeirasNotas(livro).toFixed(1);

    return `#${id} - ${titulo} - Autor: ${autorNome} - Editora: ${editoraNome}/${uf}
            - Média: ${media} - Disponível: ${taDispo}`;

}

const relatorioBiblioteca = (lista) => lista.map((livro) => resumoLivro(livro));

const rankingTopNPorMedia = (lista,n) => {
    const novo = lista.map((livro) => {
        const {id, titulo} = livro;

        const medias = media3PrimeirasNotas(livro);

        return {id,titulo, medias};
    });

        const copia = novo.slice(0).sort((a,b) => b.media - a.media);

        const topN = copia.slice(0,n);

        return topN.map((item,i) => `${i + 1}. ${item.titulo} - ${item.medias.toFixed(1)}`);
}

const filtrarPorEditoraUF = (lista, ufAlvo) => {
  const alvo = String(ufAlvo).toUpperCase();
  return lista.filter((livro) => {
    const { editora: { uf } } = livro;
    return String(uf).toUpperCase() === alvo;
  });
};


const base = biblioteca;
console.log("Relatório:", relatorioBiblioteca(base));
console.log("Top 2 por média(3):", rankingTopNPorMedia(base, 2));
console.log("Apenas UF 'SP':", filtrarPorEditoraUF(base, "sp").map(resumoLivro));


