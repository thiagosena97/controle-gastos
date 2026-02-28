import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { BudgetAlertDTO } from '../../../application/dto';

interface Props {
  alerts: BudgetAlertDTO[];
}

export function BudgetAlertBanner({ alerts }: Props) {
  const { colors } = useTheme();

  const exceeded = alerts.filter((a) => a.status === 'exceeded');
  const warnings = alerts.filter((a) => a.status === 'warning');

  if (exceeded.length === 0 && warnings.length === 0) return null;

  return (
    <View style={styles.container}>
      {exceeded.length > 0 && (
        <View style={[styles.banner, { backgroundColor: colors.error + '20', borderColor: colors.error }]}>
          <Text style={[styles.text, { color: colors.error }]}>
            {exceeded.length} orçamento(s) excedido(s)!
          </Text>
        </View>
      )}
      {warnings.length > 0 && (
        <View style={[styles.banner, { backgroundColor: colors.warning + '20', borderColor: colors.warning }]}>
          <Text style={[styles.text, { color: colors.warning }]}>
            {warnings.length} orçamento(s) perto do limite
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingTop: 8 },
  banner: { borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 8 },
  text: { fontSize: 14, fontWeight: '600' },
});
