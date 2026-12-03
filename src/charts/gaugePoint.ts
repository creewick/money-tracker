import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import type { Point } from './Point';

const HALF_TURN_DEGREES = 180;
const DEGREES_PER_RADIAN = HALF_TURN_DEGREES / Math.PI;

export function gaugePoint(angle: number): Point {
  const center = GAUGE_SHAPE.size / 2;
  const radians = angle / DEGREES_PER_RADIAN;
  return {
    x: center + GAUGE_SHAPE.radius * Math.sin(radians),
    y: center - GAUGE_SHAPE.radius * Math.cos(radians),
  };
}
