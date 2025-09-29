//1. Idade e classificação
//Escreva um programa que leia a idade de uma pessoa e informe:
//"Criança" se tiver menos de 12 anos;
//"Adolescente" se tiver entre 12 e 17 anos;
//"Adulto" se tiver 18 anos ou mais.


const prompt = require ('prompt-sync') ();
let idade = parseInt (prompt("Digite a sua idade: "));

if (idade < 12){
    console.log ("Criança");
} else if (idade >= 12 && idade <= 17) {
    console.log ("Adolescente");
} else {
    console.log ("Adulto");
}