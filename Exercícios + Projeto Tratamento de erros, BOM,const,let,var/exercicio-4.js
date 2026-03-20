/* Enunciado: Exercício 4 - var, let e const + DOM + Eventos + localStorage (com SOLID)
Objetivo:
Criar um sistema de "lista de tarefas" (to-do list) onde o usuário pode adicionar, marcar como concluída e remover tarefas.
As tarefas devem ser salvas no localStorage para não sumirem ao recarregar a página.
HTML obrigatório:
- <input type="text" id="tarefa" placeholder="Digite uma tarefa">
- <button id="btnAdicionar">Adicionar Tarefa</button>
- <ul id="listaTarefas"></ul>
- <button id="btnLimpar">Limpar Todas</button>
Regras do JavaScript:
📌 Passo 1: Constantes e variáveis
1) Constantes:
   - CHAVE_TAREFAS = "tarefas" (chave do localStorage).
2) Variáveis mutáveis (let):
   - tarefas = [] (array que será reatribuído ao carregar do localStorage).
📌 Passo 2: Funções com SRP
1) function carregarTarefas():
   - Lê do localStorage usando a CHAVE_TAREFAS.
   - Se não houver nada, retorna [].
   - Caso contrário, retorna o array convertido com JSON.parse().
2) function salvarTarefas():
   - Converte o array tarefas em JSON e salva no localStorage.
3) function adicionarTarefa(texto):
   - Cria objeto { id, texto, concluida }.
   - 'id' deve ser gerado com Date.now() (garante valor único).
   - 'concluida' começa como false.
   - Adiciona ao array tarefas.
   - Chama salvarTarefas().
4) function alternarConclusao(id):
   - Procura a tarefa pelo id.
   - Troca o valor de concluida (true/false).
   - Salva novamente no localStorage.
5) function removerTarefa(id):
   - Filtra o array removendo a tarefa com esse id.
   - Salva novamente no localStorage.
6) function exibirTarefas():
   - Limpa a <ul>.
   - Percorre as tarefas e cria <li> para cada uma:
       * Mostra texto da tarefa.
       * Se concluída, adiciona um estilo (ex.: tachado).
       * Adiciona botão "Concluir" (para alternar).
       * Adiciona botão "Remover".
   - Cada botão deve chamar sua função respectiva.
7) function limparTodas():
   - Zera o array tarefas.
   - Remove do localStorage.
   - Atualiza a exibição.
📌 Passo 3: Eventos
1) Clique no botão "Adicionar":
   - Pega o texto do input.
   - Se vazio, mostra alerta.
   - Caso contrário, chama adicionarTarefa().
   - Atualiza DOM com exibirTarefas().
   - Limpa o input.
2) Clique no botão "Limpar Todas":
   - Chama limparTodas().
📌 Passo 4: Inicialização
- Ao abrir a página:
   - Carregar tarefas do localStorage (carregarTarefas()).
   - Exibir no DOM (exibirTarefas()).
🎯 Exemplo de comportamento:
Usuário adiciona "Estudar JS":
<ul>
  <li>Estudar JS [Concluir] [Remover]</li>
</ul>
Usuário clica "Concluir":
<ul>
  <li><s>Estudar JS</s> [Concluir] [Remover]</li>
</ul>
Usuário clica "Remover":
<ul>
  <!-- lista vazia -->
</ul>
Usuário recarrega a página: tarefas continuam lá (porque foram salvas no localStorage).
📌 SOLID aplicado:
- carregarTarefas → SRP: leitura do localStorage.
- salvarTarefas → SRP: escrita no localStorage.
- adicionarTarefa → SRP: cria e adiciona uma nova tarefa.
- alternarConclusao → SRP: alterna status concluída.
- removerTarefa → SRP: remove uma tarefa específica.
- exibirTarefas → SRP: manipula DOM para mostrar lista.
- limparTodas → SRP: zera tudo.
- Eventos → coordenam o fluxo, sem responsabilidades extras.
*/
const CHAVE_TAREFAS = "tarefas";
let tarefas = [];

function carregarTarefas() {
    const tarefasSalvas = localStorage.getItem(CHAVE_TAREFAS);

    if (!tarefasSalvas) {
        return [];
    }

    return JSON.parse(tarefasSalvas);
}

function salvarTarefas() {
    localStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
}

function adicionarTarefa(texto) {
    const objeto = {id:Date.now(), texto, concluida:false};
    tarefas.push(objeto);
    salvarTarefas();
    exibirTarefas();
}

function alternarConclusao(id) {
    tarefas = tarefas.map(tarefa => {
        if (tarefa.id === id) {
            tarefa.concluida = !tarefa.concluida;
        }
        return tarefa;
    });
    salvarTarefas();
    exibirTarefas();

}

function removerTarefa(id) {
    tarefas = tarefas.filter(tarefa => tarefa.id !== id);
    salvarTarefas();
    exibirTarefas();
}

function exibirTarefas() {
    lista.textContent = "";

    tarefas.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.texto;

        if (item.concluida) {
            li.style.textDecoration = "line-through";
        }

        const concluir = document.createElement("button")
        concluir.textContent = "Concluir";
        concluir.addEventListener("click", () => alternarConclusao(item.id));

        const remover = document.createElement("button")
        remover.textContent = "Remover";
        remover.addEventListener("click", () => removerTarefa(item.id));

        li.appendChild(concluir);
        li.appendChild(remover);
        lista.appendChild(li);
    });
}

function limparTodas() {
    tarefas = [];
    localStorage.removeItem(CHAVE_TAREFAS);
    exibirTarefas()
}

const input = document.querySelector("#tarefa");
const botao = document.querySelector("#btnAdicionar");
const limpar = document.querySelector("#btnLimpar");
const lista = document.querySelector("#listaTarefas");

botao.addEventListener("click", () => {
    const valor = input.value;
    if (valor === "") {
        alert("Insira algo para continuar")
        return;
    }
    adicionarTarefa(valor);
    input.value = ""
});

limpar.addEventListener("click", () => {
    limparTodas();
})

tarefas = carregarTarefas();
exibirTarefas();

