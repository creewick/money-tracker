import { NBSP } from '../format/NBSP';
import { plural } from '../format/plural';

const PERCENT = 100;
const TIMES_FROM = 2;
const NOTHING_LEFT = 0.995;
const TIMES = ['раз', 'раза', 'раз'] as const;

export function changeSize(change: number, nothing: string): string {
  if (change <= -NOTHING_LEFT) return nothing;
  const ratio = change > 0 ? 1 + change : 1 / (1 + change);
  if (ratio < TIMES_FROM) return `${String(Math.round(Math.abs(change) * PERCENT))}%`;
  const times = Math.round(ratio);
  return `в${NBSP}${String(times)}${NBSP}${plural(times, TIMES)}`;
}
