# Orcamentos

## Visao Geral

Sistema de limites mensais por categoria com alertas visuais progressivos quando o gasto se aproxima ou ultrapassa o limite definido.

## Estrutura do Orcamento

| Campo             | Tipo    | Descricao                          |
|-------------------|---------|------------------------------------|
| `id`              | UUID    | Identificador unico                |
| `user_id`         | UUID    | Referencia ao usuario              |
| `categoria_id`    | UUID    | Referencia a categoria             |
| `limite_centavos` | INTEGER | Limite em centavos (> 0)           |
| `mes`             | INTEGER | Mes (1-12)                         |
| `ano`             | INTEGER | Ano (>= 2000)                     |
| `created_at`      | TIMESTAMPTZ | Data de criacao                |

Restricao unica: `(user_id, categoria_id, mes, ano)` - um orcamento por categoria por mes.

## Sistema de Alertas

Definidos em `appConstants.ts`:
- **Warning (80%)**: `BUDGET_WARNING_THRESHOLD = 0.8`
- **Exceeded (100%)**: `BUDGET_EXCEEDED_THRESHOLD = 1.0`

O `BudgetAlertService` (dominio) e `CheckBudgetAlertsUseCase` verificam os gastos do mes contra os limites definidos.

### Niveis de Alerta

| Percentual Gasto | Status     | Cor             |
|-------------------|-----------|-----------------|
| 0% - 79%          | Normal    | Verde (`#22c55e`) |
| 80% - 99%         | Warning   | Amarelo (`#f59e0b`) |
| 100%+              | Exceeded  | Vermelho (`#ef4444`) |

## BudgetProgressBar

Componente `BudgetProgressBar` exibe visualmente o progresso do gasto em relacao ao limite:

- Barra de progresso com largura proporcional ao percentual gasto
- Cor dinamica conforme nivel de alerta (verde -> amarelo -> vermelho)
- Exibe valor gasto / limite e percentual

## Banner de Alertas no Dashboard

Componente `BudgetAlertBanner` exibe alertas ativos no topo do dashboard:
- Lista categorias que atingiram 80% ou 100% do limite
- Hook `useBudgetAlerts` busca e atualiza alertas automaticamente

## Operacoes

- **Criar**: `CreateBudgetUseCase`
- **Atualizar**: `UpdateBudgetUseCase`
- **Listar**: `ListBudgetsUseCase`
- **Verificar Alertas**: `CheckBudgetAlertsUseCase`

## Rotas

| Rota                         | Funcao             |
|------------------------------|---------------------|
| `app/(tabs)/budgets/`        | Lista de orcamentos |
| `app/(tabs)/budgets/[id]`    | Editar orcamento    |

## Store

O `useBudgetStore` (Zustand) gerencia:
- `budgets`: lista de orcamentos
- `alerts`: alertas ativos
- `isLoading`: estado de carregamento
- `fetch()`, `create()`, `update()`, `checkAlerts()`
