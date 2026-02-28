# 📱 Finanças+ --- Prompt Completo de Desenvolvimento

## 🎯 Objetivo

Desenvolver um aplicativo completo de controle financeiro pessoal
chamado **Finanças+**, utilizando **React** como base principal
(frontend + lógica), com armazenamento de dados em **banco online
gratuito**, sem necessidade de backend próprio pago.

O sistema deve ser moderno, escalável, performático e 100% funcional
utilizando apenas serviços gratuitos.

------------------------------------------------------------------------

# 🧱 Arquitetura Obrigatória

## 🔹 Stack Principal

-   React 18+
-   Vite ou Next.js
-   React Router
-   Context API ou Zustand
-   TailwindCSS
-   Recharts
-   PWA habilitado

------------------------------------------------------------------------

## 🔹 Backend (Serverless e Gratuito)

NÃO criar backend Node separado.

Utilizar uma solução gratuita:

-   Supabase (recomendado) ou
-   Firebase (Spark Plan gratuito)

Requisitos obrigatórios:

-   Autenticação por email/senha
-   Banco online gratuito
-   Dados isolados por userId
-   Regras de segurança configuradas
-   Funcionamento 100% serverless

------------------------------------------------------------------------

# 📊 Funcionalidades do Sistema

## 1️⃣ Cadastro de Despesas e Receitas

Estrutura:

-   id
-   userId
-   tipo (receita \| despesa)
-   valor
-   categoriaId
-   subcategoria
-   data
-   recorrente (boolean)
-   descricao
-   createdAt

Funcionalidades:

-   CRUD completo
-   Filtro por mês
-   Filtro por categoria
-   Marcar como recorrente
-   Exportação CSV
-   Busca por descrição

------------------------------------------------------------------------

## 2️⃣ Sistema de Categorias

Permitir:

-   Criar categoria personalizada
-   Criar subcategoria
-   Definir cor personalizada
-   Definir ícone opcional
-   Marcar como Essencial ou Supérflua

------------------------------------------------------------------------

## 3️⃣ Gestão Avançada de Parcelamentos

Estrutura:

-   id
-   userId
-   descricao
-   valorTotal
-   numeroParcelas
-   parcelaAtual
-   valorParcelaBase
-   taxaJurosPercentual
-   tipoJuros (simples \| composto)
-   modeloAmortizacao (PRICE \| SAC \| personalizado)
-   createdAt

### 🔢 Regra de Cálculo Obrigatória

Exemplo:

Parcela 01 = 700\
Total = 3500\
Restante = 3500 - 700 = 2800\
Juros = 5% sobre 2800

Fórmula Base:

juros = (taxa / 100) \* (valorTotal - valorParcelaAtual)\
valorParcelaComJuros = valorParcelaBase + juros

Implementar:

-   Simulação dinâmica
-   Tabela de amortização
-   Alteração de taxa em tempo real
-   Total final pago
-   Total de juros pagos
-   Gráfico da dívida decrescente
-   Juros simples
-   Juros compostos
-   Modelo SAC
-   Modelo PRICE

------------------------------------------------------------------------

## 4️⃣ Dashboard Financeiro

-   Total gasto no mês
-   Total de receitas
-   Saldo atual
-   Gráfico pizza por categoria
-   Gráfico linha últimos 6 meses
-   Indicador visual de orçamento
-   Projeção de saldo futuro
-   Indicador essenciais vs supérfluos

------------------------------------------------------------------------

## 5️⃣ Sistema de Orçamento

-   Definir limite mensal por categoria
-   Alerta 80%
-   Alerta 100%
-   Histórico de estouro

------------------------------------------------------------------------

## 6️⃣ Previsão Inteligente

Baseado em:

-   Média móvel últimos 3 meses
-   Tendência linear simples
-   Projeção próximos 3 meses
-   Simulação impacto de parcelas

------------------------------------------------------------------------

## 7️⃣ Segurança

-   Login obrigatório
-   Logout por inatividade
-   Dados isolados por usuário
-   Regras de segurança Supabase/Firebase
-   Validação de inputs

------------------------------------------------------------------------

# 🗂 Estrutura do Banco

## users

-   id
-   email
-   createdAt

## categories

-   id
-   userId
-   nome
-   cor
-   essencial
-   createdAt

## transactions

-   id
-   userId
-   tipo
-   valor
-   categoriaId
-   data
-   recorrente
-   descricao
-   createdAt

## installments

-   id
-   userId
-   descricao
-   valorTotal
-   numeroParcelas
-   taxaJurosPercentual
-   tipoJuros
-   modeloAmortizacao
-   createdAt

------------------------------------------------------------------------

# 🎨 UX/UI

-   Interface moderna
-   Dark mode
-   Mobile-first
-   Abas: Dashboard \| Transações \| Parcelamentos \| Orçamentos \|
    Configurações
-   Animações suaves
-   Loading states

------------------------------------------------------------------------

# 🚀 Diferenciais

-   Simulador de dívida
-   Exportação CSV
-   Backup JSON
-   Offline com localStorage
-   PWA instalável
-   Insights automáticos

------------------------------------------------------------------------

# 🎯 Objetivo Final

Criar um aplicativo financeiro robusto, moderno e gratuito com:

-   Parcelamentos com juros dinâmicos
-   Dashboards completos
-   Previsões futuras
-   Banco online gratuito
-   Arquitetura serverless
-   Sem backend pago
