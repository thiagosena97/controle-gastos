// Transaction DTOs
export interface CreateTransactionDTO {
  userId: string;
  tipo: string; // 'receita' | 'despesa'
  valorCentavos: number;
  categoriaId: string;
  subcategoria?: string;
  data: string; // ISO date string
  recorrente: boolean;
  descricao: string;
}

export interface UpdateTransactionDTO {
  id: string;
  tipo?: string;
  valorCentavos?: number;
  categoriaId?: string;
  subcategoria?: string;
  data?: string;
  recorrente?: boolean;
  descricao?: string;
}

export interface TransactionDTO {
  id: string;
  userId: string;
  tipo: string;
  valorCentavos: number;
  categoriaId: string;
  subcategoria?: string;
  data: string;
  recorrente: boolean;
  descricao: string;
  createdAt: string;
}

// Category DTOs
export interface CreateCategoryDTO {
  userId: string;
  nome: string;
  cor: string; // hex
  icone?: string;
  essencial: boolean;
}

export interface UpdateCategoryDTO {
  id: string;
  nome?: string;
  cor?: string;
  icone?: string;
  essencial?: boolean;
}

export interface CategoryDTO {
  id: string;
  userId: string;
  nome: string;
  cor: string;
  icone?: string;
  essencial: boolean;
  createdAt: string;
}

// Installment DTOs
export interface CreateInstallmentDTO {
  userId: string;
  descricao: string;
  valorTotalCentavos: number;
  numeroParcelas: number;
  taxaJurosPontoBase: number; // basis points
  tipoJuros: string; // 'simples' | 'composto'
  modeloAmortizacao: string; // 'PRICE' | 'SAC' | 'personalizado'
}

export interface InstallmentDTO {
  id: string;
  userId: string;
  descricao: string;
  valorTotalCentavos: number;
  numeroParcelas: number;
  taxaJurosPontoBase: number;
  tipoJuros: string;
  modeloAmortizacao: string;
  createdAt: string;
}

export interface ParcelaDTO {
  numero: number;
  valorAmortizacaoCentavos: number;
  valorJurosCentavos: number;
  valorParcelaCentavos: number;
  saldoDevedorCentavos: number;
}

export interface SimulationResultDTO {
  parcelas: ParcelaDTO[];
  totalPagoCentavos: number;
  totalJurosCentavos: number;
}

// Budget DTOs
export interface CreateBudgetDTO {
  userId: string;
  categoriaId: string;
  limiteCentavos: number;
  mes: number;
  ano: number;
}

export interface UpdateBudgetDTO {
  id: string;
  limiteCentavos?: number;
}

export interface BudgetDTO {
  id: string;
  userId: string;
  categoriaId: string;
  limiteCentavos: number;
  mes: number;
  ano: number;
  createdAt: string;
}

export interface BudgetAlertDTO {
  budgetId: string;
  categoriaId: string;
  limiteCentavos: number;
  gastoCentavos: number;
  status: string; // 'ok' | 'warning' | 'exceeded'
  porcentagemUso: number;
  restanteCentavos: number;
}

// Dashboard DTOs
export interface DashboardDTO {
  totalReceitasCentavos: number;
  totalDespesasCentavos: number;
  saldoCentavos: number;
  gastosPorCategoria: Array<{ categoriaId: string; totalCentavos: number; count: number }>;
  historicoMensal: Array<{ mes: number; ano: number; receitasCentavos: number; despesasCentavos: number }>;
  totalEssenciaisCentavos: number;
  totalSuperfluosCentavos: number;
}

// Forecast DTOs
export interface ForecastPointDTO {
  mes: number;
  ano: number;
  valorCentavos: number;
  tipo: string; // 'historico' | 'projecao'
}

export interface ForecastDTO {
  pontos: ForecastPointDTO[];
}

// Auth DTOs
export interface LoginDTO {
  email: string;
  password: string;
}

export interface RegisterDTO {
  email: string;
  password: string;
}

export interface UserDTO {
  id: string;
  email: string;
  createdAt: string;
}

// Export DTOs
export interface ExportRequestDTO {
  userId: string;
  format: string; // 'csv' | 'json'
  mes?: number;
  ano?: number;
}

export interface ExportResultDTO {
  filePath: string;
  format: string;
  recordCount: number;
}

// List filter DTOs
export interface ListTransactionsFilterDTO {
  userId: string;
  mes?: number;
  ano?: number;
  categoriaId?: string;
}

export interface SearchTransactionsDTO {
  userId: string;
  query: string;
}

export interface ListBudgetsFilterDTO {
  userId: string;
  mes?: number;
  ano?: number;
}
