import React, { useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { Stack, Link, useRouter } from 'expo-router';
import { useTheme } from '../../../src/presentation/providers/ThemeProvider';
import { useInstallmentStore } from '../../../src/presentation/stores/useInstallmentStore';
import { useAuthStore } from '../../../src/presentation/stores/useAuthStore';
import { Card } from '../../../src/presentation/components/ui/Card';
import { MoneyDisplay } from '../../../src/presentation/components/ui/MoneyDisplay';
import { LoadingSpinner } from '../../../src/presentation/components/ui/LoadingSpinner';
import { EmptyState } from '../../../src/presentation/components/ui/EmptyState';
import { InstallmentDTO } from '../../../src/application/dto';

function formatJurosLabel(tipo: string): string {
  return tipo === 'composto' ? 'Juros Compostos' : 'Juros Simples';
}

function formatModeloLabel(modelo: string): string {
  if (modelo === 'PRICE') return 'PRICE';
  if (modelo === 'SAC') return 'SAC';
  return 'Personalizado';
}

export default function InstallmentsScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const { installments, isLoading, error, load, remove, clearError } = useInstallmentStore();

  useEffect(() => {
    if (user?.id) {
      load(user.id);
    }
  }, [user?.id]);

  useEffect(() => {
    if (error) {
      Alert.alert('Erro', error, [{ text: 'OK', onPress: clearError }]);
    }
  }, [error]);

  const handleDelete = useCallback((id: string, descricao: string) => {
    Alert.alert(
      'Excluir Parcelamento',
      `Deseja excluir "${descricao}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Excluir', style: 'destructive', onPress: () => remove(id) },
      ]
    );
  }, [remove]);

  const renderItem = useCallback(({ item }: { item: InstallmentDTO }) => (
    <TouchableOpacity
      onPress={() => router.push(`/(tabs)/installments/${item.id}` as any)}
      onLongPress={() => handleDelete(item.id, item.descricao)}
    >
      <Card>
        <Text style={[styles.itemTitle, { color: colors.text }]} numberOfLines={1}>
          {item.descricao}
        </Text>
        <View style={styles.itemRow}>
          <Text style={[styles.itemLabel, { color: colors.textSecondary }]}>Valor Total:</Text>
          <MoneyDisplay cents={item.valorTotalCentavos} size="small" />
        </View>
        <View style={styles.itemRow}>
          <Text style={[styles.itemLabel, { color: colors.textSecondary }]}>Parcelas:</Text>
          <Text style={[styles.itemValue, { color: colors.text }]}>{item.numeroParcelas}x</Text>
        </View>
        <View style={styles.itemRow}>
          <Text style={[styles.itemLabel, { color: colors.textSecondary }]}>Juros:</Text>
          <Text style={[styles.itemValue, { color: colors.text }]}>
            {(item.taxaJurosPontoBase / 100).toFixed(2)}% ({formatJurosLabel(item.tipoJuros)})
          </Text>
        </View>
        <View style={styles.itemRow}>
          <Text style={[styles.itemLabel, { color: colors.textSecondary }]}>Modelo:</Text>
          <Text style={[styles.itemValue, { color: colors.text }]}>
            {formatModeloLabel(item.modeloAmortizacao)}
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  ), [colors, router, handleDelete]);

  if (isLoading && installments.length === 0) {
    return (
      <>
        <Stack.Screen options={{ title: 'Parcelamentos', headerStyle: { backgroundColor: colors.headerBg }, headerTintColor: colors.headerText }} />
        <View style={[styles.container, { backgroundColor: colors.background }]}>
          <LoadingSpinner fullScreen />
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: 'Parcelamentos', headerStyle: { backgroundColor: colors.headerBg }, headerTintColor: colors.headerText }} />
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {installments.length === 0 ? (
          <EmptyState message="Nenhum parcelamento registrado" icon="📋" />
        ) : (
          <FlatList
            data={installments}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
        )}

        <View style={styles.bottomActions}>
          <Link href="/(tabs)/installments/simulator" asChild>
            <TouchableOpacity style={[styles.simulatorButton, { backgroundColor: colors.surface, borderColor: colors.primary }]}>
              <Text style={[styles.simulatorText, { color: colors.primary }]}>Simulador</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/(tabs)/installments/new" asChild>
            <TouchableOpacity style={[styles.fab, { backgroundColor: colors.primary }]}>
              <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: 16,
    paddingBottom: 100,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  itemLabel: {
    fontSize: 13,
  },
  itemValue: {
    fontSize: 13,
    fontWeight: '500',
  },
  bottomActions: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    alignItems: 'flex-end',
    gap: 12,
  },
  simulatorButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1.5,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  simulatorText: {
    fontSize: 14,
    fontWeight: '600',
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  fabText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
});
