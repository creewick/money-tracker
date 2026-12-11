import { BALANCE_LINE } from './BALANCE_LINE';
import type { ChartBox } from './ChartBox';
import type { LinePoint } from './LinePoint';
import type { Point } from './Point';

type Place = (point: LinePoint) => Point;

export function lineScale(values: readonly number[], count: number, box: ChartBox): Place {
  const y = heightScale(Math.min(...values), Math.max(...values), box.height);
  const step = count <= 1 ? 0 : box.width / (count - 1);
  const x = (index: number): number => (count <= 1 ? box.width / 2 : index * step);
  return ({ index, value }) => ({ x: x(index), y: y(value) });
}

function heightScale(lo: number, hi: number, height: number): (value: number) => number {
  const bottom = height - BALANCE_LINE.bottomGap;
  if (hi === lo) return () => (BALANCE_LINE.top + bottom) / 2;
  return (value) => bottom - ((value - lo) / (hi - lo)) * (bottom - BALANCE_LINE.top);
}
