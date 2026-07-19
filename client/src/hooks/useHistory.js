import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'mystarot_history_v1';
const MAX_ITEMS = 30;

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function save(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, MAX_ITEMS)));
}

export function useHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(load());
  }, []);

  const addReading = useCallback((reading) => {
    setHistory((prev) => {
      const next = [
        {
          id: reading.id,
          question: reading.question,
          spread: reading.spread,
          cards: reading.cards,
          interpretation: reading.interpretation,
          provider: reading.provider,
          drawnAt: reading.drawnAt,
          savedAt: new Date().toISOString(),
        },
        ...prev.filter((h) => h.id !== reading.id),
      ].slice(0, MAX_ITEMS);
      save(next);
      return next;
    });
  }, []);

  const removeReading = useCallback((id) => {
    setHistory((prev) => {
      const next = prev.filter((h) => h.id !== id);
      save(next);
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    save([]);
    setHistory([]);
  }, []);

  return { history, addReading, removeReading, clearHistory };
}
