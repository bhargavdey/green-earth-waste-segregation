// ============================================================
// HOME PAGE
// Demonstrates: React Components, React Props, React Events,
//               React Hooks (useState, useEffect), React Lists,
//               React Conditionals, React CSS Styling
// ============================================================

import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// DATA — quotes array (original from main.js)
const QUOTES = [
  "The Earth does not belong to us, we belong to the Earth.",
  "Reduce what you use, reuse what you can, recycle what remains.",
  "Small acts, when multiplied, can change the world.",
  "The greatest threat to our planet is the belief that someone else will save it.",
  "Sustainability is not a choice, it is a responsibility.",
];

// DATA — 3R items (React Lists demo)
const THREE_R = [
  {
    title: 'Reduce',
    icon: '🌿',
    desc: 'Avoid waste generation by mindful consumption. Buy only what you need and choose products with less packaging.',
  },
  {
    title: 'Reuse',
    icon: '♻️',
    desc: 'Extend product life by reusing materials. Donate, repair, or repurpose items instead of discarding them.',
  },
  {
    title: 'Recycle',
    icon: '🔄',
    desc: 'Convert waste into new usable products. Proper segregation enables effective recycling.',
  },
];

// REACT CLASS COMPONENT — QuoteCard (demonstrates React Class)
class QuoteCard extends React.Component {
  constructor(props) {
    super(props);
    // REACT CLASS STATE
    this.state = {
      quote: '',
    };
    this.handleShowQuote = this.handleShowQuote.bind(this);
  }

  // REACT CLASS METHOD — event handler
  handleShowQuote() {
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    this.setState({ quote: QUOTES[randomIndex] });
  }

  render() {
    // REACT PROPS used inside class component
    const { style } = this.props;
    return (
      <div className="card" style={style}>
        <h2>🌍 Environmental Quote</h2>
        {/* REACT EVENT — onClick */}
        <button id="quoteButton" onClick={this.handleShowQuote}>
          Show Quote
        </button>
        {/* REACT CONDITIONAL — show quote only when available */}
        {this.state.quote && (
          <p className="quote-display">"{this.state.quote}"</p>
        )}
      </div>
    );
  }
}

// REACT FUNCTIONAL COMPONENT — HomePage
const HomePage = ({ username, onLogout }) => {

  // REACT HOOK — useState for waste list visibility
  const [showWasteList, setShowWasteList] = useState(false);
  const [wasteItems, setWasteItems] = useState([]);

  // Original waste items from main.js
  const RAW_WASTE = [
    "Plastic Bottle", "Banana Peel", "Paper",
    "Glass", "Battery", "Food Waste"
  ];

  // REACT HOOK — useEffect: sort waste items on mount
  useEffect(() => {
    const sorted = [...RAW_WASTE].sort();
    setWasteItems(sorted);
  }, []);

  // REACT EVENT — show sorted list
  const handleShowWasteList = () => {
    setShowWasteList(!showWasteList);
  };

  // REACT EVENT — logout
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      onLogout();
    }
  };

  return (
    <div className="app-wrapper">
      <Header
        title="Waste Segregation • Reduce • Reuse • Recycle"
        subtitle="An Initiative Towards Environmental Sustainability"
        isHome={true}
        username={username}
      />

      {/* MARQUEE — animated ticker */}
      <div className="marquee">
        <span className="marquee-inner">
          🌱 Word of the Day: SUSTAINABILITY – Using resources responsibly so future generations can meet their needs &nbsp;&nbsp;&nbsp;&nbsp;♻️ Reduce • Reuse • Recycle &nbsp;&nbsp;&nbsp;&nbsp;🌍 Every action counts!
        </span>
      </div>

      <div className="container page-enter">

        {/* REACT CLASS COMPONENT — QuoteCard */}
        <QuoteCard style={{ animationDelay: '0.05s' }} />

        {/* ABOUT CARD */}
        <div className="card" style={{ animationDelay: '0.1s' }}>
          <h2>🌿 About Green Earth Initiative</h2>
          <p>
            Green Earth Initiative is a community-driven non-profit organization
            working towards creating awareness about environmental protection,
            waste management, and sustainable living.
          </p>
          <p>
            Our mission is to educate individuals, students, and communities
            about waste segregation and the practical implementation of the
            3R principle — Reduce, Reuse, and Recycle.
          </p>
          <p>
            The organization believes that environmental change begins at the
            grassroots level and every individual has a role to play.
          </p>
        </div>

        {/* 3R PRINCIPLE — REACT LISTS */}
        <div className="card" style={{ animationDelay: '0.15s' }}>
          <h2>♻️ The 3R Principle</h2>
          <div className="module-grid">
            {/* REACT LIST — map over THREE_R */}
            {THREE_R.map((item) => (
              <div key={item.title} className="module-card">
                <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{item.icon}</div>
                <h3 style={{ marginTop: 0, color: 'var(--green-accent)' }}>{item.title}</h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-dim)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* GLOBAL WASTE CARD */}
        <div className="card" style={{ animationDelay: '0.2s' }}>
          <h2>🗑️ Global Waste Problem</h2>
          <p>
            Rapid urbanization and population growth have led to a massive increase
            in waste generation worldwide. Improper waste disposal causes air, water,
            and soil pollution.
          </p>
          <p>
            If waste is not managed properly, it results in health hazards, climate
            change, and loss of biodiversity.
          </p>
          <img
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1000"
            alt="Environment"
          />
        </div>

        {/* NATURE CARD */}
        <div className="card" style={{ animationDelay: '0.25s' }}>
          <h2>🌳 Nature & Sustainability</h2>
          <p>
            Rainforests regulate climate, produce oxygen, and support millions
            of species. Sustainable waste practices help protect these fragile ecosystems.
          </p>
          <img
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1000"
            alt="Rainforest sustainability"
          />
        </div>

        {/* WASTE LIST CARD — REACT EVENTS + CONDITIONALS + LISTS */}
        <div className="card" style={{ animationDelay: '0.3s' }}>
          <h2>📋 Common Waste Items (Sorted)</h2>
          <p>Click below to see alphabetically sorted waste items — demonstrating JavaScript array sort.</p>
          {/* REACT EVENT */}
          <button onClick={handleShowWasteList}>
            {showWasteList ? 'Hide Waste List' : 'Show Waste List'}
          </button>

          {/* REACT CONDITIONAL + REACT LIST */}
          {showWasteList && (
            <div className="waste-item-list" style={{ marginTop: '16px' }}>
              {wasteItems.map((item) => (
                <span key={item} className="waste-tag">{item}</span>
              ))}
            </div>
          )}
        </div>

        {/* LOGOUT */}
        {/* REACT CONDITIONAL — show logout only if logged in */}
        {username && (
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <button className="logout-btn" onClick={handleLogout}>
              🚪 Logout
            </button>
          </div>
        )}

      </div>

      <Footer />
    </div>
  );
};

export default HomePage;
