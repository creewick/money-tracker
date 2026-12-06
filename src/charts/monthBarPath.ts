import { BAR_CHART } from './BAR_CHART';

type Span = { x: number; from: number; to: number; width: number };

const f = (value: number): string => value.toFixed(1);

export function monthBarPath({ x, from, to, width }: Span, rounded: boolean): string {
  const height = Math.abs(from - to);
  const r = rounded ? Math.min(BAR_CHART.corner, width / 2, height) : 0;
  const near = f(to <= from ? to + r : to - r);
  const right = x + width;
  const corners = `Q${f(x)},${f(to)} ${f(x + r)},${f(to)}H${f(right - r)}Q${f(right)},${f(to)} ${f(right)},${near}`;
  return `M${f(x)},${f(from)}V${near}${corners}V${f(from)}Z`;
}
