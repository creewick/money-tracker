import type { CardSize } from './CardSize';
import { DEFAULT_CARD_SIZE } from './DEFAULT_CARD_SIZE';
import { fitCardSize } from './fitCardSize';
import type { SummaryLayout } from './SummaryLayout';

export function cardSizeOf({ sizes }: SummaryLayout, id: string): CardSize {
  return fitCardSize(id, sizes[id] ?? DEFAULT_CARD_SIZE);
}
