import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { Stack } from 'expo-router';
import { useTheme } from '../../../src/presentation/providers/ThemeProvider';
import { useBudgetStore } from '../../../src/presentation/stores/useBudgetStore';
import { useCategoryStore } from '../../../src/presentation/stores/useCategoryStore';
import { useAuthStore } from '../../../src/presentation/stores/useAuthStore';
import { useMonthFilter } from '../../../src/presentation/hooks/useMonthFilter';
import { Card } from '../../../src/presentation/components/ui/Card';
import { MoneyDisplay } from '../../../src/presentation/components/ui/MoneyDisplay';
import { Input } from '../../../src/presentation/components/ui/Input';
import { Button } from '../../../src/presentation/components/ui/Button';
import { LoadingSpinner } from '../../../src/presentation/components/ui/LoadingSpinner';
import { EmptyState } from '../../../src/presentation/components/ui/EmptyState';
import { BudgetProgressBar } from '../../../src/presentation/components/charts/BudgetProgressBar';
import { BudgetDTO } from '../../../src/application/dto';

export default function BudgetsScreen() {
  const { colors } = useTheme();
  const user = useAuthStore((s) => s.user);
  const { budgets, alerts, isLoading, error, load, create, checkAlerts, clearError } = useBudgetStore();
  const { categories, load: loadCategories } = useCategoryStore();
  const { mes, ano, label, nextMonth, prevMonth } = useMonthFilter();

  const [showForm, setShowForm] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [limiteInput, setLimiteInput] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (user?.id) {
      loadCategories(user.id);
    }
  }, [user?.id]);

  useEffect(() => {
    if (user?.id) {
      load(user.id, mes, ano);
      checkAlerts(user.id, mes, ano);
    }
  }, [user?.id, mes, ano]);

  useEffect(() => {
    if (error) {
      Alert.alert('Erro', error, [{ text: 'OK', onPress: clearError }]);
    }
  }, [error]);

  const getCategoryName = useCallback((categoriaId: string) => {
    const cat = categories.find((c) => c.id === categoriaId);
    return cat?.nome ?? 'Categoria';
  }, [categories]);

  const getCategoryColor = useCallback((categoriaId: string) => {
    const cat = categories.find((c) => c.id === categoriaId);
    return cat?.cor ?? colors.primary;
  }, [categories, colors]);

  const getAlertForBudget = useCallback((budgetId: string) => {
    return alerts.find((a) => a.budgetId === budgetId);
  }, [alerts]);

  const handleCreateBudget = async () => {
    if (!user?.id) return;
    if (!selectedCategoryId) {
      setFormError('Selecione uma categoria');
      return;
    }
    const valor = parseFloat(limiteInput.replace(',', '.'));
    if (isNaN(valor) || valor <= 0) {
      setFormError('Informe um limite valido');
      return;
    }

    setFormError('');
    const limiteCentavos = Math.round(valor * 100);
    const success = await create({
      userId: user.id,
      categoriaId: selectedCategoryId,
      limiteCentavos,
      mes,
      ano,
    });

    if (success) {
      setShowForm(false);
      setSelectedCategoryId(null);
      setLimiteInput('');
      checkAlerts(user.id, mes, ano);
    }
  };

  const availableCategories = categories.filter(
    (cat) => !budgets.some((b) => b.categoriaId === cat.id)
  );

  const renderItem = useCallback(({ item }: { item: BudgetDTO }) => {
    const alert = getAlertForBudget(item.id);
    const gastoCentavos = alert?.gastoCentavos ?? 0;

    return (
      <Card>
        <BudgetProgressBar
          limiteCentavos={item.limiteCentavos}
          gastoCentavos={gastoCentavos}
          categoriaNome={getCategoryName(item.categoriaId)}
          categoriaCor={getCategoryColor(item.categoriaId)}
        />
      </Card>
    );
  }, [getAlertForBudget, getCategoryName, getCategoryColor]);

  if (isLoading && budgets.length === 0) {
    return (
      <>
        <Stack.Screen options={{ title: 'Orcamentos', headerStyle: { backgroundColor: colors.headerBg }, headerTintColor: colors.headerText }} />
        <View style={[styles.container, { backgroundColor: colors.background }]}>
          <LoadingSpinner fullScreen />
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: 'Orcamentos', headerStyle: { backgroundColor: colors.headerBg }, headerTintColor: colors.headerText }} />
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Month Selector */}
        <View style={[styles.monthSelector, { backgroundColor: colors.surface }]}>
          <TouchableOpacity onPress={prevMonth} style={styles.monthArrow}>
            <Text style={[styles.monthArrowText, { color: colors.primary }]}>{'<'}</Text>
          </TouchableOpacity>
          <Text style={[styles.monthLabel, { color: colors.text }]}>{label}</Text>
          <TouchableOpacity onPress={nextMonth} style={styles.monthArrow}>
            <Text style={[styles.monthArrowText, { color: colors.primary }]}>{'>'}</Text>
          </TouchableOpacity>
        </View>

        {budgets.length === 0 && !showForm ? (
          <EmptyState message="Nenhum orcamento definido para este mes" icon="📊" />
        ) : (
          <FlatList
            data={budgets}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            ListFooterComponent={
              showForm ? (
                <Card style={{ marginTop: 8 }}>
                  <Text style={[styles.formTitle, { color: colors.text }]}>Novo Orcamento</Text>

                  <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Categoria</Text>
                  <View style={styles.categoryPicker}>
                    {availableCategories.length === 0 ? (
                      <Text style={[styles.noCatText, { color: colors.textSecondary }]}>
                        Todas as categorias ja possuem orcamento
                      </Text>
                    ) : (
                      availableCategories.map((cat) => (
                        <TouchableOpacity
                          key={cat.id}
                          style={[
                            styles.categoryOption,
                            {
                              backgroundColor: selectedCategoryId === cat.id ? colors.primary : colors.surface,
                              borderColor: selectedCategoryId === cat.id ? colors.primary : colors.border,
                            },
                          ]}
                          onPress={() => setSelectedCategoryId(cat.id)}
                        >
                          <View style={[styles.catDot, { backgroundColor: cat.cor }]} />
                          <Text
                            style={[
                              styles.categoryOptionText,
                              { color: selectedCategoryId === cat.id ? '#fff' : colors.text },
                            ]}
                            numberOfLines={1}
                          >
                            {cat.nome}
                          </Text>
                        </TouchableOpacity>
                      ))
                    )}
                  </View>

                  <Input
                    label="Limite (R$)"
                    placeholder="0,00"
                    value={limiteInput}
                    onChangeText={setLimiteInput}
                    keyboardType="decimal-pad"
                    error={formError || undefined}
                  />

                  <View style={styles.formButtons}>
                    <Button
                      title="Cancelar"
                      variant="outline"
                      onPress={() => {
                        setShowForm(false);
                        setSelectedCategoryId(null);
                        setLimiteInput('');
                        setFormError('');
                      }}
                      style={{ flex: 1 }}
                    />
                    <View style={{ width: 12 }} />
                    <Button
                      title="Criar"
                      onPress={handleCreateBudget}
                      loading={isLoading}
                      disabled={isLoading}
                      style={{ flex: 1 }}
                    />
                  </View>
                </Card>
              ) : null
            }
          />
        )}

        {!showForm && (
          <TouchableOpacity
            style={[styles.fab, { backgroundColor: colors.primary }]}
            onPress={() => setShowForm(true)}
          >
            <Text style={styles.fabText}>+</Text>
          </TouchableOpacity>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  monthSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  monthArrow: {
    padding: 8,
  },
  monthArrowText: {
    fontSize: 22,
    fontWeight: '700',
  },
  monthLabel: {
    fontSize: 17,
    fontWeight: '600',
  },
  list: {
    padding: 16,
    paddingBottom: 100,
  },
  formTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  categoryPicker: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  categoryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  catDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  categoryOptionText: {
    fontSize: 13,
    fontWeight: '500',
  },
  noCatText: {
    fontSize: 13,
    fontStyle: 'italic',
  },
  formButtons: {
    flexDirection: 'row',
    marginTop: 4,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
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
