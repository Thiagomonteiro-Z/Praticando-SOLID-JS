/*Enunciado: Exercício 7 — Painel de Sessão (BOM + setInterval + localStorage + SOLID)
🎯 Objetivo:
Criar um painel que exibe:
o horário atual (reloginho em tempo real),
o tempo ativo da sessão (um contador que mede quantos segundos o usuário ficou na página),
e que guarda esse tempo no localStorage ao sair da página.
🧩 PASSO 1 — HTML obrigatório
    <div id="relogio"></div>
    <div id="tempoSessao"></div>
    <button id="btnZerar">Zerar Tempo de Sessão</button>
    <button id="btnSair">Encerrar Sessão</button>
    <div id="mensagem"></div>
⚙️ PASSO 2 — Constantes e variáveis
    let intervaloRelogio;     // guarda o relógio em tempo real
    let intervaloSessao;      // guarda o contador de tempo de sessão
    let segundosSessao = 0;   // tempo atual da sessão
    const CHAVE_SESSAO = "tempoSessao"; // nome usado no localStorage
🧱 PASSO 3 — Funções (SRP aplicado)
1️⃣ carregarTempo()
    Lê o tempo salvo no localStorage (ou 0 se não houver nada).
    Retorna esse valor numérico.
2️⃣ salvarTempo()
    Salva o valor atual de segundosSessao no localStorage.
3️⃣ iniciarRelogio()
    Mostra a hora atual (HH:MM:SS) e atualiza a cada segundo com setInterval.
4️⃣ iniciarSessao()
    Inicia um contador que soma +1 segundo a cada segundo.
    Atualiza o DOM (#tempoSessao) com o valor atual.
    Chama salvarTempo() a cada 5 segundos (pra não perder progresso).
5️⃣ zerarSessao()
    Reseta segundosSessao para 0.
    Atualiza o DOM e salva no localStorage.
6️⃣ encerrarSessao()
    Mostra mensagem “Sessão encerrada”.
    Para todos os intervalos.
    Redireciona para o Google após 3 segundos (só pra simular um logout).
7️⃣ exibirMensagem(texto)
    Atualiza o conteúdo da div #mensagem.
⚡ PASSO 4 — Eventos
1️⃣ Ao carregar a página →
    carregarTempo()
    iniciarRelogio()
    iniciarSessao()
2️⃣ Clique em “Zerar Tempo de Sessão” → chamar zerarSessao().
3️⃣ Clique em “Encerrar Sessão” → chamar encerrarSessao().
*/
let intervaloRelogio;     
let intervaloSessao;       
let segundosSessao = 0;   
const CHAVE_SESSAO = "tempoSessao"; 

function carregarTempo() {
    const tempoCarregado = localStorage.getItem(CHAVE_SESSAO);

    return  tempoCarregado ? Number(tempoCarregado) : 0;
}

function salvarTempo() {
    localStorage.setItem(CHAVE_SESSAO, segundosSessao);
}

function iniciarRelogio() {
    const relogioDiv = document.querySelector("#relogio");

    intervaloRelogio = setInterval(() => {
        const agora = new Date();

        const h = String(agora.getHours()).padStart(2, "0");
        const m = String(agora.getMinutes()).padStart(2, "0");
        const s = String(agora.getSeconds()).padStart(2, "0");

        relogioDiv.textContent = `${h}:${m}:${s}`;
    }, 1000);
}

function iniciarSessao() {
    const tempoDiv = document.querySelector("#tempoSessao");

    intervaloSessao = setInterval(() => {
        segundosSessao++;
        tempoDiv.textContent = `Tempo de sessão: ${segundosSessao}s`;

        if (segundosSessao % 5 === 0) {
            salvarTempo();
        }
    }, 1000);
}

function zerarSessao() {
    segundosSessao = 0;
    salvarTempo();
    document.querySelector("#tempoSessao").textContent = `Tempo de sessão: 0s`;
    exibirMensagem("Sessão reiniciada!");
}

function encerrarSessao() {
    clearInterval(intervaloSessao);
    clearInterval(intervaloRelogio);
    exibirMensagem("Sessao encerrada! Redirecionando ...");
    setTimeout(() => (location.href = "https://google.com"), 3000);
}

function exibirMensagem(texto) {
    const mensagem = document.querySelector("#mensagem");
    mensagem.textContent = texto;
}

const botaoZerar = document.querySelector("#btnZerar");
const botaoSair = document.querySelector("#btnSair");


botaoZerar.addEventListener("click", () => {
    zerarSessao();
});

botaoSair.addEventListener("click", () => {
    encerrarSessao();
} );

window.addEventListener("load", () => {
  segundosSessao = carregarTempo();
  document.querySelector("#tempoSessao").textContent = `Tempo de sessão: ${segundosSessao}s`;
  iniciarRelogio();
  iniciarSessao();
});