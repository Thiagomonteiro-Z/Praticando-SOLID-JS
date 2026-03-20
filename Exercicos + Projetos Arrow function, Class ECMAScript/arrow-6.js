/* Enunciado: Exercício 6 — Arrow Functions + DOM + Eventos (nível avançado 3)
🎯 Objetivo:
Usar Arrow Functions para criar interatividade com o DOM, aplicando
os princípios do SOLID (funções pequenas e bem definidas) e os padrões
modernos do ECMA 2025.
Neste exercício, você vai montar um mini sistema de cadastro de produtos
usando eventos e manipulação do DOM com Arrow Functions.
Estrutura obrigatória do HTML:
Crie o seguinte código HTML no arquivo index.html:
  <input type="text" id="nomeProduto" placeholder="Digite o nome do produto">
  <input type="number" id="precoProduto" placeholder="Digite o preço">
  <button id="adicionar">Adicionar Produto</button>
  <ul id="listaProdutos"></ul>
Instruções do JavaScript:
1️⃣ Crie um array vazio chamado "produtos" para armazenar os itens.
2️⃣ Crie as seguintes funções (todas em formato Arrow Function):
   • lerInputs()
     → Lê os valores digitados nos campos "nomeProduto" e "precoProduto".
     → Retorna um objeto { nome, preco }.
   • atualizarLista()
     → Atualiza o elemento <ul> com os produtos do array "produtos".
     → Cada produto deve aparecer como um <li> usando template literals.
   • adicionarProduto()
     → Função principal que coordena o processo:
        - Usa lerInputs() para capturar os dados.
        - Adiciona o novo produto ao array "produtos".
        - Chama atualizarLista() para exibir no DOM.
        - Limpa os campos do formulário após adicionar.
   • adicionarEvento()
     → Adiciona o evento de clique ao botão “Adicionar Produto”.
     → Quando o botão for clicado, executa a função adicionarProduto().
✅ Resultado esperado:
- Ao digitar um nome e preço e clicar em “Adicionar Produto”,
  o item deve aparecer na lista (DOM) e ser salvo no array "produtos".
- Os campos de input devem ser limpos automaticamente após o cadastro.
- O console deve mostrar o array atualizado com todos os produtos.
*/

const produtos = [];

const lerInputs = () => {
    const nome = document.querySelector("#nomeProduto").value;
    const preco = Number(document.querySelector("#precoProduto").value);

    return {nome, preco};
}

const atualizarLista = () => {
    const lista = document.querySelector("#listaProdutos");
    lista.innerHTML = "";

    produtos.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.nome} - R$${item.preco.toFixed(2).replace('.', ',')}`;
        lista.appendChild(li);
    });
}

const adicionarProduto = () => {
    const input = lerInputs();
    produtos.push(input);
    atualizarLista();
    document.querySelector("#nomeProduto").value = "";
    document.querySelector("#precoProduto").value = "";
}

const adicionarEvento = () => {
    const botao = document.querySelector("#adicionar");

    botao.addEventListener("click", () => adicionarProduto());
}

adicionarEvento();