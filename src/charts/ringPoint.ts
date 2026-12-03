import { DONUT_SHAPE } from './DONUT_SHAPE';

const CENTER = DONUT_SHAPE.size / 2;
const DIGITS = 2;

export function ringPoint(radius: number, angle: number): string {
  const x = CENTER + radius * Math.sin(angle);
  const y = CENTER - radius * Math.cos(angle);
  return `${x.toFixed(DIGITS)} ${y.toFixed(DIGITS)}`;
}
