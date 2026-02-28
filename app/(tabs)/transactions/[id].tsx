import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useTheme } from '../../../src/presentation/providers/ThemeProvider';
import { useAuthStore } from '../../../src/presentation/stores/useAuthStore';
import { useTransactionStore } from '../../../src/presentation/stores/useTransactionStore';
import { useCategoryStore } from '../../../src/presentation/stores/useCategoryStore';
import { ScreenContainer } from '../../../src/presentation/components/layout/ScreenContainer';
import { Button } from '../../../src/presentation/components/ui/Button';
import { Input } from '../../../src/presentation/components/ui/Input';
import { LoadingSpinner } from '../../../src/presentation/components/ui/LoadingSpinner';

export default function TransactionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const user = useAuthStore((s) => s.user);
  const { transactions, update, remove, isLoading, error, clearError } = useTransactionStore();
  const { categories, load: loadCategories } = useCategoryStore();

  const transaction = useMemo(
    () => transactions.find((t) => t.id === id),
    [transactions, id]
  );

  const [tipo, setTipo] = useState<'despesa' | 'receita'>('despesa');
  const [valorReais, setValorReais] = useState('');
  const [categoriaId, setCategoriaId] = useState('');
  const [descricao, setDescricao] = useState('');
  const [data, setData] = useState('');
  const [recorrente, setRecorrente] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (user?.id) {
      loadCategories(user.id);
    }
  }, [user?.id]);

  useEffect(() => {
    if (transaction) {
      setTipo(transaction.tipo as 'despesa' | 'receita');
      setValorReais((transaction.valorCentavos / 100).toFixed(2));
      setCategoriaId(transaction.categoriaId);
      setDescricao(transaction.descricao);
      setData(transaction.data);
      setRecorrente(transaction.recorrente);
    }
  }, [transaction]);

  useEffect(() => {
    return () => clearError();
  }, []);

  const handleUpdate = async () => {
    setFormError(null);

    if (!valorReais.trim()) {
      setFormError('Informe o valor');
      return;
    }

    const parsed = parseFloat(valorReais.replace(',', '.'));
    if (isNaN(parsed) || parsed <= 0) {
      setFormError('Valor invalido');
      return;
    }

    if (!categoriaId) {
      setFormError('Selecione uma categoria');
      return;
    }

    if (!descricao.trim()) {
      setFormError('Informe uma descricao');
      return;
    }

    if (!data.trim()) {
      setFormError('Informe a data');
      return;
    }

    if (!id) return;

    const valorCentavos = Math.round(parsed * 100);

    const success = await update({
      id,
      tipo,
      valorCentavos,
      categoriaId,
      descricao: descricao.trim(),
      data,
      recorrente,
    });

    if (success) {
      router.back();
    }
  };

  const handleDelete = () => {
    if (!id) return;

    Alert.alert(
      'Excluir Transacao',
      'Tem certeza que deseja excluir esta transacao? Esta acao nao pode ser desfeita.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            const success = await remove(id);
            if (success) {
              router.back();
            }
          },
        },
      ]
    );
  };

  if (!transaction) {
    return (
      <>
        <Stack.Screen
          options={{
            title: 'Transacao',
            headerStyle: { backgroundColor: colors.headerBg },
            headerTintColor: colors.headerText,
          }}
        />
        <ScreenContainer safe={false}>
          <View style={[styles.centered, { backgroundColor: colors.background }]}>
            <Text style={[styles.notFound, { color: colors.textSecondary }]}>
              Transacao nao encontrada
            </Text>
            <Button title="Voltar" onPress={() => router.back()} variant="outline" style={styles.backButton} />
          </View>
        </ScreenContainer>
      </>
    );
  }

  const displayError = formError || error;

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Editar Transacao',
          headerStyle: { backgroundColor: colors.headerBg },
          headerTintColor: colors.headerText,
        }}
      />
      <ScreenContainer safe={false}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView
            style={[styles.flex, { backgroundColor: colors.background }]}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            {displayError ? (
              <View style={[styles.errorBox, { backgroundColor: colors.error + '15', borderColor: colors.error }]}>
                <Text style={[styles.errorText, { color: colors.error }]}>{displayError}</Text>
              </View>
            ) : null}

            {/* Tipo toggle */}
            <Text style={[styles.label, { color: colors.textSecondary }]}>Tipo</Text>
            <View style={styles.tipoRow}>
              <TouchableOpacity
                style={[
                  styles.tipoButton,
                  {
                    backgroundColor: tipo === 'despesa' ? colors.despesa : colors.surface,
                    borderColor: colors.despesa,
                  },
                ]}
                onPress={() => setTipo('despesa')}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.tipoText,
                    { color: tipo === 'despesa' ? '#fff' : colors.despesa },
                  ]}
                >
                  Despesa
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.tipoButton,
                  {
                    backgroundColor: tipo === 'receita' ? colors.receita : colors.surface,
                    borderColor: colors.receita,
                  },
                ]}
                onPress={() => setTipo('receita')}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.tipoText,
                    { color: tipo === 'receita' ? '#fff' : colors.receita },
                  ]}
                >
                  Receita
                </Text>
              </TouchableOpacity>
            </View>

            {/* Valor */}
            <Input
              label="Valor (R$)"
              value={valorReais}
              onChangeText={setValorReais}
              placeholder="0,00"
              keyboardType="numeric"
            />

            {/* Descricao */}
            <Input
              label="Descricao"
              value={descricao}
              onChangeText={setDescricao}
              placeholder="Ex: Supermercado, Salario..."
            />

            {/* Data */}
            <Input
              label="Data (AAAA-MM-DD)"
              value={data}
              onChangeText={setData}
              placeholder="2026-02-28"
            />

            {/* Categoria */}
            <Text style={[styles.label, { color: colors.textSecondary }]}>Categoria</Text>
            {categories.length === 0 ? (
              <Text style={[styles.noCat, { color: colors.textSecondary }]}>
                Nenhuma categoria cadastrada
              </Text>
            ) : (
              <View style={styles.categoryList}>
                {categories.map((cat) => {
                  const selected = categoriaId === cat.id;
                  return (
                    <TouchableOpacity
                      key={cat.id}
                      style={[
                        styles.categoryItem,
                        {
                          backgroundColor: selected ? colors.primary + '15' : colors.surface,
                          borderColor: selected ? colors.primary : colors.border,
                        },
                      ]}
                      onPress={() => setCategoriaId(cat.id)}
                      activeOpacity={0.7}
                    >
                      <View style={[styles.categoryDot, { backgroundColor: cat.cor }]} />
                      <Text
                        style={[
                          styles.categoryName,
                          { color: selected ? colors.primary : colors.text },
                        ]}
                        numberOfLines={1}
                      >
                        {cat.nome}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}

            {/* Recorrente */}
            <View style={styles.switchRow}>
              <Text style={[styles.switchLabel, { color: colors.text }]}>Recorrente</Text>
              <Switch
                value={recorrente}
                onValueChange={setRecorrente}
                trackColor={{ false: colors.border, true: colors.primary + '80' }}
                thumbColor={recorrente ? colors.primary : colors.surface}
              />
            </View>

            {/* Actions */}
            <Button
              title="Salvar Alteracoes"
              onPress={handleUpdate}
              loading={isLoading}
              style={styles.updateButton}
            />

            <Button
              title="Excluir Transacao"
              onPress={handleDelete}
              variant="danger"
              disabled={isLoading}
              style={styles.deleteButton}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </ScreenContainer>
    </>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  notFound: {
    fontSize: 16,
    marginBottom: 16,
  },
  backButton: {
    width: 160,
  },
  errorBox: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 16,
  },
  errorText: {
    fontSize: 14,
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  tipoRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  tipoButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  tipoText: {
    fontSize: 15,
    fontWeight: '600',
  },
  noCat: {
    fontSize: 14,
    marginBottom: 16,
    fontStyle: 'italic',
  },
  categoryList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  categoryDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '500',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    paddingVertical: 8,
  },
  switchLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  updateButton: {
    marginBottom: 12,
  },
  deleteButton: {
    marginBottom: 16,
  },
});
