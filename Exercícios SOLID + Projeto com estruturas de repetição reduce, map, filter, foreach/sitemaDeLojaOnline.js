/*Enunciado: Criar os dados iniciais:
Um array de produtos, cada um com nome e preco.
Um array de clientes, cada cliente com nome e um array compras que guarda os valores de suas compras.
Exemplo:
let clientes = [
  { nome: "Ana", compras: [200, 150, 400] },
  { nome: "Bruno", compras: [50, 30] },
  { nome: "Carlos", compras: [500, 700, 100] },
  { nome: "Daniela", compras: [300] }
];
2. Criar as funções:
calcularTotal(compras) → recebe o array de compras de um cliente e usa reduce para somar.
criarResumo(cliente) → recebe um cliente e retorna:
{ nome: "Ana", total: 750 }
mostrarResumo(resumo) → recebe o resumo e mostra no console:
Cliente: Ana | Total gasto: 750
filtrarClientesVIP(clientesResumo) → retorna só os clientes que gastaram mais de 500 (com filter).
calcularTotalGeral(acumulador,resumo) → retorna o valor total gasto por todos os clientes juntos (com reduce).
3. Fluxo principal:
Usar map para transformar os clientes em resumos.
Usar forEach para mostrar cada resumo no console.
Usar filter para criar um novo array apenas com os clientes VIP (total > 500).
Usar reduce para calcular o total geral gasto por todos.
🎯 Saída esperada no console
Cliente: Ana | Total gasto: 750
Cliente: Bruno | Total gasto: 80
Cliente: Carlos | Total gasto: 1300
Cliente: Daniela | Total gasto: 300
--- Clientes VIP ---
[
  { nome: "Ana", total: 750 },
  { nome: "Carlos", total: 1300 }
]
--- Total geral gasto ---
2430
*/
// Lista de clientes e suas compras
let clientes = [
  { nome: "Ana", compras: [200, 150, 400] },
  { nome: "Bruno", compras: [50, 30] },
  { nome: "Carlos", compras: [500, 700, 100] },
  { nome: "Daniela", compras: [300] }
];

// Função que soma todas as compras de um cliente
function calcularTotal(compras) {
    let soma = compras.reduce((acumular, compra) => acumular + compra, 0);
    return soma;
}

// Função que cria um resumo de cada cliente com nome e total gasto
function criarResumo(cliente) {
    return { nome: cliente.nome, total: calcularTotal(cliente.compras) };
}

// Função que exibe no console o resumo formatado
function mostrarResumo(resumo) {
    console.log(`Cliente: ${resumo.nome} | Total gasto: ${resumo.total}`);
}

// Função que retorna apenas clientes com gasto maior que 500
function filtrarClientesVIP(clientesResumo) {
    return clientesResumo.total > 500;
}

// Função que soma o total gasto de todos os clientes
function calcularTotalGeral(acumulador, resumo) {
    return acumulador + resumo.total;
}

// Transforma clientes em resumos usando map
let resumo = clientes.map(criarResumo);

// Mostra cada resumo no console usando forEach
resumo.forEach(mostrarResumo);

// Filtra apenas os clientes VIP
let resultadoFiltrado = resumo.filter(filtrarClientesVIP);
console.log("--- Clientes VIP ---");
console.log(resultadoFiltrado);

// Calcula o total geral gasto por todos os clientes
let total = resumo.reduce(calcularTotalGeral, 0);
console.log("--- Total geral gasto ---");
console.log(total);


//Nesse pequeno projeto,
// eu gerei alguns comentários para fixar melhor o que cada questão faz para fixar o conteúdo.