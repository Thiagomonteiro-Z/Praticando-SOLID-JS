/* Enunciado: Exercício 2 – Tratamento de Erros
Crie uma função converterParaNumero(valor) que deve:
- Tentar converter o valor recebido para número usando Number().
- Se a conversão não for possível (ex: "abc"), a função deve lançar um erro com a mensagem:
  "Valor inválido para conversão em número!".
No programa principal:
- Peça a conversão de dois valores (um válido e um inválido) chamando a função.
- Use try...catch para capturar os erros e mostrar a mensagem no console.
- No finally, mostre "Processo de conversão finalizado".
🎯 Saída esperada (exemplo):
Número convertido: 42
Erro capturado: Valor inválido para conversão em número!
Processo de conversão finalizado
📌 SOLID (SRP aplicado):
- A função converterParaNumero tem a única responsabilidade de tentar converter ou lançar o erro.
- O bloco try...catch tem a responsabilidade de executar e tratar o fluxo da aplicação.
*/
function converterParaNumero(valor) {
   let numeroConvertido =  Number(valor);
    if (isNaN(numeroConvertido)) {
        throw new Error("Valor inválido para conversão em número!");
    }
    return numeroConvertido;

}

try {
    console.log("Numero convertido:", converterParaNumero("10"))
        console.log("Numero convertido:", converterParaNumero("abc"))

    
} catch (error) {
    console.error("Erro capturado: ", error.message);
}finally{
    console.log("Processo de conversão finalizado.");
}