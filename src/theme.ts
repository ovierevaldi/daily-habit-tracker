import { MD3LightTheme, type MD3Theme } from 'react-native-paper';
import type { Rating } from './types';

export const theme: MD3Theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#006A60',
    onPrimary: '#FFFFFF',
    primaryContainer: '#9EF2E4',
    onPrimaryContainer: '#00201C',
    secondaryContainer: '#CCE8E2',
    onSecondaryContainer: '#051F1C',
    background: '#F4FBF8',
    surface: '#F4FBF8',
    surfaceVariant: '#DAE5E1',
    onSurface: '#171D1B',
    onSurfaceVariant: '#3F4946',
    outline: '#6F7976',
    outlineVariant: '#BEC9C5',
    elevation: {
      ...MD3LightTheme.colors.elevation,
      level2: '#E9EFEC',
      level3: '#EEF5F2',
    },
  },
};

export const ratingColors: Record<Rating, { solid: string; container: string; onContainer: string }> = {
  baik: { solid: '#1E7A45', container: '#C4EED0', onContainer: '#0B5129' },
  netral: { solid: '#6F7976', container: '#E1E3DF', onContainer: '#2E3230' },
  buruk: { solid: '#BA1A1A', container: '#FFDAD6', onContainer: '#93000A' },
};

export const ratingLabels: Record<Rating, string> = {
  baik: 'Baik',
  netral: 'Netral',
  buruk: 'Buruk',
};
