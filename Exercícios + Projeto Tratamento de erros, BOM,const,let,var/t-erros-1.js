/* Enunciado: Exercício 1 – Tratamento de Erros
Você precisa criar uma função dividir(a, b) que faça a divisão de dois números.
- Se o divisor (b) for zero, a função deve lançar um erro com a mensagem:
  "Não é possível dividir por zero!".
- Utilize try...catch para capturar o erro e mostrar a mensagem no console.
- No bloco finally, mostre "Operação finalizada" no console.
- Aplique o princípio de responsabilidade única (SRP do SOLID):
  👉 A função dividir deve ter apenas a responsabilidade de realizar a divisão ou lançar o erro.
  👉 O bloco try...catch deve ter apenas a responsabilidade de tratar a execução e exibir resultados.

🎯 Saída esperada (exemplo):
Erro capturado: Não é possível dividir por zero!
Operação finalizada
*/
function dividir(a, b) {
    if (b === 0) {
        throw new Error("Não é possível dividir por zero!");
    }

    return a/b;
}

try{
    console.log(dividir(10,0));
}catch(erro){
    console.error("Erro capturado: ", erro.message);
}finally{
    console.log("Operação finalizada");
}