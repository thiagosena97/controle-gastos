# Dashboard

## Visao Geral

Tela principal do app com resumo financeiro completo: totais, graficos por categoria e historico, indicadores de gastos essenciais vs superfluos e alertas de orcamento.

## Componentes do Dashboard

### SummaryCards

Exibe tres cards com os totais do mes selecionado:
- **Total Receitas**: soma de todas as transacoes tipo `receita`
- **Total Despesas**: soma de todas as transacoes tipo `despesa`
- **Saldo**: receitas - despesas (verde se positivo, vermelho se negativo)

Calculo feito pelo `TransactionAggregationService` no dominio.

### Grafico Pizza por Categoria (CategoryPieChart)

- Distribuicao dos gastos por categoria no mes
- Cores das fatias conforme a cor definida na categoria
- Renderizado com `react-native-svg`

### Grafico Linha Ultimos 6 Meses (MonthlyLineChart)

- Historico de receitas e despesas dos ultimos 6 meses
- Duas linhas: verde (receitas) e vermelha (despesas)
- Permite visualizar tendencia de gastos

### Essenciais vs Superfluos

- Compara gastos em categorias marcadas como `essencial = true` vs `essencial = false`
- Indicador visual com percentuais

### Alertas de Orcamento (BudgetAlertBanner)

- Banner no topo com categorias que atingiram 80% ou 100% do limite
- Cores dinamicas conforme severidade (amarelo/vermelho)

### Projecao de Saldo (BalanceProjection)

- Projecao do saldo para os proximos meses
- Baseado nos dados do `ForecastingService`

### Painel de Insights (InsightsPanel)

- Analises automaticas sobre os gastos
- Identificacao de padroes e sugestoes

## Navegacao por Mes

Componente `MonthSelector` permite navegar entre meses com setas esquerda/direita. O hook `useMonthFilter` gerencia o mes/ano selecionado e filtra os dados do dashboard.

## Use Case

`GetDashboardUseCase` agrega dados de `TransactionRepository` e `CategoryRepository` para montar a visao completa do dashboard.

## Rota

| Rota                  | Funcao              |
|-----------------------|---------------------|
| `app/(tabs)/`         | Dashboard principal |

## Store

O `useDashboardStore` (Zustand) gerencia:
- `summary`: totais de receitas, despesas e saldo
- `categoryBreakdown`: distribuicao por categoria
- `monthlyHistory`: historico mensal
- `isLoading`: estado de carregamento
- `fetch(month, year)`
