document.addEventListener("DOMContentLoaded", function(){
    const personajesContainer = document.getElementById("personajes-container");

    fetch('https://rickandmortyapi.com/api/character')
    .then(response => {
        if (!response.ok) {
            throw new Error('Error de red al intentar obtener los datos.');
        }
        return response.json();
    })
    .then(data => { 
        const personajes = data.results; 
        
        personajes.forEach(personaje => { 
            const personajeCard = document.createElement('div');
            personajeCard.classList.add('personaje-card');
            
            personajeCard.innerHTML = `
                <div class="personaje-image">
                    <img src="${personaje.image}" alt="${personaje.name}">
                </div>
                <h2 class="personaje-title">${personaje.name}</h2>
            `;
            
            personajesContainer.appendChild(personajeCard);
        });
    })
    .catch(error => {
        console.error('Error al cargar los personajes:', error);
        personajesContainer.innerHTML = 'Error: No están disponibles los personajes.';
    });
});