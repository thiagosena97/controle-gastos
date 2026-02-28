# Guia de Configuracao

## Pre-requisitos

| Ferramenta      | Versao Minima | Descricao                          |
|-----------------|---------------|------------------------------------|
| Node.js         | 20+           | Runtime JavaScript                 |
| npm             | 10+           | Gerenciador de pacotes (vem com Node) |
| Java JDK        | 17            | Necessario para Android            |
| Android Studio  | Ultima versao | SDK e emulador Android             |

## 1. Configurar Android Studio

1. Instalar o Android Studio
2. No SDK Manager, instalar:
   - Android SDK Platform 34
   - Android SDK Build-Tools 34
   - Android Emulator
   - Android SDK Platform-Tools
3. Configurar variaveis de ambiente:
   ```
   ANDROID_HOME = C:\Users\<usuario>\AppData\Local\Android\Sdk
   PATH += %ANDROID_HOME%\platform-tools
   ```
4. Criar um emulador (AVD):
   - Device Manager -> Create Virtual Device
   - Selecionar Pixel 7 (ou similar)
   - System Image: API 34
   - Finalizar e iniciar o emulador

## 2. Clonar e Instalar

```bash
git clone <url-do-repositorio>
cd controle-gastos
npm install
```

## 3. Configurar Variaveis de Ambiente

Criar arquivo `.env` na raiz do projeto:

```env
EXPO_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key-aqui
```

## 4. Configurar Projeto Supabase

1. Acessar [supabase.com](https://supabase.com) e criar conta gratuita
2. Criar novo projeto (anotar URL e anon key)
3. No SQL Editor, executar as migrations na ordem:

   **Primeiro** - criar tabelas:
   ```
   Arquivo: src/infrastructure/database/migrations/001_create_tables.sql
   ```

   **Segundo** - configurar RLS:
   ```
   Arquivo: src/infrastructure/database/migrations/002_rls_policies.sql
   ```

   **Opcional** - categorias padrao:
   ```
   Arquivo: src/infrastructure/database/seed/default_categories.sql
   ```

4. Em Authentication > Settings:
   - Habilitar email/senha como provedor
   - Configurar redirect URLs se necessario

## 5. Executar o App

```bash
# Iniciar o servidor de desenvolvimento
npx expo start

# Para abrir direto no emulador Android
npx expo start --android
```

O Expo abrira um terminal interativo. Pressione `a` para abrir no emulador Android.

## 6. Comandos Uteis

| Comando                  | Descricao                          |
|--------------------------|------------------------------------|
| `npx expo start`         | Iniciar servidor de desenvolvimento |
| `npx expo start --android` | Abrir no emulador Android       |
| `npx jest`               | Executar todos os testes           |
| `npx jest spec/domain`   | Executar testes do dominio         |
| `npx jest spec/application` | Executar testes de application  |
| `npx jest --coverage`    | Testes com relatorio de cobertura  |
| `npx tsc --noEmit`       | Verificar tipos TypeScript         |

## Estrutura de Pastas Principal

```
controle-gastos/
  app/              # Rotas (Expo Router)
    (auth)/          # Telas de autenticacao
    (tabs)/          # Telas autenticadas (abas)
  src/
    domain/          # Logica de negocio pura
    application/     # Use cases, ports, DTOs
    infrastructure/  # Supabase, storage, export
    presentation/    # Stores, hooks, components
    shared/          # DI, config, utils
  spec/              # Testes (Jest)
  docs/              # Documentacao
```
