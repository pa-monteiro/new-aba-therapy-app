import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react'; // Adicione useState
import 'react-native-reanimated';

import { AuthProvider, useAuth } from '@/context/auth-context';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { makeServer } from '@/mocks/server';

export const unstable_settings = {
  anchor: '(therapist)',
};

export default function RootLayout() {
const [mswReady, setMswReady] = useState(!__DEV__);

  useEffect(() => {
    if (__DEV__) {
      makeServer();
      console.log("🚀 MirageJS Server Running");
      setMswReady(true);
    }
  }, []);

  if (!mswReady) return null;

  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}

function RootLayoutNav() {
  const { currentUser, isLoading } = useAuth();
  const colorScheme = useColorScheme();

  if (isLoading) {
    return null;
  }

  const isSignedIn = currentUser !== null;

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        {isSignedIn ? (
          <>
            {currentUser?.role === 'therapist' ? (
              <Stack.Screen name="(therapist)" options={{ headerShown: false }} />
            ) : (
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            )}
            <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
          </>
        ) : (
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        )}
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
