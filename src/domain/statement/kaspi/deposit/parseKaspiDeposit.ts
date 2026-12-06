import type { DepositRow } from './DepositRow';
import type { DepositStatement } from '../../DepositStatement';
import { endOfDayBalances } from '../../endOfDayBalances';
import { findFirst } from '../../findFirst';
import { sumByDay } from '../../sumByDay';
import { depositBounds } from './depositBounds';
import { parseDepositRows } from './parseDepositRows';
import { parsePeriod } from '../parsePeriod';
import { KASPI_PATTERNS } from '../KASPI_PATTERNS';
import { KASPI_DEPOSIT_PATTERNS } from './KASPI_DEPOSIT_PATTERNS';
import type { TextLine } from '../../TextLine';
import { verifyDepositRows } from './verifyDepositRows';

export function parseKaspiDeposit(lines: readonly TextLine[], text: string): DepositStatement {
  const period = parsePeriod(text);
  const bounds = depositBounds(text, period);
  const rows = parseDepositRows(lines);
  verifyDepositRows(bounds.opening, rows, bounds.closing);
  const history = depositHistory(period.from, bounds.opening, rows);
  return { kind: 'deposit', bank: 'kaspi', ...identifiers(text), ...period, ...bounds, ...history };
}

function identifiers(text: string): Pick<DepositStatement, 'iban' | 'contract'> {
  const iban = findFirst(KASPI_PATTERNS.iban, text);
  return { iban, contract: findFirst(KASPI_DEPOSIT_PATTERNS.contract, text) };
}

function depositHistory(
  from: string,
  opening: number,
  rows: readonly DepositRow[],
): Pick<DepositStatement, 'balances' | 'interest'> {
  const interest = rows.filter((row) => KASPI_DEPOSIT_PATTERNS.interest.test(row.operation));
  return { balances: endOfDayBalances(from, opening, rows), interest: sumByDay(interest) };
}
