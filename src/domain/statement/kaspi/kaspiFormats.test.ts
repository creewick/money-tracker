import { describe, expect, it } from 'vitest';
import { classifyOperation } from './card/classifyOperation';
import { parseAmount } from './parseAmount';
import { parseShortDate } from './parseShortDate';

describe('parseAmount', () => {
  it.each([
    ['+', '1 234,56', 1234.56],
    ['-', '1 000,00', -1000],
    ['-', '2 500,10', -2500.1],
  ])('%s %s → %d', (sign, digits, expected) => {
    expect(parseAmount(sign, digits)).toBe(expected);
  });
});

describe('parseShortDate', () => {
  it('turns dd.mm.yy into an ISO date', () => {
    expect(parseShortDate('05.11.26')).toBe('2026-11-05');
  });
});

describe('classifyOperation', () => {
  it.each([
    ['Поступление', 'own_in'],
    ['Перевод на свой депозит', 'own_out'],
    ['Перевод', 'transfer'],
    ['Пополнение', 'topup'],
    ['Покупка', 'buy'],
    ['Снятие', 'cash'],
    ['Зачисление', 'credit'],
    ['Разное', 'other'],
  ])('%s → %s', (operation, type) => {
    expect(classifyOperation(operation)).toBe(type);
  });
});
