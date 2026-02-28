import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { setupDependencies } from '../../shared/di/setup';

interface Props {
  children: React.ReactNode;
}

export function DependencyProvider({ children }: Props) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setupDependencies();
      setReady(true);
    } catch (error) {
      console.error('Failed to setup dependencies:', error);
    }
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#4f46e5" />
      </View>
    );
  }

  return <>{children}</>;
}
