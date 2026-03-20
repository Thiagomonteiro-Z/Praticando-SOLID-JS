/*Enunciado: Exercício 1 — Objetos + Short Syntax (básico)
Objetivo:
Praticar criação de objetos usando propriedade abreviada e método abreviado.
Instruções:
Crie três variáveis:
nome (string), preco (number), emEstoque (boolean).
Monte um objeto produto usando short syntax:
const produto = { nome, preco, emEstoque };
Adicione um método abreviado descrever() dentro de produto que retorne:
"Produto: <nome> — Preço: R$ <preco, com 2 casas> — Em estoque: <sim/não>"
Dica: formate o preço com preco.toFixed(2).replace(".", ",")
e transforme o boolean com emEstoque ? "sim" : "não".
Use console.log(produto) e console.log(produto.descrever()) para testar.
Regras (ECMA 2025 + SOLID):
Use const para variáveis e objeto.
Funções/métodos com responsabilidade única.
Comentários curtos explicando o raciocínio.
*/
const nome = "Thiago";
const preco = 2;
const emEstoque = true;

const produto = {
    nome,
    preco,
    emEstoque,
    descrever: () => {
        const precoBR = produto.preco.toFixed(2).replace(".", ",");
        const estoque = produto.emEstoque ? "sim" : "não";

        return `Produto: ${produto.nome} - Preço: R$ ${precoBR} - Em estoque: ${estoque}`
    }
}

console.log(produto);
console.log(produto.descrever());