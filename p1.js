async function fetchpoke() {
    try {
        const pokename = document.getElementById("poke").value.toLowerCase();

        const response = await fetch( `https://pokeapi.co/api/v2/pokemon/${pokename}` );

        if (!response.ok) {
            throw new Error("Pokemon not found");
        }

        const data = await response.json();

        const pokemonimg = data.sprites.front_default;
        const img= document.getElementById("pokemonimg");

        img.src = pokemonimg;
        img.style.display = "block";
    } 
    catch (error) {
        alert("Pokemon not found ❌");
        console.error(error);
    }
}
