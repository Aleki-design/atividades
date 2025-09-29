//12. Jogo da adivinhação
//Escreva um programa que defina um número secreto (por exemplo, 8).
//Peça ao usuário para tentar adivinhar o número até que ele acerte.

const prompt = require ('prompt-sync') ();

const numeroSecreto = 8;
let palpite = null;

while (palpite !== numeroSecreto) {
    palpite = parseInt (prompt("Tente adivinhar o número secreto: "));

    if (palpite !== numeroSecreto) {
        console.log ("Errado! Tente novamente.");
    }
}

console.log ("Parabéns! Você acertou o número secreto.");