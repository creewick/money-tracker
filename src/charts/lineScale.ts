import { BALANCE_LINE } from './BALANCE_LINE';
import { CHART_BOX } from './CHART_BOX';
import type { LinePoint } from './LinePoint';
import type { Point } from './Point';

type Place = (point: LinePoint) => Point;

const BOTTOM = CHART_BOX.height - BALANCE_LINE.bottomGap;

export function lineScale(values: readonly number[], count: number): Place {
  const y = heightScale(Math.min(...values), Math.max(...values));
  const step = count <= 1 ? 0 : CHART_BOX.width / (count - 1);
  const x = (index: number): number => (count <= 1 ? CHART_BOX.width / 2 : index * step);
  return ({ index, value }) => ({ x: x(index), y: y(value) });
}

function heightScale(lo: number, hi: number): (value: number) => number {
  const range = BOTTOM - BALANCE_LINE.top;
  if (hi === lo) return () => (BALANCE_LINE.top + BOTTOM) / 2;
  return (value) => BOTTOM - ((value - lo) / (hi - lo)) * range;
}
