🧭 Projeto Integrador — Painel de Produtividade do Usuário
🎯 Objetivo Geral

Desenvolver uma aplicação completa em JavaScript puro (Vanilla JS) integrando todos os conceitos estudados ao longo do módulo — desde funções e estruturas de repetição até manipulação do DOM, eventos, armazenamento local, BOM e tratamento de erros — aplicando os princípios SOLID de separação de responsabilidades e reutilização de código.

🧩 Descrição do Projeto

O projeto consiste em um Painel de Produtividade que simula uma pequena central de controle pessoal.
O usuário pode:

✅ Visualizar um relógio em tempo real e acompanhar o tempo ativo na sessão.
✅ Alterar e salvar seu nome personalizado.
✅ Adicionar, listar, abrir e remover links rápidos.
✅ Criar, concluir e remover tarefas pessoais com estatísticas dinâmicas.
✅ Visualizar informações do navegador e dispositivo (BOM).
✅ Controlar a sessão de uso, inclusive encerrando com redirecionamento automático.

Tudo é salvo em localStorage, permitindo que os dados persistam mesmo após recarregar a página.

🧠 Conceitos Aplicados
Conceito	Aplicação no Projeto
Funções e Estrutura de Repetição	Usadas em loops para exibir listas de links e tarefas.
Manipulação do DOM	Criação dinâmica de elementos (createElement, appendChild, textContent, innerHTML).
Eventos (addEventListener)	Captura de ações do usuário (cliques em botões, inputs).
Tratamento de Erros (try...catch)	Validação de URLs e campos vazios.
Armazenamento Local (localStorage)	Salvamento e recuperação de dados de tarefas, links, nome e tempo de sessão.
BOM (Browser Object Model)	Acesso às informações de tela, idioma, URL e controle de histórico (back, forward).
Funções Temporais (setInterval / setTimeout)	Controle de relógio, contador de sessão e mensagens temporárias.
Princípios SOLID (SRP)	Cada função possui apenas uma responsabilidade.
UX e Mensagens Temporárias	Sistema de notificações automáticas com setTimeout.
🧱 Estrutura do Projeto
📂 Arquivos principais
/projeto/
│
├── index.html
├── script.js
└── style.css (opcional)

🧩 Funcionalidades por Módulo
🕒 1. Relógio e Sessão

Atualiza o horário em tempo real (setInterval).

Conta o tempo de sessão do usuário e salva no localStorage.

Reinicia e zera o contador ao encerrar a sessão.

Exibe mensagens temporárias e redireciona automaticamente ao Google após o logout.

👤 2. Nome do Usuário

Permite inserir e salvar o nome.

Valida campos vazios com alerta amigável.

Atualiza instantaneamente o DOM e o localStorage.

🔗 3. Links Rápidos

Adiciona novos links com nome e URL.

Valida se o link começa com http:// ou https://.

Abre em nova aba.

Remove individualmente ou limpa todos.

Dados persistem via localStorage.

📝 4. Tarefas

Cria novas tarefas e exibe em lista dinâmica.

Possibilidade de marcar como concluída (risco de linha).

Exclui tarefas individualmente.

Calcula estatísticas automáticas: total, concluídas, abertas e percentual de progresso.

💻 5. Informações do Navegador (BOM)

Mostra dados do dispositivo:

Largura e altura da tela e janela.

Profundidade de cor.

Idioma do navegador.

URL atual.

Inclui botões de navegação (Voltar, Avançar, Ir para o Google).

🧮 Estrutura de Dados no LocalStorage
Chave	Conteúdo
nomeUsuario	String (nome salvo do usuário)
tempoSessao	Número (segundos da sessão)
linksRapidos	Array de objetos { id, nome, url }
tarefas	Array de objetos { id, texto, concluida }
🧩 Organização das Funções (SOLID - SRP)
Função	Responsabilidade
carregar / salvar / remover	Lidar com armazenamento local.
iniciarRelogio	Atualizar o relógio em tempo real.
iniciarSessao	Controlar o tempo de sessão.
zerarSessao	Reiniciar contador de sessão.
encerrarSessao	Encerrar sessão e redirecionar.
alterarNome	Atualizar nome do usuário.
validarURL	Garantir formato correto de URLs.
adicionarLink / removerLink / limparLinks	CRUD de links rápidos.
adicionarTarefa / removerTarefa / alternarConclusao	CRUD de tarefas.
exibirTarefas / exibirLinks	Renderizar listas no DOM.
calcularEstatisticas	Atualizar informações de tarefas.
obterInforNavegador / exibirInfoNavegador	Exibir dados do BOM.
exibirMensagem	Mostrar alertas temporários.
🧰 Tecnologias Utilizadas

HTML5 — estrutura semântica e layout do painel.

CSS3 (opcional) — para estilização moderna.

JavaScript (ES6+) — manipulação de DOM, lógica, eventos e armazenamento.

LocalStorage API — persistência de dados local.

BOM (Browser Object Model) — acesso a propriedades da janela, histórico e URL.

🧾 Boas Práticas Aplicadas

✅ Funções puras e bem nomeadas.
✅ Reaproveitamento de código (sem repetições desnecessárias).
✅ Separação clara entre lógica e manipulação visual.
✅ Validação e tratamento de erros.
✅ Uso de const e let em vez de var.
✅ Organização e comentários descritivos.
✅ Responsividade e compatibilidade com navegadores modernos.

🧠 Aprendizados Consolidados

Como criar e manipular elementos no DOM dinamicamente.

Como reagir a eventos do usuário de forma modular.

Como usar localStorage para persistir dados de diferentes estruturas.

Como utilizar setInterval e setTimeout para relógios, contadores e timers.

Como lidar com erros e fornecer feedback ao usuário.

Como aplicar princípios SOLID em um projeto real.

Como integrar diferentes conceitos JavaScript em um único ecossistema funcional.

🏁 Resultado Final Esperado

Um painel interativo e persistente, que combina produtividade, personalização e informações de sistema — demonstrando domínio total de JavaScript moderno, DOM, BOM e LocalStorage.