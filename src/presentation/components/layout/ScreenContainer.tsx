import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../providers/ThemeProvider';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
  safe?: boolean;
}

export function ScreenContainer({ children, style, safe = true }: Props) {
  const { colors } = useTheme();
  const Container = safe ? SafeAreaView : View;

  return (
    <Container style={[styles.container, { backgroundColor: colors.background }, style]}>
      {children}
    </Container>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
