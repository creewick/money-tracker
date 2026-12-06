import { describe, expect, it } from 'vitest';
import { coverageFoot } from './coverageFoot';
import { depositBalances } from './depositBalances';
import { depositTotalOn } from './depositTotalOn';
import { firstDepositMonth } from './firstDepositMonth';
import { formatMonthsCount } from './formatMonthsCount';
import { formatMonthsValue } from './formatMonthsValue';
import { latestSaving } from './latestSaving';
import { monthEndOrToday } from './monthEndOrToday';
import { monthsCovered } from './monthsCovered';
import { roundToTenth } from './roundToTenth';
import { savingsAtMonthEnds } from './savingsAtMonthEnds';
import { savingsCoverage } from './savingsCoverage';
import { categories, ledger, operations, TODAY } from './savings.testing';
import { spentOnNeeds } from './spentOnNeeds';
import { usualOutlay } from './usualOutlay';

const NBSP = ' ';

describe('usual outlay', () => {
  it('counts only required categories as needs', () => {
    expect(spentOnNeeds(operations, categories, ['2026-09', '2026-10'])).toBe(4000);
  });

  it('averages the three whole months before the current one', () => {
    expect(usualOutlay(operations, categories, '2026-11')).toEqual({ all: 3000, needs: 4000 / 3 });
  });

  it('is unknown without earlier months', () => {
    expect(usualOutlay([], categories, '2026-11')).toBeNull();
  });
});

describe('coverage', () => {
  it('rounds to a tenth and ignores no spending', () => {
    expect(roundToTenth(2.26)).toBe(2.3);
    expect(monthsCovered(5000, 2000)).toBe(2.5);
    expect(monthsCovered(5000, 0)).toBeNull();
  });

  it('covers all spending and needs separately', () => {
    const outlay = { all: 3000, needs: 1000 };
    expect(savingsCoverage(4500, outlay)).toEqual({ all: 1.5, needs: 4.5 });
    expect(savingsCoverage(4500, null)).toEqual({ all: null, needs: null });
  });

  it('formats months with the right form', () => {
    expect(formatMonthsValue(2.2)).toBe('2,2');
    expect(formatMonthsCount(2.2)).toBe(`2,2${NBSP}месяца`);
    expect(formatMonthsCount(1)).toBe(`1${NBSP}месяц`);
    expect(formatMonthsCount(5)).toBe(`5${NBSP}месяцев`);
  });

  it('shows a range from all spending to needs only', () => {
    const range = coverageFoot({ all: 2.2, needs: 5.9 });
    expect(range).toBe(`Хватит на${NBSP}2,2${NBSP}– 5,9${NBSP}месяца`);
  });

  it('shows one figure when the two are equal or one is unknown', () => {
    expect(coverageFoot({ all: 3, needs: 3 })).toBe(`Хватит на${NBSP}3${NBSP}месяца`);
    expect(coverageFoot({ all: 2.5, needs: null })).toBe(`Хватит на${NBSP}2,5${NBSP}месяца`);
    expect(coverageFoot({ all: null, needs: null })).toBeNull();
  });
});

describe('deposits', () => {
  it('sums every deposit on a date', () => {
    expect(depositTotalOn(ledger, '2026-09-30')).toBe(1500);
    expect(depositTotalOn(ledger, '2026-10-31')).toBe(4500);
    expect(depositTotalOn(ledger, '2026-07-31')).toBeNull();
  });

  it('lists each deposit with its own balance', () => {
    const values = depositBalances(ledger, TODAY).map((item) => item.value);
    expect(values).toEqual([4000, 500]);
  });

  it('starts at the first known balance', () => {
    expect(firstDepositMonth(ledger, TODAY)).toBe('2026-08');
    expect(firstDepositMonth({ ...ledger, accounts: [] }, TODAY)).toBe('2026-11');
  });

  it('gives month ends, nothing before the first balance and after the current month', () => {
    const months = ['2026-07', '2026-08', '2026-10', '2026-11', '2026-12'];
    expect(savingsAtMonthEnds(ledger, months, TODAY)).toEqual([null, 1000, 4500, 4500, null]);
  });

  it('ends a past month on its last day and the current one today', () => {
    expect(monthEndOrToday('2026-10', TODAY)).toBe('2026-10-31');
    expect(monthEndOrToday('2026-11', TODAY)).toBe(TODAY);
  });

  it('finds the latest month with a known amount', () => {
    expect(latestSaving(['2026-09', '2026-10', '2026-11'], [1, 2, null])).toEqual({
      month: '2026-10',
      value: 2,
    });
    expect(latestSaving(['2026-09'], [null])).toBeNull();
  });
});
