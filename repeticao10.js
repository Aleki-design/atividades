//10. Senha correta
//Faça um programa que peça para o usuário digitar uma senha até que ele acerte a senha correta ("1234").

const prompt = require ('prompt-sync') ();

const senhaCorreta = '1234';
let senhaDigitada = '';

while (senhaDigitada !== senhaCorreta) {
    senhaDigitada = prompt("Digite a senha: ");
    if (senhaDigitada !== senhaCorreta) {
        console.log ("Senha incorreta! Tente novamente.");
    }
}

console.log ("Senha correta! Acesso liberado.");