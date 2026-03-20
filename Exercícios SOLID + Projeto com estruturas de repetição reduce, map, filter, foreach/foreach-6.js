/* 
Enunciado — Exercício 6 (forEach + soma + SOLID)
Você tem uma lista de pedidos de um restaurante, onde cada pedido tem o nome do prato e o valor:
let pedidos = [
  { prato: "Pizza", valor: 40 },
  { prato: "Hambúrguer", valor: 25 },
  { prato: "Refrigerante", valor: 8 },
  { prato: "Sobremesa", valor: 15 }
];
O que deve fazer:
1. Criar uma função mostrarPedido(pedido) que mostre no console:
   "Prato: Pizza | Valor: R$ 40,00"
2. Criar uma função somarValores(pedidos) que percorra todos os pedidos e retorne o valor total.
3. Usar forEach para:
   - Exibir todos os pedidos com mostrarPedido()
   - Exibir no final: "Valor total: R$ 88,00"
🎯 Saída esperada no console:
Prato: Pizza | Valor: R$ 40,00
Prato: Hambúrguer | Valor: R$ 25,00
Prato: Refrigerante | Valor: R$ 8,00
Prato: Sobremesa | Valor: R$ 15,00
Valor total: R$ 88,00
*/
let pedidos = [
  { prato: "Pizza", valor: 40 },
  { prato: "Hambúrguer", valor: 25 },
  { prato: "Refrigerante", valor: 8 },
  { prato: "Sobremesa", valor: 15 }
];

function mostrarPedido(pedido) {
    console.log(`Prato: ${pedido.prato} | Preço: R$ ${pedido.valor.toFixed(2).replace(".", ",")}`);
}

function somarValores(pedidos) {
    let total = 0;
    pedidos.forEach(pedido => {
        total += pedido.valor;
    });

    return total;
}

pedidos.forEach(mostrarPedido);

let total = somarValores(pedidos);
console.log(`Valor total: R$ ${total.toFixed(2).replace(".", ",")}`);
