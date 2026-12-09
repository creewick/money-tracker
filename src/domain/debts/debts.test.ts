import { describe, expect, it } from 'vitest';
import { debtBalances } from './debtBalances';
import { debtSearchChips } from './debtSearchChips';
import { findDebtPlan } from './findDebtPlan';
import { debtShare } from './debtShare';
import { planFromDebt } from './planFromDebt';
import { splitDebts } from './splitDebts';
import { sumDebts } from './sumDebts';
import { totalAmount } from './totalAmount';
import { debtRecord } from './debts.testing';

const records = [
  debtRecord({ merchant: 'TEST PERSON A', amount: -1000 }),
  debtRecord({ merchant: 'Test Person A', amount: 400 }),
  debtRecord({ merchant: 'TEST PERSON B', amount: 700 }),
  debtRecord({ merchant: 'TEST PERSON C', amount: -300 }),
  debtRecord({ merchant: 'TEST PERSON C', amount: 300 }),
  debtRecord({ merchant: 'TEST SHOP', amount: -500, categoryId: 'groceries' }),
];

describe('debtBalances', () => {
  it('sums operations per merchant, lent money is positive', () => {
    const balances = debtBalances(records);
    expect(balances.map(({ amount }) => amount)).toEqual([700 * -1, 600]);
  });

  it('drops settled merchants and other categories', () => {
    const names = debtBalances(records).map(({ name }) => name);
    expect(names).toEqual(['Test Person B', 'Test Person A']);
  });
});

describe('splitDebts and sumDebts', () => {
  it('splits into who owes whom with positive amounts', () => {
    const sides = splitDebts(debtBalances(records));
    expect(sides.youOwe.map(({ amount }) => amount)).toEqual([700]);
    expect(sides.owedToYou.map(({ amount }) => amount)).toEqual([600]);
  });

  it('totals both sides', () => {
    expect(sumDebts(debtBalances(records))).toEqual({ youOwe: 700, owedToYou: 600 });
  });

  it('is zero without debts', () => {
    expect(sumDebts([])).toEqual({ youOwe: 0, owedToYou: 0 });
  });
});

describe('totalAmount', () => {
  it('adds up amounts without float noise', () => {
    const balances = [
      { key: 'a', name: 'A', amount: 0.1, merchantKeys: [] },
      { key: 'b', name: 'B', amount: 0.2, merchantKeys: [] },
    ];
    expect(totalAmount(balances)).toBe(0.3);
  });
});

describe('debtShare', () => {
  it('is the part of the scale, never above one', () => {
    expect(debtShare(25, 100)).toBe(0.25);
    expect(debtShare(300, 100)).toBe(1);
    expect(debtShare(0, 0)).toBe(0);
  });
});

describe('merchant keys', () => {
  it('collects every merchant key of one debtor', () => {
    const rows = [
      { ...debtRecord({ merchant: 'TEST PERSON A', amount: -10 }), merchantKey: 'transfer:a' },
      { ...debtRecord({ merchant: 'TEST PERSON A', amount: 5 }), merchantKey: 'topup:a' },
    ];
    expect(debtBalances(rows)[0]?.merchantKeys).toEqual(['transfer:a', 'topup:a']);
  });
});

const debt = { key: 'a', name: 'Test Person A', amount: 600, merchantKeys: ['transfer:a'] };

describe('planFromDebt', () => {
  const moment = { id: 'p1', today: '2030-03-01' };

  it('plans an income when you are owed', () => {
    const plan = planFromDebt({ debt, side: 'owedToYou' }, moment);
    expect(plan).toMatchObject({
      amount: 600,
      categoryId: 'debt',
      repeat: 'once',
      date: '2030-03-01',
    });
    expect(plan.name).toBe('Возврат долга: Test Person A');
  });

  it('plans an expense when you owe', () => {
    expect(planFromDebt({ debt, side: 'youOwe' }, moment).amount).toBe(-600);
  });
});

describe('debtSearchChips', () => {
  it('filters by the debt category and every merchant key', () => {
    const chips = debtSearchChips({ ...debt, merchantKeys: ['x', 'y'] }, 'Долг');
    expect(chips.map(({ kind, id }) => `${kind}:${id}`)).toEqual([
      'category:debt',
      'merchant:x',
      'merchant:y',
    ]);
  });
});

describe('findDebtPlan', () => {
  const plan = planFromDebt({ debt, side: 'owedToYou' }, { id: 'p1', today: '2030-03-01' });
  const other = { ...plan, id: 'p2', categoryId: 'groceries' };

  it('finds the plan of the debtor in the debt category', () => {
    expect(findDebtPlan([other, plan], debt)?.id).toBe('p1');
  });

  it('is null when nothing is planned', () => {
    expect(findDebtPlan([other], debt)).toBeNull();
    expect(findDebtPlan([plan], { ...debt, merchantKeys: ['x'] })).toBeNull();
  });
});
