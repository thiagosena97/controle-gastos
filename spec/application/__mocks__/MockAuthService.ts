import { User } from '../../../src/domain/entities/User';
import { Email } from '../../../src/domain/value-objects/Email';
import { IAuthService, AuthCredentials } from '../../../src/application/ports/out/IAuthService';
import { DomainError } from '../../../src/domain/errors/DomainError';

export class MockAuthService implements IAuthService {
  private currentUser: User | null = null;
  private registeredUsers: Map<string, { user: User; password: string }> = new Map();

  async login(credentials: AuthCredentials): Promise<User> {
    const entry = this.registeredUsers.get(credentials.email);
    if (!entry || entry.password !== credentials.password) {
      throw new Error('Email ou senha inválidos');
    }
    this.currentUser = entry.user;
    return entry.user;
  }

  async register(credentials: AuthCredentials): Promise<User> {
    if (this.registeredUsers.has(credentials.email)) {
      throw new Error('Este email já está cadastrado');
    }
    const emailResult = Email.create(credentials.email);
    if (!emailResult.ok) throw new Error('Email inválido');

    const user = new User({
      id: `user-${Date.now()}`,
      email: emailResult.value,
      createdAt: new Date(),
    });
    this.registeredUsers.set(credentials.email, { user, password: credentials.password });
    this.currentUser = user;
    return user;
  }

  async logout(): Promise<void> {
    this.currentUser = null;
  }

  async getCurrentUser(): Promise<User | null> {
    return this.currentUser;
  }

  onAuthStateChange(callback: (user: User | null) => void): () => void {
    callback(this.currentUser);
    return () => {};
  }

  // Test helpers
  setCurrentUser(user: User): void {
    this.currentUser = user;
  }

  clear(): void {
    this.currentUser = null;
    this.registeredUsers.clear();
  }
}
