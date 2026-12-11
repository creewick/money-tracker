import { allowedSizes } from './allowedSizes';
import type { CardSize } from './CardSize';

export function fitCardSize(id: string, size: CardSize): CardSize {
  const allowed = allowedSizes(id);
  return allowed.includes(size) ? size : (allowed.at(-1) ?? size);
}
