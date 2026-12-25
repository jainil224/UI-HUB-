import React, { createContext, useContext, useEffect, useState } from 'react';
import { useCookieConsent } from './CookieConsentContext';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * Theme persistence is an optional functional preference: it reads and writes
 * `localStorage.theme` only while functional consent is granted. Withdrawing
 * functional consent clears the stored preference and returns future visits to
 * the default dark theme.
 */
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { prefs } = useCookieConsent();
  const functionalAllowed = prefs.functional;

  const [theme, setTheme] = useState<Theme>(() => {
    if (!functionalAllowed) return 'dark';
    try {
      const saved = localStorage.getItem('theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    try {
      if (functionalAllowed) {
        localStorage.setItem('theme', theme);
      } else {
        localStorage.removeItem('theme');
      }
    } catch {
      // Storage disabled - the in-memory theme still applies for this visit.
    }
  }, [theme, functionalAllowed]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
