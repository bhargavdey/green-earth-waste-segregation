// ============================================================
// TOAST COMPONENT
// Demonstrates: React Components, React Props, React Hooks (useEffect)
// ============================================================

import React, { useEffect } from 'react';

// REACT COMPONENT — Toast notification
const Toast = ({ message, type, onClose }) => {

  // REACT HOOK — auto-dismiss after 3.5s
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => onClose(), 3500);
    return () => clearTimeout(timer); // cleanup
  }, [message, onClose]);

  // REACT CONDITIONAL — render nothing if no message
  if (!message) return null;

  return (
    <div className={`toast ${type}`} onClick={onClose}>
      {type === 'success' ? '✅ ' : '❌ '}
      {message}
    </div>
  );
};

export default Toast;
