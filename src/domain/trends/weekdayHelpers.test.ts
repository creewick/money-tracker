import { describe, expect, it } from 'vitest';
import { dailySpending } from './dailySpending';
import { isWeekdayShift } from './isWeekdayShift';
import { merchantParents } from './merchantParents';
import { monthTotal } from './monthTotal';
import { recentDays } from './recentDays';
import { toPurchase } from './toPurchase';
import { shop, spend } from './trends.testing';
import { weekdaySamples } from './weekdaySamples';

const purchase = (date: string, amount: number, id = 'cafe') =>
  toPurchase(spend(date, amount, id), id, amount);

describe('dailySpending', () => {
  it('sums purchases by date', () => {
    const daily = dailySpending([purchase('2026-10-01', 100), purchase('2026-10-01', 50)]);
    expect(daily.get('2026-10-01')).toBe(150);
  });
});

describe('monthTotal', () => {
  it('sums a whole month only', () => {
    const list = [purchase('2026-10-01', 100), purchase('2026-09-30', 70)];
    expect(monthTotal(list, '2026-10')).toBe(100);
  });
});

describe('weekday helpers', () => {
  it('lists the seven days before the last date', () => {
    expect(recentDays('2026-10-20')).toEqual([
      '2026-10-19',
      '2026-10-18',
      '2026-10-17',
      '2026-10-16',
      '2026-10-15',
      '2026-10-14',
      '2026-10-13',
    ]);
  });

  it('takes the same weekday of earlier weeks inside the covered period', () => {
    const daily = new Map([['2026-10-09', 7]]);
    expect(
      weekdaySamples('2026-10-16', { daily, first: '2026-10-02', skipped: new Set() }),
    ).toEqual([7, 0]);
  });

  it('detects a big and heavy shift only', () => {
    expect(isWeekdayShift(60000, 10000)).toBe(true);
    expect(isWeekdayShift(11000, 10000)).toBe(false);
    expect(isWeekdayShift(3000, 1000)).toBe(false);
  });
});

describe('merchantParents', () => {
  it('maps a merchant subject to its first category', () => {
    const record = shop(spend('2026-10-01', 100, 'cafe'), 'ALPHA');
    const parents = merchantParents([toPurchase(record, 'cafe', 100)]);
    expect(parents.get('m:buy:ALPHA')).toBe('cafe');
  });
});
