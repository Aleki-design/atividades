//11. Números pares
//Utilizando while, exiba todos os números pares entre 1 e 50.

const prompt = require ('prompt-sync') ();

prompt ("Pressione Enter para ver todas os números pares de 1 a 50... ");

let numero = 1;

while (numero <= 50){
    if (numero % 2 === 0) {
        console.log (numero);
    }
    numero ++ ;
}