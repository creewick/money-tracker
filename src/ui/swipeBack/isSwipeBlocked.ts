const TEXT_ENTRY = 'input, textarea, select, [contenteditable="true"]';

export function isSwipeBlocked(target: EventTarget | null, surface: Element): boolean {
  if (!(target instanceof Element)) return false;
  if (target.closest(TEXT_ENTRY) !== null) return true;
  return scrolledAway(target, surface);
}

function scrolledAway(from: Element, surface: Element): boolean {
  for (
    let node: Element | null = from;
    node !== null && node !== surface;
    node = node.parentElement
  ) {
    if (node.scrollLeft > 0) return true;
  }
  return false;
}
