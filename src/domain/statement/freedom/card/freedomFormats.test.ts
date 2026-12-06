import { describe, expect, it } from 'vitest';
import { classifyFreedomOperation } from './classifyFreedomOperation';
import { parseFreedomAmount } from './parseFreedomAmount';
import { parseLongDate } from '../parseLongDate';
import { rowBoundary } from './rowBoundary';
import { rowIndexOf } from './rowIndexOf';

describe('parseFreedomAmount', () => {
  it.each([
    ['+', '1,234.56', 1234.56],
    ['-', '1,000,000.00', -1000000],
    ['-', '0.05', -0.05],
  ])('%s %s → %d', (sign, digits, expected) => {
    expect(parseFreedomAmount(sign, digits)).toBe(expected);
  });
});

describe('parseLongDate', () => {
  it('turns dd.mm.yyyy into an ISO date', () => {
    expect(parseLongDate('07.02.2031')).toBe('2031-02-07');
  });
});

describe('classifyFreedomOperation', () => {
  it.each([
    ['Покупка', 'TEST SHOP', -1, 'buy'],
    ['Сумма в обработке', 'TEST SHOP', -1, 'buy'],
    ['Платеж', 'ТОО "Test"', -1, 'buy'],
    ['Пополнение', 'Перевод с карты на карту', 1, 'topup'],
    ['Пополнение', 'Между своими счетами', 1, 'own_in'],
    ['Другое', 'Назначение:Прием вклада по договору KZ00TEST', -1, 'own_out'],
    ['Перевод', 'Test P. Безвозмездный перевод', -1, 'transfer'],
    ['Перевод', 'Погашение платежа по договору займа', -1, 'credit'],
    ['Платеж по кредиту', 'TEST', -1, 'credit'],
    ['Снятие', 'TEST ATM', -1, 'cash'],
    ['Другое', 'TEST', -1, 'other'],
  ] as const)('%s / %s → %s', (...[operation, details, amount, type]) => {
    expect(classifyFreedomOperation({ operation, details, amount })).toBe(type);
  });
});

describe('rowBoundary', () => {
  it('splits two rows at the widest gap between their lines', () => {
    expect(rowBoundary(604, 572, [611, 598, 578])).toBe(588);
  });

  it('falls back to the gap between the rows when nothing lies between them', () => {
    expect(rowBoundary(474, 448, [])).toBe(461);
  });
});

describe('rowIndexOf', () => {
  const anchors = [604, 572, 540];

  it.each([
    [611, 0],
    [598, 0],
    [578, 1],
    [540, 2],
    [100, 2],
  ])('line at %d belongs to row %d', (y, row) => {
    expect(rowIndexOf({ y, anchors, columnYs: [611, 598, 578, 566] })).toBe(row);
  });
});
