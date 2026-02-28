export interface Database {
  public: {
    Tables: {
      transactions: {
        Row: {
          id: string;
          user_id: string;
          tipo: string;
          valor_centavos: number;
          categoria_id: string;
          subcategoria: string | null;
          data: string;
          recorrente: boolean;
          descricao: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          tipo: string;
          valor_centavos: number;
          categoria_id: string;
          subcategoria?: string | null;
          data: string;
          recorrente?: boolean;
          descricao: string;
          created_at?: string;
        };
        Update: {
          tipo?: string;
          valor_centavos?: number;
          categoria_id?: string;
          subcategoria?: string | null;
          data?: string;
          recorrente?: boolean;
          descricao?: string;
        };
      };
      categories: {
        Row: {
          id: string;
          user_id: string;
          nome: string;
          cor: string;
          icone: string | null;
          essencial: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          nome: string;
          cor: string;
          icone?: string | null;
          essencial?: boolean;
          created_at?: string;
        };
        Update: {
          nome?: string;
          cor?: string;
          icone?: string | null;
          essencial?: boolean;
        };
      };
      installments: {
        Row: {
          id: string;
          user_id: string;
          descricao: string;
          valor_total_centavos: number;
          numero_parcelas: number;
          taxa_juros_ponto_base: number;
          tipo_juros: string;
          modelo_amortizacao: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          descricao: string;
          valor_total_centavos: number;
          numero_parcelas: number;
          taxa_juros_ponto_base: number;
          tipo_juros: string;
          modelo_amortizacao: string;
          created_at?: string;
        };
        Update: never;
      };
      budgets: {
        Row: {
          id: string;
          user_id: string;
          categoria_id: string;
          limite_centavos: number;
          mes: number;
          ano: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          categoria_id: string;
          limite_centavos: number;
          mes: number;
          ano: number;
          created_at?: string;
        };
        Update: {
          limite_centavos?: number;
        };
      };
    };
  };
}
