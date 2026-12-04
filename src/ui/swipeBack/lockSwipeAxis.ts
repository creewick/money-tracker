import { SWIPE_BACK } from './SWIPE_BACK';
import type { SwipeAxis } from './SwipeAxis';

export function lockSwipeAxis(dx: number, dy: number): SwipeAxis {
  if (Math.hypot(dx, dy) < SWIPE_BACK.lockDistance) return 'pending';
  return dx > Math.abs(dy) ? 'back' : 'other';
}
