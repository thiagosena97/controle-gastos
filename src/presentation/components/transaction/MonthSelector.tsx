import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';

interface Props {
  label: string;
  onPrev: () => void;
  onNext: () => void;
}

export function MonthSelector({ label, onPrev, onNext }: Props) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <TouchableOpacity onPress={onPrev} style={styles.arrow}>
        <Text style={[styles.arrowText, { color: colors.primary }]}>◀</Text>
      </TouchableOpacity>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <TouchableOpacity onPress={onNext} style={styles.arrow}>
        <Text style={[styles.arrowText, { color: colors.primary }]}>▶</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderRadius: 8, marginBottom: 12 },
  arrow: { padding: 8 },
  arrowText: { fontSize: 18 },
  label: { fontSize: 16, fontWeight: '600' },
});
