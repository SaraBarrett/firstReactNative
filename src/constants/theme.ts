import '@/global.css';
import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#0f172a',
    background: '#f8fafc',
    surface: '#ffffff',
    card: '#ffffff',
    textSecondary: '#475569',
    accent: '#2563eb',
    border: '#cbd5e1',
    muted: '#64748b',
  },
  dark: {
    text: '#f8fafc',
    background: '#050816',
    surface: '#10192b',
    backgroundElement: '#10192b',
    backgroundSelected: '#1b2842',
    textSecondary: '#94a3b8',
    accent: '#38bdf8',
    border: '#22304d',
    card: '#121a30',
    muted: '#94a3b8',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;