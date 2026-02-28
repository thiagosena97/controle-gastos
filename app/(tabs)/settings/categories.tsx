import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert, Switch } from 'react-native';
import { Stack } from 'expo-router';
import { useTheme } from '../../../src/presentation/providers/ThemeProvider';
import { useCategoryStore } from '../../../src/presentation/stores/useCategoryStore';
import { useAuthStore } from '../../../src/presentation/stores/useAuthStore';
import { Input } from '../../../src/presentation/components/ui/Input';
import { Button } from '../../../src/presentation/components/ui/Button';
import { Card } from '../../../src/presentation/components/ui/Card';
import { LoadingSpinner } from '../../../src/presentation/components/ui/LoadingSpinner';
import { EmptyState } from '../../../src/presentation/components/ui/EmptyState';
import { CategoryDTO } from '../../../src/application/dto';

const PRESET_COLORS = [
  '#ef4444', // red
  '#f59e0b', // amber
  '#22c55e', // green
  '#3b82f6', // blue
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#14b8a6', // teal
  '#6b7280', // gray
];

export default function CategoriesScreen() {
  const { colors } = useTheme();
  const user = useAuthStore((s) => s.user);
  const { categories, isLoading, error, load, create, remove, clearError } = useCategoryStore();

  const [nome, setNome] = useState('');
  const [selectedColor, setSelectedColor] = useState(PRESET_COLORS[0]);
  const [essencial, setEssencial] = useState(false);
  const [formError, setFormError] = useState('');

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

  const handleCreate = async () => {
    if (!user?.id) return;
    if (!nome.trim()) {
      setFormError('Informe o nome da categoria');
      return;
    }

    setFormError('');
    const success = await create({
      userId: user.id,
      nome: nome.trim(),
      cor: selectedColor,
      essencial,
    });

    if (success) {
      setNome('');
      setSelectedColor(PRESET_COLORS[0]);
      setEssencial(false);
    }
  };

  const handleDelete = useCallback((id: string, catNome: string) => {
    Alert.alert(
      'Excluir Categoria',
      `Deseja excluir "${catNome}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Excluir', style: 'destructive', onPress: () => remove(id) },
      ]
    );
  }, [remove]);

  const renderItem = useCallback(({ item }: { item: CategoryDTO }) => (
    <TouchableOpacity
      onLongPress={() => handleDelete(item.id, item.nome)}
      activeOpacity={0.7}
    >
      <Card>
        <View style={styles.categoryRow}>
          <View style={[styles.colorDot, { backgroundColor: item.cor }]} />
          <Text style={[styles.categoryName, { color: colors.text }]} numberOfLines={1}>
            {item.nome}
          </Text>
          {item.essencial && (
            <View style={[styles.badge, { backgroundColor: colors.primary + '20' }]}>
              <Text style={[styles.badgeText, { color: colors.primary }]}>Essencial</Text>
            </View>
          )}
        </View>
      </Card>
    </TouchableOpacity>
  ), [colors, handleDelete]);

  return (
    <>
      <Stack.Screen options={{ title: 'Categorias', headerStyle: { backgroundColor: colors.headerBg }, headerTintColor: colors.headerText }} />
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Add Category Form */}
        <Card style={styles.formCard}>
          <Text style={[styles.formTitle, { color: colors.text }]}>Nova Categoria</Text>

          <Input
            label="Nome"
            placeholder="Ex: Alimentacao, Transporte..."
            value={nome}
            onChangeText={setNome}
            error={formError || undefined}
          />

          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Cor</Text>
          <View style={styles.colorRow}>
            {PRESET_COLORS.map((cor) => (
              <TouchableOpacity
                key={cor}
                onPress={() => setSelectedColor(cor)}
                style={[
                  styles.colorCircle,
                  { backgroundColor: cor },
                  selectedColor === cor && styles.colorCircleSelected,
                ]}
              />
            ))}
          </View>

          <View style={styles.essencialRow}>
            <Text style={[styles.fieldLabel, { color: colors.textSecondary, marginBottom: 0 }]}>
              Essencial
            </Text>
            <Switch
              value={essencial}
              onValueChange={setEssencial}
              trackColor={{ false: colors.border, true: colors.primaryLight }}
              thumbColor={essencial ? colors.primary : '#f4f3f4'}
            />
          </View>

          <Button
            title="Adicionar Categoria"
            onPress={handleCreate}
            loading={isLoading}
            disabled={isLoading}
          />
        </Card>

        {/* Category List */}
        {isLoading && categories.length === 0 ? (
          <LoadingSpinner />
        ) : categories.length === 0 ? (
          <EmptyState message="Nenhuma categoria cadastrada" icon="🏷️" />
        ) : (
          <FlatList
            data={categories}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  formCard: {
    margin: 16,
    marginBottom: 8,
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
  colorRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  colorCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  colorCircleSelected: {
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },
  essencialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  colorDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 12,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
});
