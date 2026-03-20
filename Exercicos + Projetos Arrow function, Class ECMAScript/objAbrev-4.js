/* Enunciado: Exercício 4 — Objetos + Short Syntax + “Catálogo” com métodos (sem this)
Objetivo:
Consolidar objetos com short syntax e métodos em ARROW (sem usar this), criando
um mini “catálogo” que gerencia produtos construídos pela sua factory do exercício 3.
O que você vai praticar:
- Short syntax ao montar objetos.
- Métodos como ARROW dentro de objetos (acessando via referência do próprio objeto).
- Separação de responsabilidades (SRP/SOLID): cada método faz uma coisa.
- Sem conceitos novos (nada de spread, destructuring, etc. por enquanto).
Instruções:
1) Reaproveite sua factory criarProduto(nome, preco, emEstoque, categoria).
   (Ela já deve retornar { nome, preco, emEstoque, categoria } com métodos:
    descrever(), atualizarPreco(novoPreco) e aplicarDesconto(percent).)
2) Crie uma factory criarCatalogo(nomeLoja)
   → Deve retornar um objeto com:
      { nomeLoja, itens: [] }
   → Adicione os MÉTODOS (todos ARROW e SEM this; use a referência do objeto criado, ex.: c.itens):
      • adicionar(produto)
        - Recebe um produto (feito pela criarProduto).
        - Insere no array itens (use push) e RETORNA o novo comprimento (itens.length).
      • totalItens()
        - Retorna o tamanho atual do catálogo (itens.length).
      • listarTexto()
        - Retorna um NOVO array de strings chamando produto.descrever() para cada item.
        - Não faz console.log aqui — só retorna o array de descrições.
      • aplicarDescontoEmTodos(percent)
        - Percorre todos os itens e chama item.aplicarDesconto(percent) em cada um.
        - Retorna um NOVO array com os preços FORMATADOS (o retorno de aplicarDesconto).
      • atualizarPrecoPorNome(nomeBuscado, novoPreco)
        - Procura o PRIMEIRO item cujo nome seja igual ao informado (comparação case-insensitive:
          converta ambos para toLowerCase()).
        - Se encontrar: chama item.atualizarPreco(novoPreco) e RETORNA true.
        - Se não: RETORNA false.
      • somenteEmEstoque()
        - Retorna um NOVO array contendo apenas os produtos com emEstoque === true.
        - (Retorne os objetos mesmo; não precisa clonar.)
3) Testes (fora das factories; logs aqui):
   - Crie 3 produtos com criarProduto(...).
   - Crie um catálogo: const cat = criarCatalogo("Minha Loja").
   - Adicione os 3 produtos: cat.adicionar(p1), etc.
   - Exiba:
     console.log("Total:", cat.totalItens());
     console.log("Listagem (antes):", cat.listarTexto());
     console.log("Desconto 10% em todos:", cat.aplicarDescontoEmTodos(10));
     console.log("Listagem (depois do desconto):", cat.listarTexto());
     console.log("Atualizou preço por nome?", cat.atualizarPrecoPorNome("mouse", 150));
     console.log("Somente em estoque:", cat.somenteEmEstoque().map(p => p.descrever()));
Regras (ECMA 2025 + SOLID):
- Use const para factories, objetos e arrays.
- Métodos como ARROW; sem this (use a referência do objeto criado dentro da factory).
- Nada de console.log dentro dos métodos; apenas nos testes.
- Cada método faz UMA coisa.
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

    return comercio;
}

const p1 = criarProduto("Mouse", 80, true, "Periféricos");
const p2 = criarProduto("Teclado", 200, true, "Periféricos");
const p3 = criarProduto("Webcam", 220, false, "Câmeras");

const cat = criarCatalogo("Minha Loja");
cat.adicionar(p1);
cat.adicionar(p2);
cat.adicionar(p3);

console.log(cat.totalItens());
console.log(cat.listarTexto());
console.log(cat.aplicarDescontoEmTodos(10));
console.log(cat.listarTexto());
console.log(cat.atualizarPrecoPorNome("mouse", 150));
console.log(cat.somenteEmEstoque().map((p) => p.descrever()));