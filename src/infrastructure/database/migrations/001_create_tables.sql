-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  nome TEXT NOT NULL,
  cor TEXT NOT NULL DEFAULT '#4f46e5',
  icone TEXT,
  essencial BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  tipo TEXT NOT NULL CHECK (tipo IN ('receita', 'despesa')),
  valor_centavos INTEGER NOT NULL CHECK (valor_centavos > 0),
  categoria_id UUID NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  subcategoria TEXT,
  data TIMESTAMPTZ NOT NULL,
  recorrente BOOLEAN NOT NULL DEFAULT false,
  descricao TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Installments table
CREATE TABLE IF NOT EXISTS installments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  descricao TEXT NOT NULL,
  valor_total_centavos INTEGER NOT NULL CHECK (valor_total_centavos > 0),
  numero_parcelas INTEGER NOT NULL CHECK (numero_parcelas >= 2),
  taxa_juros_ponto_base INTEGER NOT NULL CHECK (taxa_juros_ponto_base >= 0),
  tipo_juros TEXT NOT NULL CHECK (tipo_juros IN ('simples', 'composto')),
  modelo_amortizacao TEXT NOT NULL CHECK (modelo_amortizacao IN ('PRICE', 'SAC', 'personalizado')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Budgets table
CREATE TABLE IF NOT EXISTS budgets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  categoria_id UUID NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  limite_centavos INTEGER NOT NULL CHECK (limite_centavos > 0),
  mes INTEGER NOT NULL CHECK (mes >= 1 AND mes <= 12),
  ano INTEGER NOT NULL CHECK (ano >= 2000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, categoria_id, mes, ano)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_data ON transactions(data);
CREATE INDEX IF NOT EXISTS idx_transactions_categoria ON transactions(categoria_id);
CREATE INDEX IF NOT EXISTS idx_categories_user_id ON categories(user_id);
CREATE INDEX IF NOT EXISTS idx_installments_user_id ON installments(user_id);
CREATE INDEX IF NOT EXISTS idx_budgets_user_id ON budgets(user_id);
CREATE INDEX IF NOT EXISTS idx_budgets_mes_ano ON budgets(mes, ano);
