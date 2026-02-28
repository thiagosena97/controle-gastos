# Parcelamentos

## Visao Geral

Gestao de parcelamentos com calculo de juros simples e compostos, modelos de amortizacao SAC/PRICE/Personalizado, tabela de amortizacao e simulador interativo.

## Estrutura do Parcelamento

| Campo                    | Tipo    | Descricao                         |
|--------------------------|---------|-----------------------------------|
| `id`                     | UUID    | Identificador unico               |
| `user_id`                | UUID    | Referencia ao usuario             |
| `descricao`              | TEXT    | Descricao do parcelamento         |
| `valor_total_centavos`   | INTEGER | Valor total em centavos (> 0)     |
| `numero_parcelas`        | INTEGER | Numero de parcelas (>= 2)        |
| `taxa_juros_ponto_base`  | INTEGER | Taxa de juros em pontos base      |
| `tipo_juros`             | TEXT    | `simples` ou `composto`           |
| `modelo_amortizacao`     | TEXT    | `PRICE`, `SAC` ou `personalizado` |
| `created_at`             | TIMESTAMPTZ | Data de criacao               |

## Tipos de Juros

### Juros Simples
```
juros = (taxa / 100) * (valorTotal - somaParcelasPagas)
valorParcelaComJuros = valorParcelaBase + juros
```

### Juros Compostos
Calculo via `InterestCalculationService` no dominio, aplica taxa sobre o saldo devedor atualizado a cada periodo.

## Modelos de Amortizacao

### SAC (Sistema de Amortizacao Constante)
- Amortizacao fixa em todas as parcelas
- Juros decrescentes (calculados sobre saldo devedor)
- Parcelas decrescentes ao longo do tempo

### PRICE (Tabela Price)
- Parcelas fixas
- Amortizacao crescente
- Juros decrescentes

### Personalizado
- Permite configuracao manual das parcelas

## Tabela de Amortizacao

Gerada pelo `AmortizationService` (dominio) e exibida pelo componente `AmortizationTable`. Cada linha mostra:

| Parcela | Valor Parcela | Amortizacao | Juros | Saldo Devedor |
|---------|---------------|-------------|-------|---------------|

Resumo inclui:
- Total pago
- Total de juros
- Saldo final

## Simulador Interativo

Componente `InstallmentSimulator` permite:

- Alterar valor total, numero de parcelas e taxa de juros
- Alteracao de taxa em tempo real com **debounce de 500ms** (`useDebounce`)
- Escolher tipo de juros (simples/composto) e modelo de amortizacao
- Ver resultado instantaneo: valor da parcela, total pago, total de juros
- `SimulateInstallmentUseCase` executa os calculos

## Grafico de Divida Decrescente

Componente `DebtDecreasingChart` exibe a evolucao do saldo devedor ao longo das parcelas usando `react-native-svg`.

## Operacoes

- **Criar**: `CreateInstallmentUseCase`
- **Listar**: `ListInstallmentsUseCase`
- **Excluir**: `DeleteInstallmentUseCase`
- **Simular**: `SimulateInstallmentUseCase`
- **Tabela**: `GetAmortizationTableUseCase`

## Rotas

| Rota                                | Funcao                 |
|-------------------------------------|------------------------|
| `app/(tabs)/installments/`          | Lista de parcelamentos |
| `app/(tabs)/installments/new`       | Novo parcelamento      |
| `app/(tabs)/installments/[id]`      | Detalhe/amortizacao    |
| `app/(tabs)/installments/simulator` | Simulador interativo   |

## Store

O `useInstallmentStore` (Zustand) gerencia:
- `installments`: lista de parcelamentos
- `isLoading`: estado de carregamento
- `fetch()`, `create()`, `delete()`, `simulate()`, `getAmortizationTable()`
