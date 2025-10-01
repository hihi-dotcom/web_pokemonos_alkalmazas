function $(string){
    return document.getElementById(string);
}

function ujPokemon(){
    let ujPokemon = $('pokemoninput').value;
    ujPokemon = ujPokemon.trim();
    ujPokemon = ujPokemon.replaceAll(' ','+');

    const UrL = `https://pokeapi.co/api/v2/pokemon/${ujPokemon}`;

    fetch(UrL)
        .then(resp => {
            resp.json()
        })
        .then(data => {
            puttingDataIntoCard(data);
        })
        .catch(error => {
            document.getElementById("error").innerHTML = error;
        })
}

function puttingDataIntoCard(pokeadat){
    let name = document.getElementById("name")
    let attack = document.getElementById("attack")
    let pokeimage = document.getElementById("pokeimage")
    let defense = document.getElementById("defense")
    let speed = document.getElementById("speed");

    name.innerHTML = pokeadat.name;
    pokeimage.src = pokeadat.sprites.front_default;
    attack.innerHTML = pokeadat.stats.attack;
    defense.innerHTML = pokeadat.stats.defense;
    speed.innerHTML = pokeadat.stats.speed

}

$("pokemonkereses").addEventListener('click', ujPokemon)
$("pokemoninput").addEventListener("keypress",(e) => {
    ujPokemon();
})