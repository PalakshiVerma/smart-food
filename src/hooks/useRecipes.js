import { useState, useEffect, useCallback } from 'react';
import { fetchRecipes } from '../services/recipeApi';

/**
 * Custom hook to manage recipe data fetching, loading, error, and retry state.
 * Demonstrates React concepts: useState, useEffect, side effects handling.
 */
export function useRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadRecipes = useCallback(async (simulateError = false) => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchRecipes(simulateError);
      setRecipes(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch food items. Please check your connection.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRecipes();
  }, [loadRecipes]);

  return {
    recipes,
    loading,
    error,
    refetch: loadRecipes,
  };
}
