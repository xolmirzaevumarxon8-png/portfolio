'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemePreset = 'purple-cyan' | 'matrix-green' | 'sunset-amber' | 'royal-blue';

interface ThemeContextType {
  theme: ThemePreset;
  setTheme: (theme: ThemePreset) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'purple-cyan',
  setTheme: () => {},
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setThemeState] = useState<ThemePreset>('purple-cyan');

  const applyTheme = (t: ThemePreset) => {
    document.documentElement.setAttribute('data-theme', t);
    document.body.setAttribute('data-theme', t);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio_theme') as ThemePreset;
    if (
      savedTheme === 'purple-cyan' ||
      savedTheme === 'matrix-green' ||
      savedTheme === 'sunset-amber' ||
      savedTheme === 'royal-blue'
    ) {
      setThemeState(savedTheme);
      applyTheme(savedTheme);
    } else {
      applyTheme('purple-cyan');
    }
  }, []);

  const setTheme = (newTheme: ThemePreset) => {
    setThemeState(newTheme);
    localStorage.setItem('portfolio_theme', newTheme);
    applyTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
