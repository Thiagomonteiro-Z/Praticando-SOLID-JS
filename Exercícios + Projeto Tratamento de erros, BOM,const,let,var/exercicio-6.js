/* Enunciado: Exercício 6 - var, let e const + DOM + Eventos + localStorage + remover itens (com SOLID)
Objetivo:
Criar um sistema de cadastro de produtos onde o usuário pode adicionar, listar, calcular o total
e também REMOVER produtos específicos. Todos os dados devem persistir no localStorage.
HTML obrigatório:
- <input type="text" id="nome" placeholder="Nome do produto">
- <input type="number" id="preco" placeholder="Preço do produto">
- <button id="btnAdicionar">Adicionar Produto</button>
- <ul id="listaProdutos"></ul>
- <p id="total"></p>
📌 Passo 1: Constantes e variáveis
1) Constantes:
   - CHAVE_PRODUTOS = "produtos" (chave usada no localStorage).
2) Variáveis mutáveis (let):
   - produtos = [] (array de produtos que será atualizado).
   - total = 0 (soma dos preços).
📌 Passo 2: Funções (SRP)
1) carregarProdutos():
   - Lê do localStorage e retorna [] se não houver nada.
2) salvarProdutos():
   - Salva o array produtos no localStorage em formato JSON.
3) adicionarProduto(nome, preco):
   - Cria objeto { id, nome, preco } com id = Date.now().
   - Adiciona no array e salva.
4) removerProduto(id):
   - Filtra o array produtos removendo o item com esse id.
   - Salva no localStorage.
   - Atualiza o DOM.
5) calcularTotal():
   - Usa reduce para somar todos os preços.
   - Atualiza a variável total.
   - Retorna total.
6) exibirProdutos(lista):
   - Limpa a <ul>.
   - Para cada produto:
       * Cria um <li> mostrando "nome - preço".
       * Adiciona um botão "Remover" que chama removerProduto(id).
7) exibirTotal():
   - Mostra o valor total no <p>.
📌 Passo 3: Eventos
1) Clique em "Adicionar Produto":
   - Lê os inputs.
   - Se inválido, alerta.
   - Se válido, chama adicionarProduto(), calcularTotal(), exibirProdutos(), exibirTotal().
   - Limpa os inputs.
2) Clique no botão "Remover" (gerado dinamicamente no <li>):
   - Remove o produto e atualiza DOM e localStorage.
📌 Passo 4: Inicialização
- Ao abrir a página:
   - Carregar produtos do localStorage.
   - Exibir lista e total.
 Exemplo de comportamento:
Usuário adiciona "Mouse", 80 → aparece na lista.
Usuário adiciona "Monitor", 300 → aparece na lista.
<ul>
  <li>Mouse - R$80 [Remover]</li>
  <li>Monitor - R$300 [Remover]</li>
</ul>
<p>Total: R$380</p>
Usuário clica "Remover" no Mouse → ele some da lista e o total vira R$300.
📌 SOLID aplicado:
- carregarProdutos → SRP: só lê do localStorage.
- salvarProdutos → SRP: só escreve no localStorage.
- adicionarProduto → SRP: só adiciona item no array.
- removerProduto → SRP: só remove item do array.
- calcularTotal → SRP: só soma os preços.
- exibirProdutos → SRP: só atualiza o DOM da lista.
- exibirTotal → SRP: só atualiza o DOM do total.
- Eventos → coordenam o fluxo, sem acumular responsabilidades.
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
}

function removerProduto(id) {
    produtos = produtos.filter(produto => produto.id !== id);
    salvarProdutos();
    calcularTotal();
    exibirProdutos(produtos);
    exibirTotal();
}

function calcularTotal() {
    let soma = produtos.reduce((acumulador, valor) => acumulador + Number(valor.preco), 0);
    total = soma;

    return total;
}

function exibirProdutos(list) {
    lista.textContent = "";

    list.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.nome} - ${Number(item. preco).toFixed(2)}`;

        const remover = document.createElement("button");
        remover.textContent = "Remover";
        remover.addEventListener("click" , () => {
            removerProduto(item.id);
        });

        li.appendChild(remover);
        lista.appendChild(li);
    });
}

function exibirTotal() {
    paragrafo.textContent = `Total: R$${total}`;
}

const inputNome = document.querySelector("#nome");
const inputPreco = document.querySelector("#preco");
const botao = document.querySelector("#btnAdicionar");
const lista = document.querySelector("#listaProdutos");
const paragrafo = document.querySelector("#total");

botao.addEventListener("click", () => {
    const nome = inputNome.value.trim();
    const preco = Number(inputPreco.value);

    if(!nome || preco < 0){
        alert("Preencha o nome e um preco maior que zero.")
        return;
    }

    adicionarProduto(nome, preco);
    calcularTotal();                      
    exibirProdutos(produtos);             
    exibirTotal();  

    inputNome.value = "";
    inputPreco.value = "";
});

produtos = carregarProdutos();
calcularTotal();
exibirProdutos(produtos);
exibirTotal();