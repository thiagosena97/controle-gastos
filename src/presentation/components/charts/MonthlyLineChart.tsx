import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Line, G, Text as SvgText } from 'react-native-svg';
import { useTheme } from '../../providers/ThemeProvider';

interface MonthlyData {
  label: string;
  receitasCentavos: number;
  despesasCentavos: number;
}

interface Props {
  data: MonthlyData[];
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

function buildLinePath(
  points: number[],
  maxValue: number,
  chartWidth: number,
  chartHeight: number,
  count: number,
): string {
  if (count === 0) return '';

  const stepX = count > 1 ? chartWidth / (count - 1) : 0;

  return points
    .map((value, index) => {
      const x = PADDING_LEFT + index * stepX;
      const y = PADDING_TOP + chartHeight - (maxValue > 0 ? (value / maxValue) * chartHeight : 0);
      return `${index === 0 ? 'M' : 'L'}${x},${y}`;
    })
    .join(' ');
}

export function MonthlyLineChart({ data, height = 200 }: Props) {
  const { colors } = useTheme();

  if (!data || data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          Nenhum dado mensal disponivel
        </Text>
      </View>
    );
  }

  const width = 350;
  const chartWidth = width - PADDING_LEFT - PADDING_RIGHT;
  const chartHeight = height - PADDING_TOP - PADDING_BOTTOM;

  const allValues = data.flatMap((d) => [d.receitasCentavos, d.despesasCentavos]);
  const maxValue = Math.max(...allValues, 1);
  const roundedMax = Math.ceil(maxValue / 10000) * 10000;

  const receitaPath = buildLinePath(
    data.map((d) => d.receitasCentavos),
    roundedMax,
    chartWidth,
    chartHeight,
    data.length,
  );

  const despesaPath = buildLinePath(
    data.map((d) => d.despesasCentavos),
    roundedMax,
    chartWidth,
    chartHeight,
    data.length,
  );

  const yTickCount = 4;
  const yTicks = Array.from({ length: yTickCount + 1 }, (_, i) => (roundedMax / yTickCount) * i);
  const stepX = data.length > 1 ? chartWidth / (data.length - 1) : 0;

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

          {/* X-axis labels */}
          {data.map((item, index) => {
            const x = PADDING_LEFT + index * stepX;
            return (
              <SvgText
                key={`xlabel-${index}`}
                x={x}
                y={height - 6}
                fontSize={10}
                fill={colors.textSecondary}
                textAnchor="middle"
              >
                {item.label}
              </SvgText>
            );
          })}

          {/* Receita line */}
          {receitaPath && (
            <Path
              d={receitaPath}
              fill="none"
              stroke={colors.receita}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Despesa line */}
          {despesaPath && (
            <Path
              d={despesaPath}
              fill="none"
              stroke={colors.despesa}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </G>
      </Svg>

      {/* Legend */}
      <View style={styles.legendContainer}>
        <View style={styles.legendItem}>
          <View style={[styles.legendLine, { backgroundColor: colors.receita }]} />
          <Text style={[styles.legendText, { color: colors.text }]}>Receitas</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendLine, { backgroundColor: colors.despesa }]} />
          <Text style={[styles.legendText, { color: colors.text }]}>Despesas</Text>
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
  legendLine: {
    width: 16,
    height: 3,
    borderRadius: 2,
    marginRight: 6,
  },
  legendText: {
    fontSize: 12,
  },
});
