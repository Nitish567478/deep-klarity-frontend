import React from 'react';
import './QuizDisplay.css';

export default function QuizDisplay({ quiz }) {
  if (!quiz) return null;
  return (
    <div className="quiz-container">
      <h2 className="quiz-title">{quiz.topic}</h2>
      {quiz.description && <p className="quiz-description">{quiz.description}</p>}

      <ol className="quiz-question-list">
        {quiz.questions && quiz.questions.map((q, i) => (
          <li key={i} className="quiz-question-item">
            <div className="quiz-question">{q.question}</div>
            {q.choices && (
              <ul className="quiz-choice-list">
                {q.choices.map((c, idx) => (
                  <li key={idx} className="quiz-choice">{c}</li>
                ))}
              </ul>
            )}
            {q.answer && (
              <div className="quiz-answer">Answer: {q.answer}</div>
            )}
          </li>
        ))}
      </ol>

      {quiz.source_text && (
        <details className="quiz-source">
          <summary>Source excerpt</summary>
          <pre>{quiz.source_text}</pre>
        </details>
      )}
    </div>
  );
}
