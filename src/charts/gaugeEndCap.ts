import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { pointText } from './pointText';
import { radialPoint } from './radialPoint';

export function gaugeEndCap(): string {
  const { sweep, radius, halfStroke } = GAUGE_SHAPE;
  const outer = pointText(radialPoint(sweep, radius + halfStroke));
  const inner = pointText(radialPoint(sweep, radius - halfStroke));
  const r = String(halfStroke);
  return `M ${outer} A ${r} ${r} 0 0 1 ${inner} Z`;
}
