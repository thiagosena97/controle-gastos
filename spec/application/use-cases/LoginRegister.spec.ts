import { LoginUseCase } from '../../../src/application/use-cases/auth/LoginUseCase';
import { RegisterUseCase } from '../../../src/application/use-cases/auth/RegisterUseCase';
import { LogoutUseCase } from '../../../src/application/use-cases/auth/LogoutUseCase';
import { GetCurrentUserUseCase } from '../../../src/application/use-cases/auth/GetCurrentUserUseCase';
import { MockAuthService } from '../__mocks__/MockAuthService';

describe('Auth Use Cases', () => {
  let authService: MockAuthService;

  beforeEach(() => {
    authService = new MockAuthService();
  });

  describe('RegisterUseCase', () => {
    it('should register a new user', async () => {
      const useCase = new RegisterUseCase(authService);
      const result = await useCase.execute({ email: 'test@example.com', password: '123456' });
      expect(result.ok).toBe(true);
      if (result.ok) {
        expect(result.value.email).toBe('test@example.com');
      }
    });

    it('should fail with short password', async () => {
      const useCase = new RegisterUseCase(authService);
      const result = await useCase.execute({ email: 'test@example.com', password: '123' });
      expect(result.ok).toBe(false);
    });
  });

  describe('LoginUseCase', () => {
    it('should login after registration', async () => {
      const registerUC = new RegisterUseCase(authService);
      await registerUC.execute({ email: 'test@example.com', password: '123456' });

      const loginUC = new LoginUseCase(authService);
      const result = await loginUC.execute({ email: 'test@example.com', password: '123456' });
      expect(result.ok).toBe(true);
    });

    it('should fail with wrong password', async () => {
      const registerUC = new RegisterUseCase(authService);
      await registerUC.execute({ email: 'test@example.com', password: '123456' });

      const loginUC = new LoginUseCase(authService);
      const result = await loginUC.execute({ email: 'test@example.com', password: 'wrong' });
      expect(result.ok).toBe(false);
    });
  });

  describe('LogoutUseCase', () => {
    it('should logout successfully', async () => {
      const useCase = new LogoutUseCase(authService);
      const result = await useCase.execute();
      expect(result.ok).toBe(true);
    });
  });

  describe('GetCurrentUserUseCase', () => {
    it('should return null when not logged in', async () => {
      const useCase = new GetCurrentUserUseCase(authService);
      const result = await useCase.execute();
      expect(result.ok).toBe(true);
      if (result.ok) expect(result.value).toBeNull();
    });
  });
});
