import { prefersLessMotion } from '../prefersLessMotion';

const GLASS_SELECTOR = '[data-glass]';

export function glassElementOf(event: Event): HTMLElement | null {
  if (!(event instanceof PointerEvent) || !event.isPrimary || event.button > 0) return null;
  if (prefersLessMotion() || !(event.target instanceof Element)) return null;
  return event.target.closest<HTMLElement>(GLASS_SELECTOR);
}
