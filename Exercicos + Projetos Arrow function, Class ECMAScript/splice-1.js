/*Enunciado: Exercício 1 — splice() (básico)
Objetivo:
Praticar as três operações clássicas do splice():
Remover, 2) Inserir, 3) Substituir (remover + inserir).
Dados (use estes para comparar):
const numeros = [10, 20, 30, 40, 50, 60];
Instruções (todas com const e arrow functions — ECMA 2025 + SRP):
Crie uma função removerDoMeio(lista)
Responsabilidade: remover 2 elementos começando no índice 2.
Use splice(2, 2).
Retorne um objeto com:
lista: o array mutado após a remoção,
removidos: o array retornado pelo splice.
Dica: clone antes se quiser preservar o original na hora de exibir (pode usar lista.slice(0)).
Crie uma função inserirNoInicio(lista)
Responsabilidade: inserir [5, 7] no início sem remover nada.
Use splice(0, 0, 5, 7).
Retorne a lista mutada.
Crie uma função substituirNoFim(lista)
Responsabilidade: substituir o último elemento por [70, 80].
Passos:
Calcule o índice do último: const last = lista.length - 1.
Use splice(last, 1, 70, 80).
Retorne um objeto com:
lista: a lista mutada,
removidos: o array retornado pelo splice.
Exiba no console (fora das funções):
O array original numeros.
Resultado da remoção: lista e removidos.
Resultado da inserção: lista.
Resultado da substituição: lista e removidos.
Regras (ECMA 2025 + SOLID):
Use const para funções e arrays.
Cada função faz uma coisa.
Não misture console.log dentro das funções (somente retorno).
Lembre: splice muta — se precisar comparar com o original, clone antes.
*/
const numeros = [10, 20, 30, 40, 50, 60];

const clone = (teste) => teste.slice(0);

const removerDoMeio = (lista) => {
    const removidos =  lista.splice(2,2);

    return {lista, removidos};
}

const inserirNoInicio = (lista) => {
    lista.splice(0, 0, 5, 7);
    return lista;
}

const substituirNoFim = (lista) => {
    const last = lista.length - 1
    const removidos = lista.splice(last, 1, 70, 80);

    return { lista, removidos};
}

console.log("Original:", numeros);

const testeRemocao = removerDoMeio(clone(numeros));
console.log(testeRemocao.lista, testeRemocao.removidos);

const testeInsercao = inserirNoInicio(clone(numeros));
console.log(testeInsercao);

const testeSubstituicao = substituirNoFim(clone(numeros));
console.log(testeSubstituicao.lista, testeSubstituicao.removidos);