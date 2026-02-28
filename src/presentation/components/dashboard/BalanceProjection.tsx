import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { Card } from '../ui/Card';
import { MoneyDisplay } from '../ui/MoneyDisplay';

interface Ponto {
  mes: number;
  ano: number;
  valorCentavos: number;
  tipo: string;
}

interface Props {
  pontos: Ponto[];
}

const monthNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

export function BalanceProjection({ pontos }: Props) {
  const { colors } = useTheme();

  const projections = pontos
    .filter((p) => p.tipo === 'projecao')
    .slice(0, 3);

  if (projections.length === 0) {
    return (
      <Card>
        <Text style={[styles.title, { color: colors.text }]}>Projecao de Saldo</Text>
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          Nenhuma projecao disponivel
        </Text>
      </Card>
    );
  }

  return (
    <Card>
      <Text style={[styles.title, { color: colors.text }]}>Projecao de Saldo</Text>

      {projections.map((ponto, index) => (
        <View key={`${ponto.ano}-${ponto.mes}`} style={[
          styles.row,
          index < projections.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
        ]}>
          <Text style={[styles.monthLabel, { color: colors.textSecondary }]}>
            {monthNames[ponto.mes - 1]} {ponto.ano}
          </Text>
          <MoneyDisplay cents={ponto.valorCentavos} size="small" colorize />
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  monthLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 16,
  },
});
