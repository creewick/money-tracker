import { describe, expect, it } from 'vitest';
import { buildSavingsBasis } from './buildSavingsBasis';
import { savingsPagePeriod } from './savingsPagePeriod';
import { savingsPagePoints } from './savingsPagePoints';
import { savingsPointOn } from './savingsPointOn';
import { ledger, TODAY } from './savings.testing';
import { savingsWeekly } from './savingsWeekly';
import { weeklyDates } from './weeklyDates';
import { weeklyStep } from './weeklyStep';

describe('weeklyDates', () => {
  it('даёт точку на каждую неделю за последние полгода, включая сегодня', () => {
    const dates = weeklyDates(TODAY);
    expect(dates).toHaveLength(27);
    expect(dates[26]).toBe(TODAY);
    expect(dates[25]).toBe('2026-11-13');
  });
});

describe('weeklyStep', () => {
  it('считает средний недельный прирост с первой известной точки', () => {
    expect(weeklyStep([null, 100, 200, 400])).toBe(150);
  });

  it('без истории прироста нет', () => {
    expect(weeklyStep([null, null, 500])).toBe(0);
  });
});

describe('savingsWeekly', () => {
  const line = savingsWeekly(ledger, TODAY);

  it('заканчивается сегодняшним значением и не содержит прогноза', () => {
    expect(line.fact).toHaveLength(27);
    expect(line.fact[26]).toBe(4500);
    expect(line.forecast).toEqual([]);
  });
});

describe('savingsPointOn', () => {
  const basis = buildSavingsBasis(ledger, TODAY);

  it('до сегодня отдаёт факт', () => {
    expect(savingsPointOn(basis, '2026-10-20')).toEqual({
      date: '2026-10-20',
      value: 4500,
      forecast: false,
    });
  });

  it('после сегодня продолжает рост и помечает прогнозом', () => {
    const point = savingsPointOn(basis, '2026-12-20');
    expect(point?.forecast).toBe(true);
    expect(point?.value ?? 0).toBeGreaterThan(4500);
  });

  it('дальше трёх месяцев прогноза нет', () => {
    expect(savingsPointOn(basis, '2027-06-01')).toBeNull();
  });
});

describe('savingsPagePoints', () => {
  const basis = buildSavingsBasis(ledger, TODAY);
  const period = savingsPagePeriod('2026-09', 'half');

  it('страница полугода идёт с сентября по февраль', () => {
    expect(period).toEqual({ from: '2026-09-01', to: '2027-02-28' });
  });

  it('точки отсортированы и содержат сегодняшний день', () => {
    const dates = savingsPagePoints(basis, period, 'half').map((point) => point.date);
    expect(dates).toEqual([...dates].sort());
    expect(dates).toContain(TODAY);
  });
});
