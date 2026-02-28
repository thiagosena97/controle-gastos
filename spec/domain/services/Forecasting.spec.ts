import { ForecastingService } from '../../../src/domain/services/ForecastingService';
import { fixtures } from '../__fixtures__';

describe('ForecastingService', () => {
  const service = new ForecastingService();

  it('should calculate moving average', () => {
    const values = [100, 200, 300];
    expect(service.movingAverage(values, 3)).toBe(200);
  });

  it('should handle empty values', () => {
    expect(service.movingAverage([], 3)).toBe(0);
  });

  it('should calculate linear trend', () => {
    const values = [100, 200, 300];
    const { slope, intercept } = service.linearTrend(values);
    expect(slope).toBe(100);
    expect(intercept).toBe(100);
  });

  it('should project future values', () => {
    const values = [10000, 12000, 14000]; // increasing trend
    const projections = service.projectFuture(values, 3);
    expect(projections).toHaveLength(3);
    // Should project increasing values
    projections.forEach((p) => expect(p).toBeGreaterThan(0));
  });

  it('should generate forecast with historical and projected', () => {
    const months = [fixtures.monthYear.jan2025(), fixtures.monthYear.feb2025(), fixtures.monthYear.mar2025()];
    const values = [50000, 55000, 60000];
    const forecast = service.generateForecast(months, values, 3);

    expect(forecast).toHaveLength(6);
    expect(forecast.filter((p) => p.tipo === 'historico')).toHaveLength(3);
    expect(forecast.filter((p) => p.tipo === 'projecao')).toHaveLength(3);
  });

  it('should add installment impact', () => {
    const projections = [10000, 12000, 14000];
    const withImpact = service.addInstallmentImpact(projections, 5000);
    expect(withImpact).toEqual([15000, 17000, 19000]);
  });
});
