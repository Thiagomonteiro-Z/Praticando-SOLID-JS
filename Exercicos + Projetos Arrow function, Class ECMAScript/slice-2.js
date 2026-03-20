/* Enunciado: Exercício 2 — slice() com objetos (intermediário)
Objetivo:
Praticar recortes (slice) em arrays de objetos sem mutar o original:
- montar uma "vitrine" (primeiros N itens),
- pegar os "Top N" mais caros (sem ordenar, só recorte),
- simular uma "página" de resultados com início/fim.
Dados:
Crie um array "produtos" com pelo menos 6 itens no formato:
[
  { nome: "Mouse",   preco: 80 },
  { nome: "Teclado", preco: 200 },
  { nome: "Cabo",    preco: 50 },
  { nome: "Monitor", preco: 1200 },
  { nome: "Headset", preco: 350 },
  { nome: "Webcam",  preco: 220 }
]
Instruções:
1) Crie "vitrine" pegando os 3 primeiros itens de "produtos" (use slice).
2) Crie "top2" pegando os 2 últimos itens do array (use índice negativo no slice).
   (⚠️ Sem ordenar: é só um recorte do final da lista atual.)
3) Crie uma função arrow "pagina(lista, inicio, fim)" que:
   - retorna lista.slice(inicio, fim)
   - responsabilidade única: apenas recortar
4) Usando "pagina", gere:
   - "pagina1" → do índice 0 ao 3 (itens 0,1,2)
   - "pagina2" → do índice 3 ao 6 (itens 3,4,5)
5) Exiba no console:
   - produtos (original)
   - vitrine
   - top2
   - pagina1 e pagina2
Regras (ECMA 2025 + SOLID):
- Use const para arrays e funções.
- Não mutar o array original (slice não muta).
- Funções com responsabilidade única; console.log fora das funções.
Desafio opcional (sem conceito novo):
- Crie "meio" pegando os itens de índice 2 até 4 (verifique o exclusivo no fim).
- Crie uma função "formatar(lista)" que devolve um array de strings "Nome — R$ XX,YY" (use toFixed(2) + replace para vírgula) e exiba a vitrine formatada.
*/
const produtos = [
  { nome: "Mouse",   preco: 80 },
  { nome: "Teclado", preco: 200 },
  { nome: "Cabo",    preco: 50 },
  { nome: "Monitor", preco: 1200 },
  { nome: "Headset", preco: 350 },
  { nome: "Webcam",  preco: 220 }
];

const vitrine = produtos.slice(0,3);

const top2 = produtos.slice(-2);

const pagina = (lista, inicio, fim) => lista.slice(inicio,fim);

const pagina1 = pagina(produtos, 0, 3);
const pagina2 = pagina(produtos, 3, 6);

console.log(produtos);
console.log(pagina(vitrine));
console.log(pagina(top2));
console.log(pagina1);
console.log(pagina2);