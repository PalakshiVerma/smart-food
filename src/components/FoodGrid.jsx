import React from 'react';
import { FoodCard } from './FoodCard';

export function FoodGrid({ recipes, onAddToCart, onSelectRecipe }) {
  return (
    <div className="food-grid">
      {recipes.map((recipe) => (
        <FoodCard
          key={recipe.id}
          recipe={recipe}
          onAddToCart={onAddToCart}
          onSelectRecipe={onSelectRecipe}
        />
      ))}
    </div>
  );
}
