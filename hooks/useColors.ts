import { useColorScheme } from '@/hooks/use-color-scheme';

export function useColors() {
  const colorScheme = useColorScheme() ?? 'light';

  const lightColors = {
    background: '#ffffff',
    foreground: '#11181C',
    card: '#f5f5f5',
    border: '#e5e7eb',
    primary: '#ff2c2c',
    accent: '#0fc5a8',
    secondary: '#ede9fe',
    success: '#10b981',
    destructive: '#ef4444',
    mutedForeground: '#666666',
    radius: 12,
  };

  const darkColors = {
    background: '#151718',
    foreground: '#ECEDEE',
    card: '#1f1f1f',
    border: '#3a3a3a',
    primary: '#0a7ea4',
    accent: '#0fc5a8',
    secondary: '#3a2f5c',
    success: '#10b981',
    destructive: '#ef4444',
    mutedForeground: '#999999',
    radius: 12,
  };

  return colorScheme === 'dark' ? darkColors : lightColors;
}
