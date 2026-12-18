import { describe, expect, it } from 'vitest';
import { expensesChange } from './expensesChange';
import { hasMonthData } from './hasMonthData';
import { extremeMonths } from './extremeMonths';
import { sumYearCategories } from './sumYearCategories';
import { sumYearMerchants } from './sumYearMerchants';
import { sumYearMonths } from './sumYearMonths';
import { sumYearTotals } from './sumYearTotals';
import { sumYearWeekdays } from './sumYearWeekdays';
import { weekdayTitle } from './weekdayTitle';
import { categories, operations } from './year.testing';
import type { YearFlow } from './YearFlow';
import { yearMonths } from './yearMonths';
import { yearBigPurchase } from './yearBigPurchase';
import { yearChangeSentence } from './yearChangeSentence';
import { yearVerdict } from './yearVerdict';
import { yearSearchChip } from './yearSearchChip';

describe('yearMonths', () => {
  it('даёт двенадцать месяцев года', () => {
    const months = yearMonths('2026');
    expect([months.length, months[0], months[11]]).toEqual([12, '2026-01', '2026-12']);
  });
});

describe('sumYearMonths и sumYearTotals', () => {
  const months = sumYearMonths(operations, categories, '2026');

  it('считает доходы и расходы по месяцам года', () => {
    expect(months[0]).toEqual({ income: 50000, expenses: 3000 });
    expect(months[2]).toEqual({ income: 0, expenses: 10000 });
    expect(months[5]).toEqual({ income: 0, expenses: 0 });
  });

  it('складывает месяцы в итог года', () => {
    expect(sumYearTotals(months)).toEqual({ income: 100000, expenses: 13000 });
  });

  it('отличает месяц с данными от пустого', () => {
    expect(months.map(hasMonthData).slice(0, 6)).toEqual([true, false, true, false, false, false]);
  });

  it('находит самый большой и самый маленький месяц среди непустых', () => {
    expect(extremeMonths(months.map((month) => month.expenses))).toEqual({ top: 2, bottom: 0 });
  });

  it('без двух непустых месяцев сравнивать нечего', () => {
    expect(extremeMonths([0, 5, 0])).toBeNull();
    expect(extremeMonths([])).toBeNull();
  });
});

describe('sumYearCategories', () => {
  it('складывает траты года по категориям, крупные первыми', () => {
    const rows = sumYearCategories({ operations, categories, year: '2026', flow: 'expense' });
    expect(rows.map((row) => row.amount)).toEqual([9000, 4000]);
  });

  it('так же складывает доходы года', () => {
    const rows = sumYearCategories({ operations, categories, year: '2026', flow: 'income' });
    expect(rows.map((row) => row.amount)).toEqual([100000]);
  });
});

describe('expensesChange', () => {
  it('считает изменение в процентах, без прошлого года — ничего', () => {
    expect(expensesChange(92, 100)).toBe(-8);
    expect(expensesChange(100, 0)).toBeNull();
  });
});

describe('yearSearchChip', () => {
  const records = operations.map((operation) => ({
    operation,
    accountId: 'TEST',
    categoryId: operation.amount > 0 ? 'salary' : 'none',
    merchantKey: operation.merchant,
  }));
  const chipOf = (kinds: readonly YearFlow[]) =>
    yearSearchChip({ records, categories, year: '2026', kinds });

  it('охватывает весь год и берёт только нужные виды операций', () => {
    const chip = chipOf(['expense']);
    expect([chip.from, chip.to, chip.label]).toEqual(['2026-01-01', '2026-12-31', '2026']);
    expect(chip.records).toHaveLength(3);
    expect(chipOf(['income']).records).toHaveLength(2);
    expect(chipOf(['expense', 'income']).records).toHaveLength(5);
  });
});

describe('sumYearMerchants', () => {
  const records = operations.map((operation) => ({
    operation,
    accountId: 'TEST',
    categoryId: operation.amount > 0 ? 'salary' : 'none',
    merchantKey: `buy:${operation.merchant}`,
  }));

  it('складывает траты года по продавцам, крупные первыми', () => {
    const found = sumYearMerchants({ records, categories, merchants: [], year: '2026' });
    expect(found.map((m) => [m.key, m.amount, m.count])).toEqual([
      ['buy:WOLT.COM', 9000, 1],
      ['buy:TEST COFFEE', 4000, 2],
    ]);
  });
});

describe('sumYearWeekdays и weekdayTitle', () => {
  it('раскладывает траты года по дням недели с понедельника', () => {
    const totals = sumYearWeekdays(operations, categories, '2026');
    expect(totals).toEqual([0, 0, 0, 9000, 1000, 3000, 0]);
  });

  it('называет день недели с заглавной', () => {
    expect([weekdayTitle(0), weekdayTitle(6)]).toEqual(['Понедельник', 'Воскресенье']);
  });
});

describe('yearVerdict', () => {
  it('пишет, в плюсе или в минусе год, в процентах от дохода', () => {
    expect(yearVerdict({ income: 100, expenses: 60 })).toContain('В плюсе');
    expect(yearVerdict({ income: 100, expenses: 60 })).toContain('40%');
    expect(yearVerdict({ income: 100, expenses: 130 })).toContain('В минусе');
    expect(yearVerdict({ income: 0, expenses: 10 })).toBeNull();
  });
});

describe('yearChangeSentence', () => {
  it('сравнивает с прошлым годом, при росте больше чем вдвое — в разах', () => {
    expect(yearChangeSentence('Кафе', 40, '2025')).toContain('Кафе на');
    expect(yearChangeSentence('Кафе', 208, '2025')).toContain('в');
    expect(yearChangeSentence('Кафе', 208, '2025')).toContain('раза больше');
    expect(yearChangeSentence('Кафе', 0, '2025')).toContain('без изменений');
  });
});

describe('yearBigPurchase', () => {
  const records = operations.map((operation) => ({
    operation,
    accountId: 'TEST',
    categoryId: operation.amount > 0 ? 'salary' : 'groceries',
    merchantKey: operation.merchant,
  }));

  it('находит самую крупную покупку года и её долю в расходах', () => {
    const big = yearBigPurchase({ records, categories, year: '2026' });
    expect(big?.purchase.amount).toBe(9000);
    expect(big?.share).toBeCloseTo(9000 / 13000);
  });

  it('без покупок за год возвращает null', () => {
    expect(yearBigPurchase({ records, categories, year: '2030' })).toBeNull();
  });
});
