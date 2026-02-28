# Autenticacao

## Visao Geral

Sistema de autenticacao via **Supabase Auth** com email/senha. Todos os dados sao isolados por usuario atraves de Row Level Security (RLS).

## Login e Registro

- Registro com email e senha via `RegisterUseCase` -> `SupabaseAuthService`
- Login com email e senha via `LoginUseCase` -> `SupabaseAuthService`
- Validacao de email com Value Object `Email` no dominio
- Verificacao de usuario logado via `GetCurrentUserUseCase`
- Logout explicito via `LogoutUseCase`

## Logout por Inatividade

- Timeout configurado em `appConstants.ts`: **5 minutos** (`INACTIVITY_TIMEOUT_MS = 300000`)
- Hook `useInactivityLogout` monitora interacoes do usuario
- Apos 5 minutos sem atividade, executa logout automatico e redireciona para tela de login

## Row Level Security (RLS)

Todas as tabelas possuem RLS habilitado com policies CRUD:

```sql
-- Exemplo para transactions
CREATE POLICY "Users can view own transactions"
  ON transactions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own transactions"
  ON transactions FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

Tabelas protegidas: `categories`, `transactions`, `installments`, `budgets`

Cada registro contem `user_id` referenciando `auth.users(id)` com `ON DELETE CASCADE`.

## Fluxo de Autenticacao

```
App Inicia
    |
    v
AuthProvider verifica sessao (GetCurrentUserUseCase)
    |
    +-- Sessao ativa --> app/(tabs)/ (Dashboard)
    |
    +-- Sem sessao --> app/(auth)/login
                          |
                          +-- Login com sucesso --> app/(tabs)/
                          |
                          +-- Novo usuario --> app/(auth)/register
                                                  |
                                                  +-- Registro ok --> app/(tabs)/
```

## Rotas

| Rota                | Acesso          |
|---------------------|-----------------|
| `app/(auth)/login`  | Nao autenticado |
| `app/(auth)/register` | Nao autenticado |
| `app/(tabs)/*`      | Autenticado     |

## Store

O `useAuthStore` (Zustand) gerencia:
- `user`: usuario atual ou null
- `isLoading`: estado de carregamento
- `login()`, `register()`, `logout()`, `checkAuth()`
