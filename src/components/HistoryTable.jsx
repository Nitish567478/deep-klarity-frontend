import React from 'react';
import './HistoryTable.css';

export default function HistoryTable({ rows, onSelect }) {
  if (!rows) return null;

  // Sort rows ascending by ID
  const sortedRows = [...rows].sort((a, b) => a.id - b.id);

  return (
    <div className="history-container">
      <h3 className="history-title">History</h3>
      <table className="history-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Topic</th>
            <th>Generated At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sortedRows.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.topic}</td>
              <td>{new Date(r.generated_at).toLocaleString()}</td>
              <td>
                <button onClick={() => onSelect(r)} className="view-button">View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
