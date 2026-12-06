import type { BarRect } from './BarRect';
import { CHART_BOX } from './CHART_BOX';

const BAR_GAP = 5.17;
const MIN_HEIGHT = 3;

export function barRects(values: readonly (number | null)[]): BarRect[] {
  const max = Math.max(1, ...values.map((value) => value ?? 0));
  const width = (CHART_BOX.width - BAR_GAP * (values.length - 1)) / values.length;
  const rect = (value: number, key: number): BarRect => barAt({ value, key, max, width });
  return values.flatMap((value, key) => (value === null || value <= 0 ? [] : [rect(value, key)]));
}

type BarInput = { value: number; key: number; max: number; width: number };

function barAt({ value, key, max, width }: BarInput): BarRect {
  const height = Math.max(MIN_HEIGHT, (value / max) * CHART_BOX.height);
  return { key, x: key * (width + BAR_GAP), y: CHART_BOX.height - height, width, height };
}
