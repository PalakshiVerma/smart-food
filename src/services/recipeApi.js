/**
 * Recipe API Service
 * Demonstrates: Async Data Fetching, async/await, Promises
 */

const API_BASE_URL = 'https://dummyjson.com/recipes';

/**
 * Fetches all recipes from the API using async/await
 * @param {boolean} simulateError - Optional flag for testing error UI handling
 * @returns {Promise<Array>} Array of recipe objects
 */
export async function fetchRecipes(simulateError = false) {
  if (simulateError) {
    throw new Error('Simulated network error. Unable to connect to Recipe Service.');
  }

  try {
    const response = await fetch(`${API_BASE_URL}?limit=50`);
    
    if (!response.ok) {
      throw new Error(`HTTP Error! Status: ${response.status} - ${response.statusText}`);
    }

    const data = await response.json();
    return data.recipes || [];
  } catch (err) {
    console.error('Error fetching recipes:', err);
    throw err;
  }
}

/**
 * Fetches a single recipe by ID
 * @param {number|string} id 
 * @returns {Promise<Object>} Single recipe object
 */
export async function fetchRecipeById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`);
    
    if (!response.ok) {
      throw new Error(`Recipe with ID ${id} not found.`);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error(`Error fetching recipe ID ${id}:`, err);
    throw err;
  }
}
