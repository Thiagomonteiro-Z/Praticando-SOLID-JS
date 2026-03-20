/*Enunciado — Exercício 6 (reduce + map + forEach + SOLID)
Você tem o array de funcionários:
let funcionarios = [
  { nome: "Ana", salario: 3000 },
  { nome: "Bruno", salario: 2500 },
  { nome: "Carlos", salario: 4000 },
  { nome: "Daniela", salario: 3500 }
];
👉 O que deve fazer:
Criar uma função aumentarSalario(funcionario) que retorna um novo objeto com o mesmo nome e o salário aumentado em 10%.
Exemplo: { nome: "Ana", salario: 3300 }
Usar map para aplicar o aumento a todos os funcionários.
Criar uma função somarSalarios(acumulador, funcionario) que retorna a soma dos salários.
Usar reduce para calcular o total da folha de pagamento após o aumento.
Criar uma função mostrarFuncionario(funcionario) que exibe no console:
Funcionário: Ana | Salário: 3300
Usar forEach para mostrar todos os funcionários com seus salários atualizados.
🎯 Saída esperada no console:
Funcionário: Ana | Salário: 3300
Funcionário: Bruno | Salário: 2750
Funcionário: Carlos | Salário: 4400
Funcionário: Daniela | Salário: 3850
Total da folha de pagamento: 14300
*/
let funcionarios = [
  { nome: "Ana", salario: 3000 },
  { nome: "Bruno", salario: 2500 },
  { nome: "Carlos", salario: 4000 },
  { nome: "Daniela", salario: 3500 }
];

function aumentarSalario(funcionario) {
    let soma = funcionario.salario * 10 / 100 + funcionario.salario;
    return { nome: funcionario.nome , salario: soma};
}

function somarSalarios(acumular, funcionario) {
    return acumular + funcionario.salario;
}

function mostrarFuncionario(funcionario) {
    console.log(`Funcionário: ${funcionario.nome} | Salário: ${funcionario.salario}`);
}

let aumento = funcionarios.map(aumentarSalario);

aumento.forEach(mostrarFuncionario);

let resultado = aumento.reduce(somarSalarios, 0);
console.log(`Total da folha de pagamento: ${resultado}`)


