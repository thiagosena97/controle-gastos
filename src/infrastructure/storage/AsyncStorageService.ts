import AsyncStorage from '@react-native-async-storage/async-storage';
import { IOfflineCacheService } from '../../application/ports/out/IOfflineCacheService';

export class AsyncStorageService implements IOfflineCacheService {
  private prefix = '@financas_plus:';

  async get<T>(key: string): Promise<T | null> {
    try {
      const value = await AsyncStorage.getItem(this.prefix + key);
      return value ? JSON.parse(value) : null;
    } catch {
      return null;
    }
  }

  async set<T>(key: string, value: T): Promise<void> {
    await AsyncStorage.setItem(this.prefix + key, JSON.stringify(value));
  }

  async remove(key: string): Promise<void> {
    await AsyncStorage.removeItem(this.prefix + key);
  }

  async clear(): Promise<void> {
    const keys = await AsyncStorage.getAllKeys();
    const appKeys = keys.filter((k: string) => k.startsWith(this.prefix));
    for (const key of appKeys) {
      await AsyncStorage.removeItem(key);
    }
  }
}
