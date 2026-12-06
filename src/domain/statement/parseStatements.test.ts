import { describe, expect, it } from 'vitest';
import {
  cardHeader,
  FAKE_TENGE_IBAN,
  operation,
  tableHeader,
} from './freedom/freedomFixtures.testing';
import { CARD_STATEMENT, DEPOSIT_STATEMENT, text } from './kaspi/kaspiFixtures.testing';
import { parseSingle } from './parseSingle.testing';

const FREEDOM_MENTIONING_KASPI = [
  ...cardHeader({
    page: 1,
    title: 'Test Card',
    iban: FAKE_TENGE_IBAN,
    balance: '0.00',
    issued: '31.03.2030',
  }),
  ...tableHeader(2),
  ...operation({
    page: 2,
    y: 600,
    date: '29.03.2030',
    amount: '+123.00 ₸',
    operation: ['Пополнение'],
    details: ['Перевод с карты Kaspi'],
  }),
];

describe('parseStatements', () => {
  it('hands a Kaspi card statement to the card parser', () => {
    expect(parseSingle(CARD_STATEMENT)).toMatchObject({ kind: 'card', bank: 'kaspi' });
  });

  it('hands a Kaspi deposit statement to the deposit parser', () => {
    expect(parseSingle(DEPOSIT_STATEMENT)).toMatchObject({ kind: 'deposit', bank: 'kaspi' });
  });

  it('hands a Freedom card statement to its parser even when it mentions Kaspi', () => {
    expect(parseSingle(FREEDOM_MENTIONING_KASPI)).toMatchObject({ kind: 'card', bank: 'freedom' });
  });

  it('refuses a document no parser recognises', () => {
    expect(() => parseSingle(text(800, 'Выписка другого банка'))).toThrow('Не узнал выписку');
  });
});
