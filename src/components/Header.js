// ============================================================
// HEADER COMPONENT
// Demonstrates: React Components, React Props, React Hooks (useEffect)
// ============================================================

import React, { useState, useEffect } from 'react';

// REACT COMPONENT — reusable Header
const Header = ({ title, subtitle, isHome, username }) => {

  // REACT HOOK — useState for live date
  const [dateStr, setDateStr] = useState('');

  // REACT HOOK — useEffect for date (runs once on mount)
  useEffect(() => {
    const today = new Date();
    const formatted =
      today.getDate() + '/' +
      (today.getMonth() + 1) + '/' +
      today.getFullYear();
    setDateStr("Today's Date: " + formatted);
  }, []);

  return (
    <header className={isHome ? 'home-header' : ''}>
      {/* REACT CONDITIONAL — render Playfair title with special class on home */}
      <h1 className={isHome ? 'main-title' : ''}>{title}</h1>

      {/* REACT CONDITIONAL — show subtitle if provided */}
      {subtitle && (
        <p className={isHome ? 'subtitle' : ''}>{subtitle}</p>
      )}

      {/* REACT CONDITIONAL — home-only meta (date + welcome) */}
      {isHome && (
        <div className="header-meta">
          <span>{dateStr}</span>
          {username && (
            <span className="welcome-badge">
              🌿 Welcome back, {username}!
            </span>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
