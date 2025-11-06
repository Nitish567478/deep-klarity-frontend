import React, { useEffect, useState } from 'react';
import { fetchHistory } from '../services/api.js';
import HistoryTable from '../components/HistoryTable.jsx';
import QuizDisplay from '../components/QuizDisplay.jsx';

export default function HistoryTab() {
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchHistory().then(setRows).catch(console.error);
  }, []);

  return (
    <div className="space-y-4">
      <HistoryTable rows={rows} onSelect={setSelected} />
      {selected && <QuizDisplay quiz={selected} />}
    </div>
  );
}
