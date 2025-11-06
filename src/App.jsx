import React, { useState } from 'react';
import GenerateQuizTab from './tabs/GenerateQuizTab.jsx';
import HistoryTab from './tabs/HistoryTab.jsx';
import './App.css';

export default function App() {
  const [tab, setTab] = useState('generate');
  const [refreshHistory, setRefreshHistory] = useState(false);

  function handleQuizGenerated() {
    setRefreshHistory(prev => !prev);
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">DeepKlarity Technologies</h1>
        <p className="app-subtitle">AI-Powered Wikipedia Quiz Generator</p>
      </header>

      <div className="tab-buttons">
        <button
          className={`tab-button ${tab === 'generate' ? 'active' : ''}`}
          onClick={() => setTab('generate')}
        >
          Generate Quiz
        </button>
        <button
          className={`tab-button ${tab === 'history' ? 'active' : ''}`}
          onClick={() => setTab('history')}
        >
          Past Quizzes
        </button>
      </div>

      <main className="tab-content">
        {tab === 'generate' ? (
          <GenerateQuizTab onQuizGenerated={handleQuizGenerated} />
        ) : (
          <HistoryTab refreshTrigger={refreshHistory} />
        )}
      </main>
    </div>
  );
}
