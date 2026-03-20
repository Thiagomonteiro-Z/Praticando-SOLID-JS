/* Enunciado: Exercício 2 — Optional Chaining (?.) — Arrays e métodos opcionais
Objetivo:
Praticar `?.` em acesso por índice e em chamadas de métodos que podem não existir.
Dados base:
const carrinhos = [
  { id: "A1", itens: [{ nome: "Teclado", preco: 120 }, { nome: "Mouse", preco: 80 }] },
  { id: "B2" }, // itens ausentes
  { id: "C3", itens: [] }, // vazio
  { id: "D4", itens: [{ nome: "Monitor", preco: 900 }] }
];
Requisitos (ECMA 2025 + SOLID):
1) Crie getPrimeiroItemNome(cart) que retorna cart?.itens?.[0]?.nome.
2) Crie getUltimoPreco(cart) que retorna o preço do último item de forma segura:
   - Dica: você pode acessar o tamanho com cart?.itens?.length e depois cart?.itens?.[length - 1]?.preco,
     sempre usando `?.` para não quebrar.
3) Crie tryAplicarDesconto(cart, fator) que tenta chamar um método opcional cart.aplicarDesconto?.(fator)
   e retorna undefined se o método não existir (sem erro).
4) Crie resumoCarrinho(cart) que retorna:
   { id: cart?.id, primeiroItem: getPrimeiroItemNome(cart), ultimoPreco: getUltimoPreco(cart) }
5) Mapeie carrinhos -> resumos e faça console.log(resumos).
Restrições:
- Não use ?? nem ||.
- Não use try/catch.
- Não crie métodos novos em carrinhos; apenas lide com a ausência deles.
- Comente brevemente cada função (SRP).
Exemplo de saída (varia com undefined):
[
  { id: "A1", primeiroItem: "Teclado", ultimoPreco: 80 },
  { id: "B2", primeiroItem: undefined, ultimoPreco: undefined },
  { id: "C3", primeiroItem: undefined, ultimoPreco: undefined },
  { id: "D4", primeiroItem: "Monitor", ultimoPreco: 900 }
]
*/
const carrinhos = [
  { id: "A1", itens: [{ nome: "Teclado", preco: 120 }, { nome: "Mouse", preco: 80 }] },
  { id: "B2" }, // itens ausentes
  { id: "C3", itens: [] }, // vazio
  { id: "D4", itens: [{ nome: "Monitor", preco: 900 }] }
];

const getPrimeiroItemNome = (cart) => cart?.itens?.[0]?.nome;

const getUltimoPreco = (cart) => {
  const len = cart?.itens?.length;        
  return (len > 0)                         
    ? cart?.itens?.[len - 1]?.preco
    : undefined;
};

const tryAplicarDesconto = (cart, fator) => cart?.aplicarDesconto?.(fator);

const resumoCarrinho = (cart) => ({
    id: cart?.id,
    primeiroItem: getPrimeiroItemNome(cart),
    ultimoPreco: getUltimoPreco(cart),
});

const resumos = carrinhos.map(resumoCarrinho);
console.log(resumos);