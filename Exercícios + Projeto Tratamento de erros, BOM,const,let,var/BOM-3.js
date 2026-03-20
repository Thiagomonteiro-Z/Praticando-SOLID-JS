/* Enunciado: Exercício 3 — Painel de Diagnóstico do Navegador (BOM completo)
🎯 Objetivo:
Construir uma página que funcione como um painel de diagnóstico mostrando várias informações do navegador e permitindo algumas interações.
PASSO 1 — HTML obrigatório
    <button id="btnInfo">Mostrar Informações</button>
    <button id="btnVoltar">Voltar Página</button>
    <button id="btnAvancar">Avançar Página</button>
    <button id="btnGoogle">Ir para o Google</button>
    <div id="resultado"></div>
PASSO 2 — Constantes e variáveis
    Use const para as referências fixas do DOM (#btnInfo, #btnVoltar, etc.).
    Use let apenas se precisar guardar algum estado mutável (nesse caso, não é obrigatório).
PASSO 3 — Funções (SRP)
function obterInfoCompleta()
    Responsabilidade: retornar um objeto com os seguintes dados:
    largura da tela, altura da tela, profundidade de cor, largura da janela, altura da janela, idioma do navegador, URL.
function exibirMensagem(mensagem)
    Responsabilidade: atualizar o DOM dentro de #resultado, adicionando mensagens.
function voltarPagina()
    Responsabilidade: chamar history.back().
function avancarPagina()
    Responsabilidade: chamar history.forward().
function redirecionarGoogle()
    Responsabilidade: alterar location.href para "https://google.com".
PASSO 4 — Eventos
    Clique em "Mostrar Informações"
    Chamar obterInfoCompleta().
    Mostrar cada dado no DOM usando exibirMensagem().
    Clique em "Voltar Página"
    Chamar voltarPagina().
    Clique em "Avançar Página"
    Chamar avancarPagina().
    Clique em "Ir para o Google"
    Chamar redirecionarGoogle().
🎯 Exemplo esperado
Ao clicar em Mostrar Informações:
Largura da tela: 1920
Altura da tela: 1080
Profundidade de cor: 24
Largura da janela: 1366
Altura da janela: 657
Idioma: pt-BR
URL atual: http://127.0.0.1:5500/index.html
Ao clicar em Voltar Página → navegador volta 1 página.
Ao clicar em Avançar Página → navegador avança 1 página.
Ao clicar em Ir para o Google → abre o Google.
📌 SOLID aplicado:
obterInfoCompleta → coleta dados (única responsabilidade).
exibirMensagem → mostra mensagens no DOM (única responsabilidade).
voltarPagina → só interage com history.
avancarPagina → só interage com history.
redirecionarGoogle → só faz redirecionamento.
Eventos → apenas coordenam o fluxo.
*/
const botaoInfo = document.querySelector("#btnInfo");
const botaoVoltar = document.querySelector("#btnVoltar");
const botaoAvancar = document.querySelector("#btnAvancar");
const botaoGoogle = document.querySelector("#btnGoogle");
const resultado = document.querySelector("#resultado");

function obterInfoCompleta() {
    const larguraTela = screen.width;
    const alturaTela = screen.height;
    const cor = screen.colorDepth;
    const largura = window.innerWidth;
    const altura = window.innerHeight;
    const idioma = navigator.language;
    const url = location.href;

    return {larguraTela, alturaTela, cor, largura, altura, idioma, url};
}

function exibirMensagem(mensagem) {
    resultado.innerHTML += `${mensagem}<br>`;
}

function voltarPagina() {
    history.back();
}

function avancarPagina() {
    history.forward();
}

function redirecionarGoogle() {
    location.href = "https://google.com";
}

botaoInfo.addEventListener("click", () => {
    const exibir = obterInfoCompleta();
    resultado.innerHTML = "";
    exibirMensagem("Largura da tela:" + exibir.larguraTela);
    exibirMensagem("Altura da tela:" + exibir.alturaTela);
    exibirMensagem("Profundidade de cor:" + exibir.cor);
    exibirMensagem("Largura da janela:" + exibir.largura);
    exibirMensagem("Altura da janela:" + exibir.altura);
    exibirMensagem("Idioma:" + exibir.idioma);
    exibirMensagem("URL atual:" + exibir.url);
});

botaoVoltar.addEventListener("click", () => {
    voltarPagina();
});

botaoAvancar.addEventListener("click", () => {
    avancarPagina();
});

botaoGoogle.addEventListener("click", () => {
redirecionarGoogle();
});