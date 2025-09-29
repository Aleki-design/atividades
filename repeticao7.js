//7. Tabuada
//Escreva um programa que exiba a tabuada do número 7 de 1 até 10.

const prompt = require ('prompt-sync') ();

const numero = parseInt (prompt("Digite o número para ver a tabuada: "));

for (let i = 1; i <= 10; i++) {
    console.log (numero + "x" + i + "=" + (numero * i));
}