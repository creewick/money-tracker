import { describe, expect, it } from 'vitest';
import { runningBalances } from './runningBalances';

describe('runningBalances', () => {
  it('accumulates amounts in date order', () => {
    const rows = [
      { date: '2030-03-02', amount: -30 },
      { date: '2030-03-01', amount: 50 },
    ];
    expect(runningBalances(100, rows).map((row) => row.balanceAfter)).toEqual([150, 120]);
  });
});
