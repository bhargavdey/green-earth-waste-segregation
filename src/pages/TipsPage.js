// ============================================================
// TIPS PAGE
// Demonstrates: React Components, React Hooks (useState, useEffect),
//               React Events, React Lists, React Conditionals,
//               React CSS Styling
// ============================================================

import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// TIPS DATA (original from tips.js + expanded)
const ALL_TIPS = [
  { text: 'Carry reusable shopping bags',              icon: '🛍️', category: 'Plastic' },
  { text: 'Use refillable water bottles',              icon: '💧', category: 'Plastic' },
  { text: 'Compost food waste',                        icon: '🌱', category: 'Food' },
  { text: 'Recycle paper and plastic',                 icon: '♻️', category: 'Recycling' },
  { text: 'Avoid single-use plastics',                 icon: '🚫', category: 'Plastic' },
  { text: 'Use cloth napkins instead of paper',        icon: '🧺', category: 'Recycling' },
  { text: 'Buy products with minimal packaging',       icon: '📦', category: 'Reduce' },
  { text: 'Repair items before discarding them',       icon: '🔧', category: 'Reuse' },
  { text: 'Donate old clothes instead of trashing',    icon: '👕', category: 'Reuse' },
  { text: 'Choose digital receipts over paper',        icon: '📱', category: 'Reduce' },
  { text: 'Plant a tree this month',                   icon: '🌳', category: 'Nature' },
  { text: 'Switch to LED bulbs to save energy',        icon: '💡', category: 'Energy' },
  { text: 'Segregate waste at home daily',             icon: '🗑️', category: 'Recycling' },
  { text: 'Use public transport to reduce emissions',  icon: '🚌', category: 'Energy' },
  { text: 'Collect rainwater for garden use',          icon: '🌧️', category: 'Nature' },
];

const CATEGORIES = ['All', 'Plastic', 'Food', 'Recycling', 'Reduce', 'Reuse', 'Nature', 'Energy'];

const TipsPage = () => {
  // REACT HOOKS
  const [currentTip,    setCurrentTip]    = useState(null);
  const [shownTips,     setShownTips]     = useState([]);
  const [filterCat,     setFilterCat]     = useState('All');
  const [autoPlay,      setAutoPlay]      = useState(false);
  const [intervalId,    setIntervalId]    = useState(null);

  // REACT HOOK — useEffect for auto-play
  useEffect(() => {
    if (autoPlay) {
      const id = setInterval(() => pickTip(), 3000);
      setIntervalId(id);
      return () => clearInterval(id);
    } else {
      if (intervalId) clearInterval(intervalId);
    }
  }, [autoPlay, filterCat]);

  // Filtered tips
  const filteredTips = filterCat === 'All'
    ? ALL_TIPS
    : ALL_TIPS.filter(t => t.category === filterCat);

  // REACT EVENT — show random tip (original showTip logic)
  const pickTip = () => {
    const pool = filteredTips;
    if (!pool.length) return;
    const random = pool[Math.floor(Math.random() * pool.length)];
    setCurrentTip(random);
    setShownTips(prev =>
      prev.find(t => t.text === random.text) ? prev : [random, ...prev].slice(0, 6)
    );
  };

  // REACT EVENT — toggle auto play
  const handleAutoPlay = () => setAutoPlay(a => !a);

  return (
    <div className="app-wrapper">
      <Header title="Daily Sustainability Tips" subtitle="Small actions, big impact" />

      <div className="container page-enter">

        {/* MAIN TIP CARD */}
        <div className="card">
          <h2>💡 Eco Tip Generator</h2>

          {/* CATEGORY FILTER — REACT LIST */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCat(cat)}
                style={{
                  padding: '7px 16px',
                  fontSize: '0.85rem',
                  background: filterCat === cat
                    ? 'var(--btn-gradient)'
                    : 'rgba(255,255,255,0.07)',
                  border: filterCat === cat
                    ? 'none'
                    : '1px solid rgba(156,255,199,0.2)',
                  borderRadius: '20px',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* REACT EVENT */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button onClick={pickTip}>Show Tip ✨</button>
            <button
              onClick={handleAutoPlay}
              style={{
                background: autoPlay
                  ? 'rgba(198,40,40,0.5)'
                  : 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.2)',
              }}
            >
              {autoPlay ? '⏸ Stop Auto' : '▶ Auto Tips'}
            </button>
          </div>

          {/* TIP DISPLAY — REACT CONDITIONAL */}
          {currentTip ? (
            <div className="tip-box" id="tip">
              <span style={{ fontSize: '2rem', marginRight: '14px' }}>{currentTip.icon}</span>
              {currentTip.text}
            </div>
          ) : (
            <div className="tip-box" style={{ color: 'var(--text-dim)', fontStyle: 'normal', fontSize: '1rem' }}>
              Click "Show Tip" to get an eco-friendly tip!
            </div>
          )}

          {/* CATEGORY BADGE — REACT CONDITIONAL */}
          {currentTip && (
            <p style={{
              color: 'var(--text-dim)',
              fontSize: '0.85rem',
              textAlign: 'center',
              marginTop: '-4px',
            }}>
              Category: <strong style={{ color: 'var(--green-accent)' }}>{currentTip.category}</strong>
            </p>
          )}
        </div>

        {/* RECENTLY SHOWN — REACT CONDITIONAL + REACT LIST */}
        {shownTips.length > 1 && (
          <div className="card">
            <h2>🕘 Recently Shown Tips</h2>
            <ul style={{ listStyle: 'none', marginLeft: 0 }}>
              {shownTips.slice(1).map((tip, idx) => (
                <li key={idx} style={{
                  padding: '10px 14px',
                  borderRadius: '8px',
                  marginBottom: '8px',
                  background: 'rgba(0,0,0,0.25)',
                  color: 'var(--text-dim)',
                  fontSize: '0.95rem',
                  display: 'flex',
                  gap: '10px',
                }}>
                  <span>{tip.icon}</span>
                  {tip.text}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ALL TIPS — REACT LIST */}
        <div className="card">
          <h2>📋 All Tips ({filteredTips.length})</h2>
          <p style={{ color: 'var(--text-dim)', marginBottom: '16px' }}>
            Filter by category above to see tips by topic.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {filteredTips.map((tip, idx) => (
              <div key={idx} style={{
                background: 'rgba(0,0,0,0.25)',
                borderRadius: '10px',
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                borderLeft: '3px solid var(--green-glow)',
                fontSize: '0.95rem',
              }}>
                <span style={{ fontSize: '1.4rem' }}>{tip.icon}</span>
                <span>{tip.text}</span>
                <span style={{
                  marginLeft: 'auto',
                  background: 'rgba(156,255,199,0.1)',
                  padding: '3px 10px',
                  borderRadius: '12px',
                  fontSize: '0.78rem',
                  color: 'var(--green-accent)',
                  whiteSpace: 'nowrap',
                }}>
                  {tip.category}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default TipsPage;
