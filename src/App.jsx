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
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { processRecipes } from './utils/filterUtils';

export function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [completedOrder, setCompletedOrder] = useState(null);
  
  // LocalStorage cart state persistence
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('smart-food-cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (e) {
      console.error('Failed to parse cart from localStorage:', e);
      return [];
    }
  });

  // Search & Filter State
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [cuisine, setCuisine] = useState('All');
  const [sortBy, setSortBy] = useState('rating-desc');

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('smart-food-theme') || 'light';
  });

  const { recipes, loading, error, refetch } = useRecipes();

  // Save cart to LocalStorage whenever cart changes
  useEffect(() => {
    try {
      localStorage.setItem('smart-food-cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage:', e);
    }
  }, [cart]);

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

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item => (item.id === id ? { ...item, quantity: newQuantity } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleResetFilters = () => {
    setSearch('');
    setCategory('All');
    setCuisine('All');
    setSortBy('rating-desc');
  };

  const handlePlaceOrder = (formData) => {
    // Basic placeholder order placement handler (Full validation coming in PR 8)
    const orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setCompletedOrder({
      orderId,
      items: [...cart],
      customer: formData,
      placedAt: new Date().toLocaleTimeString()
    });
    setCart([]);
    setActiveTab('order-confirmation');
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
          <Cart
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onProceedToCheckout={() => setActiveTab('checkout')}
            onGoToMenu={() => setActiveTab('home')}
          />
        )}

        {activeTab === 'checkout' && (
          <Checkout
            cart={cart}
            onPlaceOrder={handlePlaceOrder}
            onBackToCart={() => setActiveTab('cart')}
          />
        )}

        {activeTab === 'order-confirmation' && (
          <section className="animate-fade-in">
            <h2>Order Confirmation 🎉</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              Full validation rules and order confirmation receipt coming in next PR!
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
