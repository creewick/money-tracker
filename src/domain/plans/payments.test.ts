import { describe, expect, it } from 'vitest';
import { forecastOperation } from '../forecast/forecast.testing';
import { averagePaid } from './averagePaid';
import { findPlanPayment } from './findPlanPayment';
import { matchPlanPayment } from './matchPlanPayment';
import { paymentsNear } from './paymentsNear';
import { planDue } from './planDue';
import { schedulePlan } from './schedulePlan';
import { testPlan } from './plans.testing';

const rent = testPlan();
const paid = forecastOperation({ date: '2026-02-12', amount: -98_000, categoryId: 'home' });
const other = forecastOperation({ date: '2026-02-11', amount: -60_000, merchantKey: 'OTHER' });

describe('paymentsNear / matchPlanPayment', () => {
  it('тот же продавец ±6 дней, сумма ±25%', () => {
    expect(paymentsNear(rent, '2026-02-10', [paid, other])).toEqual([paid]);
    expect(matchPlanPayment(rent, '2026-02-10', [paid, other])).toBe(paid);
    expect(matchPlanPayment(rent, '2026-02-20', [paid])).toBeNull();
  });

  it('сумма далеко от плановой — не тот платёж', () => {
    const small = forecastOperation({ date: '2026-02-10', amount: -50_000 });
    expect(matchPlanPayment(rent, '2026-02-10', [small])).toBeNull();
  });

  it('без продавца план не сопоставляется', () => {
    expect(paymentsNear(testPlan({ merchantKey: '' }), '2026-02-10', [paid])).toEqual([]);
  });
});

describe('findPlanPayment / averagePaid', () => {
  const salary = testPlan({ amount: 500_000, categoryId: 'salary', averaged: true });
  const parts = [
    forecastOperation({ date: '2026-02-09', amount: 300_000 }),
    forecastOperation({ date: '2026-02-10', amount: 250_000 }),
  ];

  it('сумма меняется — складывает все поступления рядом с датой', () => {
    expect(findPlanPayment(salary, '2026-02-10', parts)).toEqual({
      date: '2026-02-10',
      amount: 550_000,
    });
    expect(findPlanPayment(rent, '2026-02-10', [paid])).toEqual({
      date: '2026-02-12',
      amount: -98_000,
    });
  });

  it('средняя за полгода до последней выписки', () => {
    const payments = new Map([
      ['2026-01-10', { date: '2026-01-10', amount: 400_000 }],
      ['2026-02-10', { date: '2026-02-10', amount: 600_000 }],
    ]);
    expect(averagePaid(payments, '2026-02-28')).toBe(500_000);
    expect(averagePaid(new Map(), '2026-02-28')).toBeNull();
  });
});

describe('schedulePlan / planDue', () => {
  it('оплаченные даты не ждём, остальные — после последней выписки', () => {
    const scheduled = schedulePlan(rent, [paid, other], '2026-02-28');
    expect([...scheduled.payments.keys()]).toEqual(['2026-02-10']);
    const span = { from: '2026-01-01', to: '2026-04-30' };
    expect(planDue(scheduled, span, '2026-01-31').map((p) => p.date)).toEqual([
      '2026-03-10',
      '2026-04-10',
    ]);
  });

  it('«сумма меняется»: ±25% от средней прежних, в прогнозе — средняя', () => {
    const salary = testPlan({
      amount: 450_000,
      categoryId: 'salary',
      averaged: true,
      date: '2026-01-05',
    });
    const ops = [
      forecastOperation({ date: '2026-01-05', amount: 400_000 }),
      forecastOperation({ date: '2026-02-05', amount: 480_000 }),
      forecastOperation({ date: '2026-03-05', amount: 700_000 }),
    ];
    const scheduled = schedulePlan(salary, ops, '2026-03-31');
    expect(scheduled.amount).toBe(440_000);
    expect(scheduled.payments.has('2026-03-05')).toBe(false);
  });
});
