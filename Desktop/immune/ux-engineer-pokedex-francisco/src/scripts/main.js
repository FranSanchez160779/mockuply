const renderPokemon = (pokemon) => {
    return `
        <div class="pokemon-card" data-id="${pokemon.id}">
            <span class="pokemon-number">#${String(pokemon.id).padStart(3, '0')}</span>
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
            <h2 class="pokemon-name">${pokemon.name}</h2>
        </div>
    `;
};

const renderPokemons = (pokemonList) => {
    const pokemonGrid = document.querySelector('.pokemon-grid');
    pokemonGrid.innerHTML = pokemonList.map(renderPokemon).join('');
};

const filterPokemons = (searchTerm) => {
    const filteredPokemons = pokemons.filter(pokemon => 
        pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    renderPokemons(filteredPokemons);
};

document.querySelector('.search-input').addEventListener('input', (e) => {
    filterPokemons(e.target.value);
});

document.addEventListener('DOMContentLoaded', () => {
    renderPokemons(pokemons);
});
