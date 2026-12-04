import { describe, expect, it } from 'vitest';
import { BUILTIN_CATEGORIES } from '../categories/BUILTIN_CATEGORIES';
import { isPlanRepeat } from './isPlanRepeat';
import { parsePlanAmount } from './parsePlanAmount';
import { planFlow } from './planFlow';
import { testPlan } from './plans.testing';
import { withPlanCategory } from './withPlanCategory';
import { withoutBlankPlan } from './withoutBlankPlan';

describe('parsePlanAmount / planFlow', () => {
  it('запятая, пробелы, знак по виду платежа', () => {
    expect(parsePlanAmount('12 500,5', 'expense')).toBe(-12_500.5);
    expect(parsePlanAmount('100', 'income')).toBe(100);
    expect(parsePlanAmount('abc', 'income')).toBeNull();
    expect(planFlow({ kind: 'internal' })).toBe('expense');
  });
});

describe('withoutBlankPlan', () => {
  it('удаляет пустой новый план, заполненный оставляет', () => {
    const blank = testPlan({ id: 'b', name: '', amount: 0 });
    const filled = testPlan({ id: 'f' });
    expect(withoutBlankPlan([blank, filled], 'b')).toEqual([filled]);
    const plans = [filled];
    expect(withoutBlankPlan(plans, 'f')).toBe(plans);
  });
});

describe('isPlanRepeat', () => {
  it('узнаёт повторы', () => {
    expect(isPlanRepeat('week')).toBe(true);
    expect(isPlanRepeat('day')).toBe(false);
  });
});

describe('withPlanCategory', () => {
  it('знак суммы следует за видом категории', () => {
    const salary = BUILTIN_CATEGORIES.find((c) => c.id === 'salary');
    const home = BUILTIN_CATEGORIES.find((c) => c.id === 'home');
    if (salary === undefined || home === undefined) throw new Error('нет категорий');
    expect(withPlanCategory({ amount: -100 }, salary)).toEqual({
      categoryId: 'salary',
      amount: 100,
    });
    expect(withPlanCategory({ amount: 100 }, home)).toEqual({ categoryId: 'home', amount: -100 });
  });
});
