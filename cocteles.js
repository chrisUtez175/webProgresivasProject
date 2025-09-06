function fetchCocteles(nombre) {
    return fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${nombre}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Error en la respuesta de la red');
            }
            return response.json(); 
        })
}

function obtenerElCocteles(){
    let cocteles = document.getElementById('cocteles').value;
    let data = fetchCocteles(cocteles);
    const contenedor = document.getElementById('resultado');
    contenedor.innerHTML = ""; // limpiar resultados previos
    data.then(data => {        
        if (!data.drinks) {
          contenedor.innerHTML = `<p class="text-danger">No se encontraron cócteles.</p>`;
          return;
        }

        data.drinks.forEach(c => {
          const div = document.createElement('div');
          div.classList.add('col-md-3', 'mb-3');

          div.innerHTML = `
            <div class="card h-100 shadow-sm">
              <img src="${c.strDrinkThumb}" class="card-img-top" alt="${c.strDrink}">
              <div class="card-body text-center">
                <h5 class="card-title">${c.strDrink}</h5> 
                 <button class="btn btn-sm btn-primary" onclick="verPreparacion(${c.idDrink},'${cocteles}')">
              Ver preparación
            </button>
              </div>
            </div>
          `;

          contenedor.appendChild(div);
        });
        
    })   
    
}

function verPreparacion(idCoctel,nombreCoctel) {
    console.log("Entro a ver la prerparacion");
    let data = fetchCocteles(nombreCoctel);
    const modal = new bootstrap.Modal(document.getElementById('coctelModal'));

    data.then(data => {        
        if (!data.drinks) {
          contenedor.innerHTML = `<p class="text-danger">No se encontraron cócteles.</p>`;
          return;
        }

        data.drinks.forEach(c => {
          if(c.idDrink == idCoctel){
            document.getElementById('coctelModalLabel').textContent = c.strDrink;
            document.getElementById('coctelInstrucciones').textContent = c.strInstructionsES;
            modal.show();
          } 
        });
        
    })   
    
}

