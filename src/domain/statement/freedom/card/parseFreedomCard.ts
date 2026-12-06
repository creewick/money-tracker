import { assignOperationKeys } from '../../assignOperationKeys';
import type { CardStatement } from '../../CardStatement';
import type { TextLine } from '../../TextLine';
import { closingBalance } from './closingBalance';
import { findTengeAccount } from './findTengeAccount';
import { parseFreedomPeriod } from '../parseFreedomPeriod';
import { readFreedomOperations } from './readFreedomOperations';

export function parseFreedomCard(lines: readonly TextLine[]): CardStatement {
  const text = lines.map((line) => line.text).join('\n');
  const period = parseFreedomPeriod(text);
  const account = findTengeAccount(text);
  const closing = closingBalance(text, period, account);
  const operations = assignOperationKeys(readFreedomOperations(lines));
  const iban = account?.iban ?? null;
  return { kind: 'card', bank: 'freedom', iban, ...period, opening: null, closing, operations };
}
