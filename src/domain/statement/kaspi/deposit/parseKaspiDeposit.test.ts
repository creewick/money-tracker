import { describe, expect, it } from 'vitest';
import { parseStatement } from '../../parseStatement';
import {
  DEPOSIT_STATEMENT,
  depositRow,
  FAKE_CONTRACT,
  FAKE_DEPOSIT_IBAN,
  ONE_DAY_DEPOSIT_STATEMENT,
} from '../kaspiFixtures.testing';

describe('parseStatement: Kaspi deposit', () => {
  it('reads the contract, the account, the period and the balances', () => {
    expect(parseStatement(DEPOSIT_STATEMENT)).toMatchObject({
      kind: 'deposit',
      bank: 'kaspi',
      contract: FAKE_CONTRACT,
      iban: FAKE_DEPOSIT_IBAN,
      from: '2026-11-01',
      to: '2026-11-30',
      opening: 100000,
      closing: 150500,
    });
  });

  it('keeps the balance at the end of each day that moved', () => {
    const statement = parseStatement(DEPOSIT_STATEMENT);
    expect(statement.kind === 'deposit' ? statement.balances : null).toEqual([
      { date: '2026-11-01', value: 100000 },
      { date: '2026-11-05', value: 150000 },
      { date: '2026-11-30', value: 150500 },
    ]);
  });

  it('adds up the interest paid on each day', () => {
    const statement = parseStatement(DEPOSIT_STATEMENT);
    expect(statement.kind === 'deposit' ? statement.interest : null).toEqual([
      { date: '2026-11-30', value: 500 },
    ]);
  });

  it('tells the opening from the closing balance in a one-day statement', () => {
    expect(parseStatement(ONE_DAY_DEPOSIT_STATEMENT)).toMatchObject({
      from: '2026-06-15',
      to: '2026-06-15',
      opening: 200000,
      closing: 150000,
    });
  });

  it('recognises a Kaspi deposit by its IBAN when the bank is not named', () => {
    const text = ONE_DAY_DEPOSIT_STATEMENT.map((item) => item.text).join(' ');
    expect(text).not.toMatch(/kaspi/i);
    expect(parseStatement(ONE_DAY_DEPOSIT_STATEMENT).kind).toBe('deposit');
  });

  it('rejects a statement whose operations do not land on the printed balances', () => {
    const broken = [
      ...DEPOSIT_STATEMENT.filter((item) => item.y !== 361),
      ...depositRow(361, ['05.11.26', '+40 000,00 ₸', 'Пополнение', 'С карты', '150 000,00 ₸']),
    ];
    expect(() => parseStatement(broken)).toThrow('Не сходятся остатки');
  });

  it('rejects a statement without the deposit balances', () => {
    const noMarks = DEPOSIT_STATEMENT.filter((item) => !item.text.startsWith('На Депозите'));
    expect(() => parseStatement(noMarks)).toThrow('остаток депозита');
  });
});
