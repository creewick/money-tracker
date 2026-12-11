import { describe, expect, it } from 'vitest';
import { keptPercent } from './keptPercent';
import { monthStandingSubtitle } from './monthStandingSubtitle';
import { monthStandingTitle } from './monthStandingTitle';

describe('keptPercent', () => {
  it('is the share of income left after expenses', () => {
    expect(keptPercent({ income: 200, expenses: 162 })).toBe(19);
    expect(keptPercent({ income: 100, expenses: 112 })).toBe(-12);
  });

  it('has nothing to share without income', () => {
    expect(keptPercent({ income: 0, expenses: 50 })).toBeNull();
  });
});

describe('monthStandingTitle', () => {
  it('names where the current month stands', () => {
    expect(monthStandingTitle({ income: 0, expenses: 0 }, true)).toBe('Операций пока нет');
    expect(monthStandingTitle({ income: 0, expenses: 5 }, true)).toBe('Доходов пока не было');
    expect(monthStandingTitle({ income: 9, expenses: 5 }, true)).toBe('Пока в плюсе');
    expect(monthStandingTitle({ income: 5, expenses: 9 }, true)).toBe('Расходы выше доходов');
  });

  it('does not say "yet" about a past month', () => {
    expect(monthStandingTitle({ income: 0, expenses: 0 }, false)).toBe('Операций не было');
    expect(monthStandingTitle({ income: 0, expenses: 5 }, false)).toBe('Доходов не было');
    expect(monthStandingTitle({ income: 9, expenses: 5 }, false)).toBe('В плюсе');
  });
});

describe('monthStandingSubtitle', () => {
  it('gives the net with its direction', () => {
    expect(monthStandingSubtitle({ income: 500, expenses: 300 })).toBe('В плюсе на 200 ₸');
    expect(monthStandingSubtitle({ income: 300, expenses: 500 })).toBe('В минусе на 200 ₸');
    expect(monthStandingSubtitle({ income: 5, expenses: 5 })).toBe('Ровно в ноль');
  });
});
