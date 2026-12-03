import type { DepositRow } from './DepositRow';
import { parseAmount } from '../parseAmount';
import { parseShortDate } from '../parseShortDate';
import { KASPI_DEPOSIT_PATTERNS } from './KASPI_DEPOSIT_PATTERNS';
import type { TextLine } from '../../TextLine';

const GROUP = { date: 1, sign: 2, digits: 3, operation: 4, balance: 6 } as const;

export function parseDepositRows(lines: readonly TextLine[]): DepositRow[] {
  return lines.flatMap(toDepositRow);
}

function toDepositRow(line: TextLine): DepositRow[] {
  const match = KASPI_DEPOSIT_PATTERNS.row.exec(line.text);
  if (match === null) return [];
  const at = (index: number): string => match[index] ?? '';
  const amount = parseAmount(at(GROUP.sign), at(GROUP.digits));
  const balanceAfter = parseAmount('+', at(GROUP.balance));
  const date = parseShortDate(at(GROUP.date));
  return [{ date, amount, operation: at(GROUP.operation), balanceAfter }];
}
