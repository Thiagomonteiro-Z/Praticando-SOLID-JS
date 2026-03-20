/* Enunciado: Exercício 3 — splice() (avançado)
Objetivo:
Usar splice() para 3 cenários mais realistas:
1) Remover múltiplos itens por condição,
2) Inserir vários itens em posições específicas,
3) Mover um item de uma posição para outra (corta e cola).
Dados (use este array base):
const estoque = [
  { id: 1, nome: "Mouse",      preco: 80,   ativo: true  },
  { id: 2, nome: "Teclado",    preco: 200,  ativo: true  },
  { id: 3, nome: "Cabo",       preco: 50,   ativo: false },
  { id: 4, nome: "Monitor",    preco: 1200, ativo: true  },
  { id: 5, nome: "Headset",    preco: 350,  ativo: true  },
  { id: 6, nome: "Webcam",     preco: 220,  ativo: false },
  { id: 7, nome: "Hub USB",    preco: 60,   ativo: true  }
];
Regras gerais (ECMA 2025 + SOLID):
- Use const para arrays e funções (Arrow Functions).
- Cada função faz UMA coisa. Nada de console.log dentro das funções.
- Lembre: splice() MUTA o array recebido. Para testar isolado, clone com arr.slice(0).
Parte A) Remover múltiplos por condição
1) Crie removeInativos(lista)
   - Remove TODOS os itens com ativo === false.
   - Dica importante: quando remover em loop, percorra de TRÁS pra FRENTE (for decrescente),
     porque os índices mudam após cada splice.
     Ex.:
       for (let i = lista.length - 1; i >= 0; i--) {
         if (!lista[i].ativo) lista.splice(i, 1);
       }
   - Retorne { lista, removidos } onde removidos é um array com os itens que você retirou.
     (Você pode ir acumulando manualmente num array local antes/depois do splice.)
Parte B) Inserir vários itens em posições específicas
2) Crie inserirLoteNaPosicao(lista, posicao, itens)
   - Insere todos os itens do array "itens" a partir do índice "posicao", sem remover nada.
   - Use splice(posicao, 0, ...itens).
   - Valide "posicao":
       - se posicao < 0 → use 0
       - se posicao > lista.length → use lista.length (insere no final)
   - Retorne a lista mutada.
Parte C) Mover um item (cut & paste com splice)
3) Crie moverItem(lista, fromIndex, toIndex)
   - Move o item que está em fromIndex para a posição toIndex.
   - Validações:
       - Se fromIndex ou toIndex estiverem fora do intervalo [0, lista.length - 1], retorne a lista sem mudar.
       - Se fromIndex === toIndex, retorne a lista sem mudar.
   - Passos:
       - Remova o item: const removidos = lista.splice(fromIndex, 1);
       - Se nada foi removido (removidos.length === 0), retorne a lista sem mudar.
       - Insira o item removido na nova posição: lista.splice(toIndex, 0, removidos[0]).
       - Retorne a lista mutada.
   - Observação: se você remover um índice menor e for inserir depois, lembre que o array encurta.
     Uma abordagem segura: se (toIndex > fromIndex) diminua toIndex em 1 após o primeiro splice,
     ou calcule a posição de inserção antes de remover.
Fluxo de testes (fora das funções, só console.log aqui):
- Clone o estoque para cada teste (para isolar mutações): const base = estoque.slice(0)
A)
  const testeA = removeInativos(base.slice(0));
  console.log("A) Após remover inativos:", testeA.lista);
  console.log("A) Removidos:", testeA.removidos);
B)
  const lote = [
    { id: 8, nome: "Microfone", preco: 400, ativo: true },
    { id: 9, nome: "Cadeira",   preco: 900, ativo: true }
  ];
  const testeB = inserirLoteNaPosicao(base.slice(0), 2, lote); // insere na posição 2
  console.log("B) Após inserir lote na pos 2:", testeB);
C)
  // mover "Monitor" (id:4) da posição atual para o índice 1
  // (descubra antes o índice do Monitor com findIndex, ou assuma índice 3 no array inicial)
  const paraMover = base.slice(0);
  const idxMonitor = paraMover.findIndex(p => p.id === 4);
  const testeC = moverItem(paraMover, idxMonitor, 1);
  console.log("C) Após mover Monitor para índice 1:", testeC);
Critérios de aceitação:
- removeInativos remove todos os inativos e retorna { lista, removidos } corretamente.
- inserirLoteNaPosicao insere os itens na posição pedida (com clamp 0..length).
- moverItem move exatamente 1 item para a nova posição com as validações pedidas.
- Nenhuma função usa console.log internamente; logs apenas no final.
*/
const estoque = [
  { id: 1, nome: "Mouse",      preco: 80,   ativo: true  },
  { id: 2, nome: "Teclado",    preco: 200,  ativo: true  },
  { id: 3, nome: "Cabo",       preco: 50,   ativo: false },
  { id: 4, nome: "Monitor",    preco: 1200, ativo: true  },
  { id: 5, nome: "Headset",    preco: 350,  ativo: true  },
  { id: 6, nome: "Webcam",     preco: 220,  ativo: false },
  { id: 7, nome: "Hub USB",    preco: 60,   ativo: true  }
];

const clone = (teste) => teste.slice(0);

const removeInativos = (lista) => {
  const removidos = [];                           
  for (let i = lista.length - 1; i >= 0; i--) {   
    if (!lista[i].ativo) {
      const [rem] = lista.splice(i, 1);          
      removidos.push(rem);                        
    }
  }
  return { lista, removidos };
};

const inserirLoteNaPosicao = (lista, posicao, itens) => {
  const pos = Math.max(0, Math.min(lista.length, posicao));
  lista.splice(pos, 0, ...itens);
  return lista;
};

const moverItem = (lista, fromIndex, toIndex) => {
  // valida intervalos
  const lastIdx = lista.length - 1;
  const fora = (i) => i < 0 || i > lastIdx;
  if (fora(fromIndex) || fora(toIndex) || fromIndex === toIndex) return lista;

  const removidos = lista.splice(fromIndex, 1);
  if (removidos.length === 0) return lista;     
  let destino = toIndex;

  if (toIndex > fromIndex) destino = toIndex - 1;

  lista.splice(destino, 0, removidos[0]);
  return lista;
};

const base = clone(estoque);

const testeA = removeInativos(clone(base));
console.log("A) Após remover inativos:", testeA.lista);
console.log("A) Removidos:", testeA.removidos);

const lote = [
  { id: 8, nome: "Microfone", preco: 400, ativo: true },
  { id: 9, nome: "Cadeira",   preco: 900, ativo: true }
];
const testeB = inserirLoteNaPosicao(clone(base), 2, lote);
console.log("B) Após inserir lote na pos 2:", testeB);

const paraMover = clone(base);
const idxMonitor = paraMover.findIndex(p => p.id === 4); 
const testeC = moverItem(paraMover, idxMonitor, 1);
console.log("C) Após mover Monitor para índice 1:", testeC);