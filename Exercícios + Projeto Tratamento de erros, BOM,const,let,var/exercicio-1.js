/* Enunciado:
Você vai refatorar um pequeno módulo de “pedido” escolhendo corretamente entre const e let.
Regras:
1) Crie constantes para valores que NÃO mudam:
   - TAXA_SERVICO = 0.1  (10%)
   - DESCONTO_PADRAO = 0.05 (5%)
   - CATEGORIA_PADRAO = "GERAL"
2) Crie variáveis (let) para valores que MUDAM ao longo do fluxo:
   - quantidadeEmEstoque (começa em 30 e será decrementada ao confirmar o pedido)
   - total (será calculado e pode ser reatribuído ao aplicar desconto)
3) Crie as funções (SRP - cada uma com uma responsabilidade única):
   - function calcularTotal(precoUnitario, quantidade):
       * Use const para parametros internos que não mudam (ex.: precoUnitario)
       * Use let para 'total' se você precisar reatribuir após aplicar a TAXA_SERVICO e o DESCONTO_PADRAO.
       * Retorne o total final (número).
   - function atualizarEstoque(quantidadeSolicitada):
       * Deve decrementar quantidadeEmEstoque (let) pela quantidade solicitada.
       * Não pode reatribuir uma const; apenas alterar a let de estoque.
   - function atualizarStatusPedido(pedido, novoStatus):
       * 'pedido' deve ser const (referência fixa), mas pode alterar a propriedade 'status'.
       * Retorne o objeto pedido atualizado.
4) No “programa principal”:
   - Crie um objeto pedido com { id: 1, status: "novo", categoria: CATEGORIA_PADRAO } usando const.
   - Calcule o total chamando calcularTotal(100, 2).
   - Atualize o estoque com atualizarEstoque(2).
   - Atualize o status do pedido para "confirmado".
   - Mostre no console (ou DOM) o total final, o estoque restante e o status do pedido.
Restrições importantes:
- Não usar 'var'.
- Não reatribuir nenhuma const.
- Não redeclarar variáveis no mesmo escopo.
- Manter SRP: cada função faz só o que seu nome diz.
🎯 Saída esperada (exemplo):
Total final: 209.00
Estoque restante: 28
Status do pedido: confirmado
*/
const TAXA_SERVICO = 0.1;
const DESCONTO_PADRAO = 0.05
const CATEGORIA_PADRAO = "GERAL";

let quantidadeEmEstoque = 30;
let total = 0;

function calcularTotal(precoUnitario, quantidade) {
    const preco = precoUnitario;
    const qtd = quantidade;

    let numero = preco * qtd;
    numero += numero * TAXA_SERVICO;
    numero -= numero * DESCONTO_PADRAO;
    
    return numero;

}

function atualizarEstoque(quantidadeSolicitada) {
    quantidadeEmEstoque -= quantidadeSolicitada;
    return quantidadeEmEstoque;
}

function atualizarStatusPedido(pedido, novoStatus) {
    pedido.status = novoStatus;

    return pedido;
}

const pedido = { id: 1, status: "novo", categoria: CATEGORIA_PADRAO };

total = calcularTotal(100, 2);           
let estoqueRestante = atualizarEstoque(2);
let pedidoAtualizado = atualizarStatusPedido(pedido, "confirmado");

console.log("Total final:", total.toFixed(2));
console.log("Estoque restante:", estoqueRestante);
console.log("Status do pedido:", pedidoAtualizado.status);