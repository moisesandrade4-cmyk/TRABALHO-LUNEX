import React, { createContext, useContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import { themes } from '../constants/theme';

const ThemeContext = createContext({
  theme: themes.dark,
  mode: 'dark',
  toggleTheme: () => {},
});

export function ThemeProvider({ children }) {
  const systemScheme = useColorScheme();
  const [mode, setMode] = useState(systemScheme === 'light' ? 'light' : 'dark');
  const theme = useMemo(() => (mode === 'dark' ? themes.dark : themes.light), [mode]);

  const toggleTheme = () => {
    setMode((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  return <ThemeContext.Provider value={{ theme, mode, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
