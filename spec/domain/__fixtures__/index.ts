import { Money } from '../../../src/domain/value-objects/Money';
import { Percentage } from '../../../src/domain/value-objects/Percentage';
import { MonthYear } from '../../../src/domain/value-objects/MonthYear';
import { TransactionType } from '../../../src/domain/value-objects/TransactionType';
import { InterestType } from '../../../src/domain/value-objects/InterestType';
import { AmortizationModel } from '../../../src/domain/value-objects/AmortizationModel';
import { Color } from '../../../src/domain/value-objects/Color';
import { Email } from '../../../src/domain/value-objects/Email';
import { Transaction } from '../../../src/domain/entities/Transaction';
import { Category } from '../../../src/domain/entities/Category';
import { Installment } from '../../../src/domain/entities/Installment';
import { Budget } from '../../../src/domain/entities/Budget';

function unwrap<T>(result: { ok: boolean; value?: T }): T {
  if (!result.ok) throw new Error('Unexpected failure in fixture');
  return (result as any).value;
}

export const fixtures = {
  money: {
    hundred: () => unwrap(Money.create(10000)),      // R$100.00
    fifty: () => unwrap(Money.create(5000)),          // R$50.00
    thousand: () => unwrap(Money.create(100000)),     // R$1,000.00
    threeThousandFive: () => unwrap(Money.create(350000)), // R$3,500.00
    zero: () => Money.zero(),
  },
  percentage: {
    five: () => unwrap(Percentage.create(500)),       // 5%
    ten: () => unwrap(Percentage.create(1000)),       // 10%
    zero: () => unwrap(Percentage.create(0)),         // 0%
  },
  monthYear: {
    jan2025: () => unwrap(MonthYear.create(1, 2025)),
    feb2025: () => unwrap(MonthYear.create(2, 2025)),
    mar2025: () => unwrap(MonthYear.create(3, 2025)),
    dec2024: () => unwrap(MonthYear.create(12, 2024)),
  },
  color: {
    red: () => unwrap(Color.create('#FF0000')),
    blue: () => unwrap(Color.create('#0000FF')),
  },
  email: {
    valid: () => unwrap(Email.create('test@example.com')),
  },
  transaction(overrides?: Partial<any>): Transaction {
    return new Transaction({
      id: 'tx-1',
      userId: 'user-1',
      tipo: TransactionType.DESPESA,
      valor: fixtures.money.hundred(),
      categoriaId: 'cat-1',
      data: new Date(2025, 0, 15),
      recorrente: false,
      descricao: 'Supermercado',
      createdAt: new Date(),
      ...overrides,
    });
  },
  receita(overrides?: Partial<any>): Transaction {
    return new Transaction({
      id: 'tx-2',
      userId: 'user-1',
      tipo: TransactionType.RECEITA,
      valor: fixtures.money.thousand(),
      categoriaId: 'cat-2',
      data: new Date(2025, 0, 5),
      recorrente: false,
      descricao: 'Salário',
      createdAt: new Date(),
      ...overrides,
    });
  },
  category(overrides?: Partial<any>): Category {
    return new Category({
      id: 'cat-1',
      userId: 'user-1',
      nome: 'Alimentação',
      cor: fixtures.color.red(),
      essencial: true,
      createdAt: new Date(),
      ...overrides,
    });
  },
  installment(overrides?: Partial<any>): Installment {
    return new Installment({
      id: 'inst-1',
      userId: 'user-1',
      descricao: 'Notebook',
      valorTotal: fixtures.money.threeThousandFive(),
      numeroParcelas: 5,
      taxaJuros: fixtures.percentage.five(),
      tipoJuros: InterestType.SIMPLES,
      modeloAmortizacao: AmortizationModel.PERSONALIZADO,
      createdAt: new Date(),
      ...overrides,
    });
  },
  budget(overrides?: Partial<any>): Budget {
    return new Budget({
      id: 'budget-1',
      userId: 'user-1',
      categoriaId: 'cat-1',
      limite: fixtures.money.thousand(),
      mesAno: fixtures.monthYear.jan2025(),
      createdAt: new Date(),
      ...overrides,
    });
  },
};
