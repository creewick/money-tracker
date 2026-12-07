import { describe, expect, it } from 'vitest';
import type { StatementOperation } from '../statement/StatementOperation';
import { latestOperations } from './latestOperations';

const on = (date: string): StatementOperation => ({
  key: date,
  date,
  amount: -1,
  type: 'buy',
  merchant: 'TEST SHOP',
  note: '',
});

describe('latestOperations', () => {
  it('takes the newest operations first', () => {
    const found = latestOperations([on('2030-03-01'), on('2030-03-03'), on('2030-03-02')], 2);
    expect(found.map((o) => o.date)).toEqual(['2030-03-03', '2030-03-02']);
  });
});
