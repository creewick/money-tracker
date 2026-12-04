import { describe, expect, it } from 'vitest';
import type { OperationRecord } from '../search/OperationRecord';
import { findSamePlan } from './findSamePlan';
import { planFromOperation } from './planFromOperation';
import { planOfOperation } from './planOfOperation';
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

describe('planOfOperation', () => {
  it('план того же продавца и того же направления', () => {
    const plan = testPlan({ merchantKey: 'TEST SHOP' });
    expect(planOfOperation([plan], record)).toBe(plan);
    expect(planOfOperation([testPlan({ merchantKey: 'TEST SHOP', amount: 5 })], record)).toBeNull();
    expect(planOfOperation([testPlan({ merchantKey: 'OTHER' })], record)).toBeNull();
  });
});

describe('findSamePlan', () => {
  it('находит план с тем же продавцом, суммой, датой и повтором', () => {
    const plan = planFromOperation(record, 'p1');
    expect(findSamePlan([plan], planFromOperation(record, 'p2'))).toBe(plan);
    expect(findSamePlan([{ ...plan, date: '2026-07-11' }], plan)).toBeNull();
  });
});
