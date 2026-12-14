const recipes = [
    {
        title: "Over Night Focaccia",
        time: "45 min baking time (+ over night rising)",
        image:"images/focaccia.jpg",
        ingredients: [
            "500g white bread flour (12% protein content or higher)",
            "390-420ml warm water (around 40C)",
            "15ml (1 tbsp) olive oil (more to line pan and drizzle)",
            "4g (1 tsp) instant yeast",
            "5g (1 tsp) honey, sugar or agave",
            "10g (2tsp) sea salt",
            "Flakey sea salt to finish",
            "Toppings og choise (rosemary, olives, peppers, onions, jalapenos, cheese, etc.)"
        ],
        instructions: "Sart with 390ml warm water and mix the yeast, honey, olive oil, flour, and sea salt. " +
            "Adding up to 420ml water if needed until you get a soft, cohesive dough " +
            "(if using all-purpose flour, reduse water by 40ml). " +
            "Let the dough rise and preform stretch-and-folds every 15 min about 4 times, " +
            "then let it rise for 8 hours in the frige until airy and doubled in size. " +
            "Transfer to an oiled pan with smooth side up. Drizzel generouslywith olive oil, dimple teh dough with your fingers, and add flaky salt. " +
            "Bake on the lowest rack in the oven at 220C for 40-45 minutes until deep golden brown."
    },
    {
        title: "Chocolate Chip Cookies",
        time: "15-20 min baking time",
        image: "images/cookies.jpg",
        ingredients: [
            "200g unsalted butter (softened)",
            "250g white suger (1 cups)",
            "250g brown sugar (1 cups)",
            "2 eggs",
            "2 tsp vanilla extract",
            "440g all-purpose flour (3 1/2 cups)",
            "2 tsp baking powder",
            "200g dark chocolate",
            "200g light chocolate"
        ],
        instructions: "Cream the softened butter, white sugar and brown sugar together until light in color. " +
            "Add the eggs and vanilla extract, and mix until well combined." +
            "Gently fold int the dray igredients until just combined, then stir in the chocolate chunks. " +
            "Let the dough chill in the fridge from 1-2 hous" +
            "After that scoop them into 75g balls. " +
            "You can freeze them and bake them whenever you crave some."

    }
];
const listContainer = document.getElementById("recipe-list");
const searchInput = document.getElementById("search-input");
const modal = document.getElementById("recipe-modal");
const closeModal = document.getElementById("close-modal");

function displayRecipes(filteredRecipes){
    listContainer.innerHTML = "";

    filteredRecipes.forEach((recipe) => {
        const card = document.createElement("div");
        card.classList.add("recipe-card");

        card.innerHTML =`
        <img src="${recipe.image}"alt="${recipe.title}" onerror="this.src=''">
        <div class="card-text">
                <h3>${recipe.title}</h3>
                <p>Prep time: ${recipe.time}</p>
            </div>
        `;
        card.addEventListener("click", ()=> openModal(recipe));
        listContainer.appendChild(card);
    });
}

function openModal(recipe){
    document.getElementById("modal-title").textContent = recipe.title;
    document.getElementById("modal-time").textContent =`Prep time: ${recipe.time}`;

    const ingredientsList = document.getElementById("modal-ingredients");
    ingredientsList.innerHTML = "";
    recipe.ingredients.forEach(ingredient =>{
        const  li = document.createElement("li");
        li.textContent = ingredient;
        ingredientsList.appendChild(li);
    });

    document.getElementById("modal-instructions").textContent = recipe.instructions;
    modal.classList.remove("hidden");
}

closeModal.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
    if(e.target === modal)modal.classList.add("hidden");
});

searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = recipes.filter(r => r.title.toLowerCase().includes(query) ||
    r.ingredients.some(i => i.toLowerCase().includes(query))
    );
    displayRecipes(filtered);

});
// Display all recipes on startup
displayRecipes(recipes);