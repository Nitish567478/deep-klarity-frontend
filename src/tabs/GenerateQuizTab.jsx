import React, { useState } from 'react';
import { generateQuiz } from '../services/api.js';
import QuizDisplay from '../components/QuizDisplay.jsx';
import './GenerateQuizTab.css';

export default function GenerateQuizTab() {
  const [topic, setTopic] = useState('');
  const [num, setNum] = useState(5);
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState(null);
  const [error, setError] = useState(null);

  async function onGenerate(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const out = await generateQuiz(topic, num);
      setQuiz(out);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="generate-container">
      <form onSubmit={onGenerate} className="generate-form">
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder='https://en.wikipedia.org/wiki/Alan_Turing'
          className="topic-input"
        />
        <input
          type="number"
          value={num}
          onChange={(e) => setNum(Number(e.target.value))}
          min='1'
          max='21'
          className="number-input"
        />
        <button className="generate-button" disabled={loading}>
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </form>

      {error && <div className="error-text">{error}</div>}

      <QuizDisplay quiz={quiz} />
    </div>
  );
}
