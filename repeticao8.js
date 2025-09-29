//8. Contagem regressiva
//Crie um programa que exiba os números de 10 até 0 em ordem decrescente.

const prompt = require ('prompt-sync') ();

const inicio = parseInt (prompt("Digite o número inicial da contagem regressiva: "));

for (let i = 10; i >= 0; i--) {
    console.log (i);
}