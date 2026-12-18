import { lastStatementDate } from '../../domain/summary/lastStatementDate';
import type { Ledger } from '../../domain/summary/Ledger';
import { trendsLast } from '../../domain/trends/trendsLast';

export function trendsLastOf(ledger: Ledger, month: string | null): string | null {
  return trendsLast(lastStatementDate(ledger), month);
}
