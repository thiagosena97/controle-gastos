import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { Stack, Link } from 'expo-router';
import { useTheme } from '../../../src/presentation/providers/ThemeProvider';

export default function SettingsScreen() {
  const { colors, isDark, toggle } = useTheme();

  return (
    <>
      <Stack.Screen options={{ title: 'Ajustes', headerStyle: { backgroundColor: colors.headerBg }, headerTintColor: colors.headerText }} />
      <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
        <Link href="/(tabs)/settings/categories" asChild>
          <TouchableOpacity style={[styles.item, { backgroundColor: colors.cardBg, borderBottomColor: colors.border }]}>
            <Text style={[styles.itemIcon]}>🏷️</Text>
            <Text style={[styles.itemText, { color: colors.text }]}>Categorias</Text>
            <Text style={[styles.chevron, { color: colors.textSecondary }]}>{'>'}</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/(tabs)/settings/export" asChild>
          <TouchableOpacity style={[styles.item, { backgroundColor: colors.cardBg, borderBottomColor: colors.border }]}>
            <Text style={[styles.itemIcon]}>📤</Text>
            <Text style={[styles.itemText, { color: colors.text }]}>Exportar Dados</Text>
            <Text style={[styles.chevron, { color: colors.textSecondary }]}>{'>'}</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/(tabs)/settings/profile" asChild>
          <TouchableOpacity style={[styles.item, { backgroundColor: colors.cardBg, borderBottomColor: colors.border }]}>
            <Text style={[styles.itemIcon]}>👤</Text>
            <Text style={[styles.itemText, { color: colors.text }]}>Perfil</Text>
            <Text style={[styles.chevron, { color: colors.textSecondary }]}>{'>'}</Text>
          </TouchableOpacity>
        </Link>

        <View style={[styles.item, { backgroundColor: colors.cardBg, borderBottomColor: colors.border }]}>
          <Text style={[styles.itemIcon]}>🌙</Text>
          <Text style={[styles.itemText, { color: colors.text, flex: 1 }]}>Modo Escuro</Text>
          <Switch
            value={isDark}
            onValueChange={toggle}
            trackColor={{ false: colors.border, true: colors.primaryLight }}
            thumbColor={isDark ? colors.primary : '#f4f3f4'}
          />
        </View>

        <View style={styles.versionContainer}>
          <Text style={[styles.versionText, { color: colors.textSecondary }]}>
            Financas+ v1.0.0
          </Text>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  itemIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  itemText: {
    fontSize: 16,
    flex: 1,
  },
  chevron: {
    fontSize: 18,
    fontWeight: '300',
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  versionText: {
    fontSize: 13,
  },
});
