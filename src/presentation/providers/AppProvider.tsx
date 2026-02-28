import React from 'react';
import { DependencyProvider } from './DependencyProvider';
import { ThemeProvider } from './ThemeProvider';
import { AuthProvider } from './AuthProvider';
import { ToastProvider } from '../components/ui/Toast';
import { OfflineBanner } from '../components/ui/OfflineBanner';

interface Props {
  children: React.ReactNode;
}

export function AppProvider({ children }: Props) {
  return (
    <DependencyProvider>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <OfflineBanner />
            {children}
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </DependencyProvider>
  );
}
