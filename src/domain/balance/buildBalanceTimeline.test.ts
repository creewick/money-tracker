import { describe, expect, it } from 'vitest';
import type { Account } from '../accounts/Account';
import { EMPTY_CARD_MONTH } from '../ledger/EMPTY_CARD_MONTH';
import { EMPTY_FORECAST_MODEL } from '../forecast/EMPTY_FORECAST_MODEL';
import type { Ledger } from '../summary/Ledger';
import { buildBalanceTimeline } from './buildBalanceTimeline';

const card: Account = {
  id: 'card',
  kind: 'card',
  bank: 'kaspi',
  name: 'TEST CARD',
  identifier: 'KZ00TEST',
  inBudget: true,
  color: 'red',
  icon: 'wallet',
  balance: { date: '2026-07-03', value: 80 },
};

const month = {
  ...EMPTY_CARD_MONTH,
  balances: [
    { date: '2026-07-01', value: 100 },
    { date: '2026-07-03', value: 80 },
  ],
  sources: [{ from: '2026-07-01', to: '2026-07-03', opening: null, closing: null }],
};

const ledger: Ledger = {
  accounts: [card],
  cardMonths: new Map([['card', new Map([['2026-07', month]])]]),
  deposits: new Map(),
};

describe('buildBalanceTimeline', () => {
  it('без выписок карты прогноза нет', () => {
    expect(
      buildBalanceTimeline({
        ledger: { ...ledger, accounts: [] },
        model: EMPTY_FORECAST_MODEL,
        end: '2026-07-05',
      }),
    ).toBeNull();
  });

  it('собирает баланс по дням и продолжает его прогнозом', () => {
    const model = { ...EMPTY_FORECAST_MODEL, weekdaySpending: [10, 10, 10, 10, 10, 10, 10] };
    const timeline = buildBalanceTimeline({ ledger, model, end: '2026-07-05' });
    expect(timeline?.first).toBe('2026-07-01');
    expect(timeline?.last).toBe('2026-07-03');
    expect(timeline?.end).toBe('2026-07-05');
    expect([...(timeline?.history.values() ?? [])]).toEqual([100, 100, 80]);
    expect([...(timeline?.forecast.values() ?? [])]).toEqual([70, 60]);
  });
});
