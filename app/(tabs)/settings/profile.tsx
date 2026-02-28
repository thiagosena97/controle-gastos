import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useTheme } from '../../../src/presentation/providers/ThemeProvider';
import { useAuthStore } from '../../../src/presentation/stores/useAuthStore';
import { Card } from '../../../src/presentation/components/ui/Card';
import { Button } from '../../../src/presentation/components/ui/Button';

function formatDate(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return isoString;
  }
}

export default function ProfileScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { user, logout, isLoading } = useAuthStore();

  const handleLogout = () => {
    Alert.alert(
      'Sair',
      'Deseja realmente sair da sua conta?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/(auth)/login' as any);
          },
        },
      ]
    );
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Perfil', headerStyle: { backgroundColor: colors.headerBg }, headerTintColor: colors.headerText }} />
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Card style={styles.profileCard}>
          <View style={[styles.avatarCircle, { backgroundColor: colors.primary + '20' }]}>
            <Text style={[styles.avatarText, { color: colors.primary }]}>
              {user?.email?.charAt(0).toUpperCase() ?? '?'}
            </Text>
          </View>

          <View style={styles.infoSection}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>E-mail</Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>
              {user?.email ?? 'Nao disponivel'}
            </Text>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.infoSection}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Conta criada em</Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>
              {user?.createdAt ? formatDate(user.createdAt) : 'Nao disponivel'}
            </Text>
          </View>
        </Card>

        <View style={styles.logoutArea}>
          <Button
            title="Sair"
            variant="danger"
            onPress={handleLogout}
            loading={isLoading}
            disabled={isLoading}
          />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  profileCard: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatarCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '700',
  },
  infoSection: {
    width: '100%',
    paddingHorizontal: 8,
    marginBottom: 4,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    width: '100%',
    marginVertical: 12,
  },
  logoutArea: {
    marginTop: 24,
  },
});
