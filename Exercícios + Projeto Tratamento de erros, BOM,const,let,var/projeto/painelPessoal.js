const CHAVE_NOME = "nomeUsuario";
const CHAVE_TEMPO = "tempoSessao";
const CHAVE_LINKS = "linksRapidos";
const CHAVE_TAREFAS = "tarefas";

let segundosSessao = 0;
let intervaloRelogio;
let intervaloSessao;
let links = [];
let tarefas = [];

function carregar(chave) {
    const itemsCarregado = localStorage.getItem(chave);

    return itemsCarregado ? JSON.parse(itemsCarregado) : null ;
}

function salvar(chave, valor) {
    localStorage.setItem(chave, JSON.stringify(valor));
}

function remover(chave) {
    localStorage.removeItem(chave);
}

function iniciarRelogio() {
    if (intervaloRelogio) {
        clearInterval(intervaloRelogio)
    }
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
    if (intervaloSessao) {
        clearInterval(intervaloSessao);
    };
    const tempoDiv = document.querySelector("#tempoSessao");
    intervaloSessao = setInterval(() => {
        segundosSessao++;
        tempoDiv.textContent = `Tempo de sessão: ${segundosSessao}s`;

        if (segundosSessao % 5 === 0) {
            salvar(CHAVE_TEMPO, segundosSessao);
        }
    }, 1000);
}

function zerarSessao() {
    segundosSessao = 0;
    salvar(CHAVE_TEMPO, segundosSessao);
    document.querySelector("#tempoSessao").textContent = "Tempo de sessão: 0s";
}

function encerrarSessao() {
    clearInterval(intervaloRelogio);
    clearInterval(intervaloSessao);
    if (document.querySelector("#mensagens")) {
        exibirMensagem("Sessão encerrada! Redirecionando ...");
    }
    setTimeout(() => (location.href = "https://google.com"), 3000);
}

// Sessão de Nome

function carregarNome() {
    const nomeSalvo = carregar(CHAVE_NOME);
    return nomeSalvo || "Usuário";
}

function salvarNome(nome) {
    salvar(CHAVE_NOME, nome);
}

function alterarNome() {
    const inputName = document.querySelector("#novoNome");
    if (inputName.value.trim() === "") {
        alert ("O campo não pode ficar vazio");
        return ;
    }
    salvarNome(inputName.value.trim());
    document.querySelector("#nomeUsuario").textContent = inputName.value.trim();
    exibirMensagem("Nome Atualizado com sucesso");
    inputName.value = "";
}

function validarURL(url) {
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        throw new Error("URL inválida. Deve começar com http:// ou https://");
        
    }
    return true;
}

// Sessão de Link 

function adicionarLink(nome, url) {
    const objeto = {id:Date.now(), nome, url};
    links.push(objeto);
    salvar(CHAVE_LINKS, links);
    exibirLinks();
}

function removerLink(id) {
    links = links.filter(link => link.id !== id);
    salvar(CHAVE_LINKS, links);
    exibirLinks();
}

function limparLinks() {
    links = [];
    remover(CHAVE_LINKS);
    exibirLinks();
}

function exibirLinks() {
    const lista = document.querySelector("#listaLinks");
    lista.innerHTML = "";
    links.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.nome} - ${item.url}`;

        const botaoAbrir = document.createElement("button");
        botaoAbrir.textContent = "Abrir";
        botaoAbrir.addEventListener("click", () => {
            window.open(item.url, "_blank");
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

// Sessão de Tarefas

function adicionarTarefa(texto) {
    const objeto = { id:Date.now(), texto, concluida:false};
    tarefas.push(objeto);
    salvar(CHAVE_TAREFAS, tarefas);
    exibirTarefas();
}

function alternarConclusao(id) {
    tarefas = tarefas.map(tarefa => {
        if (tarefa.id === id) {
            tarefa.concluida = !tarefa.concluida;
        }
        return tarefa
    });
    salvar(CHAVE_TAREFAS, tarefas);
    exibirTarefas();
}

function removerTarefa(id) {
    tarefas = tarefas.filter(tarefa => tarefa.id !== id);
    salvar(CHAVE_TAREFAS, tarefas);
    exibirTarefas();
}

function exibirTarefas() {
    const lista = document.querySelector("#listaTarefas");
    lista.innerHTML = "";
    tarefas.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.texto}`;

        if (item.concluida) {
            li.style.textDecoration = "line-through";
        }

        const botaoConcluir = document.createElement("button");
        botaoConcluir.textContent = "Concluir";
        botaoConcluir.addEventListener("click", () => {
            alternarConclusao(item.id);
        });

        const botaoRemover = document.createElement("button");
        botaoRemover.textContent = "Remover";
        botaoRemover.addEventListener("click", () => {
            removerTarefa(item.id);
        });

        li.appendChild(botaoConcluir);
        li.appendChild(botaoRemover);
        lista.appendChild(li);
    });

    document.querySelector("#statsTarefas").textContent = calcularEstatisticas();
}

function calcularEstatisticas() {
    const total = tarefas.length;
    const concluidas = tarefas.filter(tarefa => tarefa.concluida).length;
    const abertas = total - concluidas;
    const percentual = total ? (concluidas / total * 100).toFixed(0) : 0;

    return `Total: ${total} | Concluídas: ${concluidas} | Abertas: ${abertas} | Porcentagem: ${percentual}%`
}

// Sessão de Navegador

function obterInforNavegador() {
    return {
            larguraTela: screen.width,
            alturaTela: screen.height,
            cor: screen.colorDepth,
            larguraJanela: window.innerWidth,
            alturaJanela: window.innerHeight,
            idioma: navigator.language,
            url: location.href
            }
}

function exibirInfoNavegador() {
    const info = document.querySelector("#infoNavegador");
    const exibir = obterInforNavegador();
    info.innerHTML = `
        Largura da tela: ${exibir.larguraTela}<br>
        Altura da tela: ${exibir.alturaTela}<br>
        Profundidade de cor: ${exibir.cor}<br>
        Largura da janela: ${exibir.larguraJanela}<br>
        Altura da janela: ${exibir.alturaJanela}<br>
        Idioma: ${exibir.idioma}<br>
        URL atual: ${exibir.url}<br>  
    `;
}

function voltarPagina() {
    history.back();
}

function avancarPagina() {
    history.forward();
}

function irParaGoogle() {
    location.href = "https://google.com";
}

function exibirMensagem(texto) {
    const mensagem = document.querySelector("#mensagens");
    mensagem.textContent = texto;
    setTimeout(() => {
        mensagem.textContent = "";
    }, 3000);
}

window.addEventListener("load", () => {
    segundosSessao = carregar(CHAVE_TEMPO) ?? 0;
    links = carregar(CHAVE_LINKS) ?? [];
    tarefas = carregar(CHAVE_TAREFAS) ?? [];

    document.querySelector("#nomeUsuario").textContent = carregarNome();

    iniciarRelogio();
    iniciarSessao();
    exibirLinks();
    exibirTarefas();
});

const botaoSalvarNome = document.querySelector("#btnAlterarNome");
const botaoEncerrar = document.querySelector("#btnEncerrarSessao");
const botaoAdicionarLink = document.querySelector("#btnAddLink");
const botaoLimparLink = document.querySelector("#btnLimparLinks");
const botaoAdicionarTarefas = document.querySelector("#btnAddTarefa");
const botaoInfoNavegador = document.querySelector("#btnInfoNavegador");
const botaoVoltar = document.querySelector("#btnVoltar");
const botaoAvancar = document.querySelector("#btnAvancar");
const botaoGoogle = document.querySelector("#btnGoogle");

botaoSalvarNome.addEventListener("click", () => {
    try {
        alterarNome()
    } catch (error) {
        alert(error.message);
    }
});

botaoEncerrar.addEventListener("click", () => {
    encerrarSessao();
});

botaoAdicionarLink.addEventListener("click", () => {
    const nome = document.querySelector("#nomeLink").value.trim();
    const url = document.querySelector("#urlLink").value.trim();
    try {
        validarURL(url);
        adicionarLink(nome, url);
        document.querySelector("#nomeLink").value = "";
        document.querySelector("#urlLink").value = "";
        exibirMensagem("Link adicionado!");
    } catch (error) {
        alert(error.message);
    }
});

botaoLimparLink.addEventListener("click", () => {
    limparLinks();
});

botaoAdicionarTarefas.addEventListener("click", () => {
    const texto = document.querySelector("#textoTarefa").value.trim();
    if (!texto) {
        alert("Digite uma tarefa");
        return;
    }
    adicionarTarefa(texto);
    document.querySelector("#textoTarefa").value = "";
});

botaoInfoNavegador.addEventListener("click", () => {
    exibirInfoNavegador();
});

botaoVoltar.addEventListener("click", () => {
    voltarPagina();
});

botaoAvancar.addEventListener("click", () => {
    avancarPagina();
});

botaoGoogle.addEventListener("click", () => {
    irParaGoogle();
});
