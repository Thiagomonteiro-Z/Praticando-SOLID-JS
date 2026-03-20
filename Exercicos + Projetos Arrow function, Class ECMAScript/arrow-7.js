/* Enunciado: Exercício 7 — Arrow Functions + DOM + Eventos + Edição e Remoção (nível avançado final)
🎯 Objetivo:
Aprimorar o sistema de cadastro de produtos adicionando as funcionalidades de 
edição e remoção, aplicando princípios SOLID e ECMA 2025.
Estrutura básica:
Você pode usar o mesmo HTML do exercício anterior:
  <input type="text" id="nomeProduto" placeholder="Digite o nome do produto">
  <input type="number" id="precoProduto" placeholder="Digite o preço">
  <button id="adicionar">Adicionar Produto</button>
  <ul id="listaProdutos"></ul>
🧱 Instruções do JavaScript:
1️⃣ Use o código do exercício 6 como base (mantendo produtos, lerInputs, atualizarLista, adicionarProduto, adicionarEvento).
2️⃣ Adicione as novas funções:
   • removerProduto(index)
     → Remove o produto do array "produtos" com base no índice recebido.
     → Atualiza a lista chamando atualizarLista() após remover.
   • editarProduto(index)
     → Ao clicar no botão “Editar” de um item:
        - Preencha os inputs com os dados do produto selecionado.
        - Ao clicar novamente no botão “Adicionar”, atualize o produto existente 
          em vez de criar um novo.
     → Dica: use uma variável global “indiceEdicao” para saber qual item está sendo editado.
3️⃣ Altere a função atualizarLista() para:
     → Criar, para cada produto, um <li> com:
        - Nome e preço formatado
        - Botão “Editar”
        - Botão “Remover”
     → Use addEventListener com Arrow Functions em cada botão.
Exiba o array "produtos" no console sempre que houver adição, edição ou remoção.
Resultado esperado:
- O usuário pode adicionar produtos normalmente.
- Cada item da lista tem dois botões: “Editar” e “Remover”.
- Clicar em “Editar” preenche os inputs e muda o comportamento do botão principal
  para “Salvar alterações”.
- Clicar em “Remover” exclui o item da lista e atualiza o DOM imediatamente.
- O console mostra o array atualizado a cada modificação.
*/

const produtos = [];
let indiceEdicao = null;

const lerInputs = () => {
    const nome = document.querySelector("#nomeProduto").value;
    const preco = Number(document.querySelector("#precoProduto").value);

    return {nome, preco};
}

const atualizarLista = () => {
    const lista = document.querySelector("#listaProdutos");
    lista.innerHTML = "";

    produtos.forEach((item, index )=> {
        const li = document.createElement("li");
        li.textContent = `${item.nome} - R$${item.preco.toFixed(2).replace('.', ',')}`;

        const botaoEditar = document.createElement("button");
        botaoEditar.textContent = "Editar";
        botaoEditar.addEventListener("click", () => editarProduto(index));

        const botaoRemover = document.createElement("button");
        botaoRemover.textContent = "Remover";
        botaoRemover.addEventListener("click", () => removerProduto(index));

        li.appendChild(botaoEditar);
        li.appendChild(botaoRemover);
        lista.appendChild(li);
    });
}

const adicionarProduto = () => {
    const input = lerInputs();

    if (!input.nome || !input.preco) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    if (indiceEdicao !== null) {
        produtos[indiceEdicao] = input; 
        indiceEdicao = null;
        document.querySelector("#adicionar").textContent = "Adicionar Produto";
    } else {
        produtos.push(input); 
    }

    atualizarLista();

    document.querySelector("#nomeProduto").value = "";
    document.querySelector("#precoProduto").value = ""
}

const removerProduto = (index) => {
    produtos.splice(index, 1);
    atualizarLista();
    console.log("Removido. Estado atual:", produtos);
}

const editarProduto = (index) => {
    const produto = produtos[index];
    document.querySelector("#nomeProduto").value = produto.nome;
    document.querySelector("#precoProduto").value = produto.preco;
    indiceEdicao = index;
    document.querySelector("#adicionar").textContent = "Salvar Alterações";
}

const adicionarEvento = () => {
    const botao = document.querySelector("#adicionar");

    botao.addEventListener("click", () => adicionarProduto());
}

adicionarEvento();