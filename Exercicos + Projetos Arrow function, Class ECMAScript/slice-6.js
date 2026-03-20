/*Enunciado: Exercício 6 — slice() + janelas deslizantes (médias móveis)
Objetivo:
Usar slice() para recortar janelas consecutivas (rolling window) sem mutar o array
e calcular médias móveis, finalizando com a maior média encontrada.
Dados:
Crie um array "valores" (exemplo com 10 números):
[10, 12, 8, 20, 25, 18, 15, 30, 22, 17]
Instruções:
Crie a função arrow "janela(lista, inicio, tamanho)"
Retorna um NOVO array com lista.slice(inicio, inicio + tamanho).
Responsabilidade única: apenas recortar a janela.
Crie a função arrow "mediasMoveis(lista, tamanho)"
Se tamanho <= 0 OU tamanho > lista.length → retorne [].
Para i de 0 até (lista.length - tamanho):
• use janela(lista, i, tamanho) para obter a sublista.
• some os itens da sublista (pode usar for ou reduce).
• calcule a média (soma / tamanho) e empurre em um array de resultados.
Retorne o array de médias.
Crie a função arrow "maiorMedia(lista)"
Se a lista estiver vazia → retorne 0.
Caso contrário → percorra e retorne o MAIOR valor da lista.
Fluxo principal (SRP/SOLID):
"medias3" ← mediasMoveis(valores, 3)
"medias4" ← mediasMoveis(valores, 4)
"pico3" ← maiorMedia(medias3)
"pico4" ← maiorMedia(medias4)
Exiba no console (fora das funções):
valores (original)
medias3
medias4
pico3
pico4
Regras (ECMA 2025 + SOLID):
Use const para arrays e funções (arrow).
Cada função com responsabilidade única (recortar / calcular / comparar).
Não mutar "valores" (slice não muta).
Não usar console.log dentro das funções auxiliares; logs apenas no final.
const valores = [10, 12, 8, 20, 25, 18, 15, 30, 22, 17];
*/
const valores = [10, 12, 8, 20, 25, 18, 15, 30, 22, 17];

const janela = (lista, inicio, tamanho) => {
    return lista.slice(inicio, inicio + tamanho);
}

const mediasMoveis = (lista, tamanho) => {
    if (!Number.isFinite(tamanho) || tamanho <= 0 || tamanho > lista.length) return [];

    const resultados = [];
    for (let i = 0; i <= lista.length - tamanho; i++) {
        const teste = janela(lista, i, tamanho);

        let soma = 0;
        for (let j = 0; j < teste.length; j++) soma += teste[j];
        let media = soma / tamanho;
        resultados.push(media);
       
    }
    return resultados;
}

const maiorMedia = (lista) => {
    if (lista.length === 0) return 0;

    let maior = lista[0];
    for (let i = 0; i < lista.legth; i++) {
        if (lista[i] > maior) maior = lista[i];
    }
    return maior;
}

const medias3 = mediasMoveis(valores, 3);
const medias4 = mediasMoveis(valores, 4);
const pico3 = maiorMedia(medias3);
const pico4 = maiorMedia(medias4);

console.log(valores);
console.log(medias3);
console.log(medias4);
console.log(pico3);
console.log(pico4);


