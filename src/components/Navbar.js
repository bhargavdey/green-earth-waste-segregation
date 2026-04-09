// ============================================================
// NAVBAR COMPONENT
// Demonstrates: React Components, React Props, React Events,
//               React Conditionals, React Hooks (useState)
// ============================================================

import React, { useState } from 'react';

// REACT COMPONENT — Navbar
const Navbar = ({ currentPage, onNavigate, username }) => {
  // REACT HOOK — useState for mobile menu toggle
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home',         label: 'Home' },
    { id: 'login',        label: 'Login' },
    { id: 'registration', label: 'Registration' },
    { id: 'learning',     label: 'Learning' },
    { id: 'waste-guide',  label: 'Waste Guide' },
    { id: 'assessment',   label: 'Assessment' },
    { id: 'calculator',   label: 'Calculator' },
    { id: 'tips',         label: 'Tips' },
    { id: 'feedback',     label: 'Feedback' },
  ];

  // REACT EVENT — handleClick
  const handleClick = (id) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <nav>
      {/* REACT LIST — map over navLinks */}
      {navLinks.map((link) => (
        <button
          key={link.id}
          className={`nav-link ${currentPage === link.id ? 'active' : ''}`}
          onClick={() => handleClick(link.id)}
        >
          {link.label}
        </button>
      ))}

      {/* REACT CONDITIONAL — show logout if logged in */}
      {username && (
        <button
          className="nav-link"
          onClick={() => handleClick('logout')}
          style={{ color: '#ff8a80' }}
        >
          Logout
        </button>
      )}
    </nav>
  );
};

export default Navbar;
