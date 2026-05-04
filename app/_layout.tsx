import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#0a0f1a' },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="operator/[id]" options={{ presentation: 'card' }} />
        <Stack.Screen name="frequencies" options={{ presentation: 'card' }} />
        <Stack.Screen name="readiness" options={{ presentation: 'card' }} />
        <Stack.Screen name="comm-plan" options={{ presentation: 'card' }} />
        <Stack.Screen name="contact-sheet" options={{ presentation: 'card' }} />
        <Stack.Screen name="training/[moduleId]" options={{ presentation: 'card' }} />
        <Stack.Screen name="training/study" options={{ presentation: 'card' }} />
        <Stack.Screen name="training/quiz" options={{ presentation: 'card' }} />
        <Stack.Screen name="training/lesson" options={{ presentation: 'card' }} />
        <Stack.Screen name="training/practice-exam" options={{ presentation: 'card' }} />
      </Stack>
    </>
  );
}
