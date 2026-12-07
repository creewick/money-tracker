import { describe, expect, it } from 'vitest';
import type { CardStatement } from '../statement/CardStatement';
import type { StatementOperation } from '../statement/StatementOperation';
import { countNewOperations } from './countNewOperations';
import { mergeCardStatement } from './mergeCardStatement';

type Period = readonly [from: string, to: string];

function operation(date: string, amount: number): StatementOperation {
  const merchant = 'TEST SHOP';
  return {
    key: `${date}|${String(amount)}|${merchant}|#0`,
    date,
    amount,
    type: 'buy',
    merchant,
    note: '',
  };
}

function statement(
  [from, to]: Period,
  operations: StatementOperation[],
  closing: number,
): CardStatement {
  return { kind: 'card', bank: 'kaspi', iban: null, from, to, opening: null, closing, operations };
}

describe('mergeCardStatement', () => {
  const first = statement(
    ['2026-10-30', '2026-11-02'],
    [operation('2026-10-31', -100), operation('2026-11-02', -50)],
    850,
  );
  const months = mergeCardStatement(new Map(), first);

  it('splits operations and daily balances by month', () => {
    expect([...months.keys()]).toEqual(['2026-10', '2026-11']);
    expect(months.get('2026-10')?.balances).toEqual([
      { date: '2026-10-30', value: 1000 },
      { date: '2026-10-31', value: 900 },
    ]);
    expect(months.get('2026-11')?.balances).toEqual([
      { date: '2026-11-01', value: 900 },
      { date: '2026-11-02', value: 850 },
    ]);
  });

  it('keeps the newest operation first', () => {
    const late = statement(
      ['2026-11-01', '2026-11-03'],
      [operation('2026-11-01', -1), operation('2026-11-03', -2)],
      0,
    );
    const merged = mergeCardStatement(new Map(), late);
    expect(merged.get('2026-11')?.operations.map((o) => o.date)).toEqual([
      '2026-11-03',
      '2026-11-01',
    ]);
  });

  it('keeps the order within a day that another period does not cover', () => {
    const day = [operation('2026-11-01', -1), operation('2026-11-01', -2)];
    const early = mergeCardStatement(new Map(), statement(['2026-11-01', '2026-11-01'], day, 0));
    const next = statement(['2026-11-02', '2026-11-02'], [], 0);
    const merged = mergeCardStatement(early, next).get('2026-11');
    expect(merged?.operations.map((o) => o.amount)).toEqual([-2, -1]);
  });

  it('replaces what a newer statement covers and keeps the rest', () => {
    const second = statement(['2026-11-02', '2026-11-03'], [operation('2026-11-03', -20)], 830);
    const november = mergeCardStatement(months, second).get('2026-11');
    expect(november?.operations.map((o) => o.date)).toEqual(['2026-11-03']);
    expect(november?.balances.map((b) => b.date)).toEqual([
      '2026-11-01',
      '2026-11-02',
      '2026-11-03',
    ]);
    expect(november?.sources.map((s) => [s.from, s.to])).toEqual([
      ['2026-10-30', '2026-11-02'],
      ['2026-11-02', '2026-11-03'],
    ]);
  });

  it('counts only operations it has not seen', () => {
    const again = statement(
      ['2026-11-01', '2026-11-03'],
      [operation('2026-11-02', -50), operation('2026-11-03', -20)],
      830,
    );
    expect(countNewOperations(months, again)).toBe(1);
  });
});
