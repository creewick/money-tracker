import { describe, expect, it } from 'vitest';
import { BUILTIN_CATEGORIES } from '../categories/BUILTIN_CATEGORIES';
import type { Ledger } from '../summary/Ledger';
import { budgetOperations } from './budgetOperations';
import { buildBalanceForecast } from './buildBalanceForecast';

const empty: Ledger = { accounts: [], cardMonths: new Map(), deposits: new Map() };

describe('buildBalanceForecast', () => {
  it('без выписок прогноза нет', () => {
    const source = {
      ledger: empty,
      records: [],
      categories: BUILTIN_CATEGORIES,
      plans: [],
      today: '2026-07-10',
    };
    expect(buildBalanceForecast(source)).toBeNull();
  });
});

describe('budgetOperations', () => {
  it('без счетов операций нет', () => {
    expect(
      budgetOperations({ ledger: empty, records: [], categories: BUILTIN_CATEGORIES }),
    ).toEqual([]);
  });
});
