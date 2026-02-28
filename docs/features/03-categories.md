# Categorias

## Visao Geral

Sistema de categorias personalizaveis com cor, icone e classificacao (essencial/superflua). Gerenciadas na tela de Ajustes.

## Estrutura da Categoria

| Campo        | Tipo    | Descricao                        |
|--------------|---------|----------------------------------|
| `id`         | UUID    | Identificador unico              |
| `user_id`    | UUID    | Referencia ao usuario            |
| `nome`       | TEXT    | Nome da categoria                |
| `cor`        | TEXT    | Cor hexadecimal (padrao #4f46e5) |
| `icone`      | TEXT    | Icone opcional                   |
| `essencial`  | BOOLEAN | Se e gasto essencial             |
| `created_at` | TIMESTAMPTZ | Data de criacao              |

## Classificacao: Essencial vs Superflua

Cada categoria e marcada como:
- **Essencial** (`essencial = true`): gastos necessarios (moradia, alimentacao, saude)
- **Superflua** (`essencial = false`): gastos opcionais (lazer, compras, assinaturas)

Essa classificacao alimenta o indicador "Essenciais vs Superfluos" no dashboard.

## Operacoes CRUD

- **Criar**: `CreateCategoryUseCase` - valida nome e cor (Value Object `Color`)
- **Listar**: `ListCategoriesUseCase` - retorna categorias do usuario
- **Atualizar**: `UpdateCategoryUseCase` - edita nome, cor, icone, essencial
- **Excluir**: `DeleteCategoryUseCase` - remove categoria (transacoes vinculadas impedem exclusao via `ON DELETE RESTRICT`)

## Color Picker

8 cores predefinidas disponiveis na criacao/edicao:

| Cor       | Hex       |
|-----------|-----------|
| Indigo    | `#4f46e5` |
| Verde     | `#22c55e` |
| Vermelho  | `#ef4444` |
| Amarelo   | `#f59e0b` |
| Azul      | `#3b82f6` |
| Rosa      | `#ec4899` |
| Roxo      | `#8b5cf6` |
| Cinza     | `#6b7280` |

## Categorias Padrao (Seed)

O arquivo `default_categories.sql` fornece categorias iniciais que podem ser inseridas ao configurar o projeto.

## Tela de Gerenciamento

Localizada em `app/(tabs)/settings/categories` dentro da aba de Ajustes. Permite criar, editar e excluir categorias.

## Store

O `useCategoryStore` (Zustand) gerencia:
- `categories`: lista de categorias
- `isLoading`: estado de carregamento
- `fetch()`, `create()`, `update()`, `delete()`
