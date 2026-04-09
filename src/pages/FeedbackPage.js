// ============================================================
// FEEDBACK PAGE
// Demonstrates: React Forms, React Events, React Hooks (useState),
//               React Conditionals, React CSS Styling
// ============================================================

import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const TOPICS = [
  'Waste Segregation',
  'Recycling Methods',
  'Sustainability Practices',
  'Website Experience',
  'Course Content',
  'Other',
];

const RATINGS = [1, 2, 3, 4, 5];

const FeedbackPage = ({ showToast }) => {
  // REACT HOOKS — form state
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: '',
    rating: 0,
    feedbackText: '',
  });
  const [charCount,  setCharCount]  = useState(0);
  const [errors,     setErrors]     = useState({});
  const [submitted,  setSubmitted]  = useState(false);

  const namePattern  = /^[A-Za-z\s]+$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // REACT EVENT — generic change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));

    // Character counter (original countCharacters logic)
    if (name === 'feedbackText') setCharCount(value.length);
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  // REACT EVENT — rating click
  const handleRating = (val) => {
    setForm(prev => ({ ...prev, rating: val }));
  };

  // REACT EVENT — submit (original validateFeedback + confirmSubmission logic)
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!namePattern.test(form.name.trim())) newErrors.name     = 'Name must contain alphabets only';
    if (!emailPattern.test(form.email))       newErrors.email    = 'Enter a valid email address';
    if (!form.topic)                           newErrors.topic    = 'Please select a topic';
    if (form.rating === 0)                     newErrors.rating   = 'Please select a rating';
    if (!form.feedbackText.trim())             newErrors.feedbackText = 'Please enter your feedback';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Original confirmSubmission behavior
      const confirmed = window.confirm('Are you sure you want to submit your feedback?');
      if (confirmed) {
        setSubmitted(true);
        showToast('Feedback submitted successfully! Thank you.', 'success');
      }
    }
  };

  const ErrorMsg = ({ field }) =>
    errors[field] ? (
      <p style={{ color: '#ff8a80', fontSize: '0.85rem', marginTop: '-14px', marginBottom: '10px' }}>
        ⚠ {errors[field]}
      </p>
    ) : null;

  const getRatingLabel = () => {
    const labels = { 1: 'Poor 😞', 2: 'Fair 😐', 3: 'Good 🙂', 4: 'Very Good 😊', 5: 'Excellent 🌟' };
    return form.rating ? labels[form.rating] : '';
  };

  return (
    <div className="app-wrapper">
      <Header title="Feedback & Contact" subtitle="We value your thoughts" />

      <div className="container page-enter">

        {/* FEEDBACK FORM CARD */}
        <div className="card">
          <h2>📨 Share Your Feedback</h2>

          {/* REACT CONDITIONAL — success state */}
          {submitted ? (
            <div style={{
              background: 'rgba(46,204,113,0.15)',
              border: '1px solid rgba(46,204,113,0.3)',
              borderRadius: '14px',
              padding: '30px',
              textAlign: 'center',
              color: 'var(--green-accent)',
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🙏</div>
              <h3 style={{ color: 'var(--green-accent)', marginTop: 0 }}>Thank You!</h3>
              <p>Your feedback has been received, <strong>{form.name}</strong>.</p>
              <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                Rating: {'⭐'.repeat(form.rating)} — {getRatingLabel()}
              </p>
            </div>
          ) : (
            // REACT FORM
            <form onSubmit={handleSubmit}>

              {/* NAME */}
              <label>Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                style={errors.name ? { borderColor: '#ff8a80' } : {}}
              />
              <ErrorMsg field="name" />

              {/* EMAIL */}
              <label>Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
                required
                style={errors.email ? { borderColor: '#ff8a80' } : {}}
              />
              <ErrorMsg field="email" />

              {/* TOPIC — REACT LIST */}
              <label>Topic</label>
              <select
                name="topic"
                value={form.topic}
                onChange={handleChange}
                className="premium-select"
                style={errors.topic ? { borderColor: '#ff8a80' } : {}}
              >
                <option value="">-- Select Topic --</option>
                {TOPICS.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <ErrorMsg field="topic" />

              {/* STAR RATING — REACT LIST + REACT EVENT */}
              <label>Rating</label>
              <div style={{ display: 'flex', gap: '10px', margin: '8px 0 4px', alignItems: 'center' }}>
                {RATINGS.map(val => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => handleRating(val)}
                    style={{
                      background: 'none',
                      border: 'none',
                      fontSize: val <= form.rating ? '2rem' : '1.6rem',
                      cursor: 'pointer',
                      filter: val <= form.rating ? 'none' : 'grayscale(0.8)',
                      transition: 'font-size 0.15s, filter 0.15s',
                      padding: '2px',
                    }}
                  >
                    ⭐
                  </button>
                ))}
                {/* REACT CONDITIONAL */}
                {form.rating > 0 && (
                  <span style={{ color: 'var(--green-accent)', fontSize: '0.95rem', marginLeft: '6px' }}>
                    {getRatingLabel()}
                  </span>
                )}
              </div>
              <ErrorMsg field="rating" />
              <div style={{ marginBottom: '10px' }} />

              {/* FEEDBACK TEXTAREA */}
              <label>Feedback</label>
              <textarea
                id="feedbackText"
                name="feedbackText"
                rows="5"
                value={form.feedbackText}
                onChange={handleChange}
                placeholder="Share your thoughts, suggestions, or experience..."
                style={errors.feedbackText ? { borderColor: '#ff8a80' } : {}}
              />
              {/* CHAR COUNTER — original countCharacters */}
              <p className="char-count" id="charCount">
                Characters: {charCount}
                {charCount > 200 && <span style={{ color: 'var(--green-accent)' }}> ✓ Detailed feedback!</span>}
              </p>
              <ErrorMsg field="feedbackText" />

              <input type="submit" value="Send Feedback 📨" />
            </form>
          )}
        </div>

        {/* CONTACT CARD */}
        <div className="card">
          <h2>📞 Contact Us</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              background: 'rgba(0,0,0,0.25)',
              padding: '16px 20px',
              borderRadius: '12px',
            }}>
              <span style={{ fontSize: '1.8rem' }}>📧</span>
              <div>
                <p style={{ margin: 0, color: 'var(--text-dim)', fontSize: '0.85rem' }}>Email</p>
                <p style={{ margin: 0, fontWeight: 600 }}>greenearth@gmail.com</p>
              </div>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              background: 'rgba(0,0,0,0.25)',
              padding: '16px 20px',
              borderRadius: '12px',
            }}>
              <span style={{ fontSize: '1.8rem' }}>📞</span>
              <div>
                <p style={{ margin: 0, color: 'var(--text-dim)', fontSize: '0.85rem' }}>Phone</p>
                <p style={{ margin: 0, fontWeight: 600 }}>9876543210</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default FeedbackPage;
