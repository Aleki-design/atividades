//5. Cardápio de restaurante
//Faça um programa que mostre um cardápio simples:
//1 - Pizza
//2 - Hambúrguer
//3 - Salada
//4 - Sair
//O usuário deve digitar a opção e o programa deve exibir o prato escolhido (ou encerrar se escolher a opção 4).

const prompt = require ('prompt-sync') ();
let opcao = parseInt (prompt("Cardápio Simples\n1 - Pizza\n2 - Hambúrguer\n3 - Salada\n4. Digite sua opção: "));

switch (opcao) {
    case 1
       :console.log ("Pizza");
       break;
    case 2
       :console.log ("Hambúrguer");
       break;
    case 3
       :console.log ("Salada");
       break;
    case 4
       :console.log ("Sair");
       break;
    default:
        console.log ("Opção inválida");         
}