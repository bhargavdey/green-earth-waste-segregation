// ============================================================
// REGISTRATION PAGE
// Demonstrates: React Forms, React Events, React Hooks (useState),
//               React Lists, React Conditionals, React CSS Styling
// ============================================================

import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// REACT LISTS — course options as data array
const COURSES = [
  { value: '', label: '-- Select Course --' },
  { value: 'Reduce Waste', label: 'Reduce Waste' },
  { value: 'Reuse Materials', label: 'Reuse Materials' },
  { value: 'Recycle Resources', label: 'Recycle Resources' },
  { value: 'Waste Management Awareness', label: 'Waste Management Awareness' },
];

const GENDERS = [
  { value: '', label: '-- Select Gender --' },
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
  { value: 'Other', label: 'Other' },
];

const RegistrationPage = ({ showToast, onNavigate }) => {

  // REACT HOOKS — useState for form fields
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    gender: '',
    course: '',
    city: '',
    address: '',
    password: '',
    confirmPassword: '',
    agree: false,
  });

  const [errors, setErrors]       = useState({});
  const [submitted, setSubmitted] = useState(false);

  const namePattern  = /^[A-Za-z\s]+$/;
  const phonePattern = /^[0-9]{10}$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // REACT EVENT — generic onChange for all fields
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // REACT EVENT — form submit (original registerValidate logic)
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!namePattern.test(form.name))     newErrors.name     = 'Name must contain alphabets only';
    if (!emailPattern.test(form.email))   newErrors.email    = 'Invalid email address';
    if (!phonePattern.test(form.phone))   newErrors.phone    = 'Phone must be 10 digits';
    if (!form.age || form.age < 10)       newErrors.age      = 'Age must be at least 10';
    if (!form.gender)                     newErrors.gender   = 'Please select gender';
    if (!form.course)                     newErrors.course   = 'Please select a course';
    if (!form.city.trim())                newErrors.city     = 'City is required';
    if (!form.address.trim())             newErrors.address  = 'Address is required';
    if (form.password.length < 6)         newErrors.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword)
                                          newErrors.confirmPassword = 'Passwords do not match';
    if (!form.agree)                      newErrors.agree    = 'You must agree to the terms';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Set cookie (original logic)
      document.cookie = `registeredUser=${form.name}; path=/`;
      setSubmitted(true);
      showToast('Registration Successful! Welcome, ' + form.name, 'success');
    }
  };

  // Helper — error display
  const ErrorMsg = ({ field }) =>
    errors[field] ? (
      <p style={{ color: '#ff8a80', fontSize: '0.85rem', marginTop: '-14px', marginBottom: '10px' }}>
        ⚠ {errors[field]}
      </p>
    ) : null;

  return (
    <div className="app-wrapper">
      <Header title="Course Registration" subtitle="Enroll for Environmental Awareness Courses" />

      <div className="container page-enter">
        <div className="card">
          <h2>📋 Registration Form</h2>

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
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🎉</div>
              <h3 style={{ color: 'var(--green-accent)', marginTop: 0 }}>Registration Successful!</h3>
              <p>Welcome, <strong>{form.name}</strong>! You're enrolled in <strong>{form.course}</strong>.</p>
              <button onClick={() => onNavigate('learning')} style={{ marginTop: '16px' }}>
                Go to Learning →
              </button>
            </div>
          ) : (
            // REACT FORM
            <form onSubmit={handleSubmit}>

              {/* FULL NAME */}
              <label>Full Name</label>
              <input type="text" name="name" value={form.name}
                onChange={handleChange} placeholder="Enter your full name" required
                style={errors.name ? { borderColor: '#ff8a80' } : {}} />
              <ErrorMsg field="name" />

              {/* EMAIL */}
              <label>Email</label>
              <input type="email" name="email" value={form.email}
                onChange={handleChange} placeholder="example@gmail.com" required
                style={errors.email ? { borderColor: '#ff8a80' } : {}} />
              <ErrorMsg field="email" />

              {/* PHONE */}
              <label>Mobile Number</label>
              <input type="tel" name="phone" value={form.phone}
                onChange={handleChange} placeholder="10 digit number" required
                style={errors.phone ? { borderColor: '#ff8a80' } : {}} />
              <ErrorMsg field="phone" />

              {/* AGE */}
              <label>Age</label>
              <input type="number" name="age" value={form.age}
                onChange={handleChange} min="10" max="100" required
                style={errors.age ? { borderColor: '#ff8a80' } : {}} />
              <ErrorMsg field="age" />

              {/* GENDER — REACT LIST via map */}
              <label>Gender</label>
              <select name="gender" value={form.gender}
                onChange={handleChange} className="premium-select" required
                style={errors.gender ? { borderColor: '#ff8a80' } : {}}>
                {GENDERS.map(g => (
                  <option key={g.value} value={g.value}>{g.label}</option>
                ))}
              </select>
              <ErrorMsg field="gender" />

              {/* COURSE — REACT LIST via map */}
              <label>Select Course</label>
              <select name="course" value={form.course}
                onChange={handleChange} className="premium-select" required
                style={errors.course ? { borderColor: '#ff8a80' } : {}}>
                {COURSES.map(c => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
              <ErrorMsg field="course" />

              {/* CITY */}
              <label>City</label>
              <input type="text" name="city" value={form.city}
                onChange={handleChange} required
                style={errors.city ? { borderColor: '#ff8a80' } : {}} />
              <ErrorMsg field="city" />

              {/* ADDRESS */}
              <label>Address</label>
              <textarea name="address" rows="4" value={form.address}
                onChange={handleChange} placeholder="Enter your address" required
                style={errors.address ? { borderColor: '#ff8a80' } : {}} />
              <ErrorMsg field="address" />

              {/* PASSWORD */}
              <label>Password</label>
              <input type="password" name="password" value={form.password}
                onChange={handleChange} required
                style={errors.password ? { borderColor: '#ff8a80' } : {}} />
              <ErrorMsg field="password" />

              {/* CONFIRM PASSWORD */}
              <label>Confirm Password</label>
              <input type="password" name="confirmPassword" value={form.confirmPassword}
                onChange={handleChange} required
                style={errors.confirmPassword ? { borderColor: '#ff8a80' } : {}} />
              <ErrorMsg field="confirmPassword" />

              {/* CHECKBOX */}
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', flexDirection: 'row' }}>
                <input
                  type="checkbox"
                  name="agree"
                  checked={form.agree}
                  onChange={handleChange}
                  style={{ marginTop: '4px' }}
                />
                <span>I confirm that the above information is correct and agree to the terms.</span>
              </label>
              <ErrorMsg field="agree" />

              <br />
              <input type="submit" value="Register" />
            </form>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default RegistrationPage;
