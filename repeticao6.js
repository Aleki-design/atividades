//6. Sugestão de filmes
//Peça ao usuário para digitar um gênero de filme (Ação, Comédia, Drama).
//Utilize switch case para exibir uma sugestão de filme de acordo com o gênero informado.

const prompt = require ('prompt-sync') ();
let genero = prompt ("Digite um gênero de filme (Acao, Comedia, Drama): ");

genero = genero.toLocaleLowerCase ();

switch (genero) {
    case "acao":
        console.log ("Segestão de filmes: Velozes e Furiosos");
        break;
    case "comedia":
        console.log ("Sugestão de filme: As Branquelas");
        break;
    case "drama":
        console.log ("Sugestão de filme: Á Procura da Felicidade");
        break;
    default:
        console.log ("Gênero não reconhecido. Tente novamente com Ação, Comédia ou Drama.");    
}