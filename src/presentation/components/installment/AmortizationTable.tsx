import React, { useCallback } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { ParcelaDTO } from '../../../application/dto';

interface Props {
  parcelas: ParcelaDTO[];
}

function formatBRL(centavos: number): string {
  return (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function AmortizationTable({ parcelas }: Props) {
  const { colors } = useTheme();

  const renderHeader = () => (
    <View style={[styles.row, styles.headerRow, { backgroundColor: colors.primary }]}>
      <Text style={[styles.cell, styles.cellSmall, styles.headerText]}>#</Text>
      <Text style={[styles.cell, styles.headerText]}>Parcela</Text>
      <Text style={[styles.cell, styles.headerText]}>Juros</Text>
      <Text style={[styles.cell, styles.headerText]}>Amortiz.</Text>
      <Text style={[styles.cell, styles.headerText]}>Saldo</Text>
    </View>
  );

  const renderItem = useCallback(
    ({ item, index }: { item: ParcelaDTO; index: number }) => {
      const isEven = index % 2 === 0;
      const rowBg = isEven ? colors.cardBg : colors.surface;

      return (
        <View style={[styles.row, { backgroundColor: rowBg }]}>
          <Text style={[styles.cell, styles.cellSmall, { color: colors.textSecondary }]}>
            {item.numero}
          </Text>
          <Text style={[styles.cell, { color: colors.text }]} numberOfLines={1}>
            {formatBRL(item.valorParcelaCentavos)}
          </Text>
          <Text style={[styles.cell, { color: colors.error }]} numberOfLines={1}>
            {formatBRL(item.valorJurosCentavos)}
          </Text>
          <Text style={[styles.cell, { color: colors.success }]} numberOfLines={1}>
            {formatBRL(item.valorAmortizacaoCentavos)}
          </Text>
          <Text style={[styles.cell, { color: colors.text }]} numberOfLines={1}>
            {formatBRL(item.saldoDevedorCentavos)}
          </Text>
        </View>
      );
    },
    [colors],
  );

  const keyExtractor = useCallback((item: ParcelaDTO) => String(item.numero), []);

  if (!parcelas || parcelas.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          Nenhuma parcela para exibir
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { borderColor: colors.border }]}>
      {renderHeader()}
      <FlatList
        data={parcelas}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        scrollEnabled={false}
        initialNumToRender={12}
        maxToRenderPerBatch={20}
        windowSize={5}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    borderWidth: 1,
    overflow: 'hidden',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  headerRow: {
    paddingVertical: 12,
  },
  headerText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 11,
  },
  cell: {
    flex: 1,
    fontSize: 11,
    textAlign: 'right',
    paddingHorizontal: 2,
  },
  cellSmall: {
    flex: 0.4,
    textAlign: 'center',
  },
});
