import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { Card } from '../ui/Card';
import { MoneyDisplay } from '../ui/MoneyDisplay';

interface Props {
  essenciaisCentavos: number;
  superfluosCentavos: number;
}

export function InsightsPanel({ essenciaisCentavos, superfluosCentavos }: Props) {
  const { colors } = useTheme();

  const total = essenciaisCentavos + superfluosCentavos;
  const essenciaisPercent = total > 0 ? (essenciaisCentavos / total) * 100 : 0;
  const superfluosPercent = total > 0 ? (superfluosCentavos / total) * 100 : 0;

  return (
    <Card>
      <Text style={[styles.title, { color: colors.text }]}>Essenciais vs Superfluos</Text>

      <View style={styles.row}>
        <View style={styles.labelRow}>
          <View style={[styles.dot, { backgroundColor: colors.primary }]} />
          <Text style={[styles.label, { color: colors.text }]}>Essenciais</Text>
        </View>
        <MoneyDisplay cents={essenciaisCentavos} size="small" />
      </View>

      <View style={styles.row}>
        <View style={styles.labelRow}>
          <View style={[styles.dot, { backgroundColor: colors.warning }]} />
          <Text style={[styles.label, { color: colors.text }]}>Superfluos</Text>
        </View>
        <MoneyDisplay cents={superfluosCentavos} size="small" />
      </View>

      <View style={[styles.barContainer, { backgroundColor: colors.border }]}>
        {total > 0 && (
          <>
            <View
              style={[
                styles.barSegment,
                {
                  backgroundColor: colors.primary,
                  width: `${essenciaisPercent}%`,
                },
              ]}
            />
            <View
              style={[
                styles.barSegment,
                {
                  backgroundColor: colors.warning,
                  width: `${superfluosPercent}%`,
                },
              ]}
            />
          </>
        )}
      </View>

      <View style={styles.percentRow}>
        <Text style={[styles.percentText, { color: colors.textSecondary }]}>
          {essenciaisPercent.toFixed(0)}%
        </Text>
        <Text style={[styles.percentText, { color: colors.textSecondary }]}>
          {superfluosPercent.toFixed(0)}%
        </Text>
      </View>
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
    marginBottom: 8,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  label: {
    fontSize: 14,
  },
  barContainer: {
    flexDirection: 'row',
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
    marginTop: 8,
  },
  barSegment: {
    height: '100%',
  },
  percentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  percentText: {
    fontSize: 12,
  },
});
