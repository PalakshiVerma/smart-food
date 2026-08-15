import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';

export function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [cart, setCart] = useState([]);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('smart-food-theme') || 'light';
  });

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
          <section className="hero animate-fade-in">
            <h1>Welcome to Smart Food 🍲</h1>
            <p>
              Discover fresh recipes, customize your order, and explore fundamental JavaScript & React concepts in action!
            </p>
          </section>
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
