import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Line, G, Circle, Text as SvgText } from 'react-native-svg';
import { useTheme } from '../../providers/ThemeProvider';

interface PontoForecast {
  mes: number;
  ano: number;
  valorCentavos: number;
  tipo: string;
}

interface Props {
  pontos: PontoForecast[];
  height?: number;
}

const PADDING_LEFT = 60;
const PADDING_RIGHT = 16;
const PADDING_TOP = 16;
const PADDING_BOTTOM = 40;

function formatYAxisValue(centavos: number): string {
  const value = centavos / 100;
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}k`;
  }
  return value.toFixed(0);
}

function formatMonthYear(mes: number, ano: number): string {
  const monthNames = [
    'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
    'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez',
  ];
  const monthLabel = monthNames[mes - 1] || `${mes}`;
  const yearShort = String(ano).slice(-2);
  return `${monthLabel}/${yearShort}`;
}

export function ForecastChart({ pontos, height = 200 }: Props) {
  const { colors } = useTheme();

  if (!pontos || pontos.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          Nenhum dado de projecao disponivel
        </Text>
      </View>
    );
  }

  const width = 350;
  const chartWidth = width - PADDING_LEFT - PADDING_RIGHT;
  const chartHeight = height - PADDING_TOP - PADDING_BOTTOM;

  const allValues = pontos.map((p) => p.valorCentavos);
  const maxValue = Math.max(...allValues, 1);
  const minValue = Math.min(...allValues, 0);
  const range = maxValue - minValue || 1;
  const roundedMax = Math.ceil(maxValue / 10000) * 10000;
  const roundedMin = Math.floor(minValue / 10000) * 10000;
  const roundedRange = roundedMax - roundedMin || 1;

  const stepX = pontos.length > 1 ? chartWidth / (pontos.length - 1) : 0;

  const getX = (index: number) => PADDING_LEFT + index * stepX;
  const getY = (value: number) =>
    PADDING_TOP + chartHeight - ((value - roundedMin) / roundedRange) * chartHeight;

  // Separate historical and projection points by their indices
  const historicoIndices: number[] = [];
  const projecaoIndices: number[] = [];

  pontos.forEach((p, i) => {
    if (p.tipo === 'historico') {
      historicoIndices.push(i);
    } else {
      projecaoIndices.push(i);
    }
  });

  // Build path for historical points
  let historicoPath = '';
  if (historicoIndices.length > 0) {
    historicoPath = historicoIndices
      .map((idx, i) => {
        const x = getX(idx);
        const y = getY(pontos[idx].valorCentavos);
        return `${i === 0 ? 'M' : 'L'}${x},${y}`;
      })
      .join(' ');
  }

  // Build path for projection points, connecting from last historical point
  let projecaoPath = '';
  if (projecaoIndices.length > 0) {
    const startPoints: number[] = [];
    // Include the last historical point as the connection bridge
    if (historicoIndices.length > 0) {
      startPoints.push(historicoIndices[historicoIndices.length - 1]);
    }
    startPoints.push(...projecaoIndices);

    projecaoPath = startPoints
      .map((idx, i) => {
        const x = getX(idx);
        const y = getY(pontos[idx].valorCentavos);
        return `${i === 0 ? 'M' : 'L'}${x},${y}`;
      })
      .join(' ');
  }

  // Y-axis ticks
  const yTickCount = 4;
  const yTicks = Array.from(
    { length: yTickCount + 1 },
    (_, i) => roundedMin + ((roundedRange) / yTickCount) * i,
  );

  return (
    <View style={styles.container}>
      <Svg width={width} height={height}>
        <G>
          {/* Y-axis grid lines and labels */}
          {yTicks.map((tick) => {
            const y = getY(tick);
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
          {pontos.map((ponto, index) => {
            const x = getX(index);
            return (
              <SvgText
                key={`xlabel-${index}`}
                x={x}
                y={height - 8}
                fontSize={9}
                fill={colors.textSecondary}
                textAnchor="middle"
              >
                {formatMonthYear(ponto.mes, ponto.ano)}
              </SvgText>
            );
          })}

          {/* Historical line (solid) */}
          {historicoPath !== '' && (
            <Path
              d={historicoPath}
              fill="none"
              stroke={colors.primary}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Projection line (dashed) */}
          {projecaoPath !== '' && (
            <Path
              d={projecaoPath}
              fill="none"
              stroke={colors.primaryLight}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="6,4"
            />
          )}

          {/* Data points */}
          {pontos.map((ponto, index) => (
            <Circle
              key={`dot-${index}`}
              cx={getX(index)}
              cy={getY(ponto.valorCentavos)}
              r={3}
              fill={ponto.tipo === 'historico' ? colors.primary : colors.primaryLight}
            />
          ))}
        </G>
      </Svg>

      {/* Legend */}
      <View style={styles.legendContainer}>
        <View style={styles.legendItem}>
          <View style={[styles.legendLine, { backgroundColor: colors.primary }]} />
          <Text style={[styles.legendText, { color: colors.text }]}>Historico</Text>
        </View>
        <View style={styles.legendItem}>
          <View
            style={[
              styles.legendLine,
              { backgroundColor: colors.primaryLight, borderStyle: 'dashed' },
            ]}
          />
          <Text style={[styles.legendText, { color: colors.text }]}>Projecao</Text>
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
