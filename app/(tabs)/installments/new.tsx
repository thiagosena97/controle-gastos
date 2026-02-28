import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useTheme } from '../../../src/presentation/providers/ThemeProvider';
import { useInstallmentStore } from '../../../src/presentation/stores/useInstallmentStore';
import { useAuthStore } from '../../../src/presentation/stores/useAuthStore';
import { Input } from '../../../src/presentation/components/ui/Input';
import { Button } from '../../../src/presentation/components/ui/Button';

const TIPOS_JUROS = ['simples', 'composto'] as const;
const MODELOS_AMORTIZACAO = ['PRICE', 'SAC', 'personalizado'] as const;

export default function NewInstallmentScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const { create, isLoading, error, clearError } = useInstallmentStore();

  const [descricao, setDescricao] = useState('');
  const [valorTotal, setValorTotal] = useState('');
  const [numeroParcelas, setNumeroParcelas] = useState('');
  const [taxaJuros, setTaxaJuros] = useState('');
  const [tipoJuros, setTipoJuros] = useState<typeof TIPOS_JUROS[number]>('composto');
  const [modeloAmortizacao, setModeloAmortizacao] = useState<typeof MODELOS_AMORTIZACAO[number]>('PRICE');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!descricao.trim()) newErrors.descricao = 'Informe a descricao';
    if (!valorTotal.trim() || isNaN(parseFloat(valorTotal.replace(',', '.')))) {
      newErrors.valorTotal = 'Informe um valor valido';
    }
    if (!numeroParcelas.trim() || isNaN(parseInt(numeroParcelas)) || parseInt(numeroParcelas) < 1) {
      newErrors.numeroParcelas = 'Informe o numero de parcelas';
    }
    if (!taxaJuros.trim() || isNaN(parseFloat(taxaJuros.replace(',', '.')))) {
      newErrors.taxaJuros = 'Informe a taxa de juros';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!user?.id) return;
    if (!validate()) return;

    const valorReais = parseFloat(valorTotal.replace(',', '.'));
    const valorCentavos = Math.round(valorReais * 100);
    const taxaPercent = parseFloat(taxaJuros.replace(',', '.'));
    const taxaPontoBase = Math.round(taxaPercent * 100);

    const success = await create({
      userId: user.id,
      descricao: descricao.trim(),
      valorTotalCentavos: valorCentavos,
      numeroParcelas: parseInt(numeroParcelas),
      taxaJurosPontoBase: taxaPontoBase,
      tipoJuros,
      modeloAmortizacao,
    });

    if (success) {
      router.back();
    }
  };

  React.useEffect(() => {
    if (error) {
      Alert.alert('Erro', error, [{ text: 'OK', onPress: clearError }]);
    }
  }, [error]);

  return (
    <>
      <Stack.Screen options={{ title: 'Novo Parcelamento', headerStyle: { backgroundColor: colors.headerBg }, headerTintColor: colors.headerText }} />
      <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
        <Input
          label="Descricao"
          placeholder="Ex: Notebook, Celular..."
          value={descricao}
          onChangeText={setDescricao}
          error={errors.descricao}
        />

        <Input
          label="Valor Total (R$)"
          placeholder="0,00"
          value={valorTotal}
          onChangeText={setValorTotal}
          keyboardType="decimal-pad"
          error={errors.valorTotal}
        />

        <Input
          label="Numero de Parcelas"
          placeholder="12"
          value={numeroParcelas}
          onChangeText={setNumeroParcelas}
          keyboardType="number-pad"
          error={errors.numeroParcelas}
        />

        <Input
          label="Taxa de Juros (% ao mes)"
          placeholder="1,99"
          value={taxaJuros}
          onChangeText={setTaxaJuros}
          keyboardType="decimal-pad"
          error={errors.taxaJuros}
        />

        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>Tipo de Juros</Text>
        <View style={styles.toggleRow}>
          {TIPOS_JUROS.map((tipo) => (
            <TouchableOpacity
              key={tipo}
              style={[
                styles.toggleButton,
                {
                  backgroundColor: tipoJuros === tipo ? colors.primary : colors.surface,
                  borderColor: tipoJuros === tipo ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setTipoJuros(tipo)}
            >
              <Text
                style={[
                  styles.toggleText,
                  { color: tipoJuros === tipo ? '#fff' : colors.text },
                ]}
              >
                {tipo === 'simples' ? 'Simples' : 'Composto'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>Modelo de Amortizacao</Text>
        <View style={styles.toggleRow}>
          {MODELOS_AMORTIZACAO.map((modelo) => (
            <TouchableOpacity
              key={modelo}
              style={[
                styles.toggleButton,
                {
                  backgroundColor: modeloAmortizacao === modelo ? colors.primary : colors.surface,
                  borderColor: modeloAmortizacao === modelo ? colors.primary : colors.border,
                },
              ]}
              onPress={() => setModeloAmortizacao(modelo)}
            >
              <Text
                style={[
                  styles.toggleText,
                  { color: modeloAmortizacao === modelo ? '#fff' : colors.text },
                ]}
              >
                {modelo === 'personalizado' ? 'Custom' : modelo}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.submitArea}>
          <Button
            title="Criar Parcelamento"
            onPress={handleSubmit}
            loading={isLoading}
            disabled={isLoading}
          />
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingBottom: 40,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '600',
  },
  submitArea: {
    marginTop: 12,
  },
});
