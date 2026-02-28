import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect, Line, G, Text as SvgText } from 'react-native-svg';
import { useTheme } from '../../providers/ThemeProvider';

interface ParcelaData {
  numero: number;
  saldoDevedorCentavos: number;
  valorJurosCentavos: number;
  valorAmortizacaoCentavos: number;
}

interface Props {
  parcelas: ParcelaData[];
  height?: number;
}

const PADDING_LEFT = 60;
const PADDING_RIGHT = 16;
const PADDING_TOP = 16;
const PADDING_BOTTOM = 32;

function formatYAxisValue(centavos: number): string {
  const value = centavos / 100;
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}k`;
  }
  return value.toFixed(0);
}

export function DebtDecreasingChart({ parcelas, height = 200 }: Props) {
  const { colors } = useTheme();

  if (!parcelas || parcelas.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          Nenhuma parcela disponivel
        </Text>
      </View>
    );
  }

  const width = 350;
  const chartWidth = width - PADDING_LEFT - PADDING_RIGHT;
  const chartHeight = height - PADDING_TOP - PADDING_BOTTOM;

  const maxSaldo = Math.max(...parcelas.map((p) => p.saldoDevedorCentavos), 1);
  const roundedMax = Math.ceil(maxSaldo / 10000) * 10000;

  const barCount = parcelas.length;
  const barGapRatio = 0.3;
  const totalBarWidth = chartWidth / barCount;
  const barWidth = totalBarWidth * (1 - barGapRatio);
  const barGap = totalBarWidth * barGapRatio;

  // Y-axis ticks
  const yTickCount = 4;
  const yTicks = Array.from(
    { length: yTickCount + 1 },
    (_, i) => (roundedMax / yTickCount) * i,
  );

  const getBarX = (index: number) => PADDING_LEFT + index * totalBarWidth + barGap / 2;
  const getBarHeight = (value: number) => (value / roundedMax) * chartHeight;

  return (
    <View style={styles.container}>
      <Svg width={width} height={height}>
        <G>
          {/* Y-axis grid lines and labels */}
          {yTicks.map((tick) => {
            const y = PADDING_TOP + chartHeight - (tick / roundedMax) * chartHeight;
            return (
              <G key={`ytick-${tick}`}>
                <Line
                  x1={PADDING_LEFT}
                  y1={y}
                  x2={width - PADDING_RIGHT}
                  y2={y}
                  stroke={colors.border}
                  strokeWidth={1}
                  strokeDasharray="4,4"
                />
                <SvgText
                  x={PADDING_LEFT - 8}
                  y={y + 4}
                  fontSize={10}
                  fill={colors.textSecondary}
                  textAnchor="end"
                >
                  {formatYAxisValue(tick)}
                </SvgText>
              </G>
            );
          })}

          {/* Bars */}
          {parcelas.map((parcela, index) => {
            const x = getBarX(index);
            const amortHeight = getBarHeight(parcela.valorAmortizacaoCentavos);
            const jurosHeight = getBarHeight(parcela.valorJurosCentavos);
            const totalHeight = amortHeight + jurosHeight;

            const barBottom = PADDING_TOP + chartHeight;

            return (
              <G key={`bar-${parcela.numero}`}>
                {/* Amortization segment (bottom) */}
                <Rect
                  x={x}
                  y={barBottom - amortHeight}
                  width={barWidth}
                  height={Math.max(amortHeight, 0)}
                  fill={colors.primary}
                  rx={2}
                />
                {/* Juros segment (top, stacked on amortization) */}
                <Rect
                  x={x}
                  y={barBottom - totalHeight}
                  width={barWidth}
                  height={Math.max(jurosHeight, 0)}
                  fill={colors.warning}
                  rx={2}
                />
                {/* X-axis label */}
                <SvgText
                  x={x + barWidth / 2}
                  y={height - 8}
                  fontSize={9}
                  fill={colors.textSecondary}
                  textAnchor="middle"
                >
                  {parcela.numero}
                </SvgText>
              </G>
            );
          })}
        </G>
      </Svg>

      {/* Legend */}
      <View style={styles.legendContainer}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: colors.primary }]} />
          <Text style={[styles.legendText, { color: colors.text }]}>Amortizacao</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: colors.warning }]} />
          <Text style={[styles.legendText, { color: colors.text }]}>Juros</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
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
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
    gap: 24,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 2,
    marginRight: 6,
  },
  legendText: {
    fontSize: 12,
  },
});
