import { describe, expect, it } from 'vitest';
import type { BalanceChartGeometry } from './BalanceChartGeometry';
import { measureLinesBox } from './measureLinesBox';
import { nowDotShare } from './nowDotShare';

const geo: BalanceChartGeometry = {
  width: 100,
  height: 50,
  plotWidth: 100,
  baseline: 50,
  ticks: [],
  x: (date) => Number(date),
  y: (value) => value,
};
const points = ['10', '20', '30', '50'].map((date) => ({ date, value: 0, forecast: false }));

describe('measureLinesBox', () => {
  it('spans the drawn line from its first to its last point', () => {
    expect(measureLinesBox(points, geo)).toEqual({ left: 10, width: 40 });
  });

  it('falls back to the whole chart when there is no line to measure', () => {
    expect(measureLinesBox([], geo)).toEqual({ left: 0, width: 100 });
    expect(measureLinesBox(points.slice(0, 1), geo)).toEqual({ left: 0, width: 100 });
  });
});

describe('nowDotShare', () => {
  it('puts the dot where the drawn line reaches it, as a share of the whole line', () => {
    expect(nowDotShare(points, geo, '30')).toBe(0.5);
    expect(nowDotShare(points, geo, '10')).toBe(0);
  });

  it('measures against the whole chart when there is no line to measure', () => {
    expect(nowDotShare([], geo, '30')).toBe(0.3);
  });
});
