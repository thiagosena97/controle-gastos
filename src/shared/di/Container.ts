export class Container {
  private singletons = new Map<symbol, unknown>();
  private factories = new Map<symbol, () => unknown>();

  registerSingleton<T>(token: symbol, instance: T): void {
    this.singletons.set(token, instance);
  }

  registerFactory<T>(token: symbol, factory: () => T): void {
    this.factories.set(token, factory);
  }

  get<T>(token: symbol): T {
    if (this.singletons.has(token)) {
      return this.singletons.get(token) as T;
    }
    const factory = this.factories.get(token);
    if (factory) {
      const instance = factory() as T;
      this.singletons.set(token, instance);
      return instance;
    }
    throw new Error(`No registration found for token: ${token.toString()}`);
  }

  reset(): void {
    this.singletons.clear();
    this.factories.clear();
  }
}

export const container = new Container();
