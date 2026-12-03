import { describe, expect, it } from 'vitest';
import { CARD_STATEMENT, DEPOSIT_STATEMENT, text } from './kaspi/kaspiFixtures.testing';
import { parseStatement } from './parseStatement';

describe('parseStatement', () => {
  it('hands a Kaspi card statement to the card parser', () => {
    expect(parseStatement(CARD_STATEMENT)).toMatchObject({ kind: 'card', bank: 'kaspi' });
  });

  it('hands a Kaspi deposit statement to the deposit parser', () => {
    expect(parseStatement(DEPOSIT_STATEMENT)).toMatchObject({ kind: 'deposit', bank: 'kaspi' });
  });

  it('refuses a document no parser recognises', () => {
    expect(() => parseStatement(text(800, 'Выписка другого банка'))).toThrow('Не узнал выписку');
  });
});
