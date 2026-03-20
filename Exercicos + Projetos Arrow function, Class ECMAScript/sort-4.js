/* Enunciado: Exercício 4 — sort + filter + reduce (misturando)
Objetivo:
Usar sort() junto com filter() e reduce() para gerar um mini-relatório.
Instruções:
1) Crie um array "vendas" com:
   [
     { produto: "Notebook", valor: 3500, vendido: true },
     { produto: "Mouse", valor: 80, vendido: false },
     { produto: "Teclado", valor: 200, vendido: true },
     { produto: "Monitor", valor: 1200, vendido: true },
     { produto: "Cabo HDMI", valor: 50, vendido: false }
   ]
2) Filtre apenas as vendas realizadas (vendido === true) em "vendasOk".
3) Ordene "vendasOk" por valor DECRESCENTE (maior valor primeiro) usando sort((a,b)=>b.valor - a.valor).
4) Em seguida, use .filter(Boolean) para remover undefined caso vendasOk tenha menos de 3 itens.
   - Dica: use forEach com contador OU simplesmente acesse pelos índices [0], [1], [2] verificando se existem.
5) Calcule o total dos valores de "vendasOk" (reduce) e salve em "totalVendido".
6) Exiba no console:
   - A lista "vendasOk" (produto - valor, já ordenada por valor desc)
   - A lista "top3"
   - O "totalVendido"
Regras:
- Use const para arrays e funções.
- Não misture console.log dentro das funções (se criar funções auxiliares); exiba fora.
- Lembre: sort() muta o array — aqui não tem problema.
*/
const vendas = [
    { produto: "Notebook", valor: 3500, vendido: true },
    { produto: "Mouse", valor: 80, vendido: false },
    { produto: "Teclado", valor: 200, vendido: true },
    { produto: "Monitor", valor: 1200, vendido: true },
    { produto: "Cabo HDMI", valor: 50, vendido: false }
];

const vendasOk = vendas.filter(venda => venda.vendido === true).sort((a,b) => b.valor - a.valor);

const top3 = [
  vendasOk[0],
  vendasOk[1],
  vendasOk[2]
].filter(Boolean);

const totalVendido = vendasOk().reduce((acumulador, venda) => acumulador + venda.valor, 0);

console.log(vendasOk);
console.log(top3);
console.log(totalVendido);
