import React, { useEffect } from 'react';
import { useAuthStore } from '../stores/useAuthStore';

interface Props {
  children: React.ReactNode;
}

export function AuthProvider({ children }: Props) {
  const checkAuth = useAuthStore((s) => s.checkAuth);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return <>{children}</>;
}
