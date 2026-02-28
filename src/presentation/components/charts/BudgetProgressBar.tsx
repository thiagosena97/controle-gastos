import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';

interface Props {
  limiteCentavos: number;
  gastoCentavos: number;
  categoriaNome: string;
  categoriaCor: string;
}

function formatBRL(centavos: number): string {
  return (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function BudgetProgressBar({
  limiteCentavos,
  gastoCentavos,
  categoriaNome,
  categoriaCor,
}: Props) {
  const { colors } = useTheme();

  const percentage = limiteCentavos > 0 ? (gastoCentavos / limiteCentavos) * 100 : 0;
  const clampedWidth = Math.min(percentage, 100);

  let barColor: string;
  if (percentage >= 100) {
    barColor = colors.error;
  } else if (percentage >= 80) {
    barColor = colors.warning;
  } else {
    barColor = colors.success;
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.categoryRow}>
          <View style={[styles.categoryDot, { backgroundColor: categoriaCor }]} />
          <Text style={[styles.categoryName, { color: colors.text }]} numberOfLines={1}>
            {categoriaNome}
          </Text>
        </View>
        <Text style={[styles.percentageText, { color: barColor }]}>
          {percentage.toFixed(0)}%
        </Text>
      </View>

      <View style={[styles.trackBar, { backgroundColor: colors.border }]}>
        <View
          style={[
            styles.fillBar,
            {
              backgroundColor: barColor,
              width: `${clampedWidth}%`,
            },
          ]}
        />
      </View>

      <View style={styles.valuesRow}>
        <Text style={[styles.valueText, { color: colors.textSecondary }]}>
          {formatBRL(gastoCentavos)}
        </Text>
        <Text style={[styles.valueText, { color: colors.textSecondary }]}>
          {formatBRL(limiteCentavos)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  categoryDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  percentageText: {
    fontSize: 14,
    fontWeight: '700',
  },
  trackBar: {
    height: 10,
    borderRadius: 5,
    overflow: 'hidden',
  },
  fillBar: {
    height: '100%',
    borderRadius: 5,
  },
  valuesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  valueText: {
    fontSize: 11,
  },
});
