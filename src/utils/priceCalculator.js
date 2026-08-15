/**
 * Price Calculator Utility
 * Generates frontend prices for API recipe items based on recipe metrics.
 */

/**
 * Calculates a dynamic price in INR (₹) for a recipe
 * @param {Object} recipe 
 * @returns {number} Calculated price in INR
 */
export function calculatePrice(recipe) {
  if (!recipe) return 199;
  
  // Base price calculation using ID seed, prep time, and ingredients count
  const idSeed = recipe.id ? (recipe.id * 17) % 200 : 100;
  const prepTime = recipe.prepTimeMinutes || 15;
  const ingredientsCount = recipe.ingredients ? recipe.ingredients.length : 5;
  
  const rawPrice = 149 + idSeed + (prepTime * 2) + (ingredientsCount * 10);
  
  // Round to nearest 9 ending (e.g. ₹249, ₹299, ₹349)
  return Math.floor(rawPrice / 50) * 50 - 1;
}

/**
 * Formats price number to currency string
 * @param {number} amount 
 * @returns {string} Formatted string e.g. "₹249"
 */
export function formatCurrency(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}
