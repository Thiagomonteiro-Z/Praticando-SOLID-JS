/* Enunciado: Exercício 6 — sort + reduce + map (misturando 3)
Objetivo:
Gerar um relatório de vendas com ordenação por quantidade vendida,
e calcular indicadores (faturamento total e ticket médio).
Dados de entrada:
Crie um array "catalogo" com os objetos:
[
  { nome: "Mouse",    preco: 80,   vendidos: 12 },
  { nome: "Teclado",  preco: 200,  vendidos: 4  },
  { nome: "Cabo",     preco: 50,   vendidos: 0  },
  { nome: "Monitor",  preco: 1200, vendidos: 7  },
  { nome: "Headset",  preco: 350,  vendidos: 2  }
]
Instruções:
1) Crie um novo array "vendidosOk" contendo apenas os itens com vendidos > 0.
   (use filter)
2) Ordene "vendidosOk" por quantidade vendida DECRESCENTE (maior primeiro).
   (use sort();)
3) Gere um array "linhas" usando map(), no formato de string:
   "Mouse — qtd: 12 — R$ 80,00 — subtotal: R$ 960,00"
   • subtotal = preco * vendidos
   • Formate preços com toFixed(2).replace(".", ",")
4) Calcule:
   • "faturamentoTotal": soma de (preco * vendidos) de todos os itens de "vendidosOk" (use reduce)
   • "totalUnidades": soma de vendidos de todos os itens de "vendidosOk" (use reduce)
   • "ticketMedio": faturamentoTotal / totalUnidades
     - Se "totalUnidades" for 0, o ticket deve ser 0 (evitar divisão por zero).
5) Exiba no console:
   - O array original "catalogo"
   - O array "vendidosOk" já ordenado desc por vendidos
   - O array "linhas" (as strings formatadas)
   - "faturamentoTotal", "totalUnidades" e "ticketMedio" (formatados como R$ quando for valor em dinheiro)
Regras (ECMA 2025 + SOLID):
- Use const para arrays e funções.
- Não misture console.log dentro das funções auxiliares (se criar); exiba fora.
- Lembre: sort() muta o array — por isso, se for ordenar, faça em um array já filtrado.
Dicas TDAH (passos curtos):
- Faça em blocos: (1) filter → (2) sort → (3) map → (4) reduce → (5) logs.
- Comente cada linha importante dizendo o “porquê”.
Desafio opcional (sem conceito novo):
- Crie uma variável "top2" pegando os dois itens com maior "vendidos" (acessando [0] e [1], e filtrando undefined com .filter(Boolean)).
- Exiba "top2" no console.
*/
const catalogo = [
  { nome: "Mouse",    preco: 80,   vendidos: 12 },
  { nome: "Teclado",  preco: 200,  vendidos: 4  },
  { nome: "Cabo",     preco: 50,   vendidos: 0  },
  { nome: "Monitor",  preco: 1200, vendidos: 7  },
  { nome: "Headset",  preco: 350,  vendidos: 2  }
];

const vendidosOk = catalogo.filter(vendido => vendido.vendidos > 0);

const ordemDecrescente = vendidosOk.sort((a,b) => b.vendidos - a.vendidos);

const formatar = valor => `R$ ${Number(valor).toFixed(2).replace(".", ",")}`;

const linhas = ordemDecrescente.map(item => {
  const subtotal = item.preco * item.vendidos;       
  return `${item.nome} — qtd: ${item.vendidos} — ${formatar(item.preco)} — subtotal: ${formatar(subtotal)}`;
});

const faturamentoTotal = vendidosOk.reduce((acumulador, valor) => acumulador + (valor.preco * valor.vendidos), 0);

const totalUnidades = vendidosOk.reduce((acumulador, valor) => acumulador + valor.vendidos, 0);

const ticketMedio = totalUnidades > 0 ? (faturamentoTotal / totalUnidades) : 0;

console.log(catalogo);
console.log(vendidosOk);
console.log(linhas);
console.log(formatar(faturamentoTotal));
console.log(totalUnidades);
console.log(formatar(ticketMedio));
