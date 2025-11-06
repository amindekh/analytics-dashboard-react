/**
 * Custom hook for managing theme (light/dark mode)
 * Persists theme preference to localStorage
 */

import { useState, useEffect } from 'react';
import type { ThemeMode } from '../types';

const THEME_STORAGE_KEY = 'dashboard-theme';

// Apply theme immediately (before React hydration)
function applyTheme(theme: ThemeMode) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

// Initialize theme on load (before React renders)
function getInitialTheme(): ThemeMode {
  // Check localStorage first
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode | null;
    if (stored === 'dark' || stored === 'light') {
      applyTheme(stored);
      return stored;
    }
  } catch (e) {
    // localStorage might not be available
  }
  
  // Check system preference
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
    return 'dark';
  }
  
  applyTheme('light');
  return 'light';
}

// Initialize theme immediately
const initialTheme = typeof window !== 'undefined' ? getInitialTheme() : 'light';

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(initialTheme);

  // Apply theme to document on changes
  useEffect(() => {
    applyTheme(theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (e) {
      // localStorage might not be available
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return { theme, toggleTheme, setTheme };
}

