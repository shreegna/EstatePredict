import React from 'react';
import Logo from './Logo';

export default function Navbar({ currentView, hasActiveSubView, onNavigate, onLogout, user }) {
  return (
    <header className="navbar">
      <Logo nav onClick={() => onNavigate && onNavigate('home')} />
      <nav>
        <button
          type="button"
          className={currentView === 'home' && !hasActiveSubView ? 'active' : ''}
          onClick={() => onNavigate('home')}
        >
          Home
        </button>
        <button
          type="button"
          className={currentView === 'predict' && !hasActiveSubView ? 'active' : ''}
          onClick={() => onNavigate('predict')}
        >
          Predict Price
        </button>
        <button
          type="button"
          className={currentView === 'valuations' || hasActiveSubView ? 'active' : ''}
          onClick={() => onNavigate('valuations')}
        >
          My Valuations
        </button>
        <button
          type="button"
          className={currentView === 'compare' && !hasActiveSubView ? 'active' : ''}
          onClick={() => onNavigate('compare')}
        >
          Compare Properties
        </button>
        <button
          type="button"
          className={currentView === 'insights' && !hasActiveSubView ? 'active' : ''}
          onClick={() => onNavigate('insights')}
        >
          Price Insights
        </button>
        <button
          type="button"
          className={currentView === 'localities' && !hasActiveSubView ? 'active' : ''}
          onClick={() => onNavigate('localities')}
        >
          Explore Localities
        </button>
        {user?.is_admin && (
          <button
            type="button"
            className={currentView === 'admin' && !hasActiveSubView ? 'active' : ''}
            onClick={() => onNavigate('admin')}
          >
            Admin
          </button>
        )}
      </nav>
      <div className="nav-right">
        {user ? (
          <button type="button" className="nav-logout-btn" onClick={onLogout}>
            Logout
          </button>
        ) : (
          <button type="button" className="nav-logout-btn" onClick={() => onNavigate('login')}>
            Login
          </button>
        )}
      </div>
    </header>
  );
}
