import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { useRecipes } from './hooks/useRecipes';
import { Loader } from './components/Loader';
import { ErrorMessage } from './components/ErrorMessage';
import { FoodGrid } from './components/FoodGrid';
import { SearchBar } from './components/SearchBar';
import { FilterBar } from './components/FilterBar';
import { EmptyState } from './components/EmptyState';
import { FoodModal } from './components/FoodModal';
import { processRecipes } from './utils/filterUtils';

export function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [cart, setCart] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  
  // Search & Filter State
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [cuisine, setCuisine] = useState('All');
  const [sortBy, setSortBy] = useState('rating-desc');

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('smart-food-theme') || 'light';
  });

  const { recipes, loading, error, refetch } = useRecipes();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('smart-food-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleAddToCart = (itemToAdd) => {
    const qty = itemToAdd.quantityToAdd || 1;
    setCart(prevCart => {
      const existing = prevCart.find(i => i.id === itemToAdd.id);
      if (existing) {
        return prevCart.map(i =>
          i.id === itemToAdd.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prevCart, { ...itemToAdd, quantity: qty }];
    });
  };

  const handleResetFilters = () => {
    setSearch('');
    setCategory('All');
    setCuisine('All');
    setSortBy('rating-desc');
  };

  // Filtered recipes memoized using closure utility pipeline
  const filteredRecipes = useMemo(() => {
    return processRecipes(recipes, { search, category, cuisine, sortBy });
  }, [recipes, search, category, cuisine, sortBy]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-container">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={totalCartCount}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main className="main-content">
        {activeTab === 'home' && (
          <div className="animate-fade-in">
            <section className="hero">
              <h1>Delicious Meals Delivered Fast 🍕</h1>
              <p>
                Browse through our handcrafted chef recipes, search your favorite dishes, and customize your orders easily.
              </p>
            </section>

            <SearchBar search={search} setSearch={setSearch} />

            <FilterBar
              category={category}
              setCategory={setCategory}
              cuisine={cuisine}
              setCuisine={setCuisine}
              sortBy={sortBy}
              setSortBy={setSortBy}
              resultCount={filteredRecipes.length}
              onReset={handleResetFilters}
            />

            {loading && <Loader count={8} />}

            {error && <ErrorMessage message={error} onRetry={refetch} />}

            {!loading && !error && filteredRecipes.length === 0 && (
              <EmptyState onClear={handleResetFilters} />
            )}

            {!loading && !error && filteredRecipes.length > 0 && (
              <FoodGrid
                recipes={filteredRecipes}
                onAddToCart={handleAddToCart}
                onSelectRecipe={setSelectedRecipe}
              />
            )}
          </div>
        )}

        {activeTab === 'cart' && (
          <section className="animate-fade-in">
            <h2>Your Shopping Cart 🛒</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              {cart.length > 0
                ? `You have ${totalCartCount} item(s) in your cart.`
                : 'Your cart is currently empty. Go back to Menu to add delicious items!'}
            </p>
          </section>
        )}

        {activeTab === 'js-concepts' && (
          <section className="animate-fade-in">
            <h2>JavaScript Assessment Playground ⚡</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              Explore mandatory JavaScript concepts: Async/Await, Promises vs Callbacks, Closures, Event Loop order, and Hoisting.
            </p>
          </section>
        )}
      </main>

      {/* Recipe Detail Modal */}
      {selectedRecipe && (
        <FoodModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      <footer className="footer">
        <p>© 2026 Smart Food Ordering Dashboard — Built with React & Vite.</p>
      </footer>
    </div>
  );
}

export default App;
