import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { router, Link } from 'expo-router';
import { useTheme } from '../../src/presentation/providers/ThemeProvider';
import { useAuthStore } from '../../src/presentation/stores/useAuthStore';
import { Button } from '../../src/presentation/components/ui/Button';
import { Input } from '../../src/presentation/components/ui/Input';
import { ScreenContainer } from '../../src/presentation/components/layout/ScreenContainer';

export default function RegisterScreen() {
  const { colors } = useTheme();
  const { register, isLoading, error, isAuthenticated, clearError } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/(tabs)');
    }
  }, [isAuthenticated]);

  useEffect(() => {
    return () => clearError();
  }, []);

  const handleRegister = async () => {
    setLocalError(null);

    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      setLocalError('Preencha todos os campos');
      return;
    }

    if (password !== confirmPassword) {
      setLocalError('As senhas nao coincidem');
      return;
    }

    if (password.length < 6) {
      setLocalError('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    const success = await register(email.trim(), password);
    if (success) {
      router.replace('/(tabs)');
    }
  };

  const displayError = localError || error;

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.primary }]}>Criar Conta</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Cadastre-se para comecar
            </Text>
          </View>

          {displayError ? (
            <View style={[styles.errorBox, { backgroundColor: colors.error + '15', borderColor: colors.error }]}>
              <Text style={[styles.errorText, { color: colors.error }]}>{displayError}</Text>
            </View>
          ) : null}

          <Input
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="seu@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Input
            label="Senha"
            value={password}
            onChangeText={setPassword}
            placeholder="Minimo 6 caracteres"
            secureTextEntry
          />

          <Input
            label="Confirmar Senha"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Repita a senha"
            secureTextEntry
          />

          <Button
            title="Cadastrar"
            onPress={handleRegister}
            loading={isLoading}
            disabled={!email.trim() || !password.trim() || !confirmPassword.trim()}
            style={styles.button}
          />

          <View style={styles.linkContainer}>
            <Text style={[styles.linkText, { color: colors.textSecondary }]}>
              Ja tem conta?{' '}
            </Text>
            <Link href="/(auth)/login">
              <Text style={[styles.link, { color: colors.primary }]}>Fazer login</Text>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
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
  button: {
    marginTop: 8,
  },
  linkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  linkText: {
    fontSize: 14,
  },
  link: {
    fontSize: 14,
    fontWeight: '600',
  },
});
