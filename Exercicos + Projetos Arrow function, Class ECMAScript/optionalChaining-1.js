/* Enunciado: Exercício 1 — Optional Chaining (?.) — Leitura segura em objetos
Contexto:
Você recebeu objetos de "perfil de usuário" que podem estar incompletos.
Implemente funções puras (sem efeitos colaterais) para ler campos com segurança
usando APENAS optional chaining (?.). NÃO use ?? ainda.
Dados base (use estes exemplos de teste):
const usuarios = [
  { id: 1, nome: "Ana", contato: { email: "ana@email.com" } },
  { id: 2, nome: "Bruno" }, // contato ausente
  { id: 3, nome: "Carla", contato: { email: null } }, // email presente porém nulo
  { id: 4 } // nome e contato podem faltar
];
Requisitos (ECMA 2025 + SOLID):
1) Crie uma função getNomeSeguro(user) -> retorna user?.nome (ou undefined se faltar).
   - Responsabilidade única: ler "nome" com segurança.
2) Crie uma função getEmailSeguro(user) -> retorna user?.contato?.email (ou undefined).
   - Responsabilidade única: ler "email" com segurança a partir de "contato".
3) Crie uma função getDominioEmail(user) -> se existir email, retorne a parte após "@",
   caso contrário retorne undefined. Utilize APENAS ?. (sem ??, sem ||).
   - Dica: você pode acessar o índice com ?. ex.: email?.split?.("@")?.[1]
4) Crie uma função resumoUsuario(user) que retorne um objeto:
   { id: user?.id, nome: getNomeSeguro(user), dominioEmail: getDominioEmail(user) }
   - SRP: ela só monta o resumo, delegando leitura para as funções anteriores.
5) Mapeie o array "usuarios" para "resumos" usando resumoUsuario (map já é conhecido).
   - Imprima no console os resumos para verificar.
Restrições:
- Não use ??, nem || para valores padrão.
- Não use try/catch.
- Não use bibliotecas externas.
- Escreva comentários curtos explicando a intenção de cada função.
Exemplo de saída esperada (pode variar com undefined):
[
  { id: 1, nome: "Ana",   dominioEmail: "email.com" },
  { id: 2, nome: "Bruno", dominioEmail: undefined },
  { id: 3, nome: "Carla", dominioEmail: undefined }, // email é null -> split não roda
  { id: 4, nome: undefined, dominioEmail: undefined }
]
*/
const usuarios = [
  { id: 1, nome: "Ana", contato: { email: "ana@email.com" } },
  { id: 2, nome: "Bruno" }, // contato ausente
  { id: 3, nome: "Carla", contato: { email: null } }, // email presente porém nulo
  { id: 4 } // nome e contato podem faltar
];

const getNomeSeguro = (user) => user?.nome;

const getEmailSeguro = (user) => user?.contato?.email;

const getDominioEmail = (user) => {
    
    const email = user?.contato?.email;

    return email?.split?.("@")?.[1];
}

const resumoUsuario = (user) => ({
    id: user?.id,
    nome: getNomeSeguro(user),
    dominioEmail: getDominioEmail(user)
});

const resumos = usuarios.map(resumoUsuario);
console.log(resumos);

