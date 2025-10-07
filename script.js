// ======================================================================
// script.js - USA A API ESTÁVEL (THEMEALDB)
// ======================================================================
const API_BASE_URL = 'https://themealdb.com/api/json/v1/1/'; 

// Elementos HTML
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const resultsContainer = document.getElementById('resultsContainer');
const alertPlaceholder = document.getElementById('alertPlaceholder');

// Função para exibir alertas do Bootstrap
const appendAlert = (message, type) => {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = [
        `<div class="alert alert-${type} alert-dismissible" role="alert">`,
        `   <div>${message}</div>`,
        '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
        '</div>'
    ].join('');

    alertPlaceholder.innerHTML = '';
    alertPlaceholder.append(wrapper);
}

// 1. Função de Busca no TheMealDB
async function fetchMealsBySearch(term) {
    if (!term) {
        appendAlert('Please enter a search term.', 'warning');
        return [];
    }
    
    const url = `${API_BASE_URL}search.php?s=${encodeURIComponent(term)}`;

    try {
        resultsContainer.innerHTML = '<div class="col-12 text-center my-5"><div class="spinner-border text-warning" role="status"><span class="visually-hidden">Loading...</span></div></div>';

        const response = await fetch(url);
        const data = await response.json();
        
        return data.meals || []; 

    } catch (error) {
        console.error('Search error:', error);
        appendAlert('An error occurred during the search. Please try again later.', 'danger');
        return [];
    }
}


// 2. Função de Exibição
function displayMeals(meals) {
    resultsContainer.innerHTML = ''; 
    
    if (meals.length === 0) {
        appendAlert('No recipes found. Try another term.', 'info');
        return;
    }

    meals.forEach(meal => {
        const id = meal.idMeal; 
        const title = meal.strMeal;
        const imageUrl = meal.strMealThumb; 
        const detailLink = `detalhe.html?id=${id}`;
        
        const mealCardHTML = `
            <div class="col">
                <div class="card shadow-sm meal-card">
                    <img src="${imageUrl}" class="card-img-top" alt="${title}">
                    <div class="card-body">
                        <h5 class="card-title text-warning">${title}</h5>
                        <p class="card-text text-muted mb-1">Category: ${meal.strCategory || 'N/A'} | Origin: ${meal.strArea || 'N/A'}</p>
                        <a href="${detailLink}" class="btn btn-warning w-100 mt-2">View Full Recipe</a>
                    </div>
                </div>
            </div>
        `;
        resultsContainer.innerHTML += mealCardHTML;
    });
}


// 3. Listeners e Carga Inicial
searchButton.addEventListener('click', async () => {
    const term = searchInput.value.trim();
    const meals = await fetchMealsBySearch(term);
    displayMeals(meals);
});

