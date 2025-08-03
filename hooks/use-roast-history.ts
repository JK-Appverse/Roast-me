'use client';

import { useState, useEffect, useCallback } from 'react';
import { type Roast } from '@/lib/types';

const HISTORY_KEY = 'roastMeAI_history';

export function useRoastHistory() {
  const [history, setHistory] = useState<Roast[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const storedHistory = window.localStorage.getItem(HISTORY_KEY);
        if (storedHistory) {
          setHistory(JSON.parse(storedHistory));
        }
      } catch (error) {
        console.error('Failed to load history from localStorage', error);
      }
      setIsInitialized(true);
    }
  }, []);

  const addRoast = useCallback(
    (newRoast: Roast) => {
      if (!isInitialized) return;
      
      const updatedHistory = [newRoast, ...history].slice(0, 50); // Keep max 50 roasts
      setHistory(updatedHistory);
      try {
        window.localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
      } catch (error) {
        console.error('Failed to save history to localStorage', error);
      }
    },
    [history, isInitialized]
  );

  const clearHistory = useCallback(() => {
    if (!isInitialized) return;

    setHistory([]);
    try {
      window.localStorage.removeItem(HISTORY_KEY);
    } catch (error) {
      console.error('Failed to clear history from localStorage', error);
    }
  }, [isInitialized]);

  return { history, addRoast, clearHistory, isInitialized };
}
