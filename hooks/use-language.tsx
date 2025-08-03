"use client"

import React, { createContext, useContext, useState, useEffect } from 'react';

const LANGUAGE_KEY = 'roastMeAI_language';

interface LanguageContextType {
  language: string;
  setLanguage: (language: string) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState('English');
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const storedLanguage = window.localStorage.getItem(LANGUAGE_KEY);
        if (storedLanguage) {
          setLanguageState(storedLanguage);
        }
      } catch (error) {
        console.error('Failed to load language from localStorage', error);
      }
       setIsInitialized(true);
    }
  }, []);

  const setLanguage = (newLanguage: string) => {
     if (!isInitialized) return;
    setLanguageState(newLanguage);
    try {
      window.localStorage.setItem(LANGUAGE_KEY, newLanguage);
    } catch (error) {
      console.error('Failed to save language to localStorage', error);
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
