import type { DepositStatement } from '../../DepositStatement';
import { findFirst } from '../../findFirst';
import type { TextLine } from '../../TextLine';
import { parseFreedomPeriod } from '../parseFreedomPeriod';
import { depositBounds } from './depositBounds';
import { depositHistory } from './depositHistory';
import { FREEDOM_DEPOSIT_PATTERNS } from './FREEDOM_DEPOSIT_PATTERNS';
import { readDepositRows } from './readDepositRows';

export function parseFreedomDeposit(lines: readonly TextLine[], text: string): DepositStatement {
  const period = parseFreedomPeriod(text);
  const bounds = depositBounds(text);
  const history = depositHistory(readDepositRows(lines), { ...bounds, from: period.from });
  const iban = findFirst(FREEDOM_DEPOSIT_PATTERNS.account, text);
  const source = { kind: 'deposit', bank: 'freedom', iban, contract: null } as const;
  return { ...source, ...period, ...bounds, ...history };
}
