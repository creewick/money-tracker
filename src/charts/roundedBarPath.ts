import { BAR_CHART } from './BAR_CHART';

type Bar = { x: number; y: number; width: number; height: number };

const f = (value: number): string => value.toFixed(1);

export function roundedBarPath({ x, y, width, height }: Bar): string {
  const r = Math.min(BAR_CHART.corner, width / 2, height);
  const right = x + width;
  const corners = `Q${f(x)},${f(y)} ${f(x + r)},${f(y)}H${f(right - r)}Q${f(right)},${f(y)} ${f(right)},${f(y + r)}`;
  return `M${f(x)},${f(y + height)}V${f(y + r)}${corners}V${f(y + height)}Z`;
}
