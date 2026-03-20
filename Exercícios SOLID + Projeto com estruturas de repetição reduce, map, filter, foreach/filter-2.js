/*Exercício 2 — Filter + Strings + SOLID
Você tem o array:
let palavras = ["sol", "lua", "estrela", "computador", "céu"];
O que deve fazer:
Criar uma função ehCurta(palavra) que retorna true se a palavra tiver 3 letras ou menos, e false caso contrário.
Usar filter para gerar um novo array apenas com as palavras curtas.
Mostrar o resultado no console.
🎯 Saída esperada:
["sol", "lua", "céu"]
*/
let palavras = ["sol", "lua", "estrela", "computador", "céu"];
console.log(palavras.length)

function ehCurta(palavra) {
    /*da no mesmo usar if (palavra.length <= 3) {
        return true;
    } else{
        return false;
    }*/
   return palavra.length <= 3;
}

let resultado = palavras.filter(ehCurta);
console.log(resultado);