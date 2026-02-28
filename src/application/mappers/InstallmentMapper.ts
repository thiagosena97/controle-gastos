import { Installment } from '../../domain/entities/Installment';
import { InstallmentParcela } from '../../domain/entities/InstallmentParcela';
import { Money } from '../../domain/value-objects/Money';
import { Percentage } from '../../domain/value-objects/Percentage';
import { InterestType } from '../../domain/value-objects/InterestType';
import { AmortizationModel } from '../../domain/value-objects/AmortizationModel';
import { InstallmentDTO, CreateInstallmentDTO, ParcelaDTO, SimulationResultDTO } from '../dto';

export class InstallmentMapper {
  static toDTO(entity: Installment): InstallmentDTO {
    return {
      id: entity.id,
      userId: entity.userId,
      descricao: entity.descricao,
      valorTotalCentavos: entity.valorTotal.value,
      numeroParcelas: entity.numeroParcelas,
      taxaJurosPontoBase: entity.taxaJuros.value,
      tipoJuros: entity.tipoJuros.value,
      modeloAmortizacao: entity.modeloAmortizacao.value,
      createdAt: entity.createdAt.toISOString(),
    };
  }

  static toDTOList(entities: Installment[]): InstallmentDTO[] {
    return entities.map(InstallmentMapper.toDTO);
  }

  static parcelaToDTO(parcela: InstallmentParcela): ParcelaDTO {
    return {
      numero: parcela.numero,
      valorAmortizacaoCentavos: parcela.valorAmortizacao.value,
      valorJurosCentavos: parcela.valorJuros.value,
      valorParcelaCentavos: parcela.valorParcela.value,
      saldoDevedorCentavos: parcela.saldoDevedor.value,
    };
  }

  static toSimulationResult(
    parcelas: InstallmentParcela[],
    totalPaid: Money,
    totalInterest: Money,
  ): SimulationResultDTO {
    return {
      parcelas: parcelas.map(InstallmentMapper.parcelaToDTO),
      totalPagoCentavos: totalPaid.value,
      totalJurosCentavos: totalInterest.value,
    };
  }

  static toDomain(dto: CreateInstallmentDTO, id: string): Installment | null {
    const moneyResult = Money.create(dto.valorTotalCentavos);
    if (!moneyResult.ok) return null;

    const taxaResult = Percentage.create(dto.taxaJurosPontoBase);
    if (!taxaResult.ok) return null;

    const tipoJuros = InterestType.fromString(dto.tipoJuros);
    if (!tipoJuros) return null;

    const modelo = AmortizationModel.fromString(dto.modeloAmortizacao);
    if (!modelo) return null;

    return new Installment({
      id,
      userId: dto.userId,
      descricao: dto.descricao,
      valorTotal: moneyResult.value,
      numeroParcelas: dto.numeroParcelas,
      taxaJuros: taxaResult.value,
      tipoJuros,
      modeloAmortizacao: modelo,
      createdAt: new Date(),
    });
  }
}
