# Arquitetura - Financas+

## Visao Geral

O projeto segue a **Arquitetura Hexagonal** (Ports & Adapters), organizada em 4 camadas principais com regras de dependencia estritas.

## Diagrama de Camadas

```
+------------------------------------------------------------------+
|                        PRESENTATION                               |
|  Stores (Zustand) | Hooks | Components | Providers | Theme       |
|  app/(tabs)/ e app/(auth)/ - Expo Router (file-based)             |
+-----------------------------+------------------------------------+
                              |
                              | usa ports/in (interfaces)
                              v
+------------------------------------------------------------------+
|                        APPLICATION                                |
|  Use Cases | Ports (in/out) | DTOs | Mappers                     |
|  Orquestra logica, converte entre Domain <-> DTO                  |
+-----------------------------+------------------------------------+
                              |
                              | usa entidades e servicos
                              v
+------------------------------------------------------------------+
|                          DOMAIN                                   |
|  Entities | Value Objects | Services | Errors                     |
|  Zero dependencias externas - logica de negocio pura              |
+------------------------------------------------------------------+
                              ^
                              | implementa ports/out
                              |
+------------------------------------------------------------------+
|                       INFRASTRUCTURE                              |
|  Supabase Repos | Auth Service | Storage | Export (CSV/JSON)      |
|  Migrations SQL | Client config                                   |
+------------------------------------------------------------------+

+------------------------------------------------------------------+
|                          SHARED                                   |
|  DI Container | Tokens | Config | Constants | Utils | Types      |
+------------------------------------------------------------------+
```

## Regras de Importacao

| Camada         | Pode importar de              | NAO pode importar de     |
|----------------|-------------------------------|--------------------------|
| Domain         | Nada (zero deps)              | Application, Infra, Presentation |
| Application    | Domain                        | Infrastructure, Presentation |
| Infrastructure | Domain, Application (ports)   | Presentation             |
| Presentation   | Application (ports/in, DTOs)  | Domain direto, Infrastructure |
| Shared         | Nada (utilitarios puros)      | Todas as camadas         |

## Camadas em Detalhe

### Domain (`src/domain/`)

Camada central com **zero dependencias externas**. Contem toda a logica de negocio pura.

- **Entities**: `Transaction`, `Category`, `Installment`, `InstallmentParcela`, `Budget`, `User`
- **Value Objects**: `Money`, `Percentage`, `MonthYear`, `Email`, `Color`, `TransactionType`, `InterestType`, `AmortizationModel`
- **Services**: `AmortizationService`, `BudgetAlertService`, `ForecastingService`, `InterestCalculationService`, `TransactionAggregationService`
- **Errors**: `DomainError`, `InvalidMoneyError`, `InvalidPercentageError`, `InvalidInstallmentError`, `BudgetExceededError`

### Application (`src/application/`)

Orquestra os casos de uso. Define as interfaces (ports) que a infraestrutura implementa.

- **Ports In** (driving): 31 interfaces de use cases (ex: `ICreateTransactionUseCase`, `IGetDashboardUseCase`)
- **Ports Out** (driven): `ITransactionRepository`, `ICategoryRepository`, `IInstallmentRepository`, `IBudgetRepository`, `IAuthService`, `ICsvExporter`, `IJsonBackupService`, `IOfflineCacheService`
- **DTOs**: objetos simples para transferencia entre camadas (`src/application/dto/index.ts`)
- **Mappers**: `TransactionMapper`, `CategoryMapper`, `InstallmentMapper`, `BudgetMapper`, `UserMapper`
- **Use Cases**: organizados por dominio - `auth/`, `transaction/`, `category/`, `installment/`, `budget/`, `dashboard/`, `forecast/`, `export/`

### Infrastructure (`src/infrastructure/`)

Implementacoes concretas dos ports out.

- **Supabase Client**: configuracao e conexao (`supabase/client.ts`)
- **Repositories**: `SupabaseTransactionRepository`, `SupabaseCategoryRepository`, `SupabaseInstallmentRepository`, `SupabaseBudgetRepository`
- **Services**: `SupabaseAuthService`
- **Storage**: `AsyncStorageService` (cache offline via AsyncStorage)
- **Export**: `CsvExporter`, `JsonBackupService`
- **Database**: migrations SQL (`001_create_tables.sql`, `002_rls_policies.sql`) e seed de categorias padrao

### Presentation (`src/presentation/`)

Camada de UI com React Native + Expo Router.

- **Stores (Zustand)**: `useAuthStore`, `useTransactionStore`, `useCategoryStore`, `useInstallmentStore`, `useBudgetStore`, `useDashboardStore`, `useForecastStore`, `useThemeStore`
- **Hooks**: `useDebounce`, `useInactivityLogout`, `useMonthFilter`, `useBudgetAlerts`, `useOnlineStatus`
- **Components**: organizados por feature (`auth/`, `budget/`, `category/`, `charts/`, `dashboard/`, `installment/`, `transaction/`, `layout/`, `ui/`)
- **Providers**: `AppProvider`, `AuthProvider`, `DependencyProvider`, `ThemeProvider`
- **Theme**: `colors.ts` (light/dark), `spacing.ts`, `typography.ts`

## DI Container

Container de injecao de dependencias proprio, sem bibliotecas externas.

```
src/shared/di/
  Container.ts   - Classe Container (singletons + factories)
  tokens.ts      - Symbols unicos para cada dependencia
  setup.ts       - Registro de todas as dependencias
```

**Funcionamento:**

1. `Container` armazena `Map<symbol, unknown>` para singletons e factories
2. `tokens.ts` define `TOKENS` com `Symbol()` para cada repositorio e use case
3. `setup.ts` instancia tudo: cria repos com Supabase client, registra use cases com repos injetados
4. `DependencyProvider` chama `setupDependencies()` na inicializacao do app
5. Stores/hooks resolvem dependencias via `container.get<T>(TOKENS.NomeUseCase)`

## Stack Tecnologica

| Categoria       | Tecnologia                     |
|-----------------|--------------------------------|
| Framework       | React Native 0.83 + Expo 55   |
| Navegacao       | Expo Router (file-based)       |
| Estado          | Zustand 5                      |
| Estilizacao     | NativeWind (TailwindCSS)       |
| Graficos        | react-native-svg               |
| Backend         | Supabase (Auth + PostgreSQL)   |
| Cache Offline   | AsyncStorage                   |
| Testes          | Jest 30                        |
| Linguagem       | TypeScript 5.9                 |
| Animacoes       | React Native Reanimated 4      |
