/* Enunciado: Exercício 1 — Arrow Functions (nível básico)
Objetivo:
Praticar a criação de Arrow Functions simples e entender o retorno implícito.
Instruções:
1. Crie uma função chamada "dobrarNumero" usando Arrow Function.
   - Ela deve receber um número e retornar o dobro.
2. Em seguida, crie outra função chamada "saudarUsuario" que receba um nome e retorne:
   → "Olá, [nome]! Seja bem-vindo(a)!"
3. Use console.log para testar as duas funções.
Dica:
- Use o formato mais curto possível (sem chaves e sem "return" quando possível).
- Use const para declarar suas funções (ECMA 2025).
- Aplique o princípio SOLID da responsabilidade única: cada função faz apenas uma coisa.
*/

const dobrarNumero = (numero) => numero * 2;

const saudarUsuario = (nome) => `Olá ${nome}! Seja Bem-vindo(a)!`;

console.log(dobrarNumero(5));
console.log(saudarUsuario("Thiago"));

