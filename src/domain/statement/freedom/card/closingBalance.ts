import { findFirst } from '../../findFirst';
import type { StatementPeriod } from '../../StatementPeriod';
import { FREEDOM_CARD_PATTERNS } from './FREEDOM_CARD_PATTERNS';
import { parseLongDate } from '../parseLongDate';
import type { TengeAccount } from './TengeAccount';

export function closingBalance(
  text: string,
  period: StatementPeriod,
  account: TengeAccount | null,
): number | null {
  const issued = findFirst(FREEDOM_CARD_PATTERNS.issued, text);
  if (account === null || issued === null) return null;
  return parseLongDate(issued) === period.to ? account.balance : null;
}
