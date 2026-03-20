/* Enunciado: Exercício 5 — Objetos + Short Syntax + “Catálogo 2” (busca, remoção e reajuste)
Objetivo:
Praticar mais operações no catálogo com métodos em ARROW (sem this), usando:
short syntax,
includes (busca por termo, case-insensitive),
findIndex + splice (remover o primeiro que bater),
forEach/map (reajustar preços e retornar valores formatados).
Pré-requisito:
Reaproveite suas factories dos exercícios anteriores:
criarProduto(nome, preco, emEstoque, categoria)
criarCatalogo(nomeLoja) → { nomeLoja, itens: [] }
Instruções:
Na factory criarCatalogo, adicione os MÉTODOS abaixo (ARROW e SRP).
Use a referência do objeto criado (ex.: c.itens), NÃO use this.
• buscarPorTermo(termo)
Retorna um NOVO array de produtos cujo nome CONTÉM o termo (case-insensitive).
Dica: termo.toLowerCase(); p.nome.toLowerCase().includes(termo).
• removerPrimeiroPorNome(nome)
Ache o índice com findIndex(p => p.nome.toLowerCase() === nome.toLowerCase()).
Se não achar (índice -1) → retorne { removido: null, total: c.itens.length }.
Se achar → remova com splice(idx, 1) e retorne { removido: <obj>, total: c.itens.length }.
• reajustarPrecos(percent)
Percent pode ser positivo (aumento) ou negativo (desconto).
Para cada item: item.preco = item.preco * (1 + percent/100).
Retorne um NOVO array de strings com os preços FORMATADOS: "R$ XX,YY".
(Use toFixed(2).replace(".", ",").)
Testes (logs fora das factories):
Crie 3–4 produtos (criarProduto).
Crie um catálogo: const cat = criarCatalogo("Minha Loja 2").
Adicione os produtos com cat.adicionar(...).
Exiba:
console.log("Buscar 'mo':", cat.buscarPorTermo("mo").map(p => p.descrever()));
console.log("Remover 'teclado':", cat.removerPrimeiroPorNome("teclado"));
console.log("Após remover:", cat.listarTexto());
console.log("Reajuste +5%:", cat.reajustarPrecos(5));
console.log("Após reajuste:", cat.listarTexto());
Regras (ECMA 2025 + SOLID):
Use const para factories, objetos e arrays.
Métodos em ARROW, sem this; cada um com uma responsabilidade.
Nada de console.log dentro dos métodos; logs só nos testes.
Pode reutilizar métodos já feitos (adicionar, listarTexto etc.).
*/
const criarProduto = (nome, preco, emEstoque, categoria) => {
    const mercadoria = {
        nome,
        preco,
        emEstoque,
        categoria,
    };

    mercadoria.descrever = () => {
        const precoBR = mercadoria.preco.toFixed(2).replace(".",",");
        const estoque = mercadoria.emEstoque ? "sim" : "não";

        return `Produto: ${mercadoria.nome} - Preço: R$ ${precoBR} - Em estoque: ${estoque} - Categoria: ${mercadoria.categoria}`;
    }
    mercadoria.atualizarPreco = (novoPreco) => {
        mercadoria.preco = Number(novoPreco);
        return mercadoria.preco.toFixed(2).replace(".",",");
    }
    mercadoria.aplicarDesconto = (percent) => {
        if (percent < 0 || percent > 100) {
            return mercadoria.preco.toFixed(2).replace(".", ",");
        }

        mercadoria.preco = mercadoria.preco - mercadoria.preco * (percent / 100);

        return mercadoria.preco.toFixed(2).replace(".", ",");
    }
    return mercadoria;
}

const criarCatalogo = (nomeLoja) => {
    const comercio = {nomeLoja, itens:[]};

    comercio.adicionar = (produto) => comercio.itens.push(produto);

    comercio.totalItens = () => comercio.itens.length;

    comercio.listarTexto = () => comercio.itens.map(loja => loja.descrever());

    comercio.aplicarDescontoEmTodos = (percent) => comercio.itens.map((item) => item.aplicarDesconto(percent));
    
    comercio.atualizarPrecoPorNome = (nomeBuscado, novoPreco) => {
        const alvo = String(nomeBuscado).toLowerCase();
        for (const p of comercio.itens) {
          if (p.nome.toLowerCase() === alvo) {
              p.atualizarPreco(novoPreco);
              return true; 
          }
        }
        return false; 
    }

    comercio.somenteEmEstoque = () => comercio.itens.filter(c => c.emEstoque === true);

    comercio.buscarPorTermo = (termo) => {
      const diminuir = String(termo).toLowerCase();

      return comercio.itens.filter(item => item.nome.toLowerCase().includes(diminuir));
    }

    comercio.removerPrimeiroPorNome = (nome) => { 
      const alvo = String(nome).toLowerCase();
      const index = comercio.itens.findIndex(item => item.nome.toLowerCase() === alvo);
      if (index === -1) return {removido:null, total: comercio.itens.length};
      const removidos = comercio.itens.splice(index, 1);
      return {removido: removidos[0] ?? null, total: comercio.itens.length};
      
    }

    comercio.reajustarPrecos = (percent) => {
      comercio.itens.forEach(item => {item.preco = item.preco * (1 + percent / 100); });

      return comercio.itens.map(item => `R$ ${item.preco.toFixed(2).replace(".", ",")}`);
    }

    return comercio;
}
const p1 = criarProduto("Mouse", 120, true, "Periféricos");
const p2 = criarProduto("Teclado", 200, true, "Periféricos");
const p3 = criarProduto("Monitor", 1200, true, "Vídeo");
const p4 = criarProduto("Webcam", 220, false, "Vídeo");

const cat = criarCatalogo("Minha Loja 2");
cat.adicionar(p1);
cat.adicionar(p2);
cat.adicionar(p3);
cat.adicionar(p4);

console.log("Total:", cat.totalItens());
console.log("Listagem (antes):", cat.listarTexto());
console.log("Buscar 'mo':", cat.buscarPorTermo("mo").map(p => p.descrever()));
console.log("Remover 'teclado':", cat.removerPrimeiroPorNome("teclado"));
console.log("Após remover:", cat.listarTexto());
console.log("Reajuste +5%:", cat.reajustarPrecos(5));
console.log("Após reajuste:", cat.listarTexto());

