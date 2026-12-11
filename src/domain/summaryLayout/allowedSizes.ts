import type { CardSize } from './CardSize';
import { CARD_SIZE_LIMITS } from './CARD_SIZE_LIMITS';
import { CARD_SIZES } from './CARD_SIZES';

export function allowedSizes(id: string): readonly CardSize[] {
  return CARD_SIZE_LIMITS[id] ?? CARD_SIZES;
}
