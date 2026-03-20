/* Mini-Projeto Integrador — Arrow Functions + DOM + Eventos + Filtros + Ordenação + localStorage
Padrões: ECMA 2025 + SOLID
🎯 Objetivo:
Construir um mini “Gestor de Produtos” com as funcionalidades:
- Adicionar produtos { nome, preco }
- Listar produtos no DOM
- Editar e Remover
- Filtrar por preço mínimo
- Ordenar por: "nome A→Z", "preço ↑", "preço ↓"
- Calcular Total dos preços
- Persistir tudo no localStorage
Requisitos mínimos de HTML (obrigatório):
- <input id="nome" type="text" placeholder="Nome do produto">
- <input id="preco" type="number" placeholder="Preço">
- <button id="salvar">Adicionar Produto</button>
- <hr>
- <input id="filtroMin" type="number" placeholder="Mín. preço">
- <select id="ordenarPor">
    <option value="">Sem ordenação</option>
    <option value="nome-asc">Nome (A→Z)</option>
    <option value="preco-asc">Preço (↑)</option>
    <option value="preco-desc">Preço (↓)</option>
  </select>
- <button id="aplicarFiltros">Aplicar Filtros/Ordenação</button>
- <ul id="lista"></ul>
- <p id="total">Total: R$ 0,00</p>
Dados / Estado (em memória):
- produtos: Array de objetos [{ nome: string, preco: number }]
- indiceEdicao: null | number  // null = adicionando, number = índice em edição
Funcionalidades obrigatórias:
1) Adicionar:
   - Ler inputs (nome, preco) e validar (nome não vazio, preco > 0).
   - Se NÃO estiver em edição → push no array.
   - Se estiver em edição → atualizar o item no índice.
   - Limpar inputs e focar no #nome após salvar.
2) Listar (renderizar DOM):
   - Montar <li> “{nome} — R${preco}” para cada item do array.
   - Cada <li> deve conter botões “Editar” e “Remover”.
   - Preço sempre com duas casas decimais.
3) Editar:
   - Ao clicar “Editar”, preencher os inputs com os dados do item.
   - Mudar o texto do botão principal para “Salvar Alterações”.
   - Ao salvar, substituir o item no mesmo índice e voltar o texto do botão para “Adicionar Produto”.
4) Remover:
   - Remover o item pelo índice.
   - Atualizar a lista imediatamente.
5) Persistência (localStorage):
   - Salvar o array de produtos a cada adição, edição e remoção.
   - Carregar do localStorage ao iniciar a aplicação.
6) Filtro e Ordenação:
   - Filtro: se #filtroMin tiver valor N, mostrar somente itens com preco >= N.
   - Ordenação:
     • "nome-asc": ordenar alfabeticamente por nome (A→Z).
     • "preco-asc": ordenar por preco crescente.
     • "preco-desc": ordenar por preco decrescente.
   - Aplicar filtro/ordenação ao clicar no botão “Aplicar Filtros/Ordenação”.
   - A lista renderizada deve refletir o resultado filtrado/ordenado.
   - O Total deve considerar a lista atual exibida (pós filtro/ordem).
7) Total:
   - Calcular a soma dos preços dos itens exibidos.
   - Exibir no elemento #total (formato monetário com 2 casas).
Estrutura sugerida (SOLID: responsabilidades únicas) — nomes de funções:
- lerInputs              // lê e retorna { nome, preco }
- validarProduto         // valida dados
- limparInputs           // limpa campos e foca no #nome
- formatarPreco          // retorna string "R$ 0,00"
- salvarNoStorage        // grava produtos no localStorage
- carregarDoStorage      // carrega produtos do localStorage
- renderLista            // renderiza <ul> com botões Editar/Remover
- renderTotal            // calcula e mostra o total da lista visível
- prepararEdicao(index)  // carrega dados nos inputs e seta indiceEdicao
- salvar                 // coordena Adicionar/Editar (usa ler/validar/limpar/render/persistir)
- remover(index)         // remove item e atualiza/persiste
- aplicarFiltrosOrdenacao// lê #filtroMin e #ordenarPor e produz a “lista exibida”
- atualizarTela          // orquestra renderLista + renderTotal da “lista exibida”
- bindEventos            // registra os addEventListener
- init                   // ponto de entrada: carrega storage, bind, atualizarTela
* Todas as funções devem ser Arrow Functions (ECMA 2025).
* Usar const/let (proibido var).
Restrições:
- Não usar bibliotecas externas.
- Não misturar responsabilidades (ex.: função de render não valida).
- Não fazer console.log dentro de funções de renderização (apenas debug em pontos centrais).
- Explicar em comentário se usar alguma função nova de Array além do já visto (ex.: splice).
Critérios de aceitação (o que vou testar):
- Ao abrir a página, carregar do localStorage e renderizar.
- Adicionar produto válido → aparece na lista, persiste e limpa inputs.
- Editar → inputs preenchem, botão muda para “Salvar Alterações”, item é atualizado no mesmo índice.
- Remover → item sai da lista, persiste.
- Filtro/Ordenação → alteram a lista exibida e o Total acompanha.
- Total sempre exibe soma correta dos itens visíveis.
- Refresh da página mantém dados (persistência ok).
- Código segue SOLID (funções pequenas, nomes claros) e ECMA 2025 (arrow, const/let).
Casos de teste rápidos:
- Adicionar: (“Mouse”, 80) → aparece como “R$ 80,00”.
- Adicionar: (“Teclado”, 200) → total = 280,00.
- Editar “Mouse” para 90 → total = 290,00.
- Remover “Teclado” → total = 90,00.
- Filtro (min=100) → lista mostra apenas itens >= 100.
- Ordenação “nome-asc” e “preco-desc” funcionam corretamente.
Dicas rápidas:
- Mantenha “state” simples: { produtos, indiceEdicao }.
- “aplicarFiltrosOrdenacao” deve produzir um array derivado da fonte (state.produtos) sem mutá-la.
- “atualizarTela” recebe a lista derivada e chama renderLista + renderTotal.
- Use template literals e toFixed(2).replace(".", ",") para preço.
Entregáveis:
- index.html
- app.js
- (Opcional) style.css com estilos simples
*/
const CHAVE_PRODUTOS = "produtos";
const produtos = [];
let indiceEdicao = null;

const lerInputs = () => {
   const nome = document.querySelector("#nome").value.trim();
   const preco = Number(document.querySelector("#preco").value);

   return {nome, preco};
}

const validarProduto = ({nome, preco}) => Boolean(nome) && Number.isFinite(preco) && preco > 0;

const limparInputs = () => {
   document.querySelector("#nome").value = "";
   document.querySelector("#preco").value = "";
   document.querySelector("#nome").focus();

}

const formatarPreco = valor => `R$ ${Number(valor).toFixed(2).replace(".", ",")}`;

const carregarDoStorage = () => {
   const carregar = localStorage.getItem(CHAVE_PRODUTOS);
   const dados = carregar ? JSON.parse(carregar) : [];

   produtos.splice(0, produtos.length, ...dados);
}

const salvarNoStorage = () => localStorage.setItem(CHAVE_PRODUTOS,JSON.stringify(produtos));

const obterListaExibida = () => {
  const min = Number(document.querySelector("#filtroMin").value);
  const ordenarPor = document.querySelector("#ordenarPor").value;

  let lista = produtos.filter(p => (Number.isFinite(min) && min > 0 ? p.preco >= min : true));

  const byNomeAsc = (a, b) => a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" });
  const byPrecoAsc = (a, b) => a.preco - b.preco;
  const byPrecoDesc = (a, b) => b.preco - a.preco;

  switch (ordenarPor) {
    case "nome-asc":
      lista = [...lista].sort(byNomeAsc);
      break;
    case "preco-asc":
      lista = [...lista].sort(byPrecoAsc);
      break;
    case "preco-desc":
      lista = [...lista].sort(byPrecoDesc);
      break;
    default:
      break;
  }

  return lista;
};
const renderLista = (listaExibida) => {
   const lista = document.querySelector("#lista");
   lista.innerHTML = "";

   listaExibida.forEach((item) => {
      const indexFonte = produtos.indexOf(item);

      const li = document.createElement("li");
      li.textContent = `${item.nome} - ${formatarPreco(item.preco)}`;

      const btnEditar = document.createElement("button");
      btnEditar.textContent = "Editar";
      btnEditar.addEventListener("click", () => prepararEdicao(indexFonte));

      const btnRemover = document.createElement("button");
      btnRemover.textContent = "Remover";
      btnRemover.addEventListener("click", () => remover(indexFonte));

      li.appendChild(btnEditar);
      li.appendChild(btnRemover);
      lista.appendChild(li);
   })

}

const renderTotal = (listaExibida) => {
  const total = listaExibida.reduce((acc, p) => acc + Number(p.preco), 0);
  document.querySelector("#total").textContent = `Total: ${formatarPreco(total)}`;
};

const prepararEdicao = (index) => {
  const p = produtos[index];
  document.querySelector("#nome").value = p.nome;
  document.querySelector("#preco").value = p.preco;
  indiceEdicao = index;
  document.querySelector("#salvar").textContent = "Salvar Alterações";
};

const salvar = () => {
   const produto = lerInputs();

   if (!validarProduto(produto)) {
      alert("Preencha um nome e um preço maior que 0.");
      return;
   }

   if (indiceEdicao !== null) {
      // Atualiza no mesmo índice (edição)
      produtos[indiceEdicao] = produto;
      indiceEdicao = null;
      document.querySelector("#salvar").textContent = "Adicionar Produto";
   } else {
      // Inclusão
      produtos.push(produto);
   }

   salvarNoStorage();
   atualizarTela();
   limparInputs();
}


const remover = (index) => {
   produtos.splice(index, 1);
   salvarNoStorage();
   atualizarTela();
}

const aplicarFiltrosOrdenacao = () => {
   atualizarTela();
}

const atualizarTela = () => {
   const listaExibida = obterListaExibida();
   renderLista(listaExibida);
   renderTotal(listaExibida);
}

const bindEventos = () => {
   document.querySelector("#salvar").addEventListener("click", salvar);
   document.querySelector("#aplicarFiltros").addEventListener("click", aplicarFiltrosOrdenacao);
}

const init = () => {
  carregarDoStorage();
  bindEventos();
  atualizarTela();
};

document.addEventListener("DOMContentLoaded", init);
