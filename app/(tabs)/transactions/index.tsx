import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, RefreshControl } from 'react-native';
import { Stack, router } from 'expo-router';
import { useTheme } from '../../../src/presentation/providers/ThemeProvider';
import { useAuthStore } from '../../../src/presentation/stores/useAuthStore';
import { useTransactionStore } from '../../../src/presentation/stores/useTransactionStore';
import { useCategoryStore } from '../../../src/presentation/stores/useCategoryStore';
import { useMonthFilter } from '../../../src/presentation/hooks/useMonthFilter';
import { useDebounce } from '../../../src/presentation/hooks/useDebounce';
import { ScreenContainer } from '../../../src/presentation/components/layout/ScreenContainer';
import { Card } from '../../../src/presentation/components/ui/Card';
import { MoneyDisplay } from '../../../src/presentation/components/ui/MoneyDisplay';
import { EmptyState } from '../../../src/presentation/components/ui/EmptyState';
import { SearchBar } from '../../../src/presentation/components/ui/SearchBar';
import { LoadingSpinner } from '../../../src/presentation/components/ui/LoadingSpinner';
import { MonthSelector } from '../../../src/presentation/components/transaction/MonthSelector';
import { TransactionDTO } from '../../../src/application/dto';

export default function TransactionsScreen() {
  const { colors } = useTheme();
  const user = useAuthStore((s) => s.user);
  const { transactions, isLoading, load, search } = useTransactionStore();
  const { categories } = useCategoryStore();
  const { mes, ano, label, nextMonth, prevMonth } = useMonthFilter();

  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const debouncedQuery = useDebounce(searchQuery, 400);

  const loadTransactions = useCallback(() => {
    if (!user?.id) return;
    load(user.id, mes, ano);
  }, [user?.id, mes, ano]);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  useEffect(() => {
    if (!user?.id) return;
    if (debouncedQuery.trim()) {
      search(user.id, debouncedQuery.trim());
    } else {
      load(user.id, mes, ano);
    }
  }, [debouncedQuery]);

  useEffect(() => {
    if (user?.id) {
      useCategoryStore.getState().load(user.id);
    }
  }, [user?.id]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    if (user?.id) {
      await load(user.id, mes, ano);
    }
    setRefreshing(false);
  }, [user?.id, mes, ano]);

  const getCategoryName = (categoriaId: string): string | undefined => {
    const cat = categories.find((c) => c.id === categoriaId);
    return cat?.nome;
  };

  const formatDate = (dateStr: string): string => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  const renderItem = ({ item }: { item: TransactionDTO }) => {
    const isReceita = item.tipo === 'receita';
    const categoryName = getCategoryName(item.categoriaId);
    const displayCents = isReceita ? item.valorCentavos : -item.valorCentavos;

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => router.push(`/(tabs)/transactions/${item.id}`)}
      >
        <Card>
          <View style={styles.itemRow}>
            <View style={styles.itemLeft}>
              <Text style={[styles.itemDesc, { color: colors.text }]} numberOfLines={1}>
                {item.descricao}
              </Text>
              <View style={styles.itemMeta}>
                <View
                  style={[
                    styles.tipoBadge,
                    { backgroundColor: isReceita ? colors.receita + '20' : colors.despesa + '20' },
                  ]}
                >
                  <Text
                    style={[
                      styles.tipoBadgeText,
                      { color: isReceita ? colors.receita : colors.despesa },
                    ]}
                  >
                    {isReceita ? 'Receita' : 'Despesa'}
                  </Text>
                </View>
                {categoryName ? (
                  <Text style={[styles.categoryText, { color: colors.textSecondary }]}>
                    {categoryName}
                  </Text>
                ) : null}
              </View>
              <Text style={[styles.dateText, { color: colors.textSecondary }]}>
                {formatDate(item.data)}
              </Text>
            </View>
            <View style={styles.itemRight}>
              <MoneyDisplay cents={displayCents} size="small" colorize />
            </View>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Transacoes',
          headerStyle: { backgroundColor: colors.headerBg },
          headerTintColor: colors.headerText,
        }}
      />
      <ScreenContainer safe={false}>
        <View style={[styles.content, { backgroundColor: colors.background }]}>
          <View style={styles.topSection}>
            <MonthSelector label={label} onPrev={prevMonth} onNext={nextMonth} />
            <SearchBar
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Buscar transacoes..."
            />
          </View>

          {isLoading && !refreshing ? (
            <LoadingSpinner fullScreen />
          ) : transactions.length === 0 ? (
            <EmptyState message="Nenhuma transacao encontrada" />
          ) : (
            <FlatList
              data={transactions}
              keyExtractor={(item) => item.id}
              renderItem={renderItem}
              contentContainerStyle={styles.list}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  colors={[colors.primary]}
                  tintColor={colors.primary}
                />
              }
            />
          )}

          <TouchableOpacity
            style={[styles.fab, { backgroundColor: colors.primary }]}
            onPress={() => router.push('/(tabs)/transactions/new')}
            activeOpacity={0.8}
          >
            <Text style={styles.fabText}>+</Text>
          </TouchableOpacity>
        </View>
      </ScreenContainer>
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  topSection: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 80,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemLeft: {
    flex: 1,
    marginRight: 12,
  },
  itemRight: {
    alignItems: 'flex-end',
  },
  itemDesc: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  itemMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  tipoBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8,
  },
  tipoBadgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  categoryText: {
    fontSize: 12,
  },
  dateText: {
    fontSize: 12,
    marginTop: 2,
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
