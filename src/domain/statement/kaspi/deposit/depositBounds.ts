import type { StatementPeriod } from '../../StatementPeriod';
import { StatementError } from '../../StatementError';
import { KASPI_DEPOSIT_PATTERNS } from './KASPI_DEPOSIT_PATTERNS';
import { parseDepositMarks } from './parseDepositMarks';

type Bounds = { opening: number; closing: number };

export function depositBounds(text: string, period: StatementPeriod): Bounds {
  const marks = parseDepositMarks(summaryOf(text));
  const opening = marks.find((mark) => mark.date === period.from)?.value;
  const closing = marks.findLast((mark) => mark.date === period.to)?.value;
  if (opening === undefined || closing === undefined) {
    throw new StatementError('Не нашёл остаток депозита');
  }
  return { opening, closing };
}

function summaryOf(text: string): string {
  return text.slice(Math.max(0, text.search(KASPI_DEPOSIT_PATTERNS.summary)));
}
