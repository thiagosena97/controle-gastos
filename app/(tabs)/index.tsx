import React, { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

import { useTheme } from '../../src/presentation/providers/ThemeProvider';
import { useAuthStore } from '../../src/presentation/stores/useAuthStore';
import { useDashboardStore } from '../../src/presentation/stores/useDashboardStore';
import { useForecastStore } from '../../src/presentation/stores/useForecastStore';
import { useBudgetStore } from '../../src/presentation/stores/useBudgetStore';
import { useMonthFilter } from '../../src/presentation/hooks/useMonthFilter';

import { ScreenContainer } from '../../src/presentation/components/layout/ScreenContainer';
import { LoadingSpinner } from '../../src/presentation/components/ui/LoadingSpinner';
import { Card } from '../../src/presentation/components/ui/Card';
import { MonthSelector } from '../../src/presentation/components/transaction/MonthSelector';
import { BudgetAlertBanner } from '../../src/presentation/components/budget/BudgetAlertBanner';
import { SummaryCards } from '../../src/presentation/components/dashboard/SummaryCards';
import { InsightsPanel } from '../../src/presentation/components/dashboard/InsightsPanel';
import { BalanceProjection } from '../../src/presentation/components/dashboard/BalanceProjection';
import { CategoryPieChart } from '../../src/presentation/components/charts/CategoryPieChart';
import { MonthlyLineChart } from '../../src/presentation/components/charts/MonthlyLineChart';

const monthNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

const defaultColors = [
  '#6366f1', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6',
  '#ec4899', '#14b8a6', '#f97316', '#06b6d4', '#84cc16',
];

export default function DashboardScreen() {
  const { colors } = useTheme();
  const user = useAuthStore((s) => s.user);
  const { mes, ano, label, nextMonth, prevMonth } = useMonthFilter();

  const dashboard = useDashboardStore((s) => s.dashboard);
  const dashboardLoading = useDashboardStore((s) => s.isLoading);
  const loadDashboard = useDashboardStore((s) => s.load);

  const forecast = useForecastStore((s) => s.forecast);
  const loadForecast = useForecastStore((s) => s.load);

  const alerts = useBudgetStore((s) => s.alerts);
  const checkAlerts = useBudgetStore((s) => s.checkAlerts);

  useEffect(() => {
    if (user?.id) {
      loadDashboard(user.id, mes, ano);
      checkAlerts(user.id, mes, ano);
    }
  }, [user?.id, mes, ano]);

  useEffect(() => {
    if (user?.id) {
      loadForecast(user.id);
    }
  }, [user?.id]);

  if (dashboardLoading && !dashboard) {
    return (
      <ScreenContainer>
        <LoadingSpinner fullScreen />
      </ScreenContainer>
    );
  }

  const pieData = (dashboard?.gastosPorCategoria ?? []).map((item, index) => ({
    categoriaId: item.categoriaId,
    nome: item.categoriaId,
    cor: defaultColors[index % defaultColors.length],
    totalCentavos: item.totalCentavos,
  }));

  const lineData = (dashboard?.historicoMensal ?? []).map((entry) => ({
    label: monthNames[entry.mes - 1],
    receitasCentavos: entry.receitasCentavos,
    despesasCentavos: entry.despesasCentavos,
  }));

  return (
    <ScreenContainer>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <MonthSelector label={label} onPrev={prevMonth} onNext={nextMonth} />

        {alerts.length > 0 && <BudgetAlertBanner alerts={alerts} />}

        {dashboardLoading && <LoadingSpinner />}

        <SummaryCards
          receitasCentavos={dashboard?.totalReceitasCentavos ?? 0}
          despesasCentavos={dashboard?.totalDespesasCentavos ?? 0}
          saldoCentavos={dashboard?.saldoCentavos ?? 0}
        />

        <InsightsPanel
          essenciaisCentavos={dashboard?.totalEssenciaisCentavos ?? 0}
          superfluosCentavos={dashboard?.totalSuperfluosCentavos ?? 0}
        />

        <Card>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Gastos por Categoria</Text>
          <CategoryPieChart data={pieData} />
        </Card>

        <Card>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Historico Mensal</Text>
          <MonthlyLineChart data={lineData} />
        </Card>

        {forecast?.pontos && forecast.pontos.length > 0 && (
          <BalanceProjection pontos={forecast.pontos} />
        )}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  bottomSpacer: {
    height: 24,
  },
});
