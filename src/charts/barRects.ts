import type { BarRect } from './BarRect';
import { BAR_GAP } from './BAR_GAP';
import { CHART_BOX } from './CHART_BOX';

const MIN_HEIGHT = 3;

export function barRects(values: readonly (number | null)[], gap = BAR_GAP): BarRect[] {
  const max = Math.max(1, ...values.map((value) => value ?? 0));
  const width = (CHART_BOX.width - gap * (values.length - 1)) / values.length;
  const rect = (value: number, key: number): BarRect => barAt({ value, key, max, width, gap });
  return values.flatMap((value, key) => (value === null || value <= 0 ? [] : [rect(value, key)]));
}

type BarInput = { value: number; key: number; max: number; width: number; gap: number };

function barAt({ value, key, max, width, gap }: BarInput): BarRect {
  const height = Math.max(MIN_HEIGHT, (value / max) * CHART_BOX.height);
  return { key, x: key * (width + gap), y: CHART_BOX.height - height, width, height };
}
