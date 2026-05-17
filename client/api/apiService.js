// client/api/apiService.js

// This URL needs to match the PORT in your server.js
const BASE_URL = 'http://localhost:3000/api'; 

// ==========================================
// THE ENGINE: Core Fetch Wrapper
// ==========================================
async function fetchFromAPI(endpoint, options = {}) {
    try {
        // 1. Grab the JWT token from localStorage
        const token = localStorage.getItem('token'); 
        
        // 2. Set up headers, making sure we send JSON
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };

        // 3. If a token exists, attach it for protected routes
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        // 4. Make the fetch call
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            ...options,
            headers
        });

        // 5. Check if the response failed (e.g., 401 Unauthorized, 404 Not Found)
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        // 6. Return the parsed JSON
        return await response.json();

    } catch (error) {
        console.error(`API Error on ${endpoint}:`, error.message);
        throw error; 
    }
}

// ==========================================
// THE EXPORTS: Specific Route Functions
// ==========================================

// --- MEALS (Foods) ---
// Passing a queryString lets us handle the search & filter easily
export const getMeals = async (queryString = "") => {
    return await fetchFromAPI(`/meals${queryString}`); 
};

export const getMealById = async (id) => {
    return await fetchFromAPI(`/meals/${id}`);
};

// --- RESTAURANTS ---
export const getRestaurants = async () => {
    return await fetchFromAPI('/restaurants');
};

export const getRestaurantById = async (id) => {
    return await fetchFromAPI(`/restaurants/${id}`);
};

export const createRestaurant = async (restaurantData) => {
    return await fetchFromAPI('/restaurants', {
        method: 'POST',
        body: JSON.stringify(restaurantData)
    });
};

// --- WISHLISTS ---
export const getWishlists = async (queryString = "") => {
    return await fetchFromAPI(`/wishlists${queryString}`);
};

export const addToWishlist = async (wishlistData) => {
    return await fetchFromAPI('/wishlists', {
        method: 'POST',
        body: JSON.stringify(wishlistData)
    });
};

export const deleteFromWishlist = async (id) => {
    return await fetchFromAPI(`/wishlists/${id}`, {
        method: 'DELETE'
    });
};

export const createMeal = async (mealData) => {
    return await fetchFromAPI('/meals', {
        method: 'POST',
        body: JSON.stringify(mealData)
    });
};