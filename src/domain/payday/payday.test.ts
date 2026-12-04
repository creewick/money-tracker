import { describe, expect, it } from 'vitest';
import type { BalanceTimeline } from '../balance/BalanceTimeline';
import { EMPTY_FORECAST_MODEL } from '../forecast/EMPTY_FORECAST_MODEL';
import { forecastOperation } from '../forecast/forecast.testing';
import type { Plan } from '../plans/Plan';
import { testPlan } from '../plans/plans.testing';
import { formatBalanceAmount } from '../format/formatBalanceAmount';
import { balanceOnEve } from './balanceOnEve';
import { findPayday } from './findPayday';
import type { Payday } from './Payday';
import { paydayCaption } from './paydayCaption';
import { paydayInputOf } from './paydayInputOf';
import { paydayRingShare } from './paydayRingShare';
import { paydayTitle } from './paydayTitle';
import { paydayWhen } from './paydayWhen';

const TODAY = '2026-12-03';
const salary = testPlan({
  id: 's',
  name: 'TEST EMPLOYER',
  amount: 500_000,
  categoryId: 'salary',
  date: '2026-01-10',
});

const timeline: BalanceTimeline = {
  first: '2026-11-01',
  last: '2026-12-02',
  end: '2027-03-31',
  history: new Map([['2026-12-02', 200_000]]),
  forecast: new Map([
    ['2026-12-09', 120_000],
    ['2027-01-09', -15_000],
  ]),
};

function input(plans: readonly Plan[], today = TODAY) {
  const scheduled = plans.map((plan) => ({ plan, amount: plan.amount, payments: new Map() }));
  const model = { ...EMPTY_FORECAST_MODEL, plans: scheduled };
  const operations = [
    forecastOperation({ date: '2026-11-10', amount: 500_000, categoryId: 'salary' }),
  ];
  return { schedule: { model, last: '2026-12-02', today }, timeline, operations };
}

const payday = (draft: Partial<Payday> = {}): Payday => ({
  date: '2026-12-10',
  days: 7,
  cycle: 30,
  amount: 500_000,
  eveBalance: null,
  usualDate: null,
  ...draft,
});

describe('findPayday', () => {
  it('finds the next planned salary, the days to it, the cycle and the balance the day before', () => {
    expect(findPayday(input([salary]))).toEqual({
      date: '2026-12-10',
      days: 7,
      cycle: 30,
      amount: 500_000,
      eveBalance: 120_000,
      usualDate: null,
    });
  });

  it('knows nothing without a salary among the regular payments', () => {
    const rent = testPlan({ categoryId: 'home' });
    expect(findPayday(input([rent]))).toBeNull();
    expect(findPayday(input([{ ...salary, amount: -1 }]))).toBeNull();
  });

  it('looks into next month once this one is paid', () => {
    const found = findPayday(input([salary], '2026-12-20'));
    expect(found?.date).toBe('2027-01-10');
    expect(found?.eveBalance).toBe(-15_000);
  });

  it('tells a salary moved off a weekend from its usual day', () => {
    const early = { ...salary, date: '2026-01-13', earlierOnDayOff: true };
    const found = findPayday(input([early]));
    expect(found).toMatchObject({ date: '2026-12-11', usualDate: '2026-12-13' });
  });
});

describe('balanceOnEve', () => {
  it('takes the last known balance when the eve is already in the statements', () => {
    expect(balanceOnEve(timeline, '2026-12-03')).toBe(200_000);
    expect(balanceOnEve(timeline, '2026-12-10')).toBe(120_000);
    expect(balanceOnEve(timeline, '2026-12-20')).toBeNull();
  });
});

describe('payday texts', () => {
  it('names the days left', () => {
    expect([0, 1, 2].map(paydayTitle)).toEqual([
      'Зарплата сегодня',
      'Зарплата уже завтра',
      'Зарплата послезавтра',
    ]);
    expect(paydayTitle(7)).toBe('Зарплата через 7 дней');
    expect(paydayTitle(21)).toBe('Зарплата через 21 день');
  });

  it('says the day, the year only when it is another one, and a move off the usual day', () => {
    expect(paydayWhen(payday(), TODAY)).toBe('В четверг, 10 декабря');
    expect(paydayWhen(payday({ date: '2026-12-03', days: 0 }), TODAY)).toBe('Четверг, 3 декабря');
    expect(paydayWhen(payday({ date: '2027-01-08' }), TODAY)).toBe('В пятницу, 8 января 2027');
    expect(paydayWhen(payday({ date: '2026-12-11', usualDate: '2026-12-13' }), TODAY)).toBe(
      'В пятницу, 11 декабря, на 2 дня раньше обычного',
    );
    expect(paydayWhen(payday({ date: '2026-12-11', usualDate: '2026-12-12' }), TODAY)).toBe(
      'В пятницу, 11 декабря, на день раньше обычного',
    );
  });

  it('writes the short date for the card', () => {
    expect(paydayCaption('2026-12-10')).toBe('10 декабря, чт');
  });
});

describe('paydayRingShare', () => {
  it('is the part of the cycle still to go, never quite empty', () => {
    expect(paydayRingShare(payday({ days: 15, cycle: 30 }))).toBe(0.5);
    expect(paydayRingShare(payday({ days: 0 }))).toBe(0.015);
    expect(paydayRingShare(payday({ days: 40, cycle: 30 }))).toBe(1);
  });
});

describe('paydayInputOf', () => {
  it('takes the schedule, the balance line and the operations from the forecast', () => {
    const { schedule, operations } = input([salary]);
    const forecast = { timeline, model: schedule.model, operations, kinds: new Map() };
    expect(paydayInputOf(forecast, TODAY)).toEqual(input([salary]));
  });
});

describe('formatBalanceAmount', () => {
  it('marks only a balance below zero', () => {
    expect(formatBalanceAmount(120_000)).toBe('120\u00a0000');
    expect(formatBalanceAmount(-15_000)).toBe('−15\u00a0000');
  });
});
