import { describe, expect, it } from 'vitest';
import { buildForecastModel } from '../forecast/buildForecastModel';
import { expectedPayments } from '../forecast/expectedPayments';
import { forecastOperation, monthly, SIX_MONTHS } from '../forecast/forecast.testing';
import { paidOtherWay } from './paidOtherWay';
import { schedulePlan } from './schedulePlan';
import { separatePlanned } from './separatePlanned';
import { standInPayment } from './standInPayment';
import { testPlan } from './plans.testing';

const rent = testPlan({ merchantKey: 'LANDLORD' });
const cash = forecastOperation({
  date: '2026-01-09',
  amount: -100_000,
  merchantKey: 'ATM',
  categoryId: 'home',
});
const shop = forecastOperation({ date: '2026-01-15', amount: -5_000, categoryId: 'home' });

describe('paidOtherWay / standInPayment', () => {
  it('месяц без платежа продавцу: трата той же категории ближе всего к сумме плана', () => {
    const scheduled = schedulePlan(rent, [cash, shop], '2026-01-31');
    expect([...paidOtherWay([cash, shop], [scheduled])]).toEqual([cash]);
  });

  it('месяц, где продавец плана получил деньги, не трогаем', () => {
    const taken = new Set<typeof cash>();
    const plan = schedulePlan(rent, [], '2026-01-31');
    standInPayment({ plan, list: [cash], charged: new Set(['2026-01']), taken });
    expect(taken.size).toBe(0);
  });
});

describe('separatePlanned', () => {
  it('операции продавца плана и оплаченные иначе уходят из истории', () => {
    const own = forecastOperation({
      date: '2026-02-10',
      amount: -100_000,
      merchantKey: 'LANDLORD',
    });
    const { free, scheduled } = separatePlanned([cash, shop, own], [rent], '2026-02-28');
    expect(free).toEqual([shop]);
    expect(scheduled).toHaveLength(1);
  });
});

describe('buildForecastModel с планами', () => {
  it('регулярный продавец, ставший планом, не ищется по истории; ждём сам план', () => {
    const ops = monthly(SIX_MONTHS, '10', {
      amount: -100_000,
      merchantKey: 'LANDLORD',
      categoryId: 'home',
    });
    expect(buildForecastModel(ops, '2026-06-30').recurring).toHaveLength(1);
    const model = buildForecastModel(ops, '2026-06-30', [rent]);
    expect(model.recurring).toHaveLength(0);
    const due = expectedPayments(model, { from: '2026-07-01', to: '2026-07-31' }, '2026-06-30');
    expect(due).toEqual([{ date: '2026-07-10', amount: -100_000, categoryId: 'home' }]);
  });
});
