import type { DatedValue } from '../../../dates/DatedValue';
import { parseAmount } from '../parseAmount';
import { parseShortDate } from '../parseShortDate';
import { KASPI_DEPOSIT_PATTERNS } from './KASPI_DEPOSIT_PATTERNS';

export function parseDepositMarks(text: string): DatedValue[] {
  return [...text.matchAll(KASPI_DEPOSIT_PATTERNS.balanceMark)].map(
    ([, date = '', digits = '']) => ({
      date: parseShortDate(date),
      value: parseAmount('+', digits),
    }),
  );
}
