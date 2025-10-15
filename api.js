document.addEventListener("DOMContentLoaded", function(){
    const personajesContainer = document.getElementById("personajes-container");
    
    // Lista de propiedades a excluir
    const propiedadesAExcluir = ['image', 'episode', 'url', 'created', 'type'];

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
            
            let detallesHTML = '<ul class="personaje-details">';
            

            for (const key in personaje) {
                if (personaje.hasOwnProperty(key)) {
                    
                    if (propiedadesAExcluir.includes(key.toLowerCase())) {
                        continue; 
                    }


                    let value = personaje[key];
                    let displayValue = value;


                    if (typeof value === 'object' && value !== null) {
                        if (value.name) {
                            displayValue = value.name;
                        } else {
                            displayValue = Array.isArray(value) ? `[Array con ${value.length} elementos]` : '[Objeto]';
                        }
                    } else if (typeof value === 'string' && value.startsWith('http')) {
                         displayValue = '.../api/...';
                    }
                    
                    detallesHTML += `<li><strong>${key.toUpperCase()}:</strong> ${displayValue}</li>`;
                }
            }
            
            detallesHTML += '</ul>';
            
            personajeCard.innerHTML = `
                <div class="personaje-image">
                    <img src="${personaje.image}" alt="${personaje.name}">
                </div>
                ${detallesHTML} 
            `;
            
            personajesContainer.appendChild(personajeCard);
        });
    })
});