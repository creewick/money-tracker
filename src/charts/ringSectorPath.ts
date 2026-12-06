import { arcTo } from './arcTo';
import type { RingSector } from './RingSector';
import { ringSectorPoint } from './ringSectorPoint';
import { trimmedArc } from './trimmedArc';

export function ringSectorPath(sector: RingSector): string {
  const { inner, outer, corner } = sector;
  const [far, near] = [outer - corner, inner + corner];
  const a = trimmedArc(sector, far);
  const b = trimmedArc(sector, near);
  const start = `M ${ringSectorPoint(far, a.from)}`;
  const line = `L ${ringSectorPoint(near, b.to)}`;
  return [start, arcTo(far, a, true), line, arcTo(near, b, false), 'Z'].join(' ');
}
