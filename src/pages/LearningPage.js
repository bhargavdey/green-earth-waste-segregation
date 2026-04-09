// ============================================================
// LEARNING PAGE
// Demonstrates: React Components, React Hooks (useState, useEffect),
//               React Events, React Lists, React Conditionals,
//               React Forms, React CSS Styling
// ============================================================

import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// WASTE MAP DATA (original from wasteSearch.js)
const WASTE_MAP = new Map([
  ['banana peel',    { bin: 'Green Bin 🟢',  color: 'rgba(46,125,50,0.35)'  }],
  ['food waste',     { bin: 'Green Bin 🟢',  color: 'rgba(46,125,50,0.35)'  }],
  ['plastic bottle', { bin: 'Blue Bin 🔵',   color: 'rgba(13,71,161,0.35)'  }],
  ['paper',          { bin: 'Blue Bin 🔵',   color: 'rgba(13,71,161,0.35)'  }],
  ['battery',        { bin: 'Red Bin 🔴',    color: 'rgba(183,28,28,0.35)'  }],
  ['medicine',       { bin: 'Yellow Bin 🟡', color: 'rgba(249,168,37,0.25)' }],
  ['glass',          { bin: 'Blue Bin 🔵',   color: 'rgba(13,71,161,0.35)'  }],
  ['e-waste',        { bin: 'Red Bin 🔴',    color: 'rgba(183,28,28,0.35)'  }],
  ['newspaper',      { bin: 'Blue Bin 🔵',   color: 'rgba(13,71,161,0.35)'  }],
  ['vegetable peels',{ bin: 'Green Bin 🟢',  color: 'rgba(46,125,50,0.35)'  }],
]);

// WASTE TYPES LIST
const WASTE_TYPES = [
  { type: 'Biodegradable Waste', icon: '🍌', examples: 'Food scraps, garden waste, paper' },
  { type: 'Recyclable Waste',    icon: '♻️', examples: 'Plastic, glass, metal, cardboard' },
  { type: 'Hazardous Waste',     icon: '⚠️', examples: 'Batteries, paint, chemicals' },
  { type: 'Biomedical Waste',    icon: '🏥', examples: 'Medicine, syringes, bandages' },
];

// TREATMENT METHODS
const TREATMENTS = [
  { method: 'Composting',   desc: 'Organic waste is converted into manure',       icon: '🌱' },
  { method: 'Recycling',    desc: 'Materials are processed into new products',     icon: '♻️' },
  { method: 'Incineration', desc: 'Waste is burned to reduce volume',              icon: '🔥' },
  { method: 'Landfills',    desc: 'Engineered final disposal method',              icon: '🏔️' },
];

// LEARNING MODULES
const MODULES = [
  { id: 'waste-guide',  title: 'Waste Segregation Guide', desc: 'Learn which waste belongs in which bin.',  icon: '🗑️' },
  { id: 'calculator',   title: 'Waste Calculator',        desc: 'Calculate your daily waste impact.',        icon: '🧮' },
  { id: 'tips',         title: 'Sustainability Tips',     desc: 'Get daily eco-friendly tips.',              icon: '💡' },
  { id: 'assessment',   title: 'Take Assessment',         desc: 'Test your environmental knowledge.',        icon: '📝' },
];

const LearningPage = ({ onNavigate }) => {
  // REACT HOOKS
  const [wasteInput,   setWasteInput]   = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [searched,     setSearched]     = useState(false);

  // REACT EVENT — search (original searchWaste logic)
  const handleSearch = () => {
    const key = wasteInput.trim().toLowerCase();
    if (!key) return;
    if (WASTE_MAP.has(key)) {
      setSearchResult({ found: true, bin: WASTE_MAP.get(key).bin, color: WASTE_MAP.get(key).color });
    } else {
      setSearchResult({ found: false });
    }
    setSearched(true);
  };

  // REACT EVENT — Enter key search
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <div className="app-wrapper">
      <Header title="Interactive Learning" />

      <div className="container page-enter">

        {/* ── WASTE SEARCH TOOL ── */}
        <div className="card">
          <h2>🔍 Waste Search Tool</h2>
          <p style={{ color: 'var(--text-dim)', marginBottom: '16px' }}>
            Enter a waste item to know where it should be disposed.
            Try: <em>banana peel, battery, medicine, paper, glass…</em>
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {/* REACT FORM — controlled input */}
            <input
              type="text"
              id="wasteInput"
              value={wasteInput}
              onChange={(e) => { setWasteInput(e.target.value); setSearched(false); }}
              onKeyDown={handleKeyDown}
              placeholder="e.g. plastic bottle"
              style={{ flex: 1, minWidth: '200px', margin: 0 }}
            />
            {/* REACT EVENT */}
            <button onClick={handleSearch} style={{ whiteSpace: 'nowrap' }}>
              Search 🔍
            </button>
          </div>

          {/* REACT CONDITIONAL — result */}
          {searched && searchResult && (
            searchResult.found ? (
              <div
                className="search-result found"
                id="result"
                style={{ background: searchResult.color }}
              >
                🗑️ Dispose in: <strong>{searchResult.bin}</strong>
              </div>
            ) : (
              <div className="search-result not-found" id="result">
                ❌ Waste type not found. Try: banana peel, battery, paper…
              </div>
            )
          )}
        </div>

        {/* ── LEARNING MODULES ── */}
        <div className="card">
          <h2>📚 Learning Modules</h2>
          <div className="module-grid">
            {/* REACT LIST — map over MODULES */}
            {MODULES.map((mod) => (
              <div
                key={mod.id}
                className="module-card"
                onClick={() => onNavigate(mod.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onNavigate(mod.id)}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{mod.icon}</div>
                <h3 style={{ marginTop: 0 }}>{mod.title}</h3>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.93rem' }}>{mod.desc}</p>
                <button
                  onClick={(e) => { e.stopPropagation(); onNavigate(mod.id); }}
                  style={{ marginTop: '12px', padding: '9px 20px', fontSize: '0.9rem' }}
                >
                  Open →
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ── WHAT IS WASTE SEGREGATION ── */}
        <div className="card">
          <h2>🌍 What is Waste Segregation?</h2>
          <p>
            Waste segregation is the process of separating waste at the source
            into biodegradable, recyclable, non-recyclable, and hazardous waste.
          </p>
          <p>
            Proper segregation helps reduce environmental damage and improves
            recycling efficiency.
          </p>
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000"
            alt="Earth from space"
          />
        </div>

        {/* ── TYPES OF WASTE — REACT LIST ── */}
        <div className="card">
          <h2>🗂️ Types of Waste</h2>
          <ul style={{ listStyle: 'none', marginLeft: 0 }}>
            {WASTE_TYPES.map((w) => (
              <li
                key={w.type}
                style={{
                  background: 'rgba(0,0,0,0.25)',
                  borderRadius: '10px',
                  padding: '14px 18px',
                  marginBottom: '12px',
                  borderLeft: '3px solid var(--green-glow)',
                  display: 'flex',
                  gap: '14px',
                  alignItems: 'flex-start',
                }}
              >
                <span style={{ fontSize: '1.7rem' }}>{w.icon}</span>
                <div>
                  <strong style={{ color: 'var(--green-accent)' }}>{w.type}</strong>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-dim)' }}>
                    Examples: {w.examples}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* ── HOW IS WASTE TREATED — REACT LIST ── */}
        <div className="card">
          <h2>⚙️ How is Waste Treated?</h2>
          <p>Waste treatment depends on its type and composition.</p>
          <div className="module-grid" style={{ marginTop: '16px' }}>
            {TREATMENTS.map((t) => (
              <div
                key={t.method}
                style={{
                  background: 'rgba(0,0,0,0.3)',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid rgba(156,255,199,0.1)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '2.2rem', marginBottom: '10px' }}>{t.icon}</div>
                <h3 style={{ marginTop: 0, color: 'var(--green-accent)' }}>{t.method}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)', margin: 0 }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── REDUCE ── */}
        <div className="card">
          <h2>🌿 Reduce – The First Step</h2>
          <p>Reducing waste prevents environmental damage at the source.</p>
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000"
            alt="Reducing waste lifestyle"
          />
        </div>

        {/* ── RECYCLE ── */}
        <div className="card">
          <h2>♻️ Recycle – Process Explained</h2>
          <p>
            Recycling involves collection, segregation, processing, and
            manufacturing of new products from recovered materials.
          </p>
          <img
            src="https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=1000"
            alt="Recycling"
          />
        </div>

        {/* ── VIDEO ── */}
        <div className="card">
          <h2>🎬 Educational Video</h2>
          <video width="100%" controls>
            <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
            Your browser does not support video.
          </video>
        </div>

        {/* ── AUDIO ── */}
        <div className="card">
          <h2>🎙️ Awareness Audio Message</h2>
          <p style={{ color: 'var(--text-dim)', marginBottom: '12px' }}>
            Listen to this environmental awareness message.
          </p>
          <audio controls>
            <source src="https://www.w3schools.com/html/horse.mp3" type="audio/mpeg" />
            Your browser does not support audio.
          </audio>
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default LearningPage;
