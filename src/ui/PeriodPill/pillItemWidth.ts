const FIRST_ITEM_CHILD = 1;

export function pillItemWidth(strip: HTMLElement): number {
  return Math.max(1, strip.children.item(FIRST_ITEM_CHILD)?.clientWidth ?? 1);
}
