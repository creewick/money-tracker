import { CARD_SPANS } from '../../../domain/summaryLayout/CARD_SPANS';
import type { CardSize } from '../../../domain/summaryLayout/CardSize';
import type { CardStep } from '../../../domain/summaryLayout/CardStep';
import { CARD_GAP_PX } from './CARD_GAP_PX';

export function cardStepOf(rect: DOMRect, size: CardSize): CardStep {
  const { columns, rows } = CARD_SPANS[size];
  return {
    width: (rect.width + CARD_GAP_PX) / columns,
    height: (rect.height + CARD_GAP_PX) / rows,
  };
}
