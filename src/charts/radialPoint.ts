import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import type { Point } from './Point';

const HALF_TURN_DEGREES = 180;

export function radialPoint(angle: number, radius: number): Point {
  const center = GAUGE_SHAPE.size / 2;
  const radians = (angle * Math.PI) / HALF_TURN_DEGREES;
  return { x: center + radius * Math.sin(radians), y: center - radius * Math.cos(radians) };
}
