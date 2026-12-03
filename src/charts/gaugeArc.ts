import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { gaugePoint } from './gaugePoint';

const HALF_TURN = 180;

export function gaugeArc(from: number, to: number): string {
  const start = gaugePoint(from);
  const end = gaugePoint(to);
  const large = to - from > HALF_TURN ? 1 : 0;
  const r = String(GAUGE_SHAPE.radius);
  return `M ${String(start.x)} ${String(start.y)} A ${r} ${r} 0 ${String(large)} 1 ${String(end.x)} ${String(end.y)}`;
}
