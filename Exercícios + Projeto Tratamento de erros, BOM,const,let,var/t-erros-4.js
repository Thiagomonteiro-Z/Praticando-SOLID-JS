/* Enunciado: Exercício 4 – Tratamento de Erros + Funções + While
Crie uma função solicitarNumeroPositivo() que deve:
- Pedir ao usuário (via prompt) um número positivo.
- Se o usuário digitar um valor inválido (não número ou número negativo), a função deve lançar um erro:
  "Entrada inválida! Digite um número positivo.".
- Se for válido, deve retornar o número convertido.
No programa principal:
- Use um laço while para continuar pedindo o número até que o usuário insira um valor válido.
- Utilize try...catch dentro do while para tratar os erros e mostrar a mensagem no console.
- Quando o usuário acertar, exiba "Número aceito: X" e encerre o loop.
- No finally, mostre "Processo encerrado".
🎯 Exemplo de execução (supondo que o usuário digitou errado duas vezes):
Erro capturado: Entrada inválida! Digite um número positivo.
Erro capturado: Entrada inválida! Digite um número positivo.
Número aceito: 10
Processo encerrado
📌 SOLID (SRP aplicado):
- A função solicitarNumeroPositivo tem a única responsabilidade de validar e converter a entrada.
- O laço while com try...catch tem a responsabilidade de controlar o fluxo e repetir até que esteja correto.
*/
function solicitarNumeroPositivo() {
    let valor = prompt("Digite um número positivo");
    let numero = Number(valor);

    if (isNaN(numero) || numero < 0) {
        throw new Error("Entrada inválida! Digite um número positivo.");
        
    }

    return numero;
}

let valido = false;

while (!valido) {
    try {
        let numeroAceito = solicitarNumeroPositivo()
        console.log("Número aceito:",numeroAceito);
        valido = true;
    } catch (error) {
        console.error("Erro captado:", error.message);
    }
    finally{
        console.log("Processo encerrado");

    }
}