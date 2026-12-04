import { describe, expect, it } from 'vitest';
import type { OperationRecord } from '../search/OperationRecord';
import { findSamePlan } from './findSamePlan';
import { planFromOperation } from './planFromOperation';
import { nextPlanDate } from './nextPlanDate';
import { plansOfOperation } from './plansOfOperation';
import { testPlan } from './plans.testing';

const record: OperationRecord = {
  operation: {
    key: 'k',
    date: '2026-07-10',
    amount: -3_000,
    type: 'buy',
    merchant: 'TEST SHOP',
    note: '',
  },
  accountId: 'card',
  categoryId: 'subscriptions',
  merchantKey: 'TEST SHOP',
};

describe('planFromOperation', () => {
  it('ежемесячный платёж с датой, суммой, категорией и продавцом операции', () => {
    expect(planFromOperation(record, 'p1')).toMatchObject({
      id: 'p1',
      amount: -3_000,
      date: '2026-07-10',
      repeat: 'month',
      categoryId: 'subscriptions',
      merchantKey: 'TEST SHOP',
    });
  });
});

describe('plansOfOperation', () => {
  it('все планы того же продавца и того же направления', () => {
    const fifth = testPlan({ id: 'a', merchantKey: 'TEST SHOP' });
    const twentieth = testPlan({ id: 'b', merchantKey: 'TEST SHOP' });
    const others = [
      testPlan({ merchantKey: 'TEST SHOP', amount: 5 }),
      testPlan({ merchantKey: 'OTHER' }),
    ];
    expect(plansOfOperation([fifth, ...others, twentieth], record)).toEqual([fifth, twentieth]);
  });
});

describe('nextPlanDate', () => {
  it('ближайший платёж с сегодняшнего дня, у прошедшего разового — его дата', () => {
    const monthly = testPlan({ date: '2026-01-20', repeat: 'month' });
    expect(nextPlanDate(monthly, '2026-12-04')).toBe('2026-12-20');
    expect(nextPlanDate(monthly, '2026-12-21')).toBe('2027-01-20');
    expect(nextPlanDate(testPlan({ date: '2026-03-01', repeat: 'once' }), '2026-12-04')).toBe(
      '2026-03-01',
    );
  });
});

describe('findSamePlan', () => {
  it('находит план с тем же продавцом, суммой, датой и повтором', () => {
    const plan = planFromOperation(record, 'p1');
    expect(findSamePlan([plan], planFromOperation(record, 'p2'))).toBe(plan);
    expect(findSamePlan([{ ...plan, date: '2026-07-11' }], plan)).toBeNull();
  });
});
