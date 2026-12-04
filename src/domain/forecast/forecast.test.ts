import { describe, expect, it } from 'vitest';
import { dailyChange } from './dailyChange';
import { EMPTY_FORECAST_MODEL } from './EMPTY_FORECAST_MODEL';
import { expectedByCategory } from './expectedByCategory';
import { expectedPayments } from './expectedPayments';
import type { ForecastModel } from './ForecastModel';
import { forecastBalances } from './forecastBalances';
import { forecastOperation, recurringPayment } from './forecast.testing';
import { latestOperation } from './latestOperation';
import { smallestBy } from './smallestBy';

const model: ForecastModel = {
  ...EMPTY_FORECAST_MODEL,
  recurring: [recurringPayment([{ day: 10, amount: -100_000, paid: ['2026-06'] }])],
  weekdaySpending: [1000, 1000, 1000, 1000, 1000, 3000, 3000],
  shares: { small: new Map([['cafe', 1]]), big: new Map(), income: new Map() },
};

describe('expectedPayments', () => {
  it('ждёт регулярный платёж в месяцах, где его ещё не было', () => {
    const due = expectedPayments(model, { from: '2026-06-01', to: '2026-07-31' }, '2026-06-15');
    expect(due).toEqual([{ date: '2026-07-10', amount: -100_000, categoryId: 'home' }]);
  });

  it('не ждёт платёж раньше последней выписки', () => {
    const due = expectedPayments(model, { from: '2026-07-01', to: '2026-07-31' }, '2026-07-12');
    expect(due).toEqual([]);
  });
});

describe('dailyChange', () => {
  it('вычитает траты дня недели и прибавляет доходы', () => {
    const withIncome = { ...model, incomePerDay: 500, bigPerDay: 200 };
    expect(dailyChange(withIncome, '2026-07-04')).toBe(500 - 3000 - 200);
    expect(dailyChange(withIncome, '2026-07-06')).toBe(500 - 1000 - 200);
  });
});

describe('forecastBalances', () => {
  const start = { date: '2026-07-08', value: 200_000 };

  it('считает баланс день за днём после последней выписки', () => {
    const days = forecastBalances({ model, start, to: '2026-07-10' });
    expect(days).toEqual([
      { date: '2026-07-09', value: 199_000 },
      { date: '2026-07-10', value: 98_000 },
    ]);
  });
});

describe('expectedByCategory', () => {
  it('раскладывает ожидаемое по категориям', () => {
    const totals = expectedByCategory(
      model,
      { from: '2026-07-04', to: '2026-07-10' },
      '2026-07-03',
    );
    expect(totals.get('cafe')).toBe(11_000);
    expect(totals.get('home')).toBe(100_000);
  });

  it('без долей относит траты к «Без категории»', () => {
    const plain = {
      ...model,
      recurring: [],
      shares: EMPTY_FORECAST_MODEL.shares,
      incomePerDay: 100,
    };
    const totals = expectedByCategory(
      plain,
      { from: '2026-07-06', to: '2026-07-06' },
      '2026-07-05',
    );
    expect(totals).toEqual(
      new Map([
        ['none', 1000],
        ['transfer_in', 100],
      ]),
    );
  });
});

describe('smallestBy / latestOperation', () => {
  it('выбирает наименьшее и самую позднюю операцию', () => {
    expect(smallestBy([3, 1, 2], (n) => n)).toBe(1);
    expect(smallestBy([], (n: number) => n)).toBeNull();
    const late = forecastOperation({ date: '2026-07-02', amount: -1 });
    expect(latestOperation([forecastOperation({ date: '2026-07-01', amount: -1 }), late])).toBe(
      late,
    );
  });
});
