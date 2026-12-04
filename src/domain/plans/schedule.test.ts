import { describe, expect, it } from 'vitest';
import { EMPTY_FORECAST_MODEL } from '../forecast/EMPTY_FORECAST_MODEL';
import { recurringPayment } from '../forecast/forecast.testing';
import { calendarCells } from './calendarCells';
import { calendarWeeks } from './calendarWeeks';
import { createPlan } from './createPlan';
import { monthSchedule } from './monthSchedule';
import { plansFromRecurring } from './plansFromRecurring';
import { scheduleDays } from './scheduleDays';
import { schedulePlan } from './schedulePlan';
import { scheduleStart } from './scheduleStart';
import { scheduleTotals } from './scheduleTotals';
import { testPlan } from './plans.testing';
import { upcomingItems } from './upcomingItems';

const subscription = recurringPayment([{ day: 20, amount: -3_000 }], 'subscriptions');
const salary = testPlan({ amount: 500_000, categoryId: 'salary', date: '2026-01-05' });
const model = {
  ...EMPTY_FORECAST_MODEL,
  recurring: [subscription],
  plans: [schedulePlan(salary, [], '2026-07-10')],
};

describe('monthSchedule', () => {
  it('даты планов за весь месяц, найденное по истории — с сегодняшнего дня', () => {
    const items = monthSchedule({ model, last: '2026-07-10', today: '2026-07-22' }, '2026-07');
    expect(items.map((i) => [i.source, i.date])).toEqual([['plan', '2026-07-05']]);
    const august = monthSchedule({ model, last: '2026-07-10', today: '2026-07-22' }, '2026-08');
    expect(august.map((i) => [i.source, i.date, i.amount])).toEqual([
      ['plan', '2026-08-05', 500_000],
      ['history', '2026-08-20', -3_000],
    ]);
    const history = august.find((i) => i.source === 'history');
    expect(history?.source === 'history' && history.varies).toBe(false);
  });
});

describe('scheduleDays / scheduleTotals / scheduleStart', () => {
  const items = monthSchedule({ model, last: '2026-07-10', today: '2026-07-10' }, '2026-08');

  it('день с доходом — зелёный, остальные — расход', () => {
    expect([...scheduleDays(items)]).toEqual([
      ['2026-08-05', 'income'],
      ['2026-08-20', 'expense'],
    ]);
    expect(scheduleTotals(items)).toEqual({ income: 500_000, expense: 3_000 });
  });

  it('начало — день после выписки или сегодня, что позже', () => {
    expect(scheduleStart('2026-07-10', '2026-07-05')).toBe('2026-07-11');
    expect(scheduleStart('2026-07-10', '2026-07-22')).toBe('2026-07-22');
  });
});

describe('calendarWeeks', () => {
  it('недели с понедельника, пустые клетки до 1-го и после последнего', () => {
    const weeks = calendarWeeks('2026-07');
    expect(weeks).toHaveLength(5);
    expect(weeks[0]).toEqual([
      null,
      null,
      '2026-07-01',
      '2026-07-02',
      '2026-07-03',
      '2026-07-04',
      '2026-07-05',
    ]);
    expect(weeks[4]?.slice(4)).toEqual(['2026-07-31', null, null]);
  });
});

describe('createPlan / plansFromRecurring', () => {
  it('новый план — ежемесячный расход с сегодняшней даты', () => {
    expect(createPlan('p1', '2026-07-10')).toMatchObject({
      id: 'p1',
      date: '2026-07-10',
      repeat: 'month',
    });
  });

  it('найденный по истории платёж становится планом на каждое вхождение', () => {
    const plans = plansFromRecurring({ payment: subscription, name: 'TEST', last: '2026-07-10' }, [
      'a',
    ]);
    expect(plans).toEqual([
      expect.objectContaining({
        id: 'a',
        date: '2026-07-20',
        amount: -3_000,
        merchantKey: 'TEST SHOP',
      }),
    ]);
  });
});

describe('upcomingItems', () => {
  it('только то, что ещё впереди и не оплачено', () => {
    const items = upcomingItems({ model, last: '2026-08-01', today: '2026-08-10' }, '2026-08');
    expect(items.map((i) => i.date)).toEqual(['2026-08-20']);
  });
});

describe('calendarCells', () => {
  it('клетка дня — строка и столбец недели', () => {
    const cells = calendarCells('2026-07');
    expect(cells[0]).toEqual({ date: '2026-07-01', row: 0, column: 2 });
    expect(cells.at(-1)).toEqual({ date: '2026-07-31', row: 4, column: 4 });
  });
});
