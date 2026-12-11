import type { CardSize } from './CardSize';
import type { CardSpans } from './CardSpans';

export const CARD_SPANS: Record<CardSize, CardSpans> = {
  small: { columns: 1, rows: 1 },
  wide: { columns: 2, rows: 1 },
  large: { columns: 2, rows: 2 },
};

export const MAX_CARD_SPANS: CardSpans = { columns: 2, rows: 2 };
