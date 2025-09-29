//9. Soma de números
//Faça um programa que calcule e mostre a soma de todos os números de 1 até 100.

const prompt = require ('prompt-sync') ();
const limite = parseInt (prompt("Digite o número até onde deseja somar: "));

let soma = 0;
for (let i = 1; i <= limite; i++) {
    soma += i;
}

console.log ("A soma de 1 até " + limite + soma);