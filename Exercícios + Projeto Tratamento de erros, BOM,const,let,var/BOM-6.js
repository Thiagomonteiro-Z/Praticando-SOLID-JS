/*Enunciado do Exercício 6 — Painel com Temporizador (BOM + setTimeout + setInterval + SOLID)
🎯 Objetivo
Criar uma página com um relógio em tempo real, um contador manual, e um botão que redireciona automaticamente após alguns segundos.
🧩 PASSO 1 — HTML obrigatório
    <button id="btnIniciar">Iniciar Contador</button>
    <button id="btnParar">Parar Contador</button>
    <button id="btnRedirecionar">Ir para o Google em 5s</button>
    <div id="relogio"></div>
    <div id="contador"></div>
    <div id="mensagem"></div>
🧱 PASSO 2 — Constantes e variáveis
    let intervaloRelogio;  // guarda o setInterval do relógio
    let intervaloContador; // guarda o setInterval do contador
    let contador = 0;      // guarda o número atual do contador
🧩 PASSO 3 — Funções (SRP)
1️⃣ iniciarRelogio()
    Responsabilidade: mostrar a hora atual e atualizar a cada segundo (setInterval).
2️⃣ pararRelogio()
    Responsabilidade: parar o relógio (clearInterval).
3️⃣ iniciarContador()
    Responsabilidade: iniciar o contador que soma +1 a cada segundo (setInterval).
4️⃣ pararContador()
    Responsabilidade: parar o contador (clearInterval).
5️⃣ redirecionarApos5s()
    Responsabilidade: mostrar mensagem de “Redirecionando...” e usar setTimeout para ir ao Google após 5 segundos.
6️⃣ exibirMensagem(texto)
    Responsabilidade: mostrar mensagens no DOM (#mensagem).
⚡ PASSO 4 — Eventos
1️⃣ Ao carregar a página → iniciar o relógio automaticamente.
2️⃣ Clique em “Iniciar Contador” → chama iniciarContador().
3️⃣ Clique em “Parar Contador” → chama pararContador().
4️⃣ Clique em “Ir para o Google em 5s” → chama redirecionarApos5s().
🎯 Exemplo esperado
Relógio atualiza em tempo real.
Ao clicar “Iniciar Contador” → começa 1, 2, 3...
Ao clicar “Parar Contador” → pausa.
Ao clicar “Ir para o Google em 5s” → mostra “Redirecionando...” e abre Google após 5 segundos.
*/
let intervaloRelogio
let intervaloContador
let contador = 0;

function iniciarRelogio() {
    const relogioDiv = document.querySelector("#relogio");

    intervaloRelogio = setInterval(() => {
        const agora = new Date();

        const h = String(agora.getHours()).padStart(2, "0");
        const m = String(agora.getMinutes()).padStart(2, "0");
        const s = String(agora.getSeconds()).padStart(2, "0");

        relogioDiv.textContent = `🕒 ${h}:${m}:${s}`;
    }, 1000);
}

function pararRelogio() {
    clearInterval(intervaloRelogio);

    iniciarRelogio();
}

function iniciarContador() {
    if (intervaloContador) {
        return ;
    }

    intervaloContador = setInterval(() => {
        contador++;
        document.querySelector("#contador").textContent = `Contador: ${contador}`;
    }, 1000);
}

function pararContador() {
    clearInterval(intervaloContador);
    intervaloContador = null;
}

function redirecionarApos5s() {
    exibirMensagem("Redirecionando para o Google em 5 segundos...");

    setTimeout(() => {
        location.href = "https://google.com";
    }, 5000);
}

function exibirMensagem(texto) {
    const mensagem = document.querySelector("#mensagem");
    mensagem.textContent = texto;
}

const botaoIniciar = document.querySelector("#btnIniciar");
const botaoParar = document.querySelector("#btnParar");
const botaoRedirecionar = document.querySelector("#btnRedirecionar");

botaoIniciar.addEventListener("click", () => {
  iniciarContador();
});

botaoParar.addEventListener("click", () => {
  pararContador();
});

botaoRedirecionar.addEventListener("click", () => {
  redirecionarApos5s();
});

iniciarRelogio();