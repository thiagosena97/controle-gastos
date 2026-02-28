# Transacoes

## Visao Geral

CRUD completo de transacoes financeiras (receitas e despesas) com filtros, busca e exportacao.

## Estrutura da Transacao

| Campo           | Tipo        | Descricao                    |
|-----------------|-------------|------------------------------|
| `id`            | UUID        | Identificador unico          |
| `user_id`       | UUID        | Referencia ao usuario        |
| `tipo`          | TEXT        | `receita` ou `despesa`       |
| `valor_centavos`| INTEGER     | Valor em centavos (> 0)      |
| `categoria_id`  | UUID        | Referencia a categoria       |
| `subcategoria`  | TEXT        | Subcategoria opcional        |
| `data`          | TIMESTAMPTZ | Data da transacao            |
| `recorrente`    | BOOLEAN     | Se e recorrente              |
| `descricao`     | TEXT        | Descricao da transacao       |
| `created_at`    | TIMESTAMPTZ | Data de criacao              |

## Operacoes CRUD

- **Criar**: `CreateTransactionUseCase` - valida Money, tipo e categoria
- **Listar**: `ListTransactionsUseCase` - retorna transacoes do usuario com filtro por mes
- **Atualizar**: `UpdateTransactionUseCase` - atualiza campos da transacao
- **Excluir**: `DeleteTransactionUseCase` - remove por id

## Filtros

- **Por mes**: `useMonthFilter` hook com `MonthSelector` component para navegacao mes a mes
- **Por categoria**: filtro por `categoria_id`
- **Busca por descricao**: `SearchTransactionsUseCase` com busca textual

## Busca Debounced

O componente `SearchBar` usa o hook `useDebounce` para evitar requisicoes excessivas durante digitacao. A busca e disparada apos o usuario parar de digitar.

## Marcacao como Recorrente

Transacoes podem ser marcadas como `recorrente = true` para identificar gastos fixos mensais (aluguel, assinaturas, etc).

## Lista de Transacoes

- Renderizada com `FlatList` do React Native
- Pull-to-refresh para recarregar dados
- Paginacao com `DEFAULT_PAGE_SIZE = 50`
- Exibicao de valor com `MoneyDisplay` component
- `EmptyState` quando nao ha transacoes

## Exportacao CSV

- `ExportDataUseCase` gera arquivo CSV com todas as transacoes
- Utiliza `CsvExporter` da camada de infraestrutura
- Compartilhamento via `expo-sharing`

## Rotas

| Rota                            | Funcao              |
|---------------------------------|---------------------|
| `app/(tabs)/transactions/`      | Lista de transacoes |
| `app/(tabs)/transactions/new`   | Nova transacao      |
| `app/(tabs)/transactions/[id]`  | Editar transacao    |

## Store

O `useTransactionStore` (Zustand) gerencia:
- `transactions`: lista de transacoes
- `isLoading`: estado de carregamento
- `fetch()`, `create()`, `update()`, `delete()`, `search()`
