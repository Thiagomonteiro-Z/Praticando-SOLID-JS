/* Enunciado: Exercício 1 — localeCompare (básico)
Objetivo:
Ordenar corretamente strings em PT-BR considerando acentos e maiúsculas/minúsculas.
Instruções:
1) Crie um array "nomes" com: ["pão", "Pao", "Água", "agua", "Banana", "banana"].
2) Ordene usando sort + localeCompare com "pt-BR" e { sensitivity: "base" }.
3) Exiba o resultado no console.
Dicas:
- Use const para declarar o array e a função de comparação (ECMA 2025).
- Responsabilidade única: a função de comparação só compara; o console.log fica fora.
- Comente a linha da comparação explicando por que usamos "pt-BR" e "sensitivity: base".
*/
const nomes = ["pão", "Pao", "Água", "agua", "Banana", "banana"];

// # Outra forma de resolver
//const compararPtBr = (a, b) => a.localeCompare(b, "pt-BR", { sensitivity: "base" });
//nomes.sort(compararPtBr);


nomes.sort(
    (a,b) => a.localeCompare(b, "pt-BR", {sensitivity: "base"}) 
);

console.log(nomes);