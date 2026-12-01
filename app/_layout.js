import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { HabitProvider } from '../src/store/HabitContext';
import { setupReminders } from '../src/utils/notifications';

export default function RootLayout() {
  useEffect(() => { setupReminders(); }, []);
  return (
    <HabitProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }} />
    </HabitProvider>
  );
}
