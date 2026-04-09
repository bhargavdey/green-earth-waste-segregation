// ============================================================
// LOGIN PAGE
// Demonstrates: React Forms, React Events, React Hooks (useState),
//               React Conditionals, React Props, React CSS Styling
// ============================================================

import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const LoginPage = ({ onLogin, onNavigate, showToast }) => {

  // REACT HOOKS — useState for each form field (React Forms)
  const [username, setUsername]   = useState('');
  const [email, setEmail]         = useState('');
  const [password, setPassword]   = useState('');
  const [remember, setRemember]   = useState(false);
  const [errors, setErrors]       = useState({});
  const [submitted, setSubmitted] = useState(false);

  // EMAIL REGEX (original from validation.js)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // REACT EVENT — validate & submit (original loginValidate logic)
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (username.trim().length < 3) {
      newErrors.username = 'Username must contain at least 3 characters';
    }
    if (!emailPattern.test(email)) {
      newErrors.email = 'Invalid email address';
    }
    if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);

    // REACT CONDITIONAL — only proceed if no errors
    if (Object.keys(newErrors).length === 0) {
      // Set cookie (original setCookie logic)
      if (remember) {
        const d = new Date();
        d.setTime(d.getTime() + 24 * 60 * 60 * 1000);
        document.cookie = `username=${username}; expires=${d.toUTCString()}; path=/`;
      }
      setSubmitted(true);
      onLogin(username);
      showToast('Login successful! Welcome, ' + username, 'success');
    }
  };

  // REACT EVENT — live onChange handlers (React Forms)
  const handleChange = (setter, field) => (e) => {
    setter(e.target.value);
    // Clear error on change
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="app-wrapper">
      <Header title="User Login" />

      <div className="container page-enter">
        <div className="card">
          <h2>🔐 Sign In</h2>

          {/* REACT CONDITIONAL — success message */}
          {submitted ? (
            <div style={{
              background: 'rgba(46,204,113,0.15)',
              border: '1px solid rgba(46,204,113,0.3)',
              borderRadius: '12px',
              padding: '24px',
              textAlign: 'center',
              color: 'var(--green-accent)',
              fontSize: '1.1rem',
            }}>
              ✅ Logged in as <strong>{username}</strong>
            </div>
          ) : (
            // REACT FORM
            <form onSubmit={handleSubmit}>

              <label>Username</label>
              {/* REACT FORM — controlled input with onChange */}
              <input
                type="text"
                id="username"
                value={username}
                onChange={handleChange(setUsername, 'username')}
                placeholder="Enter username"
                required
                style={errors.username ? { borderColor: '#ff8a80' } : {}}
              />
              {/* REACT CONDITIONAL — inline error */}
              {errors.username && (
                <p style={{ color: '#ff8a80', fontSize: '0.85rem', marginTop: '-14px', marginBottom: '10px' }}>
                  ⚠ {errors.username}
                </p>
              )}

              <label>Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={handleChange(setEmail, 'email')}
                placeholder="example@gmail.com"
                required
                style={errors.email ? { borderColor: '#ff8a80' } : {}}
              />
              {errors.email && (
                <p style={{ color: '#ff8a80', fontSize: '0.85rem', marginTop: '-14px', marginBottom: '10px' }}>
                  ⚠ {errors.email}
                </p>
              )}

              <label>Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={handleChange(setPassword, 'password')}
                placeholder="Min 6 characters"
                required
                style={errors.password ? { borderColor: '#ff8a80' } : {}}
              />
              {errors.password && (
                <p style={{ color: '#ff8a80', fontSize: '0.85rem', marginTop: '-14px', marginBottom: '10px' }}>
                  ⚠ {errors.password}
                </p>
              )}

              {/* REACT FORM — checkbox */}
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', flexDirection: 'row' }}>
                <input
                  type="checkbox"
                  id="remember"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember Me
              </label>

              <br />
              <input type="submit" value="Login" />

              <p style={{ marginTop: '18px', color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('registration')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--green-accent)',
                    cursor: 'pointer',
                    padding: 0,
                    fontSize: '0.9rem',
                    textDecoration: 'underline',
                  }}
                >
                  Register here
                </button>
              </p>
            </form>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default LoginPage;
