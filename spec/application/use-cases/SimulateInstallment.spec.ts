import { SimulateInstallmentUseCase } from '../../../src/application/use-cases/installment/SimulateInstallmentUseCase';

describe('SimulateInstallmentUseCase', () => {
  let useCase: SimulateInstallmentUseCase;

  beforeEach(() => {
    useCase = new SimulateInstallmentUseCase();
  });

  it('should simulate installment with personalizado model', async () => {
    const result = await useCase.execute({
      userId: 'user-1',
      descricao: 'Notebook',
      valorTotalCentavos: 350000,
      numeroParcelas: 5,
      taxaJurosPontoBase: 500,
      tipoJuros: 'simples',
      modeloAmortizacao: 'personalizado',
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.parcelas).toHaveLength(5);
      expect(result.value.totalPagoCentavos).toBeGreaterThan(350000);
      expect(result.value.totalJurosCentavos).toBeGreaterThan(0);
      // First parcela: base=70000, juros on 280000 at 5% = 14000
      expect(result.value.parcelas[0].valorAmortizacaoCentavos).toBe(70000);
      expect(result.value.parcelas[0].valorJurosCentavos).toBe(14000);
    }
  });

  it('should simulate with SAC model', async () => {
    const result = await useCase.execute({
      userId: 'user-1',
      descricao: 'Carro',
      valorTotalCentavos: 100000,
      numeroParcelas: 4,
      taxaJurosPontoBase: 1000,
      tipoJuros: 'simples',
      modeloAmortizacao: 'SAC',
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.parcelas).toHaveLength(4);
      // SAC: first parcela is largest
      expect(result.value.parcelas[0].valorParcelaCentavos).toBeGreaterThan(
        result.value.parcelas[3].valorParcelaCentavos,
      );
    }
  });

  it('should fail with invalid data', async () => {
    const result = await useCase.execute({
      userId: 'user-1',
      descricao: '',
      valorTotalCentavos: 0,
      numeroParcelas: 1,
      taxaJurosPontoBase: 500,
      tipoJuros: 'simples',
      modeloAmortizacao: 'personalizado',
    });

    expect(result.ok).toBe(false);
  });
});
