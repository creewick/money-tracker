import type { DepositStatement } from '../../DepositStatement';
import { endOfDayBalances } from '../../endOfDayBalances';
import { StatementError } from '../../StatementError';
import { sumByDay } from '../../sumByDay';
import { FREEDOM_DEPOSIT_PATTERNS } from './FREEDOM_DEPOSIT_PATTERNS';
import type { FreedomDepositRow } from './FreedomDepositRow';
import { runningBalances } from './runningBalances';

type History = Pick<DepositStatement, 'balances' | 'interest'>;
type Bounds = { from: string; opening: number; closing: number };

export function depositHistory(rows: readonly FreedomDepositRow[], bounds: Bounds): History {
  const running = runningBalances(bounds.opening, rows);
  const final = running.at(-1)?.balanceAfter ?? bounds.opening;
  if (final !== bounds.closing) throw new StatementError('Не сходится итог выписки депозита');
  const interest = rows.filter((row) => FREEDOM_DEPOSIT_PATTERNS.interest.test(row.description));
  const balances = endOfDayBalances(bounds.from, bounds.opening, running);
  return { balances, interest: sumByDay(interest) };
}
