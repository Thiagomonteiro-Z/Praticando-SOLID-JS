/* Enunciado: Exercício 4 — Arrow Functions + map + filter + reduce (nível avançado)
Objetivo:
Usar Arrow Functions para manipular arrays de objetos com os métodos map, filter e reduce.
Você vai simular um pequeno relatório de vendas aplicando cálculos e filtros encadeados.
Instruções:
1. Crie um array chamado "vendas" com os seguintes objetos:
   [
     { produto: "Notebook", valor: 3500, vendido: true },
     { produto: "Mouse", valor: 80, vendido: false },
     { produto: "Teclado", valor: 200, vendido: true },
     { produto: "Monitor", valor: 1200, vendido: true },
     { produto: "Cabo HDMI", valor: 50, vendido: false }
   ]
2. Use o método filter() com Arrow Function para criar um novo array "vendasRealizadas"
   contendo apenas os produtos vendidos (vendido === true).
3. Use o método map() para criar um novo array "valoresComTaxa"
   onde cada valor das vendas realizadas seja acrescido de 10% (simulando taxa de serviço).
4. Use o método reduce() para calcular o total final de todas as vendas (com taxa incluída).
5. Exiba no console:
   - O array original
   - As vendas realizadas
   - Os valores com taxa
   - O total final das vendas
Dicas:
- Use const em todas as declarações (imutabilidade — ECMA 2025).
- Aplique SOLID:
  → Uma função para filtrar,
  → Uma para aplicar a taxa,
  → Uma para somar,
  → E o console.log apenas exibe.
- Use Arrow Functions curtas e legíveis (retorno implícito onde possível).
*/
const vendas = [
    {produto: "Notebook", valor: 3500, vendido: true },
    {produto: "Mouse", valor: 80, vendido: false },
    {produto: "Teclado", valor: 200, vendido: true },
    {produto: "Monitor", valor: 1200, vendido: true },
    {produto: "Cabo HDMI", valor: 50, vendido: false },
];

const vendasRealizadas = () => vendas.filter(venda => venda.vendido === true);

const valoresComTaxa = vendasRealizadas().map(taxa => ({
    nome: taxa.produto,
    valoresComTaxa: taxa.valor * 1.1,
    vendido: taxa.vendido
}));

const total = valoresComTaxa.reduce((acumulador, venda) => acumulador + venda.valoresComTaxa, 0);

console.log("Produtos Vendidos", vendasRealizadas());
console.log("Valores com a taxa ", valoresComTaxa);
console.log("Valor Total:", total.toFixed(2));

