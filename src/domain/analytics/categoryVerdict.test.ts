import { describe, expect, it } from 'vitest';
import { BUILTIN_CATEGORIES } from '../categories/BUILTIN_CATEGORIES';
import type { Category } from '../categories/Category';
import type { StatementOperation } from '../statement/StatementOperation';
import { categoryVerdict } from './categoryVerdict';

const NB = ' ';
const categoryOf = (id: string): Category => {
  const found = BUILTIN_CATEGORIES.find((c) => c.id === id);
  if (found === undefined) throw new Error(id);
  return found;
};
let counter = 0;
const spend = (date: string, amount: number, merchant = 'TEST MARKET'): StatementOperation => {
  counter += 1;
  return { key: String(counter), date, amount: -amount, type: 'buy', merchant, note: '' };
};
const delivery = (date: string, amount: number): StatementOperation =>
  spend(date, amount, 'WOLT.COM');
const today = '2026-12-10';
const verdict = (
  operations: StatementOperation[],
  categories: readonly Category[] = BUILTIN_CATEGORIES,
): string => categoryVerdict({ operations, categories, today });
const usualMonths = (amount: number, make = spend): StatementOperation[] =>
  ['2026-09-05', '2026-10-05', '2026-11-05'].map((date) => make(date, amount));

describe('categoryVerdict', () => {
  it('names the category that grew the most against the same days of recent months', () => {
    const operations = [
      ...usualMonths(10000),
      ...usualMonths(5000, delivery),
      spend('2026-12-03', 10000),
      delivery('2026-12-04', 8000),
    ];
    expect(verdict(operations)).toBe(`Доставка — на${NB}60% больше обычного`);
  });

  it('says it in times when the change is twofold or more', () => {
    const operations = [...usualMonths(4000, delivery), delivery('2026-12-02', 12000)];
    expect(verdict(operations)).toBe(`Доставка — в${NB}3${NB}раза больше обычного`);
  });

  it('switches to the short form when the long one does not fit the card', () => {
    const long: Category = {
      ...categoryOf('groceries'),
      id: 'groceries',
      name: 'Продукты для всей большой семьи',
    };
    const categories = BUILTIN_CATEGORIES.map((c) => (c.id === 'groceries' ? long : c));
    const operations = [...usualMonths(10000), spend('2026-12-03', 16000)];
    expect(verdict(operations, categories)).toBe('Продукты для всей большой семьи: +60%');
  });

  it('falls back to a spending drop, the whole month, then «as usual»', () => {
    expect(verdict([...usualMonths(20000), spend('2026-12-03', 12000)])).toBe(
      `Продукты — на${NB}40% меньше обычного`,
    );
    expect(verdict([...usualMonths(10000), spend('2026-12-03', 10500)])).toBe('Траты как обычно');
  });

  it('with too little history, tells how much the leading category takes', () => {
    expect(verdict([spend('2026-12-01', 6000), delivery('2026-12-02', 4000)])).toBe(
      'Продукты — больше половины трат',
    );
    expect(verdict([])).toBe('Трат пока нет');
  });

  it('leaves days of past months after today out of the comparison', () => {
    const late = ['2026-10-25', '2026-11-25'].map((date) => spend(date, 50000));
    expect(verdict([...usualMonths(10000), ...late, spend('2026-12-03', 10000)])).toBe(
      'Траты как обычно',
    );
  });
});
