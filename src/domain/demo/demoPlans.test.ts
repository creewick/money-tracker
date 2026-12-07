import { describe, expect, it } from 'vitest';
import { buildBalanceForecast } from '../balance/buildBalanceForecast';
import { BUILTIN_CATEGORIES } from '../categories/BUILTIN_CATEGORIES';
import { operationRecords } from '../search/operationRecords';
import { demoLedger } from './demoLedger';
import { demoPlans } from './demoPlans';

const forecastOn = (today: string) => {
  const ledger = demoLedger(today);
  const records = operationRecords(ledger, BUILTIN_CATEGORIES);
  const plans = demoPlans(today);
  return buildBalanceForecast({ ledger, records, categories: BUILTIN_CATEGORIES, plans, today });
};

describe('demoPlans', () => {
  it('lists the usual monthly money', () => {
    expect(demoPlans('2030-03-15').map((plan) => plan.name)).toEqual([
      'Зарплата',
      'Аренда',
      'Коммунальные услуги',
      'Claude Code',
      'Интернет',
      'Телефон',
    ]);
  });

  it('leaves nothing else detected as a recurring payment', () => {
    expect(forecastOn('2030-03-15')?.model.recurring.map((payment) => payment.name)).toEqual([]);
  });
});
