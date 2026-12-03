import type { BarRect } from './BarRect';
import { CHART_BOX } from './CHART_BOX';

const GAP_SHARE = 0.35;
const MIN_HEIGHT = 3;

export function barRects(values: readonly (number | null)[]): BarRect[] {
  const max = Math.max(1, ...values.map((value) => value ?? 0));
  const slot = CHART_BOX.width / values.length;
  const rect = (value: number, key: number): BarRect => barAt({ value, key, max, slot });
  return values.flatMap((value, key) => (value === null || value <= 0 ? [] : [rect(value, key)]));
}

type BarInput = { value: number; key: number; max: number; slot: number };

function barAt({ value, key, max, slot }: BarInput): BarRect {
  const height = Math.max(MIN_HEIGHT, (value / max) * CHART_BOX.height);
  return {
    key,
    x: key * slot,
    y: CHART_BOX.height - height,
    width: slot * (1 - GAP_SHARE),
    height,
  };
}
