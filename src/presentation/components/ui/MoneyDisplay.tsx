import React from 'react';
import { Text, TextStyle } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';

interface Props {
  cents: number;
  size?: 'small' | 'medium' | 'large';
  colorize?: boolean;
  style?: TextStyle;
}

export function MoneyDisplay({ cents, size = 'medium', colorize = false, style }: Props) {
  const { colors } = useTheme();

  const formatted = (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const fontSize = size === 'large' ? 28 : size === 'small' ? 14 : 20;
  const fontWeight = size === 'large' ? 'bold' : '600';

  let color = colors.text;
  if (colorize) {
    color = cents > 0 ? colors.receita : cents < 0 ? colors.despesa : colors.text;
  }

  return <Text style={[{ fontSize, fontWeight: fontWeight as any, color }, style]}>{formatted}</Text>;
}
