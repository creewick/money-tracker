import { NBSP } from '../format/NBSP';
import { plural } from '../format/plural';
import { OVERVIEW_RULES } from './OVERVIEW_RULES';

const TIMES_FROM = 2;
const TIMES = ['раз', 'раза', 'раз'] as const;

export function deviationWords(percent: number): string {
  const ratio = 1 + percent / OVERVIEW_RULES.percent;
  const direction = percent > 0 ? 'выше' : 'ниже';
  const factor = ratio >= 1 ? ratio : 1 / ratio;
  if (!Number.isFinite(factor) || factor < TIMES_FROM) return percentWords(percent, direction);
  const times = Math.round(factor);
  return `в${NBSP}${String(times)}${NBSP}${plural(times, TIMES)} ${direction}`;
}

function percentWords(percent: number, direction: string): string {
  return `на${NBSP}${String(Math.abs(percent))}${NBSP}% ${direction}`;
}
