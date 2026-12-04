import { SWIPE_BACK } from './SWIPE_BACK';
import type { SwipeRelease } from './SwipeRelease';

export function shouldDismissSwipe({ offset, width, velocity }: SwipeRelease): boolean {
  if (velocity >= SWIPE_BACK.flingVelocity) return true;
  if (velocity <= -SWIPE_BACK.flingVelocity) return false;
  return offset > width * SWIPE_BACK.dismissShare;
}
