import { describe, expect, it } from 'vitest';
import { ledger, TODAY } from './savings.testing';
import { savingsWeekly } from './savingsWeekly';
import { weeklyDates } from './weeklyDates';
import { weeklyStep } from './weeklyStep';

describe('weeklyDates', () => {
  it('даёт точку на каждую неделю, три месяца назад и вперёд', () => {
    const dates = weeklyDates(TODAY);
    expect(dates).toHaveLength(27);
    expect(dates[13]).toBe(TODAY);
    expect(dates[14]).toBe('2026-11-27');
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

  it('факт заканчивается сегодня', () => {
    expect(line.fact[13]).not.toBeNull();
    expect(line.fact[14]).toBeNull();
  });

  it('прогноз начинается с сегодняшнего значения', () => {
    expect(line.forecast[12]).toBeNull();
    expect(line.forecast[13]).toBe(line.fact[13]);
    expect(line.forecast).toHaveLength(27);
  });
});
