/* Enunciado: Exercício 5 - Tratamento de Erros + DOM
Você precisa criar um formulário simples em HTML com:
- Um campo de texto para digitar a idade do usuário.
- Um botão "Validar Idade".
No JavaScript:
1. Crie uma função validarIdade() que deve:
   - Obter o valor digitado no campo.
   - Converter para número usando Number().
   - Se a conversão falhar (NaN) ou a idade for menor que 18, lançar um erro com a mensagem:
     "Idade inválida! Você deve ter 18 anos ou mais."
   - Caso contrário, retornar a idade.
2. Adicione um evento de clique no botão:
   - Dentro de um try...catch, chame a função validarIdade().
   - Se der certo, mostre no DOM (com innerHTML) a mensagem:
     "Idade aceita: X anos".
   - Se der erro, mostre no DOM a mensagem de erro capturada.
   - Use finally para adicionar no DOM a frase:
     "Validação finalizada".
🎯 Exemplo de comportamento:
- Usuário digita "abc" → mostra "Erro: Idade inválida! Você deve ter 18 anos ou mais." e "Validação finalizada".
- Usuário digita "15" → mostra "Erro: Idade inválida! Você deve ter 18 anos ou mais." e "Validação finalizada".
- Usuário digita "20" → mostra "Idade aceita: 20 anos" e "Validação finalizada".
📌 SOLID (SRP aplicado):
- A função validarIdade tem a única responsabilidade de validar a idade.
- O evento de clique tem a responsabilidade de capturar a entrada e tratar o fluxo (try...catch).
- A manipulação do DOM tem a responsabilidade de exibir os resultados ao usuário.
*/
function validarIdade(valor) {
    let numero = Number(valor);

    if (isNaN(numero) || numero < 18) {
        throw new Error("Idade inválida! Você deve ter 18 anos ou mais.");
    }

    return numero;
}

let botao = document.querySelector("#validarBtn");
let input = document.querySelector("#idade");
let mensagem = document.querySelector("#mensagem");
botao.addEventListener("click", () => {
    try {
        let testar = validarIdade(input.value);
        mensagem.innerHTML = `<br> Idade aceita: ${testar} anos <br>`;
    } catch (error) {
         mensagem.innerHTML = `Erro captado: ${error.message}`;
    }finally{
         mensagem.innerHTML += `<br>Validação finalizada`;
    }
})