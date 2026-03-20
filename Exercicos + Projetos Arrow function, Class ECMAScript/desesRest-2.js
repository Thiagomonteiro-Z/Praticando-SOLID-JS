/* Enunciado: Exercício 2 — Desestruturação de ARRAYS (intermediário)
Objetivo:
Treinar trocas de variáveis, valores padrão encadeados e captura do “resto” em cenários reais.
Instruções:
1) Swap (troca) com desestruturação:
   - Crie const a = 1, b = 2.
   - Faça a troca dos valores usando desestruturação em uma única linha (sem variável temporária).
   - Exiba a e b após a troca.
2) Valores padrão em cadeia:
   - Crie const config = [undefined, 300];
   - Desestruture em [largura = 800, altura = 600, profundidade = 100].
   - Exiba largura, altura, profundidade (note que largura pega o padrão 800).
3) Pegar N primeiros e resto:
   - Crie const numeros = [10, 20, 30, 40, 50].
   - Desestruture em [n1, n2, ...resto].
   - Exiba n1, n2 e resto (resto deve ser [30, 40, 50]).
4) Ignorar itens do meio:
   - Crie const coords3D = [5, 10, 15];
   - Pegue apenas o primeiro e o último usando pulo do segundo item.
   - Exiba primeiro e ultimo.
5) Desestruturação em parâmetro de função (sem lógica complexa):
   - Crie uma função logHeadTail(lista) que:
       • desestrutura [head, ...tail] do parâmetro lista
       • faz console.log(head, tail)
   - Teste com logHeadTail(["x","y","z","w"]) e logHeadTail([1]).
Regras:
- Use const para arrays e variáveis desestruturadas (quando não for reatribuir).
- Console.log apenas fora das declarações (ou dentro da função do item 5 para mostrar o resultado).
- Não use objetos ainda (só arrays).
*/
let a = 1;
let b = 2;

[a, b] = [b, a];
console.log(a, b);

const config = [undefined, 300];

const [largura = 800, altura = 600, profundidade = 100 ] = config;
console.log(largura, altura, profundidade);

const numeros = [10, 20, 30, 40, 50];

const [n1,n2, ...resto] = numeros;
console.log(n1,n2,resto);

const coords3D = [5, 10, 15];

const [nu1, , nu3] = coords3D;
console.log(nu1,nu3);

const logHeadTail = ([head, ...tail]) => console.log(head, tail);

logHeadTail(["x", "y", "z", "w"]);
logHeadTail([1]);

