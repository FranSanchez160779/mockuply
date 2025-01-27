const renderPokemonDetail = (pokemon) => {
    const detailContainer = document.getElementById('pokemon-detail');
    detailContainer.innerHTML = `
        <div class="pokemon-detail">
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
            <h1>${pokemon.name}</h1>
            <div class="pokemon-info">
                <p>Número: #${String(pokemon.id).padStart(3, '0')}</p>
            </div>
        </div>
    `;
};

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const pokemonId = urlParams.get('id');
    const pokemon = pokemons.find(p => p.id === Number(pokemonId));
    if (pokemon) {
        renderPokemonDetail(pokemon);
    }
});
