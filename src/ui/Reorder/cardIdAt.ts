import { CARD_ID_ATTRIBUTE } from './CARD_ID_ATTRIBUTE';

export function cardIdAt(x: number, y: number): string | null {
  const card = document.elementFromPoint(x, y)?.closest(`[${CARD_ID_ATTRIBUTE}]`);
  return card?.getAttribute(CARD_ID_ATTRIBUTE) ?? null;
}
