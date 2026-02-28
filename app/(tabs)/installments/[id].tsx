import React, { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ScreenContainer } from '../../../src/presentation/components/layout/ScreenContainer';
import { Card } from '../../../src/presentation/components/ui/Card';
import { Button } from '../../../src/presentation/components/ui/Button';
import { LoadingSpinner } from '../../../src/presentation/components/ui/LoadingSpinner';
import { AmortizationTable } from '../../../src/presentation/components/installment/AmortizationTable';
import { DebtDecreasingChart } from '../../../src/presentation/components/charts/DebtDecreasingChart';
import { useInstallmentStore } from '../../../src/presentation/stores/useInstallmentStore';
import { useTheme } from '../../../src/presentation/providers/ThemeProvider';

function formatBRL(centavos: number): string {
  return (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export default function InstallmentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { installments, simulation, isLoading, error, getAmortizationTable, remove, clearSimulation, clearError } =
    useInstallmentStore();

  const installment = installments.find((i) => i.id === id);

  useEffect(() => {
    if (id) {
      getAmortizationTable(id);
    }
    return () => {
      clearSimulation();
      clearError();
    };
  }, [id]);

  const handleDelete = () => {
    Alert.alert('Excluir Parcelamento', 'Tem certeza que deseja excluir este parcelamento?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          if (!id) return;
          const success = await remove(id);
          if (success) {
            router.back();
          }
        },
      },
    ]);
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Detalhe do Parcelamento',
          headerStyle: { backgroundColor: '#4f46e5' },
          headerTintColor: '#fff',
        }}
      />
      <ScreenContainer safe={false}>
        <ScrollView
          style={[styles.scrollView, { backgroundColor: colors.background }]}
          contentContainerStyle={styles.contentContainer}
        >
          {installment && (
            <Card>
              <Text style={[styles.title, { color: colors.text }]}>{installment.descricao}</Text>

              <View style={styles.infoRow}>
                <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Valor Total</Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {formatBRL(installment.valorTotalCentavos)}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Parcelas</Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {installment.numeroParcelas}x
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
                  Taxa de Juros
                </Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {(installment.taxaJurosPontoBase / 100).toFixed(2)}%
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
                  Tipo de Juros
                </Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {installment.tipoJuros === 'composto' ? 'Composto' : 'Simples'}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Modelo</Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {installment.modeloAmortizacao}
                </Text>
              </View>
            </Card>
          )}

          {isLoading && <LoadingSpinner />}

          {error && (
            <Card>
              <Text style={[styles.errorText, { color: colors.error }]}>{error}</Text>
            </Card>
          )}

          {simulation && (
            <>
              <Card>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Resumo
                </Text>
                <View style={styles.summaryRow}>
                  <View style={styles.summaryItem}>
                    <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
                      Total Pago
                    </Text>
                    <Text style={[styles.summaryValue, { color: colors.text }]}>
                      {formatBRL(simulation.totalPagoCentavos)}
                    </Text>
                  </View>
                  <View style={styles.summaryItem}>
                    <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
                      Total Juros
                    </Text>
                    <Text style={[styles.summaryValue, { color: colors.error }]}>
                      {formatBRL(simulation.totalJurosCentavos)}
                    </Text>
                  </View>
                </View>
              </Card>

              <Card>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Tabela de Amortizacao
                </Text>
                <AmortizationTable parcelas={simulation.parcelas} />
              </Card>

              <Card>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Evolucao da Divida
                </Text>
                <DebtDecreasingChart parcelas={simulation.parcelas} />
              </Card>
            </>
          )}

          <View style={styles.deleteSection}>
            <Button
              title="Excluir"
              onPress={handleDelete}
              variant="danger"
              loading={isLoading}
            />
          </View>
        </ScrollView>
      </ScreenContainer>
    </>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e7eb',
  },
  infoLabel: {
    fontSize: 14,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 13,
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  errorText: {
    fontSize: 14,
    textAlign: 'center',
  },
  deleteSection: {
    marginTop: 16,
  },
});
