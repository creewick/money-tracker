import type { BarChartGeometry } from './BarChartGeometry';

type Target = { element: HTMLElement; geo: BarChartGeometry; count: number };

export function barIndexAt({ element, geo, count }: Target, clientX: number): number {
  const x = clientX - element.getBoundingClientRect().left;
  const index = Math.floor(Math.min(Math.max(x, 0), geo.plotWidth - 1) / geo.slot);
  return Math.min(Math.max(index, 0), count - 1);
}
