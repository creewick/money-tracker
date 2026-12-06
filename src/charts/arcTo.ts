import type { ArcSpan } from './ArcSpan';
import { ringSectorPoint } from './ringSectorPoint';

export function arcTo(radius: number, arc: ArcSpan, clockwise: boolean): string {
  const large = arc.to - arc.from > Math.PI ? '1' : '0';
  const end = ringSectorPoint(radius, clockwise ? arc.to : arc.from);
  return `A ${String(radius)} ${String(radius)} 0 ${large} ${clockwise ? '1' : '0'} ${end}`;
}
