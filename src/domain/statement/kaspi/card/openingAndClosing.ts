import type { DatedValue } from '../../../dates/DatedValue';
import type { StatementPeriod } from '../../StatementPeriod';

type Bounds = { opening: number | null; closing: number | null };

export function openingAndClosing(
  available: readonly DatedValue[],
  period: StatementPeriod,
): Bounds {
  const opening = hasOpening(available, period) ? valueOn(available, period.from) : null;
  const closing = available.findLast((mark) => mark.date === period.to)?.value ?? null;
  return { opening, closing };
}

function hasOpening(available: readonly DatedValue[], period: StatementPeriod): boolean {
  return available.length > 1 || period.from !== period.to;
}

function valueOn(available: readonly DatedValue[], date: string): number | null {
  return available.find((mark) => mark.date === date)?.value ?? null;
}
