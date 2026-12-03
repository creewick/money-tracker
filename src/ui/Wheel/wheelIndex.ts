import { WHEEL_SIZES } from './WHEEL_SIZES';

export function wheelIndex(element: HTMLElement): number {
  return Math.round(element.scrollLeft / WHEEL_SIZES.step);
}
