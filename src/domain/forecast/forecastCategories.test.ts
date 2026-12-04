import { describe, expect, it } from 'vitest';
import type { CategoryKind } from '../categories/CategoryKind';
import { forecastCategories } from './forecastCategories';
import { EMPTY_FORECAST_MODEL } from './EMPTY_FORECAST_MODEL';
import { forecastOperation } from './forecast.testing';
import type { ForecastModel } from './ForecastModel';

const kinds = new Map<string, CategoryKind>([
  ['cafe', 'expense'],
  ['groceries', 'expense'],
  ['none', 'expense'],
  ['salary', 'income'],
  ['transfer_in', 'income'],
]);

const model: ForecastModel = {
  ...EMPTY_FORECAST_MODEL,
  weekdaySpending: [1000, 1000, 1000, 1000, 1000, 1000, 1000],
  shares: { small: new Map([['cafe', 1]]), big: new Map(), income: new Map() },
};

const operations = [
  forecastOperation({ date: '2026-07-02', amount: -5000, categoryId: 'groceries' }),
  forecastOperation({ date: '2026-07-03', amount: -2000, categoryId: 'cafe' }),
  forecastOperation({ date: '2026-07-05', amount: 300_000, categoryId: 'salary' }),
  forecastOperation({ date: '2026-06-30', amount: -9999, categoryId: 'cafe' }),
];

describe('forecastCategories', () => {
  it('складывает факт периода и ожидаемое до его конца', () => {
    const span = { from: '2026-07-01', to: '2026-07-31' };
    const result = forecastCategories({ operations, model, span, last: '2026-07-10', kinds });
    const [income, expense] = result.lists;
    expect(result.past).toBe(false);
    expect(income?.rows).toEqual([{ categoryId: 'salary', fact: 300_000, total: 300_000 }]);
    expect(expense?.rows).toEqual([
      { categoryId: 'cafe', fact: 2000, total: 23_000 },
      { categoryId: 'groceries', fact: 5000, total: 5000 },
    ]);
    expect(expense?.fact).toBe(7000);
    expect(expense?.total).toBe(28_000);
  });

  it('у прошедшего периода прогноза нет', () => {
    const span = { from: '2026-06-01', to: '2026-06-30' };
    const result = forecastCategories({ operations, model, span, last: '2026-07-10', kinds });
    expect(result.past).toBe(true);
    expect(result.lists[1]?.rows).toEqual([{ categoryId: 'cafe', fact: 9999, total: 9999 }]);
  });

  it('скрывает категории с мелким ожидаемым и без факта', () => {
    const span = { from: '2026-07-11', to: '2026-07-11' };
    const result = forecastCategories({ operations, model, span, last: '2026-07-10', kinds });
    expect(result.lists[1]?.rows).toEqual([{ categoryId: 'cafe', fact: 0, total: 1000 }]);
    const tiny = { ...model, weekdaySpending: model.weekdaySpending.map(() => 100) };
    expect(
      forecastCategories({ operations, model: tiny, span, last: '2026-07-10', kinds }).lists[1]
        ?.rows,
    ).toEqual([]);
  });
});
