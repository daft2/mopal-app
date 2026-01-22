import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { Theme, ThemeMode, ThemeColors } from '../types';

const lightColors: ThemeColors = {
  primary: '#5B8DEF',
  secondary: '#FF6B6B',
  background: '#F5F7FA',
  surface: '#FFFFFF',
  text: '#1A1A2E',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
  // Element colors
  elementNeutral: '#A8A878',
  elementFire: '#F08030',
  elementWater: '#6890F0',
  elementGrass: '#78C850',
  elementElectric: '#F8D030',
  elementIce: '#98D8D8',
  elementGround: '#E0C068',
  elementDark: '#705848',
  elementDragon: '#7038F8',
};

const darkColors: ThemeColors = {
  primary: '#7BA3F3',
  secondary: '#FF8585',
  background: '#0F172A',
  surface: '#1E293B',
  text: '#F1F5F9',
  textSecondary: '#94A3B8',
  border: '#334155',
  error: '#F87171',
  success: '#34D399',
  warning: '#FBBF24',
  // Element colors (slightly brighter for dark mode)
  elementNeutral: '#C8C8A8',
  elementFire: '#FF9050',
  elementWater: '#88B0FF',
  elementGrass: '#98E870',
  elementElectric: '#FFF050',
  elementIce: '#B8F8F8',
  elementGround: '#FFE088',
  elementDark: '#907868',
  elementDragon: '#9058FF',
};

const baseTheme = {
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 16,
    full: 9999,
  },
  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 20,
    xxl: 24,
  },
};

type ThemeContextType = {
  theme: Theme;
  themeMode: ThemeMode;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<ThemeMode>(
    systemColorScheme === 'dark' ? 'dark' : 'light'
  );

  useEffect(() => {
    if (systemColorScheme) {
      setThemeMode(systemColorScheme);
    }
  }, [systemColorScheme]);

  const toggleTheme = useCallback(() => {
    setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const theme = useMemo<Theme>(
    () => ({
      mode: themeMode,
      colors: themeMode === 'light' ? lightColors : darkColors,
      ...baseTheme,
    }),
    [themeMode]
  );

  const value = useMemo(
    () => ({
      theme,
      themeMode,
      toggleTheme,
      setThemeMode,
    }),
    [theme, themeMode, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeContext;
