import { describe, expect, it } from 'vitest';
import { endOfDayBalances } from './endOfDayBalances';

describe('endOfDayBalances', () => {
  it('keeps the last balance of each day after the opening one', () => {
    const rows = [
      { date: '2030-03-02', balanceAfter: 200 },
      { date: '2030-03-02', balanceAfter: 150 },
    ];
    expect(endOfDayBalances('2030-03-01', 100, rows)).toEqual([
      { date: '2030-03-01', value: 100 },
      { date: '2030-03-02', value: 150 },
    ]);
  });
});
