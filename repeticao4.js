//4. Dia da semana
//Peça ao usuário um número de 1 a 7 e exiba qual é o dia da semana correspondente.

const prompt = require ('prompt-sync') ();
let diaSemana = parseInt (prompt("Digite um número de 1 a 7: "));

switch (diaSemana) {
    case 1
       :console.log ("Segunda");
       break;
    case 2
       :console.log ("Terça");
       break;
    case 3
       :console.log ("Quarta");
       break;
    case 4
       :console.log ("Quinta");
       break;
    case 5
       :console.log ("Sexta");
       break;
    case 6
       :console.log ("Sábado");
       break;
    case 7
       :console.log ("Domingo");
       break;
    default
       :console.log ("Nenhum dia da semana encontrado.");                
}