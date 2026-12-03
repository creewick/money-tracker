import { WHEEL_SIZES } from './WHEEL_SIZES';

export function scrollWheelTo(
  element: HTMLElement | null,
  index: number,
  behavior: ScrollBehavior,
): void {
  element?.scrollTo({ left: index * WHEEL_SIZES.step, behavior });
}
