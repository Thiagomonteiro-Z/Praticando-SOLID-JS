/*Enunciado: Exercício 7 - Tratamento de erros + DOM + eventos + map/filter/reduce/forEach
Você precisa criar um sistema que valide notas de alunos e calcule a média apenas dos valores válidos.
No HTML:
- Crie uma lista (<ul>) com pelo menos 5 notas (cada uma em <li>, algumas válidas e outras inválidas como "abc" ou números negativos).
- Crie um botão "Calcular Média".
- Crie uma <div id="resultado"></div> para mostrar os resultados.
No JavaScript:
1. Crie uma função validarNota(nota) que deve:
   - Converter a string para número com Number().
   - Se não for número ou se for menor que 0 ou maior que 10, lançar um erro:
     "Nota inválida: X".
   - Se for válida, retornar a nota convertida.
2. No evento de clique do botão:
   - Use map para transformar os elementos <li> em um array de strings.
   - Use forEach e  try...catch para validar cada nota com validarNota().
     - Se for válida, guarde no array de notas válidas.
     - Se for inválida, mostre a mensagem de erro no DOM.
   - Depois de processar todas:
     - Se houver notas válidas, use reduce para calcular a média e mostre no DOM:
       "Média das notas válidas: X".
     - Caso contrário, mostre: "Nenhuma nota válida encontrada".
   - Use finally para adicionar no DOM a frase: "Processamento concluído".
🎯 Exemplo de comportamento:
Se a lista for: [8, "abc", 5, -2, 10]
- Resultado no DOM:
  Erro: Nota inválida: abc
  Erro: Nota inválida: -2
  Média das notas válidas: 7.67
  Processamento concluído
📌 SOLID (SRP aplicado):
- A função validarNota tem a única responsabilidade de validar e retornar notas.
- O evento de clique controla o fluxo, chama map/filter/reduce e trata os erros.
- A manipulação do DOM exibe os resultados ao usuário.
*/
function validarNota(nota) {
  let converter = Number(nota);
  if (isNaN(converter) || converter < 0 || converter > 10) {
    throw new Error(`Nota inválida: ${converter}`);
    
  }
  return converter;
}

let botao = document.querySelector("#btn");
let lista = document.querySelectorAll("li");
let div = document.querySelector("#resultado");

botao.addEventListener("click", () => {
  div.innerHTML = "";

  let notasValidas = [];

  // transforma NodeList em array de strings
  let notas = Array.from(lista).map(item => item.textContent.trim());

  notas.forEach(nota => {
    try {
      let validada = validarNota(nota);
      notasValidas.push(validada);
      div.innerHTML += `Nota válida: ${validada}<br>`;
    } catch (error) {
      div.innerHTML += `Erro: ${error.message} <br>`;
    }
  });
  if (notasValidas.length > 0) {
    let soma = notasValidas.reduce((acumulador, valor) => acumulador + valor, 0);
    let media = soma / notasValidas.length;
    div.innerHTML += `Média das notas válidas: ${media.toFixed(2)}<br>`;
  } else {
    div.innerHTML += "Nenhuma nota válida encontrada<br>";
  }

  div.innerHTML += "Processamento concluído";
});

/* aprendi esse novo conceito let texto = "ABC";
let letras = Array.from(texto);

console.log(letras); // ["A", "B", "C"]
*/
