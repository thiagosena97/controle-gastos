import { SupabaseClient } from '@supabase/supabase-js';
import { IAuthService, AuthCredentials } from '../../../application/ports/out/IAuthService';
import { User } from '../../../domain/entities/User';
import { Email } from '../../../domain/value-objects/Email';

function mapUser(supabaseUser: { id: string; email?: string; created_at: string }): User {
  const emailResult = Email.create(supabaseUser.email || '');
  if (!emailResult.ok) throw new Error('Invalid user email');

  return new User({
    id: supabaseUser.id,
    email: emailResult.value,
    createdAt: new Date(supabaseUser.created_at),
  });
}

export class SupabaseAuthService implements IAuthService {
  constructor(private readonly client: SupabaseClient) {}

  async login(credentials: AuthCredentials): Promise<User> {
    const { data, error } = await this.client.auth.signInWithPassword({
      email: credentials.email,
      password: credentials.password,
    });
    if (error) throw new Error(error.message);
    return mapUser(data.user);
  }

  async register(credentials: AuthCredentials): Promise<User> {
    const { data, error } = await this.client.auth.signUp({
      email: credentials.email,
      password: credentials.password,
    });
    if (error) throw new Error(error.message);
    if (!data.user) throw new Error('Registration failed');
    return mapUser(data.user);
  }

  async logout(): Promise<void> {
    const { error } = await this.client.auth.signOut();
    if (error) throw new Error(error.message);
  }

  async getCurrentUser(): Promise<User | null> {
    const { data } = await this.client.auth.getUser();
    if (!data.user) return null;
    return mapUser(data.user);
  }

  onAuthStateChange(callback: (user: User | null) => void): () => void {
    const { data } = this.client.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        try {
          callback(mapUser(session.user));
        } catch {
          callback(null);
        }
      } else {
        callback(null);
      }
    });
    return () => data.subscription.unsubscribe();
  }
}
