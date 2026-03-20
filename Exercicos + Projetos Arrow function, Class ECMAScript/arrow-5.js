/* Enunciado: Exercício 5 — Arrow Functions + map + filter + reduce (nível avançado 2)
Objetivo:
Praticar Arrow Functions em estruturas mais complexas (objetos dentro de arrays)
e aplicar map, filter e reduce de forma encadeada para gerar relatórios por cliente.
Instruções:
1. Crie um array chamado "clientes" com os seguintes dados:
   [
     { nome: "Ana", compras: [120, 50, 300] },
     { nome: "Bruno", compras: [80, 20] },
     { nome: "Carla", compras: [900, 100, 200] },
     { nome: "Daniel", compras: [] },
     { nome: "Eduarda", compras: [150, 350] }
   ]
2. Crie uma função chamada "clientesComCompras" (usando Arrow Function)
   que retorne apenas os clientes que fizeram pelo menos uma compra (usando filter()).
3. Crie uma função chamada "totalPorCliente"
   que use map() + reduce() para gerar um novo array com o nome do cliente
   e o valor total gasto por ele.
4. Crie outra função chamada "clientesVIP"
   que filtre apenas os clientes cujo total de compras seja MAIOR que 500.
5. Exiba no console:
   - O array original de clientes
   - Os clientes que têm compras
   - O total de compras por cliente
   - Os clientes VIP (total > 500)
Dicas:
- Use const em todas as declarações (imutabilidade — ECMA 2025).
- Aplique SOLID:
  → uma função filtra,
  → outra calcula,
  → outra filtra novamente,
  → o console.log só exibe.
- Prefira arrow functions curtas, puras e com retorno implícito.
*/
const clientes =  [
    { nome: "Ana", compras: [120, 50, 300] },
    { nome: "Bruno", compras: [80, 20] },
    { nome: "Carla", compras: [900, 100, 200] },
    { nome: "Daniel", compras: [] },
    { nome: "Eduarda", compras: [150, 350] }
];

const clientesComCompras = () => clientes.filter(cliente => cliente.compras.length > 0 );

const totalPorCliente = clientesComCompras().map(cliente => ({
    nome: cliente.nome,
    totalPorCliente: cliente.compras.reduce((acumulador, valor) => acumulador + valor, 0)
}));

const clientesVIP = () => totalPorCliente.filter(cliente => cliente.totalPorCliente > 500);

console.log(clientes)
console.log(clientesComCompras());
console.log(totalPorCliente);
console.log(clientesVIP());
