import { describe, expect, it } from 'vitest';
import { averageMonth } from './averageMonth';
import { categoryMonthRows } from './categoryMonthRows';
import { flowKindOf } from './flowKindOf';
import { formatKindAmount } from './formatKindAmount';
import { monthBarOf } from './monthBarOf';
import { monthData, ongoing } from './monthly.testing';
import { monthMarks } from './monthMarks';
import { monthPages } from './monthPages';
import { monthRange } from './monthRange';
import { monthSpanLabel } from './monthSpanLabel';
import { describeMonth } from './describeMonth';
import { pageMonths } from './pageMonths';

const done = monthData('2026-10', { fact: 500, total: 500 }, { fact: 300, total: 300 });
const going = ongoing(monthData('2026-11', { fact: 100, total: 400 }, { fact: 50, total: 250 }));

describe('monthBarOf', () => {
  it('splits a flow into what is known and what is still expected', () => {
    expect(monthBarOf(going, 'income')).toEqual({ value: 100, rest: 300 });
    expect(monthBarOf(going, 'expense')).toEqual({ value: 50, rest: 200 });
  });

  it('takes the balance of a finished month as a fact', () => {
    expect(monthBarOf(done, 'net')).toEqual({ value: 200, rest: 0 });
  });

  it('takes the balance of a running month as a forecast', () => {
    expect(monthBarOf(going, 'net')).toEqual({ value: 0, rest: 150 });
  });
});

describe('averageMonth', () => {
  it('averages finished months only', () => {
    expect(averageMonth([done, going], 'income')).toBe(500);
    expect(averageMonth([done, going], 'net')).toBe(200);
  });

  it('falls back to running months and has nothing for none', () => {
    expect(averageMonth([going], 'expense')).toBe(250);
    expect(averageMonth([], 'expense')).toBeNull();
  });
});

describe('monthPages', () => {
  it('cuts the history into halves or years aligned to the calendar', () => {
    expect(monthPages('half', '2026-03', '2026-11')).toEqual(['2026-01', '2026-07']);
    expect(monthPages('year', '2025-08', '2026-11')).toEqual(['2025-01', '2026-01']);
  });

  it('lists the months of a page', () => {
    expect(pageMonths('2026-07', 'half')).toEqual([
      '2026-07',
      '2026-08',
      '2026-09',
      '2026-10',
      '2026-11',
      '2026-12',
    ]);
  });
});

describe('categoryMonthRows', () => {
  const first = monthData(
    '2026-09',
    { fact: 0, total: 0 },
    {
      fact: 90,
      total: 90,
      rows: [
        ['food', 60],
        ['taxi', 30],
      ],
    },
  );
  const last = monthData(
    '2026-10',
    { fact: 0, total: 0 },
    { fact: 100, total: 100, rows: [['food', 100]] },
  );

  it('compares the last month with the average of the finished ones before it', () => {
    const rows = categoryMonthRows([first, last], 'expense');
    expect(rows.map((row) => [row.categoryId, row.now, row.average])).toEqual([
      ['food', 100, 60],
      ['taxi', 0, 30],
    ]);
  });

  it('has no rows without months', () => {
    expect(categoryMonthRows([], 'expense')).toEqual([]);
  });
});

describe('flowKindOf', () => {
  it('shows expense categories under the balance', () => {
    expect(flowKindOf('income')).toBe('income');
    expect(flowKindOf('net')).toBe('expense');
  });
});

describe('month labels and tips', () => {
  it('names the six months of a page and the year', () => {
    expect(monthSpanLabel('2026-07', 'half')).toBe('Июль – декабрь 2026');
    expect(monthSpanLabel('2026-01', 'year')).toBe('2026');
  });

  it('marks months by short name in halves and by letter in years', () => {
    expect(monthMarks(['2026-07'], 'half')[0]?.text).toBe('июл');
    expect(monthMarks(['2026-07'], 'year')[0]?.text).toBe('И');
  });

  it('lists months from one to another', () => {
    expect(monthRange('2026-11', '2027-01')).toEqual(['2026-11', '2026-12', '2027-01']);
  });

  it('tips a running month as a forecast with both sides of the balance', () => {
    const tip = describeMonth(going, 'net');
    expect(tip).toEqual({
      label: 'Ноябрь 2026 · прогноз',
      total: 150,
      approximate: true,
      split: { income: 400, expenses: 250 },
    });
  });

  it('formats the balance with a sign and the flows without one', () => {
    expect(formatKindAmount(-5, 'net')).toBe('−5');
    expect(formatKindAmount(5, 'income')).toBe('5');
  });
});
