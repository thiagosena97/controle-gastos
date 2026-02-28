import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { useInstallmentStore } from '../../stores/useInstallmentStore';
import { useAuthStore } from '../../stores/useAuthStore';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { AmortizationTable } from './AmortizationTable';
import { DebtDecreasingChart } from '../charts/DebtDecreasingChart';
import { CreateInstallmentDTO } from '../../../application/dto';

type TipoJuros = 'simples' | 'composto';
type ModeloAmortizacao = 'PRICE' | 'SAC' | 'personalizado';

function formatBRL(centavos: number): string {
  return (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function InstallmentSimulator() {
  const { colors } = useTheme();
  const { user } = useAuthStore();
  const { simulation, isLoading, simulate, clearSimulation, clearError } = useInstallmentStore();

  const [descricao, setDescricao] = useState('');
  const [valorTotal, setValorTotal] = useState('');
  const [numeroParcelas, setNumeroParcelas] = useState('');
  const [taxaJuros, setTaxaJuros] = useState('');
  const [tipoJuros, setTipoJuros] = useState<TipoJuros>('composto');
  const [modeloAmortizacao, setModeloAmortizacao] = useState<ModeloAmortizacao>('PRICE');

  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasSimulated = useRef(false);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearSimulation();
      clearError();
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  // Auto re-simulate when taxa de juros changes (after initial simulation)
  useEffect(() => {
    if (!hasSimulated.current || !taxaJuros) return;

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      handleSimulate();
    }, 500);

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [taxaJuros]);

  const buildDTO = useCallback((): CreateInstallmentDTO | null => {
    if (!user) {
      Alert.alert('Erro', 'Utilizador nao autenticado.');
      return null;
    }

    const valor = parseFloat(valorTotal.replace(',', '.'));
    const parcelas = parseInt(numeroParcelas, 10);
    const taxa = parseFloat(taxaJuros.replace(',', '.'));

    if (!descricao.trim()) {
      Alert.alert('Erro', 'Informe a descricao.');
      return null;
    }
    if (isNaN(valor) || valor <= 0) {
      Alert.alert('Erro', 'Informe um valor total valido.');
      return null;
    }
    if (isNaN(parcelas) || parcelas <= 0) {
      Alert.alert('Erro', 'Informe o numero de parcelas.');
      return null;
    }
    if (isNaN(taxa) || taxa < 0) {
      Alert.alert('Erro', 'Informe uma taxa de juros valida.');
      return null;
    }

    return {
      userId: user.id,
      descricao: descricao.trim(),
      valorTotalCentavos: Math.round(valor * 100),
      numeroParcelas: parcelas,
      taxaJurosPontoBase: Math.round(taxa * 100),
      tipoJuros,
      modeloAmortizacao,
    };
  }, [user, descricao, valorTotal, numeroParcelas, taxaJuros, tipoJuros, modeloAmortizacao]);

  const handleSimulate = useCallback(() => {
    const dto = buildDTO();
    if (!dto) return;
    hasSimulated.current = true;
    simulate(dto);
  }, [buildDTO, simulate]);

  const renderToggleGroup = <T extends string>(
    options: { label: string; value: T }[],
    selected: T,
    onSelect: (value: T) => void,
  ) => (
    <View style={styles.toggleGroup}>
      {options.map((option) => {
        const isSelected = option.value === selected;
        return (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.toggleButton,
              {
                backgroundColor: isSelected ? colors.primary : colors.surface,
                borderColor: isSelected ? colors.primary : colors.border,
              },
            ]}
            onPress={() => onSelect(option.value)}
          >
            <Text
              style={[
                styles.toggleText,
                { color: isSelected ? '#fff' : colors.text },
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.title, { color: colors.text }]}>Simulador de Parcelas</Text>

      <Card>
        <Input
          label="Descricao"
          value={descricao}
          onChangeText={setDescricao}
          placeholder="Ex: Financiamento do carro"
        />

        <Input
          label="Valor Total (R$)"
          value={valorTotal}
          onChangeText={setValorTotal}
          placeholder="Ex: 50000.00"
          keyboardType="decimal-pad"
        />

        <Input
          label="Numero de Parcelas"
          value={numeroParcelas}
          onChangeText={setNumeroParcelas}
          placeholder="Ex: 48"
          keyboardType="number-pad"
        />

        <Input
          label="Taxa de Juros (%)"
          value={taxaJuros}
          onChangeText={setTaxaJuros}
          placeholder="Ex: 1.5"
          keyboardType="decimal-pad"
        />

        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Tipo de Juros</Text>
          {renderToggleGroup(
            [
              { label: 'Simples', value: 'simples' as TipoJuros },
              { label: 'Composto', value: 'composto' as TipoJuros },
            ],
            tipoJuros,
            setTipoJuros,
          )}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
            Modelo de Amortizacao
          </Text>
          {renderToggleGroup(
            [
              { label: 'PRICE', value: 'PRICE' as ModeloAmortizacao },
              { label: 'SAC', value: 'SAC' as ModeloAmortizacao },
              { label: 'Personalizado', value: 'personalizado' as ModeloAmortizacao },
            ],
            modeloAmortizacao,
            setModeloAmortizacao,
          )}
        </View>

        <Button
          title="Simular"
          onPress={handleSimulate}
          loading={isLoading}
          disabled={isLoading}
        />
      </Card>

      {isLoading && !simulation && <LoadingSpinner />}

      {simulation && (
        <>
          <Card style={styles.summaryCard}>
            <Text style={[styles.summaryTitle, { color: colors.text }]}>Resumo da Simulacao</Text>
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
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Tabela de Amortizacao</Text>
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  toggleGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  toggleText: {
    fontSize: 13,
    fontWeight: '600',
  },
  summaryCard: {
    marginTop: 8,
  },
  summaryTitle: {
    fontSize: 18,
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
});
