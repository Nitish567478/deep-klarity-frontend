const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000';

export async function generateQuiz(topic, numQuestions = 5) {
  const res = await fetch(`${API_BASE}/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic, num_questions: numQuestions })
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API error: ${res.status} ${res.statusText} - ${text}`);
  }
  return res.json();
}

export async function fetchHistory(limit = 20) {
  const res = await fetch(`${API_BASE}/history?limit=${limit}`);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API error: ${res.status} ${res.statusText} - ${text}`);
  }
  return res.json();
}
