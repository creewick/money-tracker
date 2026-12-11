import type { CardDrag } from './CardDrag';
import { MAX_CARD_SPANS } from './CARD_SPANS';
import type { CardStep } from './CardStep';
import type { ResizeBox } from './ResizeBox';

type Grid = { step: CardStep; gap: number };

function between(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function stretchBox(box: ResizeBox, drag: CardDrag, { step, gap }: Grid): ResizeBox {
  const maxWidth = MAX_CARD_SPANS.columns * step.width - gap;
  const maxHeight = MAX_CARD_SPANS.rows * step.height - gap;
  return {
    ...box,
    width: between(box.width + drag.dx, step.width - gap, maxWidth),
    height: between(box.height + drag.dy, step.height - gap, maxHeight),
  };
}
