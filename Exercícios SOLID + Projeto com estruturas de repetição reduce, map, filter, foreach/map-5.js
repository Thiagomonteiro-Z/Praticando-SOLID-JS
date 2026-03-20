/*Enunciado — Exercício 5 (map + strings + SOLID)
Você tem o array:
let palavras = ["sol", "computador", "copo", "javascript"];
O que deve fazer:
Criar uma função contarLetras(palavra) que retorna um objeto com a palavra e a quantidade de letras.
Exemplo: "sol" → { palavra: "sol", letras: 3 }
Usar map para aplicar essa função em todas as palavras.
Guardar o novo array em uma variável e mostrar no console.
🎯 Saída esperada:
[
  { palavra: "sol", letras: 3 },
  { palavra: "computador", letras: 10 },
  { palavra: "copo", letras: 4 },
  { palavra: "javascript", letras: 10 }
]
*/
let palavras = ["sol", "computador", "copo", "javascript"];


function contarLetras(palavra) {
    return {palavra: palavra, letras: palavra.length}
}

let resultado = palavras.map(contarLetras);
console.log(resultado);
