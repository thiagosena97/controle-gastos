import { Color } from '../value-objects/Color';

export interface CategoryProps {
  id: string;
  userId: string;
  nome: string;
  cor: Color;
  icone?: string;
  essencial: boolean;
  createdAt: Date;
}

export class Category {
  readonly id: string;
  readonly userId: string;
  readonly nome: string;
  readonly cor: Color;
  readonly icone?: string;
  readonly essencial: boolean;
  readonly createdAt: Date;

  constructor(props: CategoryProps) {
    if (!props.nome.trim()) {
      throw new Error('Nome da categoria é obrigatório');
    }
    this.id = props.id;
    this.userId = props.userId;
    this.nome = props.nome.trim();
    this.cor = props.cor;
    this.icone = props.icone;
    this.essencial = props.essencial;
    this.createdAt = props.createdAt;
  }

  isEssencial(): boolean {
    return this.essencial;
  }

  isSuperflua(): boolean {
    return !this.essencial;
  }

  withNome(nome: string): Category {
    return new Category({ ...this.toProps(), nome });
  }

  withCor(cor: Color): Category {
    return new Category({ ...this.toProps(), cor });
  }

  withEssencial(essencial: boolean): Category {
    return new Category({ ...this.toProps(), essencial });
  }

  toProps(): CategoryProps {
    return {
      id: this.id,
      userId: this.userId,
      nome: this.nome,
      cor: this.cor,
      icone: this.icone,
      essencial: this.essencial,
      createdAt: this.createdAt,
    };
  }
}
