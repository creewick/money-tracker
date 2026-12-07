import { assignOperationKeys } from '../../assignOperationKeys';
import type { CardStatement } from '../../CardStatement';
import type { TextLine } from '../../TextLine';
import { closingBalance } from './closingBalance';
import { findTengeAccount } from './findTengeAccount';
import { parseFreedomPeriod } from '../parseFreedomPeriod';
import { readFreedomOperations } from './readFreedomOperations';

type Rate = number | null;

export function parseFreedomCard(lines: readonly TextLine[], dollarRate: Rate): CardStatement {
  const text = lines.map((line) => line.text).join('\n');
  const period = parseFreedomPeriod(text);
  const account = findTengeAccount(text);
  const closing = closingBalance(text, period, account);
  const operations = assignOperationKeys(readFreedomOperations(lines, dollarRate));
  const source = { kind: 'card', bank: 'freedom', iban: account?.iban ?? null } as const;
  return { ...source, ...period, opening: null, closing, operations };
}
