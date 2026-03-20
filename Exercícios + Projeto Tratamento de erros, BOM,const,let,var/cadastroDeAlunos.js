/* Mini Projeto Integrador - Tratamento de Erros + DOM + Eventos + map/filter/reduce + SOLID
Objetivo:
Criar um sistema de cadastro de alunos com notas, validar as notas e calcular a média apenas dos valores válidos.
HTML obrigatório:
- <input type="text" id="nome" placeholder="Digite o nome do aluno">
- <input type="text" id="notas" placeholder="Digite as notas separadas por vírgula (ex: 8,7,10,abc,5)">
- <button id="btnCadastrar">Cadastrar Aluno</button>
- <div id="resultado"></div>
Regras do JavaScript:
1) Criar a função validarNota(nota):
   - Converter a string em número (Number()).
   - Se não for número, ou < 0, ou > 10 → lançar erro "Nota inválida: X".
   - Se válida → retornar a nota.
2) Criar a função calcularMedia(notasValidas):
   - Recebe um array de notas válidas.
   - Usa reduce para calcular a soma.
   - Retorna a média formatada com 2 casas decimais.
   - 👉 Responsabilidade ÚNICA: calcular a média (SRP).
3) Criar a função exibirResultado(mensagem):
   - Atualiza o conteúdo do <div id="resultado">.
   - Pode usar += para acrescentar linhas.
   - 👉 Responsabilidade ÚNICA: manipular o DOM para exibir mensagens.
4) No evento de clique do botão "Cadastrar Aluno":
   - Obter o nome e as notas do aluno.
   - Usar split(",") para transformar as notas em array de strings.
   - Usar map + trim() para limpar espaços.
   - Criar um array vazio para notas válidas.
   - Usar forEach:
     * Dentro de try...catch → validar cada nota.
     * Se válida → push em notas válidas e exibir no DOM "Nota válida: X".
     * Se inválida → exibir no DOM "Erro: ..." com a mensagem do erro.
   - Após processar todas:
     * Se houver notas válidas → chamar calcularMedia() e exibir "Média: X".
     * Caso contrário → exibir "Nenhuma nota válida encontrada".
   - Use finally → exibir no DOM "Processamento concluído para o aluno NOME".
🎯 Exemplo de comportamento:
Entrada: nome = "Ana", notas = "8,abc,10,-2,7"
Saída no DOM:
Nota válida: 8
Erro: Nota inválida: abc
Nota válida: 10
Erro: Nota inválida: -2
Nota válida: 7
Média: 8.33
Processamento concluído para o aluno Ana
📌 SOLID aplicado:
- validarNota → SRP: valida apenas notas.
- calcularMedia → SRP: calcula apenas a média.
- exibirResultado → SRP: cuida apenas da exibição no DOM.
- Evento de clique → coordena o fluxo sem assumir responsabilidades que não são dele.
*/

function validarNota(nota) {
    let converter = Number(nota);

    if (isNaN(converter) || converter < 0 || converter > 10) {
        throw new Error(`Nota inválida: ${converter}.`); 
    }

    return converter;
}

function calcularMedia(notasValidas) {
    let soma = notasValidas.reduce((acumulador, nota) => acumulador + nota, 0);

    return (soma / notasValidas.length).toFixed(2);
}

function exibirResultado(mensagem) {
    let atualizar = document.querySelector("#resultado");
    atualizar.innerHTML += mensagem + "<br>";

}

let botao = document.querySelector("#btnCadastrar");
let input = document.querySelectorAll("input");

botao.addEventListener("click", () => {
    let nome = input[0].value;
    let notas = input[1].value.split(",").map(n => n.trim());

    let notasValidas = [];

    
    notas.forEach(nota => {
        try {
            let validar = validarNota(nota);
            notasValidas.push(validar);
            
            let texto = `Nota válida: ${validar}`
            exibirResultado(texto);
        } catch (error) {
            exibirResultado(`Erro: ${error.message}`);
        }
    });

    if (notasValidas.length > 0) {
        let media = calcularMedia(notasValidas);
        exibirResultado(`Média: ${media}`);
    } else {
        exibirResultado("Nenhuma nota válida encontrada");
    }

    exibirResultado(`Processamento concluído para o aluno ${nome}`);
});
