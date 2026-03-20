/* Enunciado: Exercício 4 — Desestruturação de OBJETOS (intermediário)
Objetivo:
Combinar renomeação, valores padrão, campos aninhados e acesso a itens de array
dentro de objetos.
Dados:
const pedido = {
  id: 123,
  cliente: {
    nome: "Ana",
    endereco: { cidade: "Recife", uf: "PE" }
  },
  itens: [
    { sku: "MOU-01", nome: "Mouse",   qtd: 2, preco: 80  },
    { sku: "TEC-02", nome: "Teclado", qtd: 1, preco: 200 }
  ],
  status: "pago"
};
Instruções:
1) Extraia de 'pedido':
   - id e status (mesmos nomes);
   - cliente.nome como 'clienteNome';
   - cliente.endereco.cidade como 'cidade' e 'uf';
   - 'cep' de cliente.endereco com valor padrão "00000-000" (sem adicionar ao objeto).
   Exiba: id, status, clienteNome, cidade, uf, cep.
2) Do PRIMEIRO item (pedido.itens[0]), extraia:
   - sku como 'sku1', nome como 'item1', qtd como 'qtd1' (padrão 1), preco como 'preco1'.
   Exiba: sku1, item1, qtd1, preco1.
3) Do SEGUNDO item (pedido.itens[1]), extraia:
   - sku como 'sku2', nome como 'item2', qtd como 'qtd2' (padrão 1), preco como 'preco2'.
   Exiba: sku2, item2, qtd2, preco2.
4) Crie a função 'resumoPedido(p)' (arrow):
   - Dentro do corpo (não no parâmetro), use desestruturação para pegar:
     id, cliente.nome (como clienteNome), cidade e uf (de cliente.endereco).
   - Calcule 'total' somando (qtd * preco) de p.itens (pode usar reduce).
   - Retorne a string:
     `Pedido #<id> — Cliente: <clienteNome> — <cidade>/<uf> — Itens: <qtdTotal> — Total: R$ <total 2 casas>`
     (onde qtdTotal é a soma das quantidades).
   - Dica: formate total com toFixed(2).replace(".", ",").
5) Logs (fora da função):
   - Faça todos os console.log pedidos nos passos 1–3.
   - console.log( resumoPedido(pedido) ).
Regras:
- Use const para objetos/variáveis.
- Desestruture DENTRO do corpo da função (passo 4), não no parâmetro.
- Não use outros recursos novos além de desestruturação e métodos de array já vistos.
- Console.log apenas onde indicado.
*/
const pedido = {
  id: 123,
  cliente: {
    nome: "Ana",
    endereco: { cidade: "Recife", uf: "PE" }
  },
  itens: [
    { sku: "MOU-01", nome: "Mouse",   qtd: 2, preco: 80  },
    { sku: "TEC-02", nome: "Teclado", qtd: 1, preco: 200 }
  ],
  status: "pago",
};

const {id,status} = pedido;
const {cliente:{nome: clienteNome}} = pedido;
const {cliente: {endereco: {cidade, uf}}} = pedido;
const {cliente: {endereco: {cep = "00000-000"}}} = pedido;

console.log(id, status, clienteNome, cidade, uf, cep);

const {itens: [{sku: sku1, nome: item1, qtd: qtd1, preco: preco1}]} = pedido;
console.log(sku1, item1, qtd1, preco1);

const {itens: [{},{sku: sku2, nome: item2, qtd: qtd2, preco: preco2}]} = pedido;
console.log(sku2, item2, qtd2, preco2);

const resumoPedido = (p) => {
  const { id } = p;
  const { cliente: { nome: clienteNome, endereco: { cidade, uf } } } = p;

  const totais = p.itens.reduce((acc, valor) => {
    const qtd = Number(valor.qtd || 0);
    const preco = Number(valor.preco || 0);
    acc.qtdTotal += qtd;
    acc.total += qtd * preco;
    return acc;
  }, { qtdTotal: 0, total: 0 });

  const totalBR = totais.total.toFixed(2).replace(".", ",");

  return `Pedido #${id} — Cliente: ${clienteNome} — ${cidade}/${uf} — ` +
         `Itens: ${totais.qtdTotal} — Total: R$ ${totalBR}`;
};

console.log(resumoPedido(pedido));