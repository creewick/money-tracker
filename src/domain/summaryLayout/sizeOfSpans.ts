import type { CardSize } from './CardSize';
import type { CardSpans } from './CardSpans';

export function sizeOfSpans({ columns, rows }: CardSpans): CardSize {
  if (columns < 2) return 'small';
  return rows < 2 ? 'wide' : 'large';
}
