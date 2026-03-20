/* Enunciado: Exercício 3 — Objetos + Short Syntax + Factory + Arrow
Objetivo:
Criar uma função fábrica (factory) que constrói objetos de produto usando:
- short syntax (propriedade abreviada),
- métodos como ARROW (sem usar this),
- responsabilidade única em cada método.
Instruções:
1) Crie a função factory "criarProduto(nome, preco, emEstoque, categoria)"
   - Deve retornar um objeto com as propriedades: { nome, preco, emEstoque, categoria }
   - Adicione três MÉTODOS como ARROW (sem this; acesse via a referência do próprio objeto):
     • descrever: retorna "Produto: <nome> — Preço: R$ <preco> — Em estoque: <sim/não> — Categoria: <categoria>"
       (use toFixed(2).replace(".", ",") para formatar o preço)
     • atualizarPreco(novoPreco): atualiza a propriedade preco do objeto para "novoPreco" (Number)
       e retorna o novo preço FORMATADO (string "XX,YY").
     • aplicarDesconto(percent): recebe um número de 0 a 100; 
       calcula o novo preço com desconto e atualiza a propriedade preco; 
       retorna o preço FORMATADO.
       (Valide o intervalo: se percent < 0 ou > 100, não faça nada e retorne o preço atual formatado.)
   - Dica: Crie o objeto, guarde em uma constante local (ex.: const p = { ... }); 
           depois declare os métodos como ARROW usando "p.propriedade" dentro. 
           Por fim, retorne "p".
2) Testes (fora da factory):
   - Crie dois produtos: p1 e p2 (escolha valores).
   - Exiba console.log(p1) e console.log(p1.descrever()).
   - Chame p1.atualizarPreco(199.9) e depois p1.descrever() novamente.
   - Chame p1.aplicarDesconto(10) e exiba a descrição.
   - Faça o mesmo fluxo com p2 para treinar.
Regras (ECMA 2025 + SOLID):
- Use const para a factory e para os objetos retornados.
- Métodos em ARROW e com responsabilidade única.
- Não usar "this" (use a referência do objeto criado dentro da factory).
- Nada de console.log dentro dos métodos; logs apenas nos testes.
*/
const criarProduto = (nome, preco, emEstoque, categoria) => {
    const objeto = {
        nome,
        preco,
        emEstoque,
        categoria,
    };

    objeto.descrever = () => {
        const precoBR = objeto.preco.toFixed(2).replace(".",",");
        const estoque = objeto.emEstoque ? "sim" : "não";

        return `Produto: ${objeto.nome} - Preço: R$ ${precoBR} - Em estoque: ${estoque} - Categoria: ${objeto.categoria}`;
    }
    objeto.atualizarPreco = (novoPreco) => {
        objeto.preco = Number(novoPreco);
        return objeto.preco.toFixed(2).replace(".",",");
    }
    objeto.aplicarDesconto = (percent) => {
        if (percent < 0 || percent > 100) {
            return objeto.preco.toFixed(2).replace(".", ",");
        }

        objeto.preco = objeto.preco - objeto.preco * (percent / 100);

        return objeto.preco.toFixed(2).replace(".", ",");
    }
    return objeto;
}

const p1 = criarProduto("Oculos", 2.20, true, "otica");
console.log(p1);
console.log(p1.descrever());
console.log(p1.atualizarPreco(22));
console.log(p1.descrever());
console.log(p1.aplicarDesconto(10));
console.log(p1.descrever());
