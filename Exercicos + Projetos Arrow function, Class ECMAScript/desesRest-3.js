/* Enunciado: Exercício 3 — Desestruturação de OBJETOS (básico)
Objetivo:
Praticar extração de propriedades, renomeação, valores padrão e acesso a campo aninhado.
Instruções:
1) Crie um objeto "produto":
   const produto = { nome: "Mouse Gamer", preco: 199.9, categoria: "Periféricos" };
2) Extraia "nome" e "preco" em variáveis com o MESMO nome.
   - Exiba no console: nome e preco.
3) Renomeie "categoria" para a variável "tipo":
   - Use: const { categoria: tipo } = produto;
   - Exiba no console: tipo.
4) Extraia "estoque" com valor padrão 0 (sem adicionar ao objeto):
   - const { estoque = 0 } = produto;
   - Exiba no console: estoque.
5) Agora crie um objeto "cliente" com aninhamento:
   const cliente = {
     nome: "Ana",
     endereco: { cidade: "São Paulo", uf: "SP" }
   };
   - Extraia "cidade" de cliente.endereco e exiba no console.
6) (Opcional) Crie uma função arrow "resumo"
   - Recebe um objeto de produto e usa desestruturação dentro do corpo (não no parâmetro):
     • Pegue nome, preco, categoria (renomeie para tipo) e estoque com padrão 0.
     • Retorne a string: "Produto: <nome> — R$ <preco com 2 casas> — Tipo: <tipo> — Estoque: <estoque>"
   - Teste: console.log(resumo(produto))
Regras:
- Use const para objetos/variáveis.
- Console.log só fora de funções (exceto se for a própria função imprimir).
- Sem outras features novas além de desestruturação de OBJETOS.
*/
const produto = {nome: "Mouse Gamer", preco: 199.9, categoria: "Periféricos"};

const {nome, preco} = produto;
console.log(nome,preco);

const {categoria: tipo} = produto;
console.log(tipo);

const {estoque = 0} = produto;
console.log(estoque);

const cliente = {
    nome: "Ana",
    endereco: {cidade: "São Paulo", uf: "SP"},
}

const {endereco: {cidade}} = cliente;
console.log(cidade);

const resumo = (produto) => {
  const { nome, preco, categoria: tipo, estoque = 0 } = produto;
  const precoBR = Number(preco).toFixed(2).replace(".", ",");
  return `Produto: ${nome} — R$ ${precoBR} — Tipo: ${tipo} — Estoque: ${estoque}`;
};

console.log(resumo(produto));