export const GLASS_PRESS = {
  swellPx: 12,
  maxSwell: 1.12,
  stretchX: 16,
  stretchY: 12,
  squeeze: 0.5,
  shiftX: 9,
  shiftY: 6,
  easing: 0.22,
  spring:
    'scale 0.5s cubic-bezier(0.3, 1.6, 0.5, 1), transform 0.5s cubic-bezier(0.3, 1.6, 0.5, 1)',
} as const;
