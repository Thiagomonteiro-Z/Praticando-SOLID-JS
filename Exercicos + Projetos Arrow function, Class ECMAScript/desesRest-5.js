/* Enunciado: Exercício 5 — Desestruturação (OBJETOS + ARRAYS) — Mini relatório de vendas
Objetivo:
Praticar desestruturação de objetos e arrays juntos, com:
- renomeação,
- valores padrão,
- campos aninhados,
- captura do resto (...rest) APENAS em arrays.
Dados:
Crie o array "pedidos" (pode copiar este):
const pedidos = [
  {
    id: 101,
    cliente: { nome: "Ana", endereco: { cidade: "Recife", uf: "PE" } },
    itens: [
      { sku: "MOU-01", nome: "Mouse",   qtd: 2,   preco: 80,  desconto: 0 },
      { sku: "TEC-02", nome: "Teclado", qtd: 1,   preco: 200 } // sem desconto
    ],
    status: "pago"
  },
  {
    id: 102,
    cliente: { nome: "Bruno", endereco: { cidade: "São Paulo", uf: "SP" } },
    itens: [
      { sku: "MON-01", nome: "Monitor", qtd: 1,   preco: 1200, desconto: 5 },
      { sku: "CAB-01", nome: "Cabo",    qtd: 3,   preco: 50,   desconto: 0 }
    ],
    status: "emitido"
  }
];
Instruções (passo a passo):
1) Pegue do PRIMEIRO pedido (pedidos[0]) os campos:
   - id (mesmo nome),
   - cliente.nome como "clienteNome",
   - cliente.endereco.cidade como "cidade" e "uf".
   Faça console.log com esses quatro valores.
2) Ainda do PRIMEIRO pedido, pegue os DOIS primeiros itens com desestruturação de array:
   - const [primeiroItem, segundoItem, ...restantes] = pedidos[0].itens
   Exiba no console o tamanho de "restantes" (deve ser 0 para este caso).
3) Crie a função arrow "subtotalItem(item)":
   - Dentro do corpo (não no parâmetro), use desestruturação para obter:
     nome, qtd (padrão 1), preco (padrão 0), desconto (padrão 0).
   - Calcule subtotal = qtd * preco * (1 - desconto/100).
   - Retorne um objeto com { nome, subtotal }.
   (Responsabilidade única: calcular o subtotal de 1 item.)
4) Crie a função arrow "resumo(p)":
   - Dentro do corpo (não no parâmetro), desestruture:
     id, cliente.nome como "clienteNome",
     cliente.endereco.cidade como "cidade", e "uf".
   - Para os itens: pegue "itens" via desestruturação do objeto "p" e:
     • Some "qtdTotal" = soma das quantidades (use forEach, map+reduce, ou reduce direto).
     • Some "total" = soma dos subtotais de cada item (use subtotalItem para cada um).
   - Retorne a string:
     `Pedido #<id> — Cliente: <clienteNome> — <cidade>/<uf> — Itens: <qtdTotal> — Total: R$ <total 2 casas>`
     (formate com toFixed(2).replace(".", ",")).
5) Crie a função arrow "relatorioPedidos(lista)":
   - Recebe o array "pedidos".
   - Retorna um NOVO array de strings chamando resumo(p) para cada pedido.
6) Logs (fora das funções):
   - Faça os console.log do passo 1 e 2.
   - console.log( relatorioPedidos(pedidos) )
Regras (ECMA 2025 + SOLID):
- Use const para arrays/objetos/funções.
- Desestruture DENTRO do corpo das funções (não no parâmetro).
- Nada de "this", nada de recursos ainda não vistos. Sem optional chaining.
- Uma função = uma responsabilidade. Sem console.log dentro das funções auxiliares.
*/
const pedidos = [
  {
    id: 101,
    cliente: { nome: "Ana", endereco: { cidade: "Recife", uf: "PE" } },
    itens: [
      { sku: "MOU-01", nome: "Mouse",   qtd: 2,   preco: 80,  desconto: 0 },
      { sku: "TEC-02", nome: "Teclado", qtd: 1,   preco: 200 } 
    ],
    status: "pago"
  },
  {
    id: 102,
    cliente: { nome: "Bruno", endereco: { cidade: "São Paulo", uf: "SP" } },
    itens: [
      { sku: "MON-01", nome: "Monitor", qtd: 1,   preco: 1200, desconto: 5 },
      { sku: "CAB-01", nome: "Cabo",    qtd: 3,   preco: 50,   desconto: 0 }
    ],
    status: "emitido"
  }
];

const [{id, cliente: {nome: clienteNome, endereco:{cidade, uf}}}] = pedidos;
console.log(id, clienteNome, cidade, uf);

const [primeiroItem, segundoItem, ...restantes] = pedidos[0].itens;
console.log(restantes.length);

const subtotalItem = (item) => {
    const {nome, qtd = 1, preco = 0, desconto = 0} = item;
    const subtotal = qtd * preco * (1 - desconto / 100);

    return {nome, subtotal};
};

const resumo = (p) => {
  const { id, cliente: { nome: clienteNome, endereco: { cidade, uf } }, itens } = p;

  const qtdTotal = itens.reduce((acc, it) => acc + (it.qtd ?? 1), 0);

  const total = itens.reduce((acc, it) => acc + subtotalItem(it).subtotal, 0);

  const totalBR = total.toFixed(2).replace(".", ",");
  return `Pedido #${id} — Cliente: ${clienteNome} — ${cidade}/${uf} — Itens: ${qtdTotal} — Total: R$ ${totalBR}`;
};

const relatorioPedidos = (lista) => lista.map((p) => resumo(p));

console.log(relatorioPedidos(pedidos));