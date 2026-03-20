/*Enunciado: Exercício 1 - BOM (window + location + navigator) com SOLID
Objetivo:
Criar uma página que mostre informações do navegador e permita redirecionar o usuário para outro site.
PASSO 1 — HTML obrigatório:
- <button id="btnInfo">Mostrar Informações</button>
- <button id="btnRedirect">Ir para o Google</button>
- <div id="resultado"></div>
PASSO 2 — Funções (SRP aplicado):
1) function obterInfoNavegador():
   - Responsabilidade: pegar dados básicos do BOM (largura da janela, idioma, URL atual).
   - Retorna um objeto { largura, altura, idioma, url }.
2) function exibirMensagem(mensagem):
   - Responsabilidade: atualizar o DOM dentro de #resultado, adicionando mensagens.
3) function redirecionarGoogle():
   - Responsabilidade: alterar location.href para "https://google.com".
PASSO 3 — Eventos:
1) No clique de "Mostrar Informações":
   - Chamar obterInfoNavegador().
   - Mostrar cada informação no DOM usando exibirMensagem().
2) No clique de "Ir para o Google":
   - Chamar redirecionarGoogle().
🎯 Exemplo de comportamento esperado:
- Ao clicar "Mostrar Informações":
   Mostra no <div>:
   "Largura: 1366"
   "Altura: 768"
   "Idioma: pt-BR"
   "URL atual: http://127.0.0.1:5500/index.html"
- Ao clicar "Ir para o Google":
   A página redireciona para o Google.
📌 SOLID aplicado:
- obterInfoNavegador → SRP: só coleta dados do BOM.
- exibirMensagem → SRP: só manipula DOM.
- redirecionarGoogle → SRP: só redireciona.
- Eventos → coordenam o fluxo sem acumular responsabilidades.
*/
function obterInfoNavegador() {
    const largura = window.innerWidth;
    const altura = window.innerHeight;
    const idioma = navigator.language;
    const url = location.href;

    return {largura, altura, idioma, url};
}

function exibirMensagem (mensagem) {
    const resultado = document.querySelector("#resultado");
    resultado.innerHTML += mensagem + "<br>";
}

function redirecionarGoogle () {
    return location.href= "https://google.com";
}

const botaoInfo = document.querySelector("#btnInfo");
const botaoRedirecionar = document.querySelector("#btnRedirect");

botaoInfo.addEventListener("click", () => {
    const exibir = obterInfoNavegador();
    exibirMensagem("Largura: " + exibir.largura);
    exibirMensagem("Altura: " + exibir.altura);
    exibirMensagem("Idioma: " + exibir.idioma);
    exibirMensagem("URL: " + exibir.url);

});

botaoRedirecionar.addEventListener("click", () => {
    redirecionarGoogle();
});


