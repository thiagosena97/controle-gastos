import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from '../src/presentation/providers/AppProvider';
import { useInactivityLogout } from '../src/presentation/hooks/useInactivityLogout';

function InactivityWrapper({ children }: { children: React.ReactNode }) {
  useInactivityLogout();
  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <AppProvider>
      <InactivityWrapper>
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
        </Stack>
      </InactivityWrapper>
    </AppProvider>
  );
}
