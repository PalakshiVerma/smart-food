import React from 'react';

export function Navbar({ activeTab, setActiveTab, cartCount, theme, toggleTheme }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand" onClick={() => setActiveTab('home')}>
          <span className="brand-icon">🍕</span>
          <span>Smart Food</span>
        </div>

        <nav>
          <ul className="navbar-nav">
            <li>
              <button
                className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
                onClick={() => setActiveTab('home')}
              >
                <span>🍱 Menu</span>
              </button>
            </li>

            <li>
              <button
                className={`nav-link ${activeTab === 'cart' || activeTab === 'checkout' ? 'active' : ''}`}
                onClick={() => setActiveTab('cart')}
              >
                <span>🛒 Cart</span>
                {cartCount > 0 && <span className="badge">{cartCount}</span>}
              </button>
            </li>

            <li>
              <button
                className={`nav-link ${activeTab === 'js-concepts' ? 'active' : ''}`}
                onClick={() => setActiveTab('js-concepts')}
              >
                <span>⚡ JS Concepts</span>
              </button>
            </li>

            <li>
              <button
                className="theme-toggle-btn"
                onClick={toggleTheme}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
