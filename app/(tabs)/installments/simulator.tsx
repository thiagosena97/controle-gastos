import { Stack } from 'expo-router';
import { InstallmentSimulator } from '../../../src/presentation/components/installment/InstallmentSimulator';
import { ScreenContainer } from '../../../src/presentation/components/layout/ScreenContainer';

export default function SimulatorScreen() {
  return (
    <>
      <Stack.Screen
        options={{
          title: 'Simulador de Divida',
          headerStyle: { backgroundColor: '#4f46e5' },
          headerTintColor: '#fff',
        }}
      />
      <ScreenContainer safe={false}>
        <InstallmentSimulator />
      </ScreenContainer>
    </>
  );
}
