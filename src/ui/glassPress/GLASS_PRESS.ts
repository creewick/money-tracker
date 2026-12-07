const SPRING_CURVE = 'cubic-bezier(0.3, 1.6, 0.5, 1)';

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
  followMs: 45,
  restShape: [1, 1, 0, 0],
  spring: transitionOf('0.5s', SPRING_CURVE),
} as const;
