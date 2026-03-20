/*  Enunciado: Exercício 2 - BOM (history + screen) com SOLID
Objetivo:
Criar uma página que mostre informações da tela do usuário e permita navegar no histórico do navegador.
PASSO 1 — HTML obrigatório:
- <button id="btnTela">Mostrar Informações da Tela</button>
- <button id="btnVoltar">Voltar Página</button>
- <button id="btnAvancar">Avançar Página</button>
- <div id="resultado"></div>
PASSO 2 — Funções (SRP aplicado):
1) function obterInfoTela():
   - Responsabilidade: pegar dados do objeto screen.
   - Retorna um objeto { largura, altura, cor }.
2) function exibirMensagem(mensagem):
   - Responsabilidade: atualizar o DOM dentro de #resultado, adicionando mensagens.
3) function voltarPagina():
   - Responsabilidade: chamar history.back().
4) function avancarPagina():
   - Responsabilidade: chamar history.forward().
PASSO 3 — Eventos:
1) No clique de "Mostrar Informações da Tela":
   - Chamar obterInfoTela().
   - Mostrar no DOM usando exibirMensagem().
2) No clique de "Voltar Página":
   - Chamar voltarPagina().
3) No clique de "Avançar Página":
   - Chamar avancarPagina().
🎯 Exemplo de comportamento esperado:
- Clique em "Mostrar Informações da Tela":
   "Largura da tela: 1920"
   "Altura da tela: 1080"
   "Profundidade de cor: 24"
- Clique em "Voltar Página": navegador retorna 1 página no histórico.
- Clique em "Avançar Página": navegador avança 1 página no histórico.
📌 SOLID aplicado:
- obterInfoTela → SRP: só coleta dados de screen.
- exibirMensagem → SRP: só manipula DOM.
- voltarPagina → SRP: só interage com o history (voltar).
- avancarPagina → SRP: só interage com o history (avançar).
- Eventos → apenas coordenam o fluxo.
*/
function obterInfoTela () {
    const largura = screen.width;
    const altura = screen.height;
    const cor = screen.colorDepth;

    return {largura, altura, cor};
}

function exibirMensagem (mensagem) { 
    const paragrafo = document.querySelector("#resultado");
    paragrafo.innerHTML += mensagem + "<br>";
}

function voltarPagina() {
    history.back();
}

function avancarPagina() {
    history.forward();
}

const botaoInfo = document.querySelector("#btnTela");
const botaoVoltar = document.querySelector("#btnVoltar");
const botaoAvancar = document.querySelector("#btnAvancar");

botaoInfo.addEventListener("click", () => {
    const exibir = obterInfoTela();
    document.querySelector("#resultado").innerHTML = "";
    exibirMensagem("Largura da tela:" + exibir.largura);
    exibirMensagem("Altura da tela:" + exibir.altura);
    exibirMensagem("Profundidade de cor:" + exibir.cor);
});

botaoVoltar.addEventListener("click", () => {
    voltarPagina();
});

botaoAvancar.addEventListener("click", () => {
    avancarPagina();
});
