/*Enunciado — Exercício 4 (map + cálculos + SOLID)
Você tem o array:
let temperaturasCelsius = [0, 20, 30, 40];
O que deve fazer:
Criar uma função converterParaFahrenheit(celsius) que converte a temperatura usando a fórmula:
F = C * 1.8 + 32
Usar map para aplicar essa função em todas as temperaturas.
Guardar o novo array em uma variável e mostrar no console.
🎯 Saída esperada:
[32, 68, 86, 104]
*/
let temperaturasCelsius = [0, 20, 30, 40];

function converterParaFahrenheit(celsius) {
    let f = celsius * 1.8 + 32 
    return f 
}

let resultado = temperaturasCelsius.map(converterParaFahrenheit);
console.log(resultado);
