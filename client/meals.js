// Pulling in the fetch function from our centralized api service
// Renaming it to fetchMealsAPI so it doesn't clash with the local getMeals function
import { getMeals as fetchMealsAPI } from './api/apiService.js';

// Attach to window object so the HTML onclick handlers can still access it
window.getMeals = async function() {
    
    // Grab current filter values from the UI
    var search = document.getElementById("search").value;
    var restaurant = document.getElementById("restaurant").value;
    var sort = document.getElementById("sort").value;

    // Dynamically build the query string based on active filters
    var queryString = "?";

    if (search !== "") queryString += "search=" + search + "&";
    if (restaurant !== "") queryString += "restaurant=" + restaurant + "&";
    if (sort !== "") queryString += "sort=" + sort + "&";

    try {
        // Fetch filtered data using the centralized service
        var data = await fetchMealsAPI(queryString);
        showMeals(data);
    } catch (error) {
        console.error("Failed to fetch meals:", error);
        document.getElementById("results").innerHTML = "Error loading data";
    }
}

function showMeals(meals) {
    var results = document.getElementById("results");
    results.innerHTML = "";

    if (meals.length === 0) {
        results.innerHTML = "No meals found";
        return;
    }

    // Render each meal card
    for (var i = 0; i < meals.length; i++) {
        
        // Handle the populated restaurant object from the backend
        // Extracts just the name string so it displays correctly on the frontend
        let displayRestaurant = meals[i].restName ? meals[i].restName.restName : "Unknown";

        results.innerHTML +=
            "<h3>" + meals[i].meal + "</h3>" +
            "<p>Restaurant: " + displayRestaurant + "</p>" +
            "<p>Rating: " + meals[i].rating + "</p>" +
            "<hr>";
    }
}

// Reset UI filters and fetch all default meals
window.clearFilters = function() {
    document.getElementById("search").value = "";
    document.getElementById("restaurant").value = "";
    document.getElementById("sort").value = "";
    
    window.getMeals();
}

// Trigger initial data load when the page mounts
window.onload = () => {
    window.getMeals();
};