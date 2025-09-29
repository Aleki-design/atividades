//3. Situação escolar
// Crie um programa que receba a nota de um aluno (0 a 10) e informe:
//"Reprovado" se a nota for menor que 6;
//"Recuperação" se a nota estiver entre 6 e 7.9;
//"Aprovado" se a nota for maior ou igual a 8.

const prompt = require ('prompt-sync') ();
let notaAluno = parseInt (prompt("Informe qual é a sua nota: "));

if (notaAluno >= 8) {
    console.log ("Aprovado");
} else if (notaAluno >=6 && notaAluno <= 7.9) {
    console.log ("Recuperação");
} else {
    console.log ("Reprovado");
}