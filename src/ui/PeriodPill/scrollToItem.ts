import { itemCenter } from './itemCenter';
import { pillItemNodes } from './pillItemNodes';

export function scrollToItem(strip: HTMLElement | null, index: number): number {
  const item = strip === null ? undefined : pillItemNodes(strip)[index];
  if (strip !== null && item !== undefined) {
    strip.scrollTo({ left: itemCenter(item) - strip.clientWidth / 2 });
  }
  return index;
}
