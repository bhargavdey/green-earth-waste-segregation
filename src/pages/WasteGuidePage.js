// ============================================================
// WASTE GUIDE PAGE
// Demonstrates: React Components, React Lists, React Events,
//               React Hooks (useState, useEffect), React Conditionals
// ============================================================

import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// BIN DATA
const BINS = [
  {
    color: 'bin-green',
    icon: '🟢',
    name: 'Green Bin',
    subtitle: 'Biodegradable Waste',
    items: ['Banana Peel', 'Vegetable Scraps', 'Food Waste', 'Garden Waste', 'Tea Bags', 'Eggshells'],
  },
  {
    color: 'bin-blue',
    icon: '🔵',
    name: 'Blue Bin',
    subtitle: 'Recyclable Waste',
    items: ['Plastic Bottle', 'Glass', 'Newspaper', 'Cardboard', 'Metal Cans', 'Paper'],
  },
  {
    color: 'bin-red',
    icon: '🔴',
    name: 'Red Bin',
    subtitle: 'Hazardous Waste',
    items: ['Batteries', 'Paint', 'Chemicals', 'E-Waste', 'Motor Oil', 'Fluorescent Bulbs'],
  },
  {
    color: 'bin-yellow',
    icon: '🟡',
    name: 'Yellow Bin',
    subtitle: 'Medical Waste',
    items: ['Medicine', 'Syringes', 'Bandages', 'Gloves', 'Medical Packaging'],
  },
];

// RAW WASTE ITEMS (original from main.js showWasteList)
const RAW_ITEMS = ['Plastic Bottle', 'Banana Peel', 'Paper', 'Glass', 'Battery', 'Food Waste'];

const WasteGuidePage = () => {
  // REACT HOOKS
  const [wasteItems,     setWasteItems]     = useState([]);
  const [showList,       setShowList]       = useState(false);
  const [activeBin,      setActiveBin]      = useState(null);

  // REACT HOOK — useEffect: sort items on mount (original showWasteList logic)
  useEffect(() => {
    const sorted = [...RAW_ITEMS].sort();
    setWasteItems(sorted);
  }, []);

  return (
    <div className="app-wrapper">
      <Header title="Waste Segregation Guide" />

      <div className="container page-enter">

        {/* ── BIN OVERVIEW — REACT LIST ── */}
        <div className="card">
          <h2>🗑️ Waste Bins at a Glance</h2>
          <p style={{ color: 'var(--text-dim)', marginBottom: '20px' }}>
            Click any bin to see what goes inside.
          </p>
          <div className="bin-grid">
            {/* REACT LIST — map over BINS */}
            {BINS.map((bin) => (
              <div
                key={bin.name}
                className={`bin-card ${bin.color}`}
                onClick={() => setActiveBin(activeBin === bin.name ? null : bin.name)}
                style={{ cursor: 'pointer', userSelect: 'none' }}
              >
                <span className="bin-icon">{bin.icon}</span>
                <h3 style={{ marginTop: 0 }}>{bin.name}</h3>
                <p style={{ fontSize: '0.85rem', opacity: 0.85 }}>{bin.subtitle}</p>

                {/* REACT CONDITIONAL — expand on click */}
                {activeBin === bin.name && (
                  <ul style={{ marginTop: '12px', textAlign: 'left' }}>
                    {/* REACT LIST — bin items */}
                    {bin.items.map((item) => (
                      <li key={item} style={{ fontSize: '0.85rem', listStyle: 'disc', marginLeft: '16px' }}>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', marginTop: '12px' }}>
            💡 Tap a bin to see items it accepts.
          </p>
        </div>

        {/* ── COMMON WASTE LIST (original showWasteList) ── */}
        <div className="card">
          <h2>📋 Common Waste Items</h2>
          <p style={{ color: 'var(--text-dim)', marginBottom: '16px' }}>
            Click to reveal alphabetically sorted waste items.
          </p>
          {/* REACT EVENT */}
          <button onClick={() => setShowList(!showList)}>
            {showList ? 'Hide Waste List' : 'Show Waste List'}
          </button>

          {/* REACT CONDITIONAL + REACT LIST */}
          {showList && (
            <div className="waste-item-list" id="wasteList" style={{ marginTop: '18px' }}>
              {wasteItems.map((item) => (
                <span key={item} className="waste-tag">{item}</span>
              ))}
            </div>
          )}
        </div>

        {/* ── DETAILED BIN GUIDE — REACT LIST ── */}
        <div className="card">
          <h2>📖 Detailed Bin Guide</h2>
          <ul>
            {BINS.map((bin) => (
              <li key={bin.name} style={{ marginBottom: '12px' }}>
                <strong style={{ color: 'var(--green-accent)' }}>
                  {bin.icon} {bin.name}
                </strong>{' '}
                – {bin.subtitle}
                <span style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                  {' '}({bin.items.join(', ')})
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── AWARENESS CARD ── */}
        <div className="card">
          <h2>🌱 Waste Management Awareness</h2>
          <p>
            Proper segregation helps recycling industries recover materials
            efficiently and significantly reduce landfill usage. When waste
            is correctly sorted at the source, it enables:
          </p>
          <ul>
            <li>Higher recycling rates and material recovery</li>
            <li>Reduced contamination of recyclable materials</li>
            <li>Lower environmental pollution</li>
            <li>Reduced strain on landfills and oceans</li>
            <li>Economic value from recovered materials</li>
          </ul>
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default WasteGuidePage;
