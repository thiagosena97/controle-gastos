import { Money } from '../value-objects/Money';
import { MonthYear } from '../value-objects/MonthYear';

export interface ForecastPoint {
  mesAno: MonthYear;
  valorProjetado: Money;
  tipo: 'historico' | 'projecao';
}

export class ForecastingService {
  /**
   * Moving average of last N months.
   */
  movingAverage(values: number[], window: number): number {
    if (values.length === 0) return 0;
    const slice = values.slice(-window);
    const sum = slice.reduce((a, b) => a + b, 0);
    return Math.round(sum / slice.length);
  }

  /**
   * Simple linear trend using least squares.
   * y = a + bx
   * b = (n*sum(xy) - sum(x)*sum(y)) / (n*sum(x^2) - (sum(x))^2)
   * a = (sum(y) - b*sum(x)) / n
   */
  linearTrend(values: number[]): { slope: number; intercept: number } {
    const n = values.length;
    if (n < 2) return { slope: 0, intercept: values[0] || 0 };

    let sumX = 0;
    let sumY = 0;
    let sumXY = 0;
    let sumX2 = 0;

    for (let i = 0; i < n; i++) {
      sumX += i;
      sumY += values[i];
      sumXY += i * values[i];
      sumX2 += i * i;
    }

    const denominator = n * sumX2 - sumX * sumX;
    if (denominator === 0) return { slope: 0, intercept: sumY / n };

    const slope = (n * sumXY - sumX * sumY) / denominator;
    const intercept = (sumY - slope * sumX) / n;

    return { slope, intercept };
  }

  /**
   * Project next N months based on historical data.
   * Uses weighted combination of moving average and linear trend.
   */
  projectFuture(
    historicalValues: number[],
    monthsForward: number,
    movingAverageWindow: number = 3,
  ): number[] {
    if (historicalValues.length === 0) {
      return new Array(monthsForward).fill(0);
    }

    const ma = this.movingAverage(historicalValues, movingAverageWindow);
    const { slope, intercept } = this.linearTrend(historicalValues);
    const n = historicalValues.length;

    const projections: number[] = [];
    for (let i = 0; i < monthsForward; i++) {
      const trendValue = intercept + slope * (n + i);
      // Weighted: 60% moving average, 40% trend
      const projected = Math.round(0.6 * ma + 0.4 * trendValue);
      projections.push(Math.max(0, projected));
    }

    return projections;
  }

  /**
   * Generate full forecast with historical + projected points.
   */
  generateForecast(
    historicalMonths: MonthYear[],
    historicalValues: number[],
    monthsForward: number = 3,
  ): ForecastPoint[] {
    const points: ForecastPoint[] = [];

    // Historical points
    for (let i = 0; i < historicalMonths.length; i++) {
      const moneyResult = Money.create(historicalValues[i]);
      if (moneyResult.ok) {
        points.push({
          mesAno: historicalMonths[i],
          valorProjetado: moneyResult.value,
          tipo: 'historico',
        });
      }
    }

    // Projected points
    const projections = this.projectFuture(historicalValues, monthsForward);
    let lastMonth = historicalMonths[historicalMonths.length - 1];

    for (let i = 0; i < projections.length; i++) {
      lastMonth = lastMonth.next();
      const moneyResult = Money.create(projections[i]);
      if (moneyResult.ok) {
        points.push({
          mesAno: lastMonth,
          valorProjetado: moneyResult.value,
          tipo: 'projecao',
        });
      }
    }

    return points;
  }

  /**
   * Simulate impact of adding installment payments to future projections.
   */
  addInstallmentImpact(
    projections: number[],
    monthlyInstallmentCents: number,
  ): number[] {
    return projections.map((v) => v + monthlyInstallmentCents);
  }
}
