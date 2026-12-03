export type BarChartGeometry = {
  width: number;
  height: number;
  plotWidth: number;
  baseline: number;
  slot: number;
  barWidth: number;
  ticks: readonly number[];
  y: (value: number) => number;
};
