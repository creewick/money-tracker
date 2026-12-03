import type { DatedValue } from '../../../dates/DatedValue';
import { parseAmount } from '../parseAmount';
import { parseShortDate } from '../parseShortDate';
import { KASPI_CARD_PATTERNS } from './KASPI_CARD_PATTERNS';
import type { TextLine } from '../../TextLine';

export function parseAvailable(lines: readonly TextLine[]): DatedValue[] {
  return lines.flatMap((line) => {
    const [, date, sign, digits] = KASPI_CARD_PATTERNS.available.exec(line.text) ?? [];
    if (date === undefined || sign === undefined || digits === undefined) return [];
    return [{ date: parseShortDate(date), value: parseAmount(sign, digits) }];
  });
}
