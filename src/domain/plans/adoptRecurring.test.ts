import { describe, expect, it } from 'vitest';
import { EMPTY_FORECAST_MODEL } from '../forecast/EMPTY_FORECAST_MODEL';
import { recurringPayment } from '../forecast/forecast.testing';
import { withoutHiddenRecurring } from '../forecast/withoutHiddenRecurring';
import { adoptRecurring } from './adoptRecurring';

const salary = recurringPayment([
  { day: 5, amount: 200_000 },
  { day: 20, amount: 300_000 },
]);

describe('adoptRecurring', () => {
  it('делает план на каждое число и открывает тот, на который нажали', () => {
    const adopted = adoptRecurring({ payment: salary, date: '2026-12-20', last: '2026-11-30' }, [
      'a',
      'b',
    ]);
    expect(adopted.plans.map((p) => [p.date, p.amount, p.merchantKey])).toEqual([
      ['2026-11-05', 200_000, 'TEST SHOP'],
      ['2026-11-20', 300_000, 'TEST SHOP'],
    ]);
    expect(adopted.openId).toBe('b');
  });
});

describe('withoutHiddenRecurring', () => {
  it('убирает скрытых продавцов из найденного по истории', () => {
    const model = { ...EMPTY_FORECAST_MODEL, recurring: [salary] };
    expect(withoutHiddenRecurring(model, ['TEST SHOP']).recurring).toEqual([]);
    expect(withoutHiddenRecurring(model, ['OTHER']).recurring).toEqual([salary]);
  });
});
