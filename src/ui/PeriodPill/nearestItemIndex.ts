import { itemCenter } from './itemCenter';
import { pillItemNodes } from './pillItemNodes';

type Nearest = { index: number; gap: number };

export function nearestItemIndex(strip: HTMLElement): number {
  const middle = strip.scrollLeft + strip.clientWidth / 2;
  const start: Nearest = { index: 0, gap: Number.POSITIVE_INFINITY };
  return pillItemNodes(strip).reduce((best, item, index) => {
    const gap = Math.abs(itemCenter(item) - middle);
    return gap < best.gap ? { index, gap } : best;
  }, start).index;
}
