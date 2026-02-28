import { useEffect } from 'react';
import { useBudgetStore } from '../stores/useBudgetStore';
import { useAuthStore } from '../stores/useAuthStore';

export function useBudgetAlerts(mes: number, ano: number) {
  const user = useAuthStore((s) => s.user);
  const alerts = useBudgetStore((s) => s.alerts);
  const checkAlerts = useBudgetStore((s) => s.checkAlerts);

  useEffect(() => {
    if (user) {
      checkAlerts(user.id, mes, ano);
    }
  }, [user, mes, ano, checkAlerts]);

  const warnings = alerts.filter((a) => a.status === 'warning');
  const exceeded = alerts.filter((a) => a.status === 'exceeded');

  return { alerts, warnings, exceeded, hasAlerts: warnings.length > 0 || exceeded.length > 0 };
}
