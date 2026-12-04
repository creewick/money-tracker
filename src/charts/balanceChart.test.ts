import { describe, expect, it } from 'vitest';
import type { BalanceChartData } from './BalanceChartData';
import { layoutBalanceChart } from './layoutBalanceChart';
import { nearestPointDate } from './nearestPointDate';

const data: BalanceChartData = {
  points: [
    { date: '2026-07-01', value: 100 },
    { date: '2026-07-02', value: 300 },
    { date: '2026-07-03', value: 200 },
  ].map((p) => ({ ...p, forecast: false })),
  marks: [],
  period: { from: '2026-07-01', to: '2026-07-03' },
  last: '2026-07-03',
  selected: null,
};

const size = { width: 234, height: 226 };

describe('layoutBalanceChart', () => {
  it('раскладывает дни по ширине без оси справа', () => {
    const geo = layoutBalanceChart(data, size);
    expect(geo.plotWidth).toBe(200);
    expect(geo.x('2026-07-01')).toBe(0);
    expect(geo.x('2026-07-02')).toBe(100);
    expect(geo.x('2026-07-03')).toBe(200);
  });

  it('ставит верхнее деление вверху, нижнее — на нижнюю линию', () => {
    const geo = layoutBalanceChart(data, size);
    expect(geo.y(geo.ticks.at(-1) ?? 0)).toBe(10);
    expect(geo.y(geo.ticks[0] ?? 0)).toBe(200);
  });

  it('без точек рисует пустую шкалу', () => {
    expect(layoutBalanceChart({ ...data, points: [] }, size).ticks).toEqual([0, 1]);
  });
});

describe('nearestPointDate', () => {
  const geo = layoutBalanceChart(data, size);

  it('выбирает ближайший день', () => {
    expect(nearestPointDate(data.points, geo, 130)).toBe('2026-07-02');
    expect(nearestPointDate(data.points, geo, 190)).toBe('2026-07-03');
  });

  it('не выбирает ничего на оси подписей', () => {
    expect(nearestPointDate(data.points, geo, 225)).toBeNull();
  });
});
