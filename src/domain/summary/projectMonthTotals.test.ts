import { describe, expect, it } from 'vitest';
import type { CategoryForecast } from '../forecast/CategoryForecast';
import { monthEndVerdict } from './monthEndVerdict';
import { projectMonthTotals } from './projectMonthTotals';

const forecast: CategoryForecast = {
  past: false,
  lists: [
    { kind: 'income', rows: [], fact: 100, total: 500 },
    { kind: 'expense', rows: [], fact: 80, total: 300 },
  ],
};

describe('projectMonthTotals', () => {
  it('takes the month-end income and expenses from the forecast', () => {
    expect(projectMonthTotals(forecast, { income: 100, expenses: 80 })).toEqual({
      income: 500,
      expenses: 300,
    });
  });

  it('never goes below what the statements already show', () => {
    expect(projectMonthTotals(forecast, { income: 700, expenses: 400 })).toEqual({
      income: 700,
      expenses: 400,
    });
  });

  it('counts a flow missing from the forecast as nothing expected', () => {
    const empty: CategoryForecast = { past: false, lists: [] };
    expect(projectMonthTotals(empty, { income: 5, expenses: 2 })).toEqual({
      income: 5,
      expenses: 2,
    });
  });
});

describe('monthEndVerdict', () => {
  it('says plus or minus by the month-end result', () => {
    expect(monthEndVerdict({ income: 500, expenses: 300 })).toBe('В плюсе на 200 ₸ к концу месяца');
    expect(monthEndVerdict({ income: 300, expenses: 500 })).toBe(
      'В минусе на 200 ₸ к концу месяца',
    );
  });
});
