/* Enunciado: Exercício 5 - var, let e const + DOM + Eventos + map/filter/reduce (com SOLID)
Objetivo:
Criar um sistema que gerencie um cadastro de produtos, calcule totais e filtre os mais caros.
HTML obrigatório:
- <input type="text" id="nome" placeholder="Nome do produto">
- <input type="number" id="preco" placeholder="Preço do produto">
- <button id="btnAdicionar">Adicionar Produto</button>
- <button id="btnFiltrar">Filtrar acima de 100</button>
- <ul id="listaProdutos"></ul>
- <p id="total"></p>
📌 Passo 1: Constantes e variáveis
1) Constantes:
   - CHAVE_PRODUTOS = "produtos" (chave do localStorage).
2) Variáveis mutáveis:
   - produtos = [] (array de produtos que será atualizado).
   - total = 0 (soma dos preços).
📌 Passo 2: Funções (cada uma com SRP)
1) carregarProdutos():
   - Lê do localStorage e retorna [] se não houver nada.
2) salvarProdutos():
   - Salva o array produtos no localStorage em formato JSON.
3) adicionarProduto(nome, preco):
   - Cria objeto { id, nome, preco }.
   - id = Date.now().
   - Adiciona no array e salva.
4) calcularTotal():
   - Usa reduce para somar todos os preços.
   - Atualiza a variável total.
   - Retorna total.
5) filtrarCaros():
   - Usa filter para pegar apenas os produtos com preço > 100.
   - Retorna o novo array filtrado.
6) exibirProdutos(lista):
   - Limpa a <ul>.
   - Usa map para transformar os produtos em <li> e exibir no DOM.
7) exibirTotal():
   - Mostra o valor total no <p>.
📌 Passo 3: Eventos
1) Clique em "Adicionar Produto":
   - Pega valores dos inputs.
   - Se inválido, alerta.
   - Se válido, chama adicionarProduto(), calcularTotal(), exibirProdutos(), exibirTotal().
   - Limpa os inputs.
2) Clique em "Filtrar acima de 100":
   - Usa filtrarCaros() e chama exibirProdutos(listaFiltrada).
📌 Passo 4: Inicialização
- Ao abrir a página:
   - Carrega produtos do localStorage.
   - Mostra produtos na tela.
   - Mostra total atualizado.
🎯 Exemplo de comportamento:
Usuário adiciona "Mouse", 80
Usuário adiciona "Monitor", 300
Lista no DOM:
<ul>
  <li>Mouse - R$80</li>
  <li>Monitor - R$300</li>
</ul>
<p>Total: R$380</p>
Usuário clica "Filtrar acima de 100":
<ul>
  <li>Monitor - R$300</li>
</ul>
📌 SOLID aplicado:
- carregarProdutos → só leitura do localStorage.
- salvarProdutos → só escrita do localStorage.
- adicionarProduto → só cria e adiciona produto.
- calcularTotal → só soma preços.
- filtrarCaros → só filtra produtos acima de 100.
- exibirProdutos → só mostra lista no DOM.
- exibirTotal → só mostra total no DOM.
- Eventos → só coordenam fluxo.
*/
const CHAVE_PRODUTOS = "produtos";
let produtos = [];
let total = 0;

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
    exibirProdutos(produtos);
}

function calcularTotal() {
    let soma = produtos.reduce((acumulador, valor) => acumulador + Number(valor.preco), 0);
    total = soma;

    return total;
}

function filtrarCaros() {
    return produtos.filter(produto => produto.preco > 100);
}

function exibirProdutos(list) {
    lista.textContent = "";
    
    list.forEach(item =>{
        const li = document.createElement("li");
        li.textContent = `${item.nome} - ${item.preco}`;
        lista.appendChild(li);
    })
}

function exibirTotal () {
    paragrafo.textContent = `Total: R$${total}`;
}

const botao = document.querySelector("#btnAdicionar");
const filtrar = document.querySelector("#btnFiltrar");
const lista = document.querySelector("#listaProdutos");
const paragrafo = document.querySelector("#total");
const inputNome = document.querySelector("#nome");
const inputPreco = document.querySelector("#preco");

botao.addEventListener("click", () => {
    const nome = inputNome.value;
    const preco = Number(inputPreco.value);

    if (!nome || preco <= 0) {
        alert("Preencha os campos corretamente!");
        return;
    }

    adicionarProduto(nome, preco);
    exibirProdutos(produtos);
    calcularTotal();
    exibirTotal();

    inputNome.value = "";
    inputPreco.value = "";
});

filtrar.addEventListener("click", () => {
   const caros = filtrarCaros();
   exibirProdutos(caros);
});

produtos = carregarProdutos();
exibirProdutos(produtos);
calcularTotal();
exibirTotal();