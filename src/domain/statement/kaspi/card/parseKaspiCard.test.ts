import { describe, expect, it } from 'vitest';
import { parseStatement } from '../../parseStatement';
import {
  CARD_HEADER,
  CARD_STATEMENT,
  FAKE_IBAN_FULL,
  operationRow,
  text,
  ONE_DAY_CARD_STATEMENT,
} from '../kaspiFixtures.testing';

describe('parseStatement: card', () => {
  const statement = parseStatement(CARD_STATEMENT);

  it('reads the period, the account and the balances', () => {
    expect(statement).toMatchObject({
      kind: 'card',
      bank: 'kaspi',
      from: '2026-11-01',
      to: '2026-11-03',
      iban: FAKE_IBAN_FULL,
      opening: 10000,
      closing: 5000,
    });
  });

  it('reads every operation of the table and nothing after it', () => {
    if (statement.kind !== 'card') throw new Error('expected a card statement');
    expect(statement.operations.map((o) => [o.date, o.amount, o.type, o.merchant, o.note])).toEqual(
      [
        ['2026-11-01', -2000, 'buy', 'TEST SHOP', ''],
        ['2026-11-02', -500, 'buy', 'TEST CAFE', ''],
        ['2026-11-02', -500, 'buy', 'TEST CAFE', ''],
        ['2026-11-03', -3000, 'transfer', 'Test Person', 'За обед'],
        ['2026-11-03', 1000, 'topup', 'Test Person', ''],
      ],
    );
  });

  it('keeps identical operations apart with an occurrence index', () => {
    if (statement.kind !== 'card') throw new Error('expected a card statement');
    expect(statement.operations.map((o) => o.key).slice(1, 3)).toEqual([
      '2026-11-02|-500|TEST CAFE|#0',
      '2026-11-02|-500|TEST CAFE|#1',
    ]);
  });

  it('adds up from the opening to the closing balance', () => {
    if (statement.kind !== 'card') throw new Error('expected a card statement');
    const sum = statement.operations.reduce((total, o) => total + o.amount, 0);
    expect((statement.opening ?? 0) + sum).toBe(statement.closing);
  });

  it('rejects a document that is not a Kaspi statement', () => {
    expect(() => parseStatement(text(800, 'Просто документ'))).toThrow('Не узнал выписку');
  });

  it('rejects a statement without a period', () => {
    const items = [
      ...text(800, 'Kaspi'),
      ...text(790, 'ВЫПИСКА'),
      ...operationRow(680, ['01.11.26', '- 1,00 ₸', 'Покупка', 'X']),
    ];
    expect(() => parseStatement(items)).toThrow('период');
  });

  it('returns no operations when the table is missing', () => {
    const header = CARD_HEADER.filter((item) => item.y !== 700);
    const parsed = parseStatement(header);
    expect(parsed.kind === 'card' ? parsed.operations : null).toEqual([]);
  });

  it('tells the opening from the closing balance in a one-day statement', () => {
    const oneDay = parseStatement(ONE_DAY_CARD_STATEMENT);
    expect(oneDay).toMatchObject({
      from: '2026-06-15',
      to: '2026-06-15',
      opening: 1000,
      closing: 7000,
    });
    expect(
      oneDay.kind === 'card' ? oneDay.operations.map((o) => [o.amount, o.type, o.merchant]) : null,
    ).toEqual([
      [-4000, 'buy', 'TEST SHOP'],
      [10000, 'own_in', 'С депозита'],
    ]);
  });
});
