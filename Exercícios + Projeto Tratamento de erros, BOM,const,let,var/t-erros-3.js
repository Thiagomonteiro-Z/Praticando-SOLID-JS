/* Enunciado: Exercício 3 – Tratamento de Erros
Crie uma função calcularRaizQuadrada(numero) que deve:
- Verificar se o número recebido é negativo.
- Caso seja negativo, lançar um erro com a mensagem:
  "Não é possível calcular a raiz quadrada de número negativo!".
- Caso contrário, retornar a raiz quadrada do número usando Math.sqrt().
No programa principal:
- Teste a função com um número válido (ex: 25).
- Teste também com um número inválido (ex: -9).
- Use try...catch para capturar e mostrar os erros.
- No finally, mostre a mensagem: "Cálculo finalizado".
🎯 Saída esperada (exemplo):
Raiz quadrada: 5
Erro capturado: Não é possível calcular a raiz quadrada de número negativo!
Cálculo finalizado
📌 SOLID (SRP aplicado):
- A função calcularRaizQuadrada tem a única responsabilidade de validar e calcular a raiz quadrada.
- O bloco try...catch tem a responsabilidade de executar e tratar o fluxo da aplicação.
*/

function calcularRaizQuadrada(numero) {
    if (numero < 0) {
        throw new Error("Não é possível calcular a raiz quadrada de número negativo!");
    }
    
    return Math.sqrt(numero)
}

try {
    console.log("Raiz quadrada:", calcularRaizQuadrada(25));
    console.log("Raiz quadrada:", calcularRaizQuadrada(-9));

    
} catch (error) {
    console.error("Erro captado:", error.message);
}finally{
    console.log("Cálculo finalizado");
}