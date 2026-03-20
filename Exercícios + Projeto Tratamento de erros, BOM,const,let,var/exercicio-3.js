/* Enunciado: Exercício 3 - var, let e const + DOM + Eventos + localStorage (com SOLID)
Objetivo:
Criar um sistema de carrinho de compras que persiste no navegador usando localStorage.
HTML obrigatório:
- <input type="text" id="produto" placeholder="Digite o nome do produto">
- <input type="number" id="preco" placeholder="Digite o preço">
- <button id="btnAdicionar">Adicionar ao Carrinho</button>
- <button id="btnLimpar">Limpar Carrinho</button>
- <ul id="listaCarrinho"></ul>
- <p id="total"></p>
Regras do JavaScript:
1) Constantes (const):
   - TAXA_ENTREGA = 20 (fixa).
   - CHAVE_CARRINHO = "carrinho" (nome usado no localStorage).
2) Variáveis mutáveis (let):
   - total (inicia em 0 e vai sendo atualizado).
   - carrinho (array que pode ser reatribuído ao carregar/salvar).
3) Funções (SRP - cada uma com responsabilidade única):
   - function carregarCarrinho():
       * Lê o carrinho salvo no localStorage.
       * Se não houver, retorna [].
   - function salvarCarrinho():
       * Converte o array carrinho em JSON e salva no localStorage.
   - function adicionarProduto(nome, preco):
       * Cria objeto {nome, preco}.
       * Adiciona no carrinho.
       * Chama salvarCarrinho().
   - function calcularTotal():
       * Usa reduce para somar preços do carrinho.
       * Atualiza total = soma + TAXA_ENTREGA.
       * Retorna total.
   - function exibirCarrinho():
       * Atualiza <ul> com os itens do carrinho.
   - function exibirTotal():
       * Atualiza <p id="total"> com o valor do total.
   - function limparCarrinho():
       * Limpa array carrinho, apaga do localStorage, e atualiza DOM.
4) Eventos:
   - Clique no botão "Adicionar ao Carrinho":
       * Obter os valores dos inputs.
       * Chamar adicionarProduto().
       * Atualizar DOM (exibirCarrinho + exibirTotal).
       * Limpar inputs.
   - Clique no botão "Limpar Carrinho":
       * Chamar limparCarrinho().
Restrições:
- Não usar var.
- Const para referências fixas, let para valores mutáveis.
- Cada função deve ter apenas uma responsabilidade (SRP do SOLID).
🎯 Exemplo de comportamento:
Entrada: Produto = "Mouse", Preço = 80
Entrada: Produto = "Teclado", Preço = 200
Saída no DOM:
<ul>
  <li>Mouse - R$80</li>
  <li>Teclado - R$200</li>
</ul>
<p>Total com taxa: R$300.00</p>
(Se recarregar a página, os itens ainda aparecem, pois foram salvos no localStorage.)
📌 SOLID aplicado:
- carregarCarrinho → SRP: cuida só da leitura do localStorage.
- salvarCarrinho → SRP: cuida só da escrita no localStorage.
- adicionarProduto → SRP: adiciona 1 item no carrinho.
- calcularTotal → SRP: soma e retorna o total.
- exibirCarrinho → SRP: exibe o carrinho no DOM.
- exibirTotal → SRP: exibe o total no DOM.
- limparCarrinho → SRP: limpa carrinho e DOM.
- Eventos → apenas coordenam o fluxo.
*/
const TAXA_ENTREGA = 20;
const CHAVE_CARRINHO = "carrinho";

let total = 0;
let carrinho = [];

function carregarCarrinho() {
    let carrinhoSalvo = localStorage.getItem(CHAVE_CARRINHO);

    if (!carrinhoSalvo) {
        return [];
    }
    return JSON.parse(carrinhoSalvo);
}

function salvarCarrinho() {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
}

function adicionarProduto(nome, preco) {
    const objeto = {nome, preco};
    carrinho.push(objeto);

    salvarCarrinho();
}

function calcularTotal() {
    let soma = carrinho.reduce((acumulador, valor) => acumulador + Number(valor.preco), 0);
    total = soma + TAXA_ENTREGA;

    return total;
}

function exibirCarrinho() {
    lista.innerHTML = "";

    carrinho.forEach(item => {
        let li = document.createElement("li");
        li.textContent = `${item.nome} - R$${item.preco}`;

        lista.appendChild(li);
    });
}

function exibirTotal(valor) {
    paragrafo.textContent = `Total com taxa: R$${valor.toFixed(2)}`;
}

function limparCarrinho() {
    carrinho = [];
    localStorage.removeItem(CHAVE_CARRINHO);
    exibirCarrinho();
    exibirTotal(0);
}

let input = document.querySelectorAll("input");
let botao = document.querySelector("#btnAdicionar");
let limpar = document.querySelector("#btnLimpar");
let lista = document.querySelector("#listaCarrinho");
let paragrafo = document.querySelector("#total");

botao.addEventListener("click", () => {
    let nome = input[0].value;
    let preco = Number(input[1].value);

    if (!nome || preco <= 0) {
        alert("Preencha os campos corretamente!");
        return;
    }
    
    adicionarProduto(nome,preco);
    exibirCarrinho();
    
    const teste = calcularTotal();
    exibirTotal(teste);

    input[0].value = "";
    input[1].value = "";
});

limpar.addEventListener("click", () => {
    limparCarrinho();
});

carrinho = carregarCarrinho();
exibirCarrinho();
exibirTotal(calcularTotal());