import type { CardSize } from './CardSize';
import { CARD_SIZES } from './CARD_SIZES';

export function nextCardSize(size: CardSize, allowed: readonly CardSize[] = CARD_SIZES): CardSize {
  const next = (allowed.indexOf(size) + 1) % allowed.length;
  return allowed[next] ?? size;
}
