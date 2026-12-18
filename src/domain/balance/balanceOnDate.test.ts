import { describe, expect, it } from 'vitest';
import type { BalanceTimeline } from './BalanceTimeline';
import { balanceOnDate } from './balanceOnDate';

const timeline: BalanceTimeline = {
  first: '2026-01-01',
  last: '2026-02-10',
  end: '2026-03-01',
  history: new Map([['2026-01-31', 1500.004]]),
  forecast: new Map(),
};

describe('balanceOnDate', () => {
  it('возвращает округлённый баланс на дату из истории', () => {
    expect(balanceOnDate(timeline, '2026-01-31')).toEqual({ date: '2026-01-31', value: 1500 });
  });

  it('для даты без истории возвращает null', () => {
    expect(balanceOnDate(timeline, '2025-12-31')).toBeNull();
  });
});
