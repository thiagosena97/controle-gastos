import { Budget } from '../../domain/entities/Budget';
import { Money } from '../../domain/value-objects/Money';
import { MonthYear } from '../../domain/value-objects/MonthYear';
import { BudgetDTO, CreateBudgetDTO, BudgetAlertDTO } from '../dto';
import { BudgetAlert } from '../../domain/services/BudgetAlertService';

export class BudgetMapper {
  static toDTO(entity: Budget): BudgetDTO {
    return {
      id: entity.id,
      userId: entity.userId,
      categoriaId: entity.categoriaId,
      limiteCentavos: entity.limite.value,
      mes: entity.mesAno.month,
      ano: entity.mesAno.year,
      createdAt: entity.createdAt.toISOString(),
    };
  }

  static toDTOList(entities: Budget[]): BudgetDTO[] {
    return entities.map(BudgetMapper.toDTO);
  }

  static alertToDTO(alert: BudgetAlert): BudgetAlertDTO {
    return {
      budgetId: alert.budget.id,
      categoriaId: alert.budget.categoriaId,
      limiteCentavos: alert.budget.limite.value,
      gastoCentavos: alert.spent.value,
      status: alert.status,
      porcentagemUso: alert.usagePercentage,
      restanteCentavos: alert.remaining.value,
    };
  }

  static alertsToDTOList(alerts: BudgetAlert[]): BudgetAlertDTO[] {
    return alerts.map(BudgetMapper.alertToDTO);
  }

  static toDomain(dto: CreateBudgetDTO, id: string): Budget | null {
    const moneyResult = Money.create(dto.limiteCentavos);
    if (!moneyResult.ok) return null;

    const monthYearResult = MonthYear.create(dto.mes, dto.ano);
    if (!monthYearResult.ok) return null;

    return new Budget({
      id,
      userId: dto.userId,
      categoriaId: dto.categoriaId,
      limite: moneyResult.value,
      mesAno: monthYearResult.value,
      createdAt: new Date(),
    });
  }
}
