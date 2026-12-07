import { budgetCardOperations } from '../summary/budgetCardOperations';
import { lastStatementDate } from '../summary/lastStatementDate';
import type { Ledger } from '../summary/Ledger';

export function statementStamp(ledger: Ledger): string {
  const deposits = [...ledger.deposits.values()].flatMap((d) => d.balances.map((b) => b.date));
  const count = budgetCardOperations(ledger).length;
  return [lastStatementDate(ledger), count, deposits.sort().at(-1), deposits.length].join(':');
}
