let food = document.querySelector('.food');
let indian = document.querySelector('#indian');
let canadian = document.querySelector('#canadian');
let american = document.querySelector('#american');
let thai = document.querySelector('#thai');
let british = document.querySelector('#british');
let russian = document.querySelector('#russian');

let recipe;

const fetchdata = async (area) => {
    const api = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    const data = await api.json();
    recipe = data.meals;
    showdata(recipe);
}
const searchdata = (meal) => {
    let input = document.querySelector('#search');

    input.addEventListener("keydown", async (e) => {
        if (e.key === "Enter") {
            let inputvalue = input.value;
            const api = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${inputvalue}`);
            const data = await api.json();
            recipe = data.meals;
            showdata(recipe);
        }
    })
}

searchdata();

// showdata("indian");
fetchdata("indian");


let showdata = (recipe) => {
    food.innerHTML = recipe.map((meal) => `
          <div style = text-align: center; ">   
          <div>
          <img src="${meal.strMealThumb}" style="width: 220px; border-radius: 10px; border: 2px solid blue" alt="food image" />
          </div>
          <h5 style="text-align: center; margin-top: 1rem; max-width: 220px">${meal.strMeal}</h5>
          </div>
        `).join('')
}



indian.addEventListener('click', () => {
    fetchdata("Indian");
});
canadian.addEventListener('click', () => {
    fetchdata("Canadian");
});
american.addEventListener('click', () => {
    fetchdata("American");
});
thai.addEventListener("click", () => {
    fetchdata("Thai");
});
british.addEventListener("click", () => {
    fetchdata("British");
});
russian.addEventListener("click", () => {
    fetchdata("Russian");
}); 