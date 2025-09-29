//2. Número par ou ímpar
//Faça um programa que leia um número e exiba se ele é par ou ímpar.

const prompt = require ('prompt-sync') ();
let numero = parseInt (prompt("Informe um número: "));

if (numero % 2 == 0) {
    console.log ("Par");
} else {
    console.log ("Ímpar");
}