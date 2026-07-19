const API_BASE = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export function fetchSpreads() {
  return request('/api/spreads');
}

export function createReading({ question, spreadId, skipAi = false }) {
  return request('/api/reading', {
    method: 'POST',
    body: JSON.stringify({ question, spreadId, skipAi }),
  });
}

export function fetchHealth() {
  return request('/api/health');
}
