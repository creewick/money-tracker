import { describe, expect, it } from 'vitest';
import type { OperationType } from '../statement/OperationType';
import type { StatementOperation } from '../statement/StatementOperation';
import { categorizeOperation } from './categorizeOperation';

function operation(type: OperationType, merchant: string): StatementOperation {
  return { key: 'k', date: '2026-06-15', amount: -100, type, merchant, note: '' };
}

describe('categorizeOperation', () => {
  it.each([
    ['own_in', 'С депозита', 'own'],
    ['own_out', 'На депозит', 'own'],
    ['transfer', 'Test Person', 'transfer_out'],
    ['topup', 'Test Person', 'transfer_in'],
    ['topup', 'Зарплата TEST LLP', 'salary'],
    ['cash', 'ATM', 'cash'],
    ['credit', 'Кредит', 'none'],
    ['other', 'Комиссия', 'none'],
  ] as const)('%s «%s» → %s', (type, merchant, category) => {
    expect(categorizeOperation(operation(type, merchant))).toBe(category);
  });

  it.each([
    ['WOLT.COM', 'delivery'],
    ['YANDEX.LAVKA', 'groceries'],
    ['TEST SUPERMARKET', 'groceries'],
    ['YANDEX.GO', 'transport'],
    ['APPLE.COM/BILL', 'subscriptions'],
    ['Steam', 'games'],
    ['ТОО "МЕДИЦИНСКИЙ ЦЕНТР TEST"', 'health'],
    ['TEST APTEKA', 'health'],
    ['TEST - квитанции за квартиру', 'home'],
    ['TEST HOTEL', 'travel'],
    ['Zara', 'clothes'],
    ['бар Тест', 'cafe'],
    ['TEST COFFEE', 'cafe'],
  ] as const)('purchase at «%s» → %s', (merchant, category) => {
    expect(categorizeOperation(operation('buy', merchant))).toBe(category);
  });

  it.each(['BIZARRE TEST', 'ИП ТЕСТОВ', 'TEST BARBARA', 'Print Test'])(
    'leaves «%s» without a category',
    (merchant) => {
      expect(categorizeOperation(operation('buy', merchant))).toBe('none');
    },
  );
});
