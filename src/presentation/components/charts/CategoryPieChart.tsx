import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';
import { useTheme } from '../../providers/ThemeProvider';

interface CategoryData {
  categoriaId: string;
  nome: string;
  cor: string;
  totalCentavos: number;
}

interface Props {
  data: CategoryData[];
  size?: number;
}

export function CategoryPieChart({ data, size = 200 }: Props) {
  const { colors } = useTheme();

  if (!data || data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          Nenhum dado de categoria disponivel
        </Text>
      </View>
    );
  }

  const total = data.reduce((sum, item) => sum + item.totalCentavos, 0);

  if (total === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          Nenhum gasto registrado
        </Text>
      </View>
    );
  }

  const center = size / 2;
  const radius = size * 0.35;
  const strokeWidth = size * 0.15;
  const circumference = 2 * Math.PI * radius;

  let accumulatedOffset = 0;

  const segments = data.map((item) => {
    const percentage = item.totalCentavos / total;
    const dashLength = circumference * percentage;
    const dashGap = circumference - dashLength;
    const rotation = (accumulatedOffset / total) * 360 - 90;

    accumulatedOffset += item.totalCentavos;

    return {
      ...item,
      percentage,
      dashArray: `${dashLength} ${dashGap}`,
      rotation,
    };
  });

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        <G>
          {segments.map((segment) => (
            <Circle
              key={segment.categoriaId}
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              stroke={segment.cor}
              strokeWidth={strokeWidth}
              strokeDasharray={segment.dashArray}
              strokeDashoffset={0}
              rotation={segment.rotation}
              origin={`${center}, ${center}`}
            />
          ))}
        </G>
      </Svg>

      <View style={styles.legendContainer}>
        {segments.map((segment) => (
          <View key={segment.categoriaId} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: segment.cor }]} />
            <Text style={[styles.legendText, { color: colors.text }]}>
              {segment.nome}
            </Text>
            <Text style={[styles.legendPercentage, { color: colors.textSecondary }]}>
              {(segment.percentage * 100).toFixed(1)}%
            </Text>
          </View>
        ))}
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
    marginTop: 16,
    width: '100%',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  legendText: {
    fontSize: 13,
    flex: 1,
  },
  legendPercentage: {
    fontSize: 13,
    fontWeight: '600',
  },
});
