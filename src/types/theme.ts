// Theme type definitions

export type ThemeMode = 'light' | 'dark';

export type ThemeColors = {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  error: string;
  success: string;
  warning: string;
  // Element colors
  elementNeutral: string;
  elementFire: string;
  elementWater: string;
  elementGrass: string;
  elementElectric: string;
  elementIce: string;
  elementGround: string;
  elementDark: string;
  elementDragon: string;
};

export type Theme = {
  mode: ThemeMode;
  colors: ThemeColors;
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
    full: number;
  };
  fontSize: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
};
