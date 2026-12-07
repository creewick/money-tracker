import type { DepositStatement } from '../../DepositStatement';
import { endOfDayBalances } from '../../endOfDayBalances';
import { StatementError } from '../../StatementError';
import { sumByDay } from '../../sumByDay';
import { FREEDOM_DEPOSIT_PATTERNS } from './FREEDOM_DEPOSIT_PATTERNS';
import type { FreedomDepositRow } from './FreedomDepositRow';
import { runningBalances } from './runningBalances';

type History = Pick<DepositStatement, 'balances' | 'interest' | 'topUps'>;
type Bounds = { from: string; opening: number; closing: number };

export function depositHistory(rows: readonly FreedomDepositRow[], bounds: Bounds): History {
  const running = runningBalances(bounds.opening, rows);
  const final = running.at(-1)?.balanceAfter ?? bounds.opening;
  if (final !== bounds.closing) throw new StatementError('Не сходится итог выписки депозита');
  const balances = endOfDayBalances(bounds.from, bounds.opening, running);
  return { balances, ...movesOf(rows) };
}

function movesOf(rows: readonly FreedomDepositRow[]): Pick<History, 'interest' | 'topUps'> {
  const matching = (pattern: RegExp) => rows.filter((row) => pattern.test(row.description));
  const interest = sumByDay(matching(FREEDOM_DEPOSIT_PATTERNS.interest));
  const topUps = matching(FREEDOM_DEPOSIT_PATTERNS.topUp);
  return { interest, topUps: topUps.map(({ date, amount }) => ({ date, value: amount })) };
}
