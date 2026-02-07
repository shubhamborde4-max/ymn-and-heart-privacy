import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useAppStore } from '../store/useAppStoreFirebase';

export default function RootLayout() {
  const initialize = useAppStore((state) => state.initialize);

  useEffect(() => {
    initialize();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="song-list" options={{ headerShown: true, title: 'Songs' }} />
        <Stack.Screen name="song-detail" options={{ headerShown: true, title: 'Song' }} />
        <Stack.Screen name="admin-login" options={{ headerShown: true, title: 'Admin Login' }} />
        <Stack.Screen name="(admin)" options={{ headerShown: false }} />
      </Stack>
    </GestureHandlerRootView>
  );
}
