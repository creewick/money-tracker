import type { TextLine } from '../../TextLine';
import { KASPI_CARD_PATTERNS } from './KASPI_CARD_PATTERNS';

export function summaryLines(lines: readonly TextLine[]): readonly TextLine[] {
  const start = lines.findIndex((line) => KASPI_CARD_PATTERNS.summary.test(line.text));
  return start === -1 ? lines : lines.slice(start);
}
