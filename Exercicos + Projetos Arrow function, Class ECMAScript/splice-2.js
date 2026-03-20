/*Enunciado — Exercício 2 — splice() (intermediário)
Objetivo: combinar findIndex + splice para remover por valor, inserir em posição específica e substituir um item por outro.
(ECMA 2025 + SOLID: funções com responsabilidade única; logs fora.)
Dados:
const estoque = [
  { id: 1, nome: "Mouse",    preco: 80 },
  { id: 2, nome: "Teclado",  preco: 200 },
  { id: 3, nome: "Cabo",     preco: 50 },
  { id: 4, nome: "Monitor",  preco: 1200 },
  { id: 5, nome: "Headset",  preco: 350 }
];
Instruções:
removerPorId(lista, id)
Use findIndex(p => p.id === id).
Se não achar (-1) → retorne { lista, removidos: [] } (não faz nada).
Se achar → use splice(idx, 1) e retorne { lista, removidos }.
inserirDepoisDeId(lista, idReferencia, novoItem)
Ache o índice do item de referência com findIndex.
Se não achar → retorne lista (sem mudanças).
Se achar, insira APÓS ele → splice(idxRef + 1, 0, novoItem).
Retorne a lista mutada.
substituirPorId(lista, id, novoItem)
Ache o índice com findIndex.
Se não achar → retorne { lista, removidos: [] }.
Se achar → splice(idx, 1, novoItem) (remove 1 e insere o novo no lugar).
Retorne { lista, removidos }.
Exiba no console (fora das funções):
estoque original (clone para preservar, se quiser comparar).
Resultado de removerPorId(…, 3) → mostre lista e removidos.
Resultado de inserirDepoisDeId(…, 2, { id: 6, nome: "Webcam", preco: 220 }) → mostre lista.
Resultado de substituirPorId(…, 5, { id: 5, nome: "Headset Pro", preco: 450 }) → mostre lista e removidos.
Regras:
Use const e Arrow Functions.
Sem console.log dentro das funções.
Lembre: splice muta — se quiser demonstrar cada operação isolada, clone com slice(0) antes de passar para a função.
*/
const estoque = [
  { id: 1, nome: "Mouse",    preco: 80 },
  { id: 2, nome: "Teclado",  preco: 200 },
  { id: 3, nome: "Cabo",     preco: 50 },
  { id: 4, nome: "Monitor",  preco: 1200 },
  { id: 5, nome: "Headset",  preco: 350 }
];

const clone = (teste) => teste.slice(0);
const removerPorId = (lista,id) => {
    const arr = lista.findIndex(p => p.id === id);

    if (arr === -1) {
        return {lista, removidos: []};
    }

    const removidos = lista.splice(arr, 1);
    return {lista, removidos};
         
}

const inserirDepoisDeId = (lista, idReferencia, novoItem) => {
    const item = lista.findIndex(p => p.id === idReferencia);
    if (item === -1) return lista; 
    lista.splice(item + 1, 0, novoItem);
    return lista;
}

const substituirPorId = (lista, id, novoItem) => {
    const objeto = lista.findIndex(p => p.id === id);
    if (objeto === -1) {
        return { lista, removidos: [] };
    }
    const removidos = lista.splice(objeto, 1, novoItem);
    return { lista, removidos };
}

console.log(estoque);

const teste1 = removerPorId(clone(estoque),3);
console.log(teste1.lista, teste1.removidos);

const teste2 = inserirDepoisDeId(
  clone(estoque),
  2,
  { id: 6, nome: "Webcam", preco: 220 }
);
console.log(teste2);

const teste3 = substituirPorId(
  clone(estoque),
  5,
  { id: 5, nome: "Headset Pro", preco: 450 }
);
console.log(teste3.lista, teste3.removidos);