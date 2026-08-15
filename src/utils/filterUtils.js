import { calculatePrice } from './priceCalculator';

/**
 * Filter Pipeline Utility
 * Demonstrates: Closures, Higher-Order Functions, Array Methods (filter, sort, some, includes)
 */

/**
 * Creates a closure-based filter function for meal type
 * @param {string} category 
 * @returns {function(Object): boolean}
 */
export function createCategoryFilter(category) {
  return function (recipe) {
    if (!category || category === 'All') return true;
    if (!recipe.mealType) return true;
    return recipe.mealType.some(type =>
      type.toLowerCase().includes(category.toLowerCase())
    );
  };
}

/**
 * Creates a closure-based filter function for cuisine
 * @param {string} cuisine 
 * @returns {function(Object): boolean}
 */
export function createCuisineFilter(cuisine) {
  return function (recipe) {
    if (!cuisine || cuisine === 'All') return true;
    return (recipe.cuisine || '').toLowerCase() === cuisine.toLowerCase();
  };
}

/**
 * Creates a closure-based filter function for text search
 * @param {string} query 
 * @returns {function(Object): boolean}
 */
export function createSearchFilter(query) {
  const cleanQuery = (query || '').trim().toLowerCase();
  return function (recipe) {
    if (!cleanQuery) return true;
    
    const matchesName = (recipe.name || '').toLowerCase().includes(cleanQuery);
    const matchesCuisine = (recipe.cuisine || '').toLowerCase().includes(cleanQuery);
    const matchesIngredients = (recipe.ingredients || []).some(ing =>
      ing.toLowerCase().includes(cleanQuery)
    );
    
    return matchesName || matchesCuisine || matchesIngredients;
  };
}

/**
 * Higher-order pipeline that combines closure filters and sorts recipe list
 * @param {Array} recipes 
 * @param {Object} options { search, category, cuisine, sortBy }
 * @returns {Array} Filtered & sorted recipe list
 */
export function processRecipes(recipes, { search, category, cuisine, sortBy }) {
  const isSearchMatch = createSearchFilter(search);
  const isCategoryMatch = createCategoryFilter(category);
  const isCuisineMatch = createCuisineFilter(cuisine);

  let result = recipes.filter(recipe =>
    isSearchMatch(recipe) && isCategoryMatch(recipe) && isCuisineMatch(recipe)
  );

  // Sorting
  if (sortBy === 'rating-desc') {
    result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } else if (sortBy === 'price-asc') {
    result.sort((a, b) => calculatePrice(a) - calculatePrice(b));
  } else if (sortBy === 'price-desc') {
    result.sort((a, b) => calculatePrice(b) - calculatePrice(a));
  } else if (sortBy === 'time-asc') {
    result.sort((a, b) =>
      (a.prepTimeMinutes + a.cookTimeMinutes) - (b.prepTimeMinutes + b.cookTimeMinutes)
    );
  }

  return result;
}
