import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Stack } from 'expo-router';
import { useTheme } from '../../../src/presentation/providers/ThemeProvider';
import { useAuthStore } from '../../../src/presentation/stores/useAuthStore';
import { Card } from '../../../src/presentation/components/ui/Card';
import { Button } from '../../../src/presentation/components/ui/Button';
import { container } from '../../../src/shared/di/Container';
import { TOKENS } from '../../../src/shared/di/tokens';
import { IExportDataUseCase } from '../../../src/application/ports/in/IExportDataUseCase';

export default function ExportScreen() {
  const { colors } = useTheme();
  const user = useAuthStore((s) => s.user);
  const [csvLoading, setCsvLoading] = useState(false);
  const [jsonExportLoading, setJsonExportLoading] = useState(false);
  const [jsonImportLoading, setJsonImportLoading] = useState(false);

  const handleExportCSV = async () => {
    if (!user?.id) return;
    setCsvLoading(true);
    try {
      const useCase = container.get<IExportDataUseCase>(TOKENS.ExportDataUseCase);
      const result = await useCase.execute({
        userId: user.id,
        format: 'csv',
      });
      if (result.ok) {
        Alert.alert(
          'Exportacao concluida',
          `${result.value.recordCount} registros exportados com sucesso.\nArquivo: ${result.value.filePath}`
        );
      } else {
        Alert.alert('Erro', result.error.message);
      }
    } catch {
      Alert.alert('Erro', 'Falha ao exportar dados CSV');
    } finally {
      setCsvLoading(false);
    }
  };

  const handleExportJSON = async () => {
    if (!user?.id) return;
    setJsonExportLoading(true);
    try {
      const useCase = container.get<IExportDataUseCase>(TOKENS.ExportDataUseCase);
      const result = await useCase.execute({
        userId: user.id,
        format: 'json',
      });
      if (result.ok) {
        Alert.alert(
          'Backup concluido',
          `${result.value.recordCount} registros exportados com sucesso.\nArquivo: ${result.value.filePath}`
        );
      } else {
        Alert.alert('Erro', result.error.message);
      }
    } catch {
      Alert.alert('Erro', 'Falha ao exportar backup JSON');
    } finally {
      setJsonExportLoading(false);
    }
  };

  const handleImportJSON = async () => {
    Alert.alert(
      'Importar Backup',
      'Esta funcionalidade ira substituir os dados atuais pelo backup. Deseja continuar?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Importar',
          onPress: () => {
            Alert.alert('Em breve', 'Funcionalidade de importacao sera disponibilizada em uma proxima versao.');
          },
        },
      ]
    );
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Exportar Dados', headerStyle: { backgroundColor: colors.headerBg }, headerTintColor: colors.headerText }} />
      <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
        {/* CSV Section */}
        <Card>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Exportar CSV</Text>
          <Text style={[styles.sectionDescription, { color: colors.textSecondary }]}>
            Exporte suas transacoes em formato CSV para uso em planilhas e outros aplicativos.
          </Text>
          <Button
            title="Exportar Transacoes (CSV)"
            onPress={handleExportCSV}
            loading={csvLoading}
            disabled={csvLoading}
          />
        </Card>

        {/* JSON Backup Section */}
        <Card>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Backup JSON</Text>
          <Text style={[styles.sectionDescription, { color: colors.textSecondary }]}>
            Crie um backup completo dos seus dados ou restaure a partir de um backup anterior.
          </Text>
          <Button
            title="Exportar Backup"
            onPress={handleExportJSON}
            loading={jsonExportLoading}
            disabled={jsonExportLoading}
            style={styles.buttonSpacing}
          />
          <Button
            title="Importar Backup"
            variant="outline"
            onPress={handleImportJSON}
            loading={jsonImportLoading}
            disabled={jsonImportLoading}
          />
        </Card>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  buttonSpacing: {
    marginBottom: 12,
  },
});
