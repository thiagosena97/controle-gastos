import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { useTheme } from '../../providers/ThemeProvider';

export function OfflineBanner() {
  const isOnline = useOnlineStatus();
  const { colors } = useTheme();

  if (isOnline) return null;

  return (
    <View style={[styles.container, { backgroundColor: colors.warning }]}>
      <Text style={styles.text}>Sem conexão com a internet</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 8, paddingHorizontal: 16, alignItems: 'center' },
  text: { color: '#fff', fontSize: 13, fontWeight: '600' },
});
