export type BalanceChartGeometry = {
  width: number;
  height: number;
  plotWidth: number;
  baseline: number;
  ticks: readonly number[];
  x: (date: string) => number;
  y: (value: number) => number;
};
