import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { pointText } from './pointText';
import { radialPoint } from './radialPoint';

const HALF_TURN = 180;

export type Rim = { radius: number; large: boolean; clockwise: boolean };

export function bandRim({ from, to }: { from: number; to: number }, radius: number): Rim {
  return { radius, large: to - from > HALF_TURN, clockwise: radius >= GAUGE_SHAPE.radius };
}

export function rimArcTo(rim: Rim, angle: number): string {
  const flag = (on: boolean): string => (on ? '1' : '0');
  const r = String(rim.radius);
  const end = pointText(radialPoint(angle, rim.radius));
  return `A ${r} ${r} 0 ${flag(rim.large)} ${flag(rim.clockwise)} ${end}`;
}
