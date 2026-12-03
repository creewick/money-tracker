import { CHART_BOX } from './CHART_BOX';

export function scaleToHeight(values: readonly number[]): (value: number) => number {
  const min = Math.min(...values);
  const span = Math.max(...values) - min || 1;
  const usable = CHART_BOX.height - CHART_BOX.inset * 2;
  return (value) => CHART_BOX.inset + usable - ((value - min) / span) * usable;
}
