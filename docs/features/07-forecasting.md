# Previsao Financeira

## Visao Geral

Sistema de previsao inteligente que projeta gastos futuros com base em historico, usando media movel e tendencia linear. Inclui simulacao de impacto de parcelas.

## Algoritmos

### Media Movel (Moving Average)

Calcula a media dos ultimos 3 meses (`MOVING_AVERAGE_WINDOW = 3`):

```
MA = (valor_mes_1 + valor_mes_2 + valor_mes_3) / 3
```

Implementado em `ForecastingService.movingAverage()`.

### Tendencia Linear (Least Squares)

Regressao linear simples sobre os valores historicos:

```
y = a + bx

b = (n * sum(xy) - sum(x) * sum(y)) / (n * sum(x^2) - sum(x)^2)
a = (sum(y) - b * sum(x)) / n
```

Implementado em `ForecastingService.linearTrend()`.

### Projecao Combinada

Projecao dos proximos 3 meses (`FORECAST_MONTHS_FORWARD = 3`) usando combinacao ponderada:

```
projecao = 60% * media_movel + 40% * tendencia_linear
```

Peso maior na media movel para suavizar oscilacoes; tendencia linear captura direcao geral.

Valores negativos sao ajustados para zero (`Math.max(0, projected)`).

## Simulacao de Impacto de Parcelas

O metodo `addInstallmentImpact()` soma o valor mensal das parcelas ativas a cada mes projetado, permitindo visualizar como parcelamentos afetam o fluxo futuro.

```
projecao_com_parcelas[i] = projecao[i] + valor_mensal_parcela
```

## Grafico de Previsao (ForecastChart)

Componente `ForecastChart` exibe:

- **Linha solida**: dados historicos (ultimos 3 meses)
- **Linha tracejada**: projecao futura (proximos 3 meses)
- Cada ponto marcado como `tipo: 'historico'` ou `tipo: 'projecao'`

## Parametros de Configuracao

| Constante                 | Valor | Descricao                    |
|---------------------------|-------|------------------------------|
| `FORECAST_MONTHS_BACK`    | 3     | Meses de historico analisado |
| `FORECAST_MONTHS_FORWARD` | 3     | Meses de projecao futura     |
| `MOVING_AVERAGE_WINDOW`   | 3     | Janela da media movel        |

## Use Case

`GetForecastUseCase` busca transacoes historicas via `TransactionRepository` e usa `ForecastingService` para gerar as projecoes.

## Store

O `useForecastStore` (Zustand) gerencia:
- `forecastPoints`: pontos historicos + projetados
- `isLoading`: estado de carregamento
- `fetch()`
