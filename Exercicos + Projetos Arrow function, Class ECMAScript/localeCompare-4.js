/* Enunciado: Exercício 4 — localeCompare + sort + filter (misturando 1)
Objetivo:
Ordenar nomes corretamente em PT-BR e filtrar por inicial.
Instruções:
1) Crie um array "nomes" com:
   ["Álvaro","alberto","Bruna","ábaco","Ana","ana","Ésio","éder","caio","Caíque"]
2) Crie uma função arrow "cmpPtBrBase(a, b)"
   → retorna a.localeCompare(b, "pt-BR", { sensitivity: "base" })
3) Ordene "nomes" em A→Z usando sort(cmpPtBrBase).
4) Crie uma função arrow "filtrarPorInicial(lista, inicial)"
   → retorna apenas os nomes cuja primeira letra (ignorando acento/maiúscula) 
     seja igual à inicial informada.
   Dica simples: compare com localeCompare também:
     nome[0].localeCompare(inicial, "pt-BR", { sensitivity: "base" }) === 0
5) Crie:
   - "nomesComA" chamando filtrarPorInicial(nomes, "A")
   - "nomesComC" chamando filtrarPorInicial(nomes, "C")
6) Exiba no console:
   - "nomes" ordenado (A→Z)
   - "nomesComA"
   - "nomesComC"
Regras (ECMA 2025 + SOLID):
- Use const para arrays e funções.
- Comparadores/Predicados só comparam; logs fora.
- Lembre: sort() muta; se quiser preservar o original, faça uma cópia com nomes.map(x => x).
*/
const nomes = ["Álvaro","alberto","Bruna","ábaco","Ana","ana","Ésio","éder","caio","Caíque"];

const cmpPtBrBase = (a, b) => a.localeCompare(b, "pt-BR", {sensitivity: "base"});

nomes.sort(cmpPtBrBase);

const filtrarPorInicial = (lista,inicial) => {
     return lista.filter(
      nome =>  nome[0].localeCompare(inicial, "pt-BR", { sensitivity: "base" }) === 0);
}

const nomesComA = filtrarPorInicial(nomes, "A");
const nomesComC = filtrarPorInicial(nomes, "C");

console.log(nomes);
console.log(nomesComA);
console.log(nomesComC);