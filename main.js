function $(string){
    return document.getElementById(string);
}

function ujPokemon(){
    let ujPokemon = $('pokemoninput').value;
    ujPokemon = ujPokemon.trim();
    ujPokemon = ujPokemon.replaceAll(' ','+');

    const UrL = `https://pokeapi.co/api/v2/pokemon/${ujPokemon}`
}