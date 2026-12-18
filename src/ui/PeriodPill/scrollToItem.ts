import { pillItemWidth } from './pillItemWidth';

export function scrollToItem(strip: HTMLElement | null, index: number): number {
  strip?.scrollTo({ left: index * pillItemWidth(strip) });
  return index;
}
