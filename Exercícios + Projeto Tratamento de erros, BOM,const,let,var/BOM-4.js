/*  Enunciado: Exercício 4 — Favoritos do Navegador (BOM + localStorage + DOM)
🎯 Objetivo:
Criar um sistema onde o usuário pode salvar sites favoritos (nome + URL),
listar no DOM e clicar para abrir em uma nova aba.
PASSO 1 — HTML obrigatório
    <input type="text" id="nome" placeholder="Nome do site">
    <input type="text" id="url" placeholder="URL do site (https://...)">
    <button id="btnAdicionar">Adicionar Favorito</button>
    <button id="btnLimpar">Limpar Favoritos</button>
    <ul id="listaFavoritos"></ul>
PASSO 2 — Constantes e variáveis
1) const CHAVE_FAVORITOS = "favoritos"   (localStorage).
2) let favoritos = []   (array de objetos { id, nome, url }).
PASSO 3 — Funções (SRP)
1) function carregarFavoritos():
   - Lê do localStorage.
   - Retorna [] se não houver nada.
   - Retorna JSON.parse caso exista.
2) function salvarFavoritos():
   - Salva o array favoritos no localStorage.
3) function adicionarFavorito(nome, url):
   - Cria objeto { id: Date.now(), nome, url }.
   - Adiciona ao array.
   - Chama salvarFavoritos().
4) function exibirFavoritos():
   - Limpa a <ul>.
   - Para cada favorito:
     * Cria <li> com nome.
     * Cria botão [Abrir] → ao clicar, usa window.open(url, "_blank").
     * Cria botão [Remover] → ao clicar, remove do array e salva.
5) function removerFavorito(id):
   - Filtra o array removendo o item com esse id.
   - Chama salvarFavoritos().
   - Atualiza a lista.
6) function limparFavoritos():
   - Zera o array.
   - Remove do localStorage.
   - Atualiza a lista.
PASSO 4 — Eventos
1) Clique em "Adicionar Favorito":
   - Lê os inputs.
   - Valida (nome não vazio, url começa com http).
   - Chama adicionarFavorito().
   - Atualiza exibição.
   - Limpa inputs.
2) Clique em "Limpar Favoritos":
   - Chama limparFavoritos().
PASSO 5 — Inicialização
- favoritos = carregarFavoritos()
- exibirFavoritos()
🎯 Exemplo esperado:
Entrada:
  Nome = "Google", URL = "https://google.com"
  Nome = "YouTube", URL = "https://youtube.com"
Lista no DOM:
  Google [Abrir] [Remover]
  YouTube [Abrir] [Remover]
- Clique em "Abrir" → abre em nova aba.
- Clique em "Remover" → some da lista e atualiza localStorage.
- Clique em "Limpar Favoritos" → lista esvazia e localStorage apaga.
📌 SOLID aplicado:
- carregarFavoritos → SRP: só leitura.
- salvarFavoritos → SRP: só escrita.
- adicionarFavorito → SRP: só adiciona.
- removerFavorito → SRP: só remove.
- exibirFavoritos → SRP: só mostra no DOM.
- limparFavoritos → SRP: só limpa.
- Eventos → só coordenam o fluxo.
*/
const CHAVE_FAVORITOS = "favoritos";
let favoritos = [];

function carregarFavoritos() {
    const favoritosCarregados = localStorage.getItem(CHAVE_FAVORITOS);
    if (!favoritosCarregados) {
        return [];
    }
    
    return JSON.parse(favoritosCarregados);
}

function salvarFavoritos() {
    localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(favoritos));
}

function adicionarFavorito(nome, url) {
    const objeto = { id:Date.now(), nome, url };
    favoritos.push(objeto);

    salvarFavoritos();
}

function exibirFavoritos() {
    lista.innerHTML = "";

    favoritos.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `Nome = ${item.nome}, URL = ${item.url}`;

        const botaoAbrir = document.createElement("button");
        botaoAbrir.textContent = "Abrir";
        botaoAbrir.addEventListener("click", () => {
            window.open(item.url, "_blank");
        });
        
        
        const botaoRemover = document.createElement("button");
        botaoRemover.textContent = "Remover";
        botaoRemover.addEventListener("click", () => {
            removerFavorito(item.id)
        });

        li.appendChild(botaoAbrir);
        li.appendChild(botaoRemover);
        lista.appendChild(li);

    });
}

function removerFavorito(id) {
    favoritos = favoritos.filter(produto => produto.id !== id);

    salvarFavoritos();
    exibirFavoritos();
}

function limparFavoritos() {
    favoritos = [];
    localStorage.removeItem(CHAVE_FAVORITOS);
    carregarFavoritos();
}

const inputNome = document.querySelector("#nome");
const inputUrl = document.querySelector("#url");
const botaoAdicionar = document.querySelector("#btnAdicionar");
const botaoLimpar = document.querySelector("#btnLimpar");
const lista = document.querySelector("#listaFavoritos");

botaoAdicionar.addEventListener("click", () => {
    const nome = inputNome.value.trim();
    const url = inputUrl.value.trim();

    if (!nome || !url.startsWith("http")) {
        alert("Nome não pode ser vazio, url começa com http");
        inputUrl.focus();
        return;
    }
    adicionarFavorito(nome,url);
    exibirFavoritos();

    inputNome.value = "";
    inputUrl.value = "";
});

botaoLimpar.addEventListener("click", () => limparFavoritos() );

favoritos = carregarFavoritos();
exibirFavoritos();