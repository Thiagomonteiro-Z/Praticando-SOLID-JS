/* Enunciado: Exercício 7 (final) — var, let e const + DOM + Eventos + localStorage + map/filter/reduce + editar + ordenar (com SOLID)
Objetivo:
Construir um mini “Gestor de Produtos” completo:
- Adicionar produtos (nome, preço)
- Listar produtos
- Editar produto (nome e/ou preço)
- Remover produto
- Filtrar por preço mínimo
- Ordenar por “nome A→Z” ou “preço ↑/↓”
- Calcular total
- Persistir tudo no localStorage
PASSO 1 — HTML obrigatório
- <input type="text" id="nome" placeholder="Nome do produto">
- <input type="number" id="preco" placeholder="Preço do produto">
- <button id="btnAdicionar">Adicionar</button>
- <input type="number" id="minimo" placeholder="Filtrar preço mínimo">
- <button id="btnFiltrar">Aplicar Filtro</button>
- <button id="btnLimparFiltro">Limpar Filtro</button>
- <select id="ordenar">
    <option value="">Sem ordenação</option>
    <option value="nome-az">Nome A→Z</option>
    <option value="preco-cresc">Preço ↑</option>
    <option value="preco-decresc">Preço ↓</option>
  </select>
- <ul id="listaProdutos"></ul>
- <p id="total"></p>
PASSO 2 — Constantes e variáveis (use var/let/const corretamente)
1) Constantes (const):
   - CHAVE_PRODUTOS = "produtos"
2) Variáveis mutáveis (let):
   - produtos = []          // array persistido
   - total = 0              // soma de preços
   - precoMinimoAtivo = 0   // guarda o filtro atual (0 significa “sem filtro”)
   - criterioOrdenacao = "" // "", "nome-az", "preco-cresc", "preco-decresc"
PASSO 3 — Funções (SRP: uma responsabilidade por função)
Persistência:
1) function carregarProdutos():
   - Lê do localStorage (CHAVE_PRODUTOS)
   - Se não houver, retorna []
   - Se houver, retorna JSON.parse(...)
2) function salvarProdutos():
   - Salva o array produtos com JSON.stringify
Domínio (NÃO manipular DOM aqui):
3) function adicionarProduto(nome, preco):
   - Cria objeto { id: Date.now(), nome, preco }
   - Adiciona em produtos
   - Chama salvarProdutos()
4) function editarProduto(id, novoNome, novoPreco):
   - Encontra o item por id e atualiza nome/preco (se fornecidos)
   - Chama salvarProdutos()
5) function removerProduto(id):
   - Filtra produtos removendo o id
   - Chama salvarProdutos()
6) function calcularTotal():
   - Usa reduce para somar Number(preco) de TODOS os produtos (independente de filtro/ordem)
   - Atualiza variável let total e retorna total
7) function aplicarFiltro(lista, minimo):
   - Se minimo > 0, retorna lista.filter(prod => Number(prod.preco) >= minimo)
   - Caso contrário, retorna a própria lista (sem filtrar)
8) function aplicarOrdenacao(lista, criterio):
   - Clona a lista (para não bagunçar a original): const copia = [...lista]
   - Se criterio === "nome-az"       → copia.sort((a,b) => a.nome.localeCompare(b.nome))
   - Se criterio === "preco-cresc"   → copia.sort((a,b) => Number(a.preco) - Number(b.preco))
   - Se criterio === "preco-decresc" → copia.sort((a,b) => Number(b.preco) - Number(a.preco))
   - Retorna a copia (ordenada ou sem alterações)
Exibição (DOM):
9) function exibirProdutos(listaParaMostrar):
   - Limpa a <ul>
   - Para cada item:
     * Cria <li> com “NOME - R$PRECO”
     * Cria botão [Editar] → ao clicar:
       - Pergunte (prompt) novo nome e/ou novo preço (se deixar vazio, mantém o atual)
       - Chame editarProduto(id, novoNome, novoPreco)
       - Reaplique filtro e ordenação vigentes e re-exiba
     * Cria botão [Remover] → ao clicar:
       - Chame removerProduto(id)
       - Reaplique filtro e ordenação vigentes e re-exiba
   - Dica: formate preço com Number(preco).toFixed(2)
10) function exibirTotal():
    - Mostra no <p id="total"> o valor do `total` com 2 casas decimais
Orquestração de visualização:
11) function atualizarTela():
    - 1) calcularTotal()
    - 2) const filtrados = aplicarFiltro(produtos, precoMinimoAtivo)
    - 3) const exibiveis = aplicarOrdenacao(filtrados, criterioOrdenacao)
    - 4) exibirProdutos(exibiveis)
    - 5) exibirTotal()
PASSO 4 — Eventos
1) Botão “Adicionar” (#btnAdicionar):
   - Ler nome e preço dos inputs
   - Validar (nome não vazio, preço > 0)
   - adicionarProduto(nome, Number(preco))
   - atualizarTela()
   - limpar inputs
2) Botão “Aplicar Filtro” (#btnFiltrar):
   - Ler #minimo (Number)
   - Atualizar let precoMinimoAtivo
   - atualizarTela()
3) Botão “Limpar Filtro” (#btnLimparFiltro):
   - Setar precoMinimoAtivo = 0
   - Limpar input #minimo
   - atualizarTela()
4) Select “Ordenar” (#ordenar):
   - Atualizar let criterioOrdenacao com o value selecionado
   - atualizarTela()
PASSO 5 — Inicialização
- produtos = carregarProdutos()
- criterioOrdenacao = ""
- precoMinimoAtivo = 0
- atualizarTela()
Restrições importantes:
- Não usar var (só let/const).
- Não redeclarar variáveis no mesmo escopo.
- Manter SRP: cada função faz só o que seu nome diz (nada de misturar DOM em funções de domínio).
- Sempre que alterar “produtos”, chamar salvarProdutos() (diretamente na função de domínio que alterou).
🎯 Exemplo de fluxo:
- Adiciono: "Mouse", 80 → aparece na lista.
- Adiciono: "Monitor", 300 → lista cresce.
- Filtro mínimo = 100 → só “Monitor” aparece.
- Ordeno por “preço ↓” → mantém só os exibíveis ordenados.
- Edito “Monitor” para preço 250 → lista e total se atualizam, filtro continua aplicado.
- Removo “Mouse” → some da lista.
- Recarrego a página → tudo persiste (localStorage).
📌 SOLID aplicado:
- Persistência: carregarProdutos/salvarProdutos
- Domínio: adicionarProduto/editarProduto/removerProduto/calcularTotal/aplicarFiltro/aplicarOrdenacao
- Apresentação: exibirProdutos/exibirTotal
- Orquestração: atualizarTela + listeners
*/
const CHAVE_PRODUTOS = "produtos";

let produtos = [];
let total = 0;
let precoMinimoAtivo = 0;
let criterioOrdenacao = "";

function carregarProdutos() {
    const produtosCarregados = localStorage.getItem(CHAVE_PRODUTOS);
    if (!produtosCarregados) {
        return [];
    }

    return JSON.parse(produtosCarregados);
}

function salvarProdutos() {
    localStorage.setItem(CHAVE_PRODUTOS, JSON.stringify(produtos));
}

function adicionarProduto(nome, preco) {
    const objeto = {id:Date.now(), nome, preco};
    produtos.push(objeto);

    salvarProdutos();
}

function editarProduto(id, novoNome, novoPreco) {
    produtos = produtos.map(produto => {
        if (produto.id === id) {
            return {...produto,
                 nome: (novoNome !== "" && novoNome !=null) ? novoNome: produto.nome,
                 preco: (novoPreco !== "" && novoPreco != null && Number(novoPreco) > 0) ? Number(novoPreco) : produto.preco
            };
        }
    return produto;
    });
    salvarProdutos();
}
//Para cada produto, se o id do produto for diferente do id que queremos remover, ele vai ser mantido no novo array. Caso contrário, será removido.
function removerProduto(id) {
    produtos = produtos.filter(produto => produto.id !== id)
    
    salvarProdutos();
}

function calcularTotal() {
    let soma = produtos.reduce((acumulador, valor) => acumulador + Number(valor.preco), 0);
    total = soma;

    return total;
}

function aplicarFiltro(lista,minimo) {
    if (Number(minimo) > 0) {
        return lista.filter(prod => Number(prod.preco) >= Number(minimo))
    }

    return lista;
}

function aplicarOrdenacao(lista,criterio) {
    const copia = [...lista];

    if (criterio === "nome-az") {
        return copia.sort((a,b) => a.nome.localeCompare(b.nome));
    } else if (criterio === "preco-cresc"){
        return copia.sort((a,b) => Number(a.preco) - Number(b.preco));
    } else if (criterio === "preco-decresc") {
        return copia.sort((a,b) => Number(b.preco) - Number(a.preco));
    }

    return copia;
}

function exibirProdutos(listaParaMostrar) {
    lista.textContent = "";

    listaParaMostrar.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.nome} - R$${Number(item.preco).toFixed(2)}`;

        const btnEdit = document.createElement("button");
        btnEdit.textContent = "Editar";
        btnEdit.addEventListener("click", () => {
            const novoNome = prompt("Novo nome (Para manter o mesmo nome deixe vazio):", item.nome);
            const novoPreco = prompt("Novo preco (Para manter o mesmo preco deixe vazio):", item .preco);
            editarProduto(item.id, novoNome, novoPreco);
            atualizarTela();
        });

        const btnRemover = document.createElement("button");
        btnRemover.textContent = "Remover";
        btnRemover.addEventListener("click", () => {
            removerProduto(item.id);
            atualizarTela();
        });

        li.appendChild(btnEdit);
        li.appendChild(btnRemover);
        lista.appendChild(li);
    });
}

function exibirTotal() {
    paragrafo.textContent = `Total: R$${Number(total).toFixed(2)}`;
}

function atualizarTela() {
    calcularTotal();
    const filtrados = aplicarFiltro(produtos, precoMinimoAtivo);
    const mostrados = aplicarOrdenacao(filtrados,criterioOrdenacao);
    exibirProdutos(mostrados);
    exibirTotal();
}

const nome = document.querySelector("#nome");
const preco = document.querySelector("#preco");
const botao = document.querySelector("#btnAdicionar");

const minimo = document.querySelector("#minimo");
const filtrar = document.querySelector("#btnFiltrar");
const limparFiltro = document.querySelector("#btnLimparFiltro");

const ordenar = document.querySelector("#ordenar");

const lista = document.querySelector("#listaProdutos");
const paragrafo = document.querySelector("#total");

botao.addEventListener("click", () => {
    const nomeProduto = nome.value.trim();
    const precoProduto = Number(preco.value);

    if (!nomeProduto || precoProduto <= 0) {
        alert("preencha um nome e um preço maior que zero");
        return;
    }

    adicionarProduto(nomeProduto, precoProduto);
    atualizarTela();

    nome.value = "";
    preco.valie = ""
    nome.focus();
});

filtrar.addEventListener("click", () => {
    precoMinimoAtivo = Number(minimo.value);
    atualizarTela();
});

limparFiltro.addEventListener("click", () => {
    precoMinimoAtivo = 0;
    minimo.value = "";
    atualizarTela();
});

ordenar.addEventListener("change", () => {
    criterioOrdenacao = ordenar.value;
    atualizarTela();
});

produtos = carregarProdutos();
criterioOrdenacao = "";
precoMinimoAtivo = 0;
atualizarTela();