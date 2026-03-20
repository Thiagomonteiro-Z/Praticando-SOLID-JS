/* Enunciado: Exercício 6 - Tratamento de erros + DOM + eventos + laços (forEach)
Você precisa criar uma lista de nomes em HTML e validar cada um com JavaScript.
No HTML:
- Crie uma lista não ordenada (<ul>) com pelo menos 5 nomes (cada um dentro de <li>).
- Crie um botão "Validar Nomes".
- Crie uma <div id="mensagem"></div> para mostrar os resultados.
No JavaScript:
1. Crie uma função validarNome(nome) que deve:
   - Verificar se o nome tem pelo menos 3 caracteres.
   - Caso contrário, lançar um erro com a mensagem:
     "Nome inválido: X (mínimo 3 caracteres)".
   - Se válido, retornar o nome.
2. No evento de clique do botão:
   - Percorra todos os nomes da lista usando forEach.
   - Para cada nome:
     - Use try...catch para validar.
     - Se for válido, mostre no DOM: "Nome válido: X".
     - Se for inválido, mostre no DOM a mensagem de erro.
   - No finally, adicione no DOM a frase: "Validação concluída".
🎯 Exemplo de comportamento:
Se a lista for: ["Ana", "Lu", "Carlos"]
- Resultado no DOM:
  Nome válido: Ana
  Nome inválido: Lu (mínimo 3 caracteres)
  Nome válido: Carlos
  Validação concluída
📌 SOLID (SRP aplicado):
- A função validarNome tem a única responsabilidade de validar nomes.
- O evento de clique tem a responsabilidade de controlar o fluxo e iterar pela lista.
- A manipulação do DOM tem a responsabilidade de exibir os resultados ao usuário.
*/
function validarNome(nome) {
    if (nome.length < 3) {
        throw new Error(`Nome Inválido: ${nome} (mínimo 3 caracteres)`);
        
    }

    return nome;
}

let botao = document.querySelector("#btn");
let listas = document.querySelectorAll("li");
let mensagem = document.querySelector("#mensagem");

botao.addEventListener("click", () => {
    mensagem.innerHTML = "";

    listas.forEach(item => {
        try {
            let testando = validarNome(item.textContent.trim());
            mensagem.innerHTML += `<br>Nome válido: ${testando}<br>`;
        } catch (error) {
            mensagem.innerHTML += `<br>Erro captado: ${error.message}<br>`;
        }
    });
    
    mensagem.innerHTML += `<br> Validação concluída`;
})