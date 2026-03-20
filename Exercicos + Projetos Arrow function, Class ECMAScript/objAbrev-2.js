/* Enunciado: Exercício 2 — Objetos + Short Syntax + Propriedade Computada + Arrow
Objetivo:
Praticar:
1) short syntax (propriedade abreviada),
2) propriedade COMPUTADA (chave dinâmica com colchetes),
3) métodos como ARROW functions (sem usar this).
Antes (explicação rápida do novo conceito):
- Propriedade computada = usar uma variável como NOME da chave:
  const chave = "categoria";
  const obj = { [chave]: "Periféricos" }; // vira { categoria: "Periféricos" }
Instruções:
1) Crie quatro variáveis:
   - nome (string), preco (number), emEstoque (boolean),
   - campoExtra (string) com o valor "categoria".
   - crie também categoria (string), ex: "Periféricos".
2) Monte um objeto produto usando short syntax:
   const produto = { nome, preco, emEstoque, [campoExtra]: categoria };
   (note os colchetes para a chave dinâmica!)
3) Adicione DOIS métodos como ARROW (lembre: não usar this; acesse via produto.XXX):
   - descrever: retorna "Produto: <nome> — Preço: R$ <preco, 2 casas> — Em estoque: <sim/não> — Categoria: <categoria>"
     Dica: formatar preço: produto.preco.toFixed(2).replace(".", ",")
   - atualizarPreco: recebe novoPreco (number), altera produto.preco = novoPreco e RETORNA o novo preço formatado.
4) Testes (logs fora do objeto):
   - console.log(produto)
   - console.log(produto.descrever())
   - chame produto.atualizarPreco(199.9) e depois console.log(produto.descrever()) para ver a mudança.
Regras (ECMA 2025 + SOLID):
- Use const para variáveis e objeto.
- Cada método faz 1 coisa (S de SOLID).
- Comentários curtos explicando o raciocínio.
- Não use “this” nas arrows; acesse via “produto”.
*/
const nome = "teste";
const preco = 200.50;
const emEstoque = true;
const campoExtra = "categoria";
const categoria = "Periféricos";

const produto = {
    nome,
    preco,
    emEstoque,
    [campoExtra]: categoria,
    descrever : () => {
        const precoBr = produto.preco.toFixed(2).replace(".",",");
        const estoque = produto.emEstoque ? "sim" : "não";

        return `Produto: ${produto.nome} - Preço: R$ ${precoBr} - Em estoque: ${estoque} - Categoria: ${produto.categoria}`
    },
    atualizarPreco: (novoPreco) => {
        produto.preco = Number(novoPreco);
        return produto.preco.toFixed(2).replace(".", ",");

        /* Outra forma de fazer mas só esta usando outra variável enfim vai depender doq é pedido!
        const novo = novoPreco.toFixed(2).replace(".",",");
        const estoque = produto.emEstoque ? "sim" : "não";
        return `Produto: ${produto.nome} - Preço: R$ ${novo} - Em estoque: ${estoque}`
        */


    }
}

console.log(produto);
console.log(produto.descrever());
console.log(produto.atualizarPreco(199.9));
