// ============================================================
// CALCULATOR PAGE
// Demonstrates: React Forms, React Events, React Hooks (useState),
//               React Conditionals, React CSS Styling
// ============================================================

import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// WASTE CATEGORIES DATA
const WASTE_INPUTS = [
  { id: 'plastic', label: 'Daily Plastic Waste (kg)', icon: '🧴', color: '#81d4fa' },
  { id: 'food',    label: 'Daily Food Waste (kg)',    icon: '🍎', color: '#a5d6a7' },
  { id: 'paper',   label: 'Daily Paper Waste (kg)',   icon: '📄', color: '#ffe082' },
  { id: 'glass',   label: 'Daily Glass Waste (kg)',   icon: '🪟', color: '#80deea' },
  { id: 'metal',   label: 'Daily Metal Waste (kg)',   icon: '🔩', color: '#b0bec5' },
];

const CalculatorPage = () => {
  // REACT HOOKS — controlled inputs
  const [values,  setValues]  = useState({ plastic: '', food: '', paper: '', glass: '', metal: '' });
  const [result,  setResult]  = useState(null);
  const [tip,     setTip]     = useState('');

  // REACT EVENT — input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };

  // REACT EVENT — calculate (original calculateWaste logic, extended)
  const handleCalculate = () => {
    const plastic = parseFloat(values.plastic) || 0;
    const food    = parseFloat(values.food)    || 0;
    const paper   = parseFloat(values.paper)   || 0;
    const glass   = parseFloat(values.glass)   || 0;
    const metal   = parseFloat(values.metal)   || 0;

    const total   = plastic + food + paper + glass + metal;
    const monthly = Math.round(total * 30);
    const yearly  = Math.round(total * 365);

    // Tip logic
    let tipMsg = '';
    if (plastic > 1)     tipMsg = '♻️ Try switching to reusable bags and bottles to cut plastic waste!';
    else if (food > 1)   tipMsg = '🌱 Consider composting food scraps to reduce food waste!';
    else if (total > 3)  tipMsg = '📉 Your daily waste is quite high. Try the 3Rs: Reduce, Reuse, Recycle!';
    else if (total > 0)  tipMsg = '👏 Good effort! Keep tracking and working to reduce further.';

    setResult({ total: total.toFixed(2), monthly, yearly, plastic, food, paper, glass, metal });
    setTip(tipMsg);
  };

  // REACT EVENT — reset
  const handleReset = () => {
    setValues({ plastic: '', food: '', paper: '', glass: '', metal: '' });
    setResult(null);
    setTip('');
  };

  return (
    <div className="app-wrapper">
      <Header title="Waste Calculator" subtitle="Track your daily environmental impact" />

      <div className="container page-enter">

        {/* INPUT CARD */}
        <div className="card">
          <h2>🧮 Daily Waste Input</h2>
          <p style={{ color: 'var(--text-dim)', marginBottom: '20px' }}>
            Enter your estimated daily waste for each category (in kilograms).
          </p>

          {/* REACT LIST — render inputs from array */}
          {WASTE_INPUTS.map((field) => (
            <div key={field.id}>
              <label style={{ color: field.color }}>
                {field.icon} {field.label}
              </label>
              {/* REACT FORM — controlled input */}
              <input
                type="number"
                id={field.id}
                name={field.id}
                value={values[field.id]}
                onChange={handleChange}
                min="0"
                step="0.1"
                placeholder="0.0"
              />
            </div>
          ))}

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '8px' }}>
            <button onClick={handleCalculate}>Calculate 📊</button>
            <button
              onClick={handleReset}
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }}
            >
              Reset
            </button>
          </div>
        </div>

        {/* RESULTS — REACT CONDITIONAL */}
        {result && (
          <div className="card calc-result">
            <h2>📊 Your Waste Impact</h2>

            <div className="calc-stat">
              <span>Daily Total</span>
              <strong>{result.total} kg</strong>
            </div>
            <div className="calc-stat">
              <span>Monthly Waste</span>
              <strong id="output">{result.monthly} kg</strong>
            </div>
            <div className="calc-stat">
              <span>Yearly Waste</span>
              <strong>{result.yearly} kg</strong>
            </div>

            {/* Breakdown */}
            <h3 style={{ marginTop: '20px', color: 'var(--blue-accent)' }}>Breakdown by Type</h3>
            {WASTE_INPUTS.map((field) => (
              /* REACT CONDITIONAL — only show non-zero */
              parseFloat(result[field.id]) > 0 ? (
                <div key={field.id} className="calc-stat">
                  <span>{field.icon} {field.label.replace(' (kg)', '')}</span>
                  <strong style={{ color: field.color }}>{result[field.id]} kg/day</strong>
                </div>
              ) : null
            ))}

            {/* TIP — REACT CONDITIONAL */}
            {tip && (
              <div style={{
                background: 'rgba(46,204,113,0.1)',
                border: '1px solid rgba(46,204,113,0.2)',
                borderRadius: '10px',
                padding: '14px 18px',
                marginTop: '20px',
                color: 'var(--green-accent)',
                fontSize: '0.97rem',
              }}>
                {tip}
              </div>
            )}

            {/* Comparison context */}
            <p style={{ color: 'var(--text-dim)', fontSize: '0.88rem', marginTop: '14px' }}>
              💡 The global average is ~0.74 kg/person/day. India's average is ~0.45 kg/person/day.
            </p>
          </div>
        )}

        {/* INFO CARD */}
        <div className="card">
          <h2>📌 Why Track Waste?</h2>
          <ul>
            <li>Awareness of your footprint helps reduce it</li>
            <li>Tracking motivates lifestyle changes</li>
            <li>Identifies which waste categories to target</li>
            <li>Helps communities plan waste management</li>
          </ul>
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default CalculatorPage;
