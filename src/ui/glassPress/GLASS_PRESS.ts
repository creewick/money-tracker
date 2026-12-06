const SPRING_CURVE = 'cubic-bezier(0.3, 1.6, 0.5, 1)';
const FOLLOW_CURVE = 'cubic-bezier(0.2, 0.8, 0.3, 1)';

const transitionOf = (duration: string, curve: string): string =>
  `scale ${duration} ${curve}, transform ${duration} ${curve}`;

export const GLASS_PRESS = {
  swellPx: 12,
  maxSwell: 1.12,
  stretchX: 16,
  stretchY: 12,
  squeeze: 0.5,
  shiftX: 9,
  shiftY: 6,
  follow: transitionOf('0.18s', FOLLOW_CURVE),
  spring: transitionOf('0.5s', SPRING_CURVE),
} as const;
