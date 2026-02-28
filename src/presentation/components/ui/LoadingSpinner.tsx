import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';

interface Props {
  fullScreen?: boolean;
}

export function LoadingSpinner({ fullScreen = false }: Props) {
  const { colors } = useTheme();

  if (fullScreen) {
    return (
      <View style={styles.fullScreen}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }
  return <ActivityIndicator size="small" color={colors.primary} style={styles.inline} />;
}

const styles = StyleSheet.create({
  fullScreen: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  inline: { padding: 16 },
});
