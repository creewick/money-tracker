import type { Band } from './Band';
import { bandAngles } from './bandAngles';
import { DONUT_RING } from './DONUT_RING';
import { ringPoint } from './ringPoint';

const { outer, inner } = DONUT_RING;

export function donutBandPath(start: number, length: number): string {
  const band = bandAngles(start, length);
  return [outerEdge(band), endCorners(band), innerEdge(band), startCorners(band), 'Z'].join(' ');
}

function arc(radius: number, flags: string, to: string): string {
  return `A ${String(radius)} ${String(radius)} 0 ${flags} ${to}`;
}

function largeArcFlag({ from, to, corner }: Band, radius: number): string {
  return to - from - (2 * corner) / radius > Math.PI ? '1' : '0';
}

function outerEdge(band: Band): string {
  const { from, to, corner } = band;
  const end = ringPoint(outer, to - corner / outer);
  const begin = ringPoint(outer, from + corner / outer);
  return `M ${begin} ${arc(outer, `${largeArcFlag(band, outer)} 1`, end)}`;
}

function endCorners({ to, corner }: Band): string {
  const round = arc(corner, '0 1', ringPoint(outer - corner, to));
  const across = `L ${ringPoint(inner + corner, to)}`;
  return `${round} ${across} ${arc(corner, '0 1', ringPoint(inner, to - corner / inner))}`;
}

function innerEdge(band: Band): string {
  const end = ringPoint(inner, band.from + band.corner / inner);
  return arc(inner, `${largeArcFlag(band, inner)} 0`, end);
}

function startCorners({ from, corner }: Band): string {
  const round = arc(corner, '0 1', ringPoint(inner + corner, from));
  const across = `L ${ringPoint(outer - corner, from)}`;
  return `${round} ${across} ${arc(corner, '0 1', ringPoint(outer, from + corner / outer))}`;
}
