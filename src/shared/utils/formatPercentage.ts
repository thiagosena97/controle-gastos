export function formatPercentage(basisPoints: number): string {
  const percent = basisPoints / 100;
  return `${percent.toFixed(2)}%`;
}
