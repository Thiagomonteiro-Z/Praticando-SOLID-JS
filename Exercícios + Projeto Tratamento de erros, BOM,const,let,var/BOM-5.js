/*Enunciado: Exercício 5 — Gerenciador de Links Rápidos (BOM + localStorage + Tratamento de Erros + SOLID)
🎯 Objetivo:
Criar um sistema de “links rápidos” — o usuário pode cadastrar atalhos com nome e URL.
O sistema deve validar a URL, salvar no localStorage, permitir abrir em nova aba e limpar todos os dados.
🧩 PASSO 1 — HTML obrigatório
<input type="text" id="nome" placeholder="Nome do site">
<input type="text" id="url" placeholder="URL do site (https://...)">
<button id="btnAdicionar">Salvar Link</button>
<button id="btnLimpar">Limpar Tudo</button>
<ul id="listaLinks"></ul>
⚙️ PASSO 2 — Constantes e variáveis
CHAVE_LINKS = "links";
links retorna um array;
🧱 PASSO 3 — Funções (SRP)
1) carregarLinks()
    Lê os dados do localStorage.
    Se não houver, retorna [].
2) salvarLinks()
    Salva o array links no localStorage.
3) validarURL(url)
    Se a URL não começar com http ou https, lançar um erro com a mensagem:
    "URL inválida. Deve começar com http:// ou https://"
    Caso contrário, retorna true.
4) adicionarLink(nome, url)
    Cria objeto { id: Date.now(), nome, url }.
    Adiciona no array.
    Chama salvarLinks().
5) exibirLinks()
    Limpa a <ul>.
    Para cada link:
    Cria <li> com Nome - URL.
    Cria botão [Abrir] → abre em nova aba com window.open(url, "_blank").
    Cria botão [Remover] → chama removerLink(id).
6) removerLink(id)
    Filtra o array removendo o item com aquele ID.
    Atualiza o localStorage e o DOM.
7) limparTudo()
    Zera o array.
    Remove a chave do localStorage.
    Atualiza o DOM.
⚡ PASSO 4 — Eventos
Clique em “Salvar Link”:
    Lê os valores dos inputs.
    Tenta validar a URL com try...catch.
    Se der erro → mostra alert(error.message) e não adiciona.
    Se tudo certo → chama adicionarLink() e exibirLinks().
    Limpa os inputs.
    Clique em “Limpar Tudo”:
    Chama limparTudo().
📘 Exemplo de comportamento:
Entrada:
Nome = "MDN"
URL = "https://developer.mozilla.org"
DOM:
MDN - https://developer.mozilla.org [Abrir] [Remover]
Clique em [Abrir] → abre o site.
Clique em [Remover] → some da lista.
Clique em [Limpar Tudo] → lista fica vazia.
Se URL for “google.com”, exibe: URL inválida. Deve começar com http:// ou https://</li>
*/
const CHAVE_LINKS = "links";
let links = [];

function carregarLinks() {
    const itemsCarregados = localStorage.getItem(CHAVE_LINKS);
    if (!itemsCarregados) {
        return [];
    }

    return JSON.parse(itemsCarregados);
}

function salvarLinks() {
    localStorage.setItem(CHAVE_LINKS, JSON.stringify(links));
}

function validarURL(url) {
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        throw new Error("URL inválida. Deve começar com http:// ou https://");
    }
    return true;
}

function adicionarLink(nome, url) {
    const objeto = { id: Date.now(), nome, url };
    links.push(objeto);
    salvarLinks();
}

function exibirLinks() {
    lista.innerHTML = "";

    links.forEach((item) => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${item.nome}</strong><br>${item.url}`;

        const botaoAbrir = document.createElement("button");
        botaoAbrir.textContent = "Abrir";
        botaoAbrir.addEventListener("click", () => {
            window.open(item.url,"_blank");
        });

        const botaoRemover = document.createElement("button");
        botaoRemover.textContent = "Remover";
        botaoRemover.addEventListener("click", () => {
            removerLink(item.id);
        });

        li.appendChild(botaoAbrir);
        li.appendChild(botaoRemover);
        lista.appendChild(li);
    });
}

function removerLink(id) {
    links = links.filter((link) => link.id !== id);
    salvarLinks();
    exibirLinks();
}

function limparTudo() {
    links = [];
    localStorage.removeItem(CHAVE_LINKS);
    exibirLinks();
}

const inputNome = document.querySelector("#nome");
const inputUrl = document.querySelector("#url");
const botaoSalvar = document.querySelector("#btnAdicionar");
const botaoLimpar = document.querySelector("#btnLimpar");
const lista = document.querySelector("#listaLinks");

botaoSalvar.addEventListener("click", () => {
    const nome = inputNome.value.trim();
    const url = inputUrl.value.trim();

    try {
        if (!nome){
            throw new Error("O nome não pode estar vazio.");
        }
        validarURL(url);
        adicionarLink(nome,url);
        exibirLinks();

        inputNome.value = "";
        inputUrl.value = "";
        inputNome.focus();
    } catch (error) {
        alert(error.message);
    }
});

botaoLimpar.addEventListener("click", () => limparTudo() );

links = carregarLinks();
exibirLinks();