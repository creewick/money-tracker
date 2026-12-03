import type { BarChartGeometry } from './BarChartGeometry';

const HALF = 0.5;

export function slotCenter(geo: BarChartGeometry, index: number): number {
  return geo.slot * (index + HALF);
}
