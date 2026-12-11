import type { CardDrag } from './CardDrag';
import { CARD_SPANS, MAX_CARD_SPANS } from './CARD_SPANS';
import type { CardSize } from './CardSize';
import type { CardStep } from './CardStep';
import { sizeOfSpans } from './sizeOfSpans';

function clampSpan(span: number, max: number): number {
  return Math.min(Math.max(Math.round(span), 1), max);
}

export function sizeAfterDrag(size: CardSize, drag: CardDrag, step: CardStep): CardSize {
  const { columns, rows } = CARD_SPANS[size];
  return sizeOfSpans({
    columns: clampSpan(columns + drag.dx / step.width, MAX_CARD_SPANS.columns),
    rows: clampSpan(rows + drag.dy / step.height, MAX_CARD_SPANS.rows),
  });
}
