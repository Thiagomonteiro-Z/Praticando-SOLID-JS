/* Enunciado: Exercício 2 - var, let e const + DOM + Eventos (com SOLID)
Objetivo:
Criar um sistema simples de carrinho de compras que respeite as regras de uso de var, let e const.
HTML obrigatório:
- <input type="text" id="produto" placeholder="Digite o nome do produto">
- <input type="number" id="preco" placeholder="Digite o preço">
- <button id="btnAdicionar">Adicionar ao Carrinho</button>
- <ul id="listaCarrinho"></ul>
- <p id="total"></p>
Regras do JavaScript:
1) Constantes (const):
   - TAXA_ENTREGA = 20 (fixa, não muda).
   - CARRINHO = [] (referência fixa do array, mas o conteúdo pode mudar).
2) Variáveis mutáveis (let):
   - total (inicia em 0 e vai sendo atualizado).
3) Funções (SRP - cada uma com uma responsabilidade única):
   - function adicionarProduto(nome, preco):
       * Recebe os dados, cria um objeto { nome, preco } (const).
       * Adiciona ao array CARRINHO.
   - function calcularTotal():
       * Usa reduce no CARRINHO para somar os preços.
       * Atualiza a variável let total com a soma + TAXA_ENTREGA.
       * Retorna o total.
   - function exibirCarrinho():
       * Atualiza o <ul> no DOM mostrando todos os produtos (li).
   - function exibirTotal():
       * Atualiza o <p id="total"> no DOM mostrando o valor do total.
4) Evento:
   - No clique do botão "Adicionar ao Carrinho":
       * Obter os valores dos inputs.
       * Chamar adicionarProduto().
       * Chamar calcularTotal().
       * Chamar exibirCarrinho().
       * Chamar exibirTotal().
Restrições importantes:
- Não usar var (apenas const e let).
- Não redeclarar const nem let no mesmo escopo.
- Manter SRP em cada função.
- Usar const para referências que não mudam, let apenas para valores que serão reatribuídos.
🎯 Exemplo de comportamento:
Entrada: Produto = "Mouse", Preço = 80
Entrada: Produto = "Teclado", Preço = 200
Saída no DOM:
<ul>
  <li>Mouse - R$80</li>
  <li>Teclado - R$200</li>
</ul>
<p>Total com taxa: R$300.00</p>
📌 SOLID aplicado:
- adicionarProduto → SRP: cuida apenas de adicionar ao array.
- calcularTotal → SRP: cuida apenas de somar valores e atualizar total.
- exibirCarrinho → SRP: cuida apenas da exibição do carrinho no DOM.
- exibirTotal → SRP: cuida apenas da exibição do total no DOM.
- Evento → coordena o fluxo sem acumular responsabilidades.
*/

const TAXA_ENTREGA = 20;
const CARRINHO = [];

let total = 0;

function adicionarProduto(nome,preco) {
    const objeto = {nome , preco};
    CARRINHO.push(objeto);

}

function calcularTotal() {
    let soma = CARRINHO.reduce((acumulador, item) => acumulador + Number(item.preco), 0);
    total = soma + TAXA_ENTREGA;

    return total;
}

function exibirCarrinho() {
    ul.innerHTML = "";

    CARRINHO.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.nome} - R$${item.preco}`;
    
        ul.appendChild(li);

    });
}

function exibirTotal(valor) {
   document.querySelector("#total").textContent = `Total com taxa: R$${valor.toFixed(2)}`;

   return ;
}

let botao = document.querySelector("#btnAdicionar");
let input = document.querySelectorAll("input");
let ul = document.querySelector("#listaCarrinho");

botao.addEventListener("click", () => {
    let nome = input[0].value;
    let preco = Number(input[1].value);

     adicionarProduto(nome, preco);
     exibirCarrinho();
    
    const teste = calcularTotal();
    exibirTotal(teste);

    input[0].value = "";
    input[1].value = "";
});