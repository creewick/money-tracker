import type { SwipePoint } from './SwipePoint';

export function touchPoint(event: TouchEvent): SwipePoint | null {
  const touch = event.touches[0];
  if (touch === undefined || event.touches.length > 1) return null;
  return { x: touch.clientX, y: touch.clientY, time: event.timeStamp };
}
