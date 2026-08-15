import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { useRecipes } from './hooks/useRecipes';
import { Loader } from './components/Loader';
import { ErrorMessage } from './components/ErrorMessage';

export function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [cart, setCart] = useState([]);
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
              <h1>Welcome to Smart Food 🍲</h1>
              <p>
                Discover fresh recipes, customize your order, and explore fundamental JavaScript & React concepts in action!
              </p>
            </section>

            {loading && <Loader count={6} />}

            {error && <ErrorMessage message={error} onRetry={refetch} />}

            {!loading && !error && (
              <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
                <h3>Loaded {recipes.length} Recipes Successfully 🎉</h3>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                  API data fetching complete. Ready for Food Listing UI component!
                </p>
                <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem' }}>
                  <button className="btn btn-secondary" onClick={() => refetch(true)}>
                    🧪 Test Error State
                  </button>
                  <button className="btn btn-primary" onClick={() => refetch(false)}>
                    🔄 Refetch API Data
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'cart' && (
          <section className="animate-fade-in">
            <h2>Your Shopping Cart 🛒</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              Your cart is currently empty. Go back to Menu to add delicious items!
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

      <footer className="footer">
        <p>© 2026 Smart Food Ordering Dashboard — Built with React & Vite.</p>
      </footer>
    </div>
  );
}

export default App;
