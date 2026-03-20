/* Enunciado: Exercício 7 — reduce + resumo final + SOLID
Você tem o array de clientes com valores de compras:
let clientes = [
  { nome: "Ana", compras: [200, 150, 400] },
  { nome: "Bruno", compras: [50, 30] },
  { nome: "Carlos", compras: [500, 700, 100] },
  { nome: "Daniela", compras: [300] }
];
👉 O que deve fazer:
1. Criar uma função calcularTotal(compras) que usa reduce para somar todas as compras.
2. Criar uma função criarResumo(cliente) que retorna:
   { nome: "Ana", total: 750 }
3. Usar map para transformar todos os clientes em resumos.
4. Usar forEach para mostrar no console:
   Cliente: Ana | Total gasto: 750
5. Usar reduce para calcular o total geral de todas as compras e mostrar no console:
   "Total geral: XXXX"
🎯 Saída esperada:
Cliente: Ana | Total gasto: 750
Cliente: Bruno | Total gasto: 80
Cliente: Carlos | Total gasto: 1300
Cliente: Daniela | Total gasto: 300
Total geral: 2430
*/
let clientes = [
  { nome: "Ana", compras: [200, 150, 400] },
  { nome: "Bruno", compras: [50, 30] },
  { nome: "Carlos", compras: [500, 700, 100] },
  { nome: "Daniela", compras: [300] }
];

function calcularTotal(compras) {
    let soma = compras.reduce ((acumular,compra) => acumular + compra, 0);

    return soma;
}

function criarResumo(cliente) {
    return {nome: cliente.nome, total: calcularTotal(cliente.compras)};
}

function somarTotais(acumulador, cliente) {
    return acumulador + cliente.total;
}

let resumo = clientes.map(criarResumo);
    resumo.forEach(cliente => {
        console.log(`Cliente: ${cliente.nome} | Total gasto: ${cliente.total}`)
    });

let total = resumo.reduce(somarTotais,0);
console.log(`Total geral: ${total}`);