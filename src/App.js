// ============================================================
// APP.JS — Main Application Entry
// Demonstrates: React Components, React Hooks (useState, useEffect),
//               React Events, React Conditionals, React Props,
//               React CSS Styling, React Render HTML
// ============================================================

import React, { useState, useEffect, useCallback } from 'react';
import './index.css';

// IMPORT ALL COMPONENTS
import Navbar          from './components/Navbar';
import Toast           from './components/Toast';

// IMPORT ALL PAGES
import HomePage        from './pages/HomePage';
import LoginPage       from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import LearningPage    from './pages/LearningPage';
import WasteGuidePage  from './pages/WasteGuidePage';
import AssessmentPage  from './pages/AssessmentPage';
import CalculatorPage  from './pages/CalculatorPage';
import TipsPage        from './pages/TipsPage';
import FeedbackPage    from './pages/FeedbackPage';

// ── COOKIE HELPERS (original cookies.js logic) ──────────────
function setCookie(name, value, days) {
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value}; expires=${d.toUTCString()}; path=/`;
}

function getCookie(name) {
  const decoded = decodeURIComponent(document.cookie);
  for (const part of decoded.split(';')) {
    const c = part.trim();
    if (c.startsWith(name + '=')) return c.substring(name.length + 1);
  }
  return '';
}

// ── MAIN APP COMPONENT ───────────────────────────────────────
const App = () => {

  // REACT HOOKS — global state
  const [currentPage, setCurrentPage] = useState('home');
  const [username,    setUsername]    = useState('');
  const [toast,       setToast]       = useState({ message: '', type: 'success' });

  // REACT HOOK — useEffect: check cookie on mount (original showWelcomeMessage)
  useEffect(() => {
    const saved = getCookie('username');
    if (saved) setUsername(saved);
  }, []);

  // REACT EVENT — navigate between pages
  const handleNavigate = (page) => {
    if (page === 'logout') {
      handleLogout();
      return;
    }
    setCurrentPage(page);
    // Scroll to top on page change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // REACT EVENT — login
  const handleLogin = (name) => {
    setUsername(name);
    setCookie('username', name, 1);
    setTimeout(() => setCurrentPage('home'), 800);
  };

  // REACT EVENT — logout (original logout() logic)
  const handleLogout = () => {
    document.cookie = 'username=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    setUsername('');
    setCurrentPage('home');
    showToast('Logged out successfully', 'success');
  };

  // TOAST helper — memoized with useCallback
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  const clearToast = useCallback(() => {
    setToast({ message: '', type: 'success' });
  }, []);

  // ── PAGE RENDERER — REACT CONDITIONALS ──────────────────────
  const renderPage = () => {
    // REACT CONDITIONAL — switch between pages
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            username={username}
            onLogout={handleLogout}
          />
        );
      case 'login':
        return (
          <LoginPage
            onLogin={handleLogin}
            onNavigate={handleNavigate}
            showToast={showToast}
          />
        );
      case 'registration':
        return (
          <RegistrationPage
            showToast={showToast}
            onNavigate={handleNavigate}
          />
        );
      case 'learning':
        return (
          <LearningPage
            onNavigate={handleNavigate}
          />
        );
      case 'waste-guide':
        return <WasteGuidePage />;
      case 'assessment':
        return <AssessmentPage />;
      case 'calculator':
        return <CalculatorPage />;
      case 'tips':
        return <TipsPage />;
      case 'feedback':
        return (
          <FeedbackPage
            showToast={showToast}
          />
        );
      default:
        return <HomePage username={username} onLogout={handleLogout} />;
    }
  };

  // ── RENDER ───────────────────────────────────────────────────
  return (
    <>
      {/* REACT COMPONENT — Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        username={username}
      />

      {/* REACT COMPONENT — Toast notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={clearToast}
      />

      {/* REACT CONDITIONAL — render active page */}
      {renderPage()}
    </>
  );
};

export default App;
