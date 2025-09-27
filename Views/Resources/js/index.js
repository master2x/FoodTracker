let meals = [];

const mealForm = document.getElementById('mealForm');
const mealsList = document.getElementById('mealsList');
const notificationText = document.getElementById('notificationText');



function addMeal(event) {
    event.preventDefault();
    
    const mealData = {
        id: Date.now(), 
        name: document.getElementById('mealName').value,
        time: document.getElementById('mealTime').value,
        type: document.getElementById('mealType').value,
        calories: parseInt(document.getElementById('calories').value),
        portion: document.getElementById('portion').value || 'No especificada'
    };
    
    meals.push(mealData);
    
    mealForm.reset();
    
    setCurrentTime();
    
    renderMeals();
}

function renderMeals() {
    const sortedMeals = meals.sort((a, b) => a.time.localeCompare(b.time));
    
    mealsList.innerHTML = sortedMeals.map((meal, index) => `
        <div class="meal-item ${index === sortedMeals.length - 1 ? 'new-item' : ''}">
            <div class="meal-header">
                <div class="meal-name"> ${meal.name}</div>
            </div>
            
            <div class="meal-details-grid">
                <div class="detail-item">
                    <div class="detail-label"> Hora</div>
                    <div class="detail-value">${meal.time}</div>
                </div>
                
                <div class="detail-item">
                    <div class="detail-label"> Tipo</div>
                    <div class="detail-value">${meal.type.charAt(0).toUpperCase() + meal.type.slice(1)}</div>
                </div>
                
                <div class="detail-item">
                    <div class="detail-label"> Porción</div>
                    <div class="detail-value">${meal.portion}</div>
                </div>
                
                <div class="detail-item">
                    <div class="detail-label"> Energía</div>
                    <div class="detail-value">${meal.calories} cal</div>
                </div>
            </div>
            
            <div class="meal-actions">
                <button class="delete-btn" onclick="deleteMeal(${meal.id})">🗑️ Eliminar</button>
            </div>
        </div>
    `).join('');
}

function deleteMeal(id) {
    meals = meals.filter(meal => meal.id !== id);
    
    renderMeals();
}

function setCurrentTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit'
    });
    document.getElementById('mealTime').value = timeString;
}

document.addEventListener('DOMContentLoaded', function() {
    mealForm.addEventListener('submit', addMeal);
    
    setCurrentTime();
    
    renderMeals();
});

  