import { createContext, useContext, useMemo, useState } from 'react';

const palettes = {
  light: {
    accent: '#0A7EA4',
    accentSoft: '#EAF4F7',
    background: '#F4F7F8',
    border: '#DDE7EB',
    card: '#FFFFFF',
    field: '#F7FAFB',
    muted: '#5E6B73',
    primaryButtonText: '#FFFFFF',
    secondaryButtonText: '#0A5E79',
    strong: '#17202A',
    text: '#43515A',
  },
  dark: {
    accent: '#54C7EC',
    accentSoft: '#123241',
    background: '#101418',
    border: '#2D3A43',
    card: '#182128',
    field: '#111A20',
    muted: '#B5C1C8',
    primaryButtonText: '#071217',
    secondaryButtonText: '#CDEFFA',
    strong: '#F3F8FA',
    text: '#D8E2E7',
  },
};

const AppThemeContext = createContext(null);

export function AppThemeProvider({ children }) {
  const [mode, setMode] = useState('light');

  const value = useMemo(
    () => ({
      colors: palettes[mode],
      isDark: mode === 'dark',
      setDarkMode: (enabled) => setMode(enabled ? 'dark' : 'light'),
    }),
    [mode]
  );

  return <AppThemeContext.Provider value={value}>{children}</AppThemeContext.Provider>;
}

export function useAppTheme() {
  const value = useContext(AppThemeContext);

  if (!value) {
    throw new Error('useAppTheme must be used inside AppThemeProvider');
  }

  return value;
}
