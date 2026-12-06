import { bandRim, rimArcTo } from './bandRim';
import type { BandSpan } from './BandSpan';
import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { pointText } from './pointText';
import { radialPoint } from './radialPoint';

const MIN_BAND = 0.3;

function endCap({ to, round }: BandSpan, inner: number): string {
  const edge = pointText(radialPoint(to, inner));
  if (!round) return `L ${edge}`;
  const r = String(GAUGE_SHAPE.halfStroke);
  return `A ${r} ${r} 0 0 1 ${edge}`;
}

export function gaugeBand(span: BandSpan): string {
  if (span.to - span.from < MIN_BAND) return '';
  const outer = GAUGE_SHAPE.radius + GAUGE_SHAPE.halfStroke;
  const inner = GAUGE_SHAPE.radius - GAUGE_SHAPE.halfStroke;
  const start = pointText(radialPoint(span.from, outer));
  const along = `${rimArcTo(bandRim(span, outer), span.to)} ${endCap(span, inner)}`;
  return `M ${start} ${along} ${rimArcTo(bandRim(span, inner), span.from)} Z`;
}
