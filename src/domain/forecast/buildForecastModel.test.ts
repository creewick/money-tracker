import { describe, expect, it } from 'vitest';
import { addDays } from '../dates/addDays';
import { datesBetween } from '../dates/datesBetween';
import { weekdayIndex } from '../dates/weekdayIndex';
import { buildForecastModel } from './buildForecastModel';
import { EMPTY_FORECAST_MODEL } from './EMPTY_FORECAST_MODEL';
import { forecastOperation, monthly, SIX_MONTHS } from './forecast.testing';

const last = '2026-06-30';
const everyDay = datesBetween('2026-01-01', last);

function dailyCoffee(amount: number) {
  return everyDay.map((date) =>
    forecastOperation({
      date,
      amount: -amount,
      merchantKey: `TEST CAFE ${date}`,
      categoryId: 'cafe',
    }),
  );
}

describe('buildForecastModel', () => {
  it('без операций — пустая модель', () => {
    expect(buildForecastModel([], last)).toEqual(EMPTY_FORECAST_MODEL);
  });

  it('повседневные траты одинаковы каждый день — профиль ровный', () => {
    const model = buildForecastModel(dailyCoffee(1000), last);
    model.weekdaySpending.forEach((value) => {
      expect(value).toBeCloseTo(1000, 0);
    });
    expect(model.shares.small.get('cafe')).toBe(1);
  });

  it('траты по выходным делают выходные дороже будней', () => {
    const weekend = everyDay
      .filter((date) => weekdayIndex(date) >= 5)
      .map((date) =>
        forecastOperation({
          date,
          amount: -5000,
          merchantKey: `TEST BAR ${date}`,
          categoryId: 'cafe',
        }),
      );
    const model = buildForecastModel(weekend, last);
    expect(model.weekdaySpending[6] ?? 0).toBeGreaterThan(model.weekdaySpending[1] ?? 0);
  });

  it('регулярные платежи не попадают в повседневные траты', () => {
    const rent = monthly(SIX_MONTHS, '01', {
      amount: -150_000,
      merchantKey: 'TEST LANDLORD',
      categoryId: 'home',
    });
    const model = buildForecastModel([...rent, ...dailyCoffee(1000)], last);
    expect(model.recurring.map((r) => r.merchantKey)).toEqual(['TEST LANDLORD']);
    expect(model.bigPerDay).toBe(0);
  });

  it('крупные покупки каждый месяц дают свою долю в день', () => {
    const gadgets = SIX_MONTHS.map((m, i) =>
      forecastOperation({
        date: addDays(`${m}-03`, i),
        amount: -60_880,
        merchantKey: `TEST STORE ${m}`,
        categoryId: 'electronics',
      }),
    );
    const model = buildForecastModel([...gadgets, ...dailyCoffee(1000)], last);
    expect(model.bigPerDay).toBeCloseTo(2000, 0);
    expect(model.shares.big.get('electronics')).toBe(1);
  });

  it('прочие доходы считаются обычным месяцем', () => {
    const gifts = SIX_MONTHS.map((m, i) =>
      forecastOperation({
        date: addDays(`${m}-02`, i * 5),
        amount: 30_440,
        merchantKey: `TEST FRIEND ${m}`,
        categoryId: 'transfer_in',
      }),
    );
    const model = buildForecastModel([...gifts, ...dailyCoffee(1000)], last);
    expect(model.incomePerDay).toBeCloseTo(1000, 5);
    expect(model.shares.income.get('transfer_in')).toBe(1);
  });
});
