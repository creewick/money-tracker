import { describe, expect, it } from 'vitest';
import type { BalanceTimeline } from './BalanceTimeline';
import { monthEndBalance } from './monthEndBalance';

const timeline: BalanceTimeline = {
  first: '2026-07-01',
  last: '2026-07-20',
  end: '2026-08-31',
  history: new Map([['2026-07-20', 500]]),
  forecast: new Map([
    ['2026-07-31', 300],
    ['2026-08-31', 100],
  ]),
};

describe('monthEndBalance', () => {
  it('берёт прогноз на последний день месяца', () => {
    expect(monthEndBalance(timeline, '2026-07')).toBe(300);
  });

  it('месяц, закрытый выпиской, прогноза не имеет', () => {
    expect(monthEndBalance({ ...timeline, last: '2026-07-31' }, '2026-07')).toBeNull();
  });

  it('за пределами прогноза — ничего', () => {
    expect(monthEndBalance(timeline, '2026-09')).toBeNull();
  });
});
