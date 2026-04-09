// ============================================================
// ASSESSMENT PAGE
// Demonstrates: React Lists, React Events, React Hooks (useState),
//               React Conditionals, React Props, React Class
// ============================================================

import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// REACT LISTS — quiz data
const QUESTIONS = [
  {
    id: 1,
    question: '1. Green bin is used for?',
    options: [
      { value: 'a', label: 'Plastic' },
      { value: 'b', label: 'Biodegradable' },
      { value: 'c', label: 'Metal' },
    ],
    answer: 'b',
  },
  {
    id: 2,
    question: '2. Which is recyclable?',
    options: [
      { value: 'a', label: 'Food waste' },
      { value: 'b', label: 'Plastic bottle' },
      { value: 'c', label: 'Soil' },
    ],
    answer: 'b',
  },
  {
    id: 3,
    question: '3. Main benefit of waste segregation?',
    options: [
      { value: 'a', label: 'Pollution' },
      { value: 'b', label: 'Enables recycling' },
      { value: 'c', label: 'More landfills' },
    ],
    answer: 'b',
  },
  {
    id: 4,
    question: '4. Which is the first R in 3Rs?',
    options: [
      { value: 'a', label: 'Recycle' },
      { value: 'b', label: 'Reduce' },
      { value: 'c', label: 'Reuse' },
    ],
    answer: 'b',
  },
  {
    id: 5,
    question: '5. E-waste is dangerous because it contains?',
    options: [
      { value: 'a', label: 'Water' },
      { value: 'b', label: 'Toxic materials' },
      { value: 'c', label: 'Soil' },
    ],
    answer: 'b',
  },
];

// REACT CLASS — QuizQuestion component (demonstrates React Class)
class QuizQuestion extends React.Component {
  render() {
    // REACT PROPS destructuring
    const { question, selectedAnswer, onSelect, submitted } = this.props;

    return (
      <div className="quiz-question">
        <p>{question.question}</p>
        {/* REACT LIST — map options */}
        {question.options.map((opt) => {
          let optClass = 'quiz-option';
          // REACT CONDITIONAL — highlight after submit
          if (submitted) {
            if (opt.value === question.answer) optClass += ' correct';
            else if (opt.value === selectedAnswer && opt.value !== question.answer)
              optClass += ' wrong';
          }
          return (
            <label key={opt.value} className={optClass}>
              <input
                type="radio"
                name={`q${question.id}`}
                value={opt.value}
                checked={selectedAnswer === opt.value}
                // REACT EVENT — onChange
                onChange={() => !submitted && onSelect(question.id, opt.value)}
                disabled={submitted}
              />
              {opt.label}
            </label>
          );
        })}
      </div>
    );
  }
}

// REACT COMPONENT — AssessmentPage
const AssessmentPage = () => {
  // REACT HOOKS — state for answers and result
  const [answers, setAnswers]     = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore]         = useState(null);

  // REACT EVENT — select answer
  const handleSelect = (questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  // REACT EVENT — submit quiz (original checkQuiz logic)
  const handleSubmit = () => {
    let s = 0;
    QUESTIONS.forEach(q => {
      if (answers[q.id] === q.answer) s++;
    });
    setScore(s);
    setSubmitted(true);
  };

  // REACT EVENT — retake quiz
  const handleRetake = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(null);
  };

  // Score emoji
  const getScoreEmoji = () => {
    if (score === 5) return '🏆 Perfect!';
    if (score >= 4)  return '🌟 Excellent!';
    if (score >= 3)  return '👍 Good Job!';
    if (score >= 2)  return '📚 Keep Learning!';
    return '💪 Try Again!';
  };

  return (
    <div className="app-wrapper">
      <Header title="Environmental Awareness Assessment" />

      <div className="container page-enter">

        {/* QUIZ CARD */}
        <div className="card">
          <h2>📝 Quiz</h2>
          <p style={{ color: 'var(--text-dim)', marginBottom: '20px' }}>
            Answer all 5 questions and click Submit to see your score.
          </p>

          {/* REACT LIST — render QuizQuestion class component for each question */}
          {QUESTIONS.map((q) => (
            <QuizQuestion
              key={q.id}
              question={q}
              selectedAnswer={answers[q.id] || ''}
              onSelect={handleSelect}
              submitted={submitted}
            />
          ))}

          {/* REACT CONDITIONAL — show submit or retake */}
          {!submitted ? (
            <button
              onClick={handleSubmit}
              disabled={Object.keys(answers).length < QUESTIONS.length}
              style={{
                opacity: Object.keys(answers).length < QUESTIONS.length ? 0.5 : 1,
                marginTop: '10px',
              }}
            >
              Submit Quiz
            </button>
          ) : (
            <button onClick={handleRetake} style={{ marginTop: '10px', marginLeft: '10px' }}>
              🔁 Retake Quiz
            </button>
          )}

          {/* REACT CONDITIONAL — score display */}
          {submitted && score !== null && (
            <div className="score-display">
              {getScoreEmoji()}<br />
              Your Score: {score} / {QUESTIONS.length}
            </div>
          )}
        </div>

        {/* REFLECTION CARD */}
        <div className="card">
          <h2>💡 Reflection Section</h2>
          <p>
            Waste management is a shared responsibility. Awareness and action
            at individual levels can bring large-scale environmental change.
          </p>
          <img
            src="https://images.unsplash.com/photo-1528323273322-d81458248d40?w=1000"
            alt="Community clean-up drive"
          />
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default AssessmentPage;
