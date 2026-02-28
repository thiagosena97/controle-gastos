import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { Card } from '../ui/Card';
import { MoneyDisplay } from '../ui/MoneyDisplay';

interface Props {
  receitasCentavos: number;
  despesasCentavos: number;
  saldoCentavos: number;
}

export function SummaryCards({ receitasCentavos, despesasCentavos, saldoCentavos }: Props) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Text style={[styles.label, { color: colors.textSecondary }]}>Receitas</Text>
        <MoneyDisplay cents={receitasCentavos} size="small" style={{ color: colors.receita }} />
      </Card>

      <Card style={styles.card}>
        <Text style={[styles.label, { color: colors.textSecondary }]}>Despesas</Text>
        <MoneyDisplay cents={despesasCentavos} size="small" style={{ color: colors.despesa }} />
      </Card>

      <Card style={styles.card}>
        <Text style={[styles.label, { color: colors.textSecondary }]}>Saldo</Text>
        <MoneyDisplay cents={saldoCentavos} size="small" colorize />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 4,
  },
  card: {
    flex: 1,
    minWidth: 100,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
});
